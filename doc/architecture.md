# 系統架構、多源 API 解析與快取設計

> 本文件詳述 Chrome Extension Manifest V3 的系統架構、Background Service Worker 跨來源代理、三大公開金融資料源解析、報價方向校正演算法與分層快取策略。

## 整體系統架構

```mermaid
flowchart TB
  subgraph Browser["Google Chrome (Manifest V3)"]
    subgraph Popup["Popup 彈窗 (index.html / App.vue)"]
      Header["頂部狀態列：即期/現金切換 · 刷新 · 設定捷徑"]
      Badge["FixedTwdBadge.vue\n固定基準匯率小卡片（含參考價標示）"]
      Conv["QuickConverter.vue\n單/多外幣雙向換算 · ▲▼排序 · 手續費 · ↺ 回復"]
      Trend["TrendSection.vue\n可折疊原生 Canvas 走勢圖 (30日~5年)"]
    end

    subgraph Options["後台設定頁 (options.html / OptionsView.vue)"]
      OptForm["24 幣別多選 · 2×3 手續費快選 · 走勢預設展開與 2年/5年開關"]
    end

    subgraph Services["核心服務與常數層 (src/)"]
      Catalog["constants/currencies.ts\n24 種三級貨幣目錄與中英代碼索引"]
      BotSvc["services/botRateService.ts\n台銀 CSV + 延伸參考價合併與換算"]
      CbcSvc["services/cbcTrendService.ts\n央行 JSON 解析與 5 年交叉匯率序列"]
      SetSvc["services/settingsService.ts\n偏好設定讀寫與即時變更監聽"]
      ExtFetch["services/extensionFetch.ts\n統一訊息代理介面"]
    end

    BG["Background Service Worker\n(src/background.ts)\n白名單跨來源 fetch (credentials: omit)"]

    Storage[("chrome.storage.local\nbotRealtimeCache_v2 (5m)\ncbcHistoryCache_v2 (6h)\ntwdRatePulseSettings")]
  end

  BOT[("台灣銀行公開牌告 CSV\nrate.bot.com.tw/xrt/flcsv/0/day")]
  ER[("國際參考匯率 API\nopen.er-api.com/v6/latest/USD")]
  CBC[("中央銀行統計資料庫 API\ncpx.cbc.gov.tw/.../BP01D01")]

  Popup --> Services
  Options --> SetSvc
  Options --> Catalog
  BotSvc --> Catalog
  SetSvc <--> Storage
  BotSvc <--> Storage
  CbcSvc <--> Storage
  BotSvc --> ExtFetch
  CbcSvc --> ExtFetch
  ExtFetch <-->|chrome.runtime.sendMessage| BG
  BG -->|HTTPS GET| BOT
  BG -->|HTTPS GET| ER
  BG -->|HTTPS GET| CBC
  Storage -.->|chrome.storage.onChanged| Popup
```

---

## Manifest V3 跨來源安全代理 (`src/background.ts`)

台灣銀行伺服器回應會強制附帶 `Access-Control-Allow-Origin: https://rate.bot.com.tw` 與 `SameSite=Strict` Cookie；若由 Popup（`index.html`）直接發起跨網域 `fetch()`，容易在權限未完整重整時觸發 CORS 阻擋。

因此本專案將所有外部公開 API 請求收斂至 **Background Service Worker**：
- `manifest.json` 明確宣告 `host_permissions`：
  - `https://rate.bot.com.tw/*`
  - `https://cpx.cbc.gov.tw/*`
  - `https://open.er-api.com/*`
- `src/background.ts` 內建 URL 前綴白名單檢查，僅允許上述三個官方／公開網域，並以 `credentials: 'omit'`、`cache: 'no-store'` 執行抓取，回傳純文字與 `Content-Disposition` 標頭。
- `src/services/extensionFetch.ts` 封裝通訊介面：於 Chrome 擴充功能環境透過 `chrome.runtime.sendMessage` 呼叫背景腳本；於本機 Vite 預覽時自動退回一般 `fetch()`。

---

## 資料軌一：台銀即時牌告與延伸 4 幣別合併 (`botRateService.ts`)

### 1. 台灣銀行 CSV 欄位映射（19 種核心外幣）
- **端點**：`https://rate.bot.com.tw/xrt/flcsv/0/day`
- **欄位索引解析**：

| 欄位索引 | 原始標題 | 對應欄位 | 說明 |
| :---: | :--- | :--- | :--- |
| `0` | `幣別` | `code` | ISO 4217 三碼代碼（如 `USD`、`JPY`、`VND`） |
| `2` | `本行買入 → 現金` | `cashBuy` | 臨櫃賣出外幣現鈔換台幣 |
| `3` | `本行買入 → 即期` | `spotBuy` | 網銀外幣帳戶賣出換台幣 |
| `12` | `本行賣出 → 現金` | `cashSell` | 臨櫃以台幣買外幣現鈔 |
| `13` | `本行賣出 → 即期` | `spotSell` | 網銀以台幣買外幣存入帳戶 |

- **牌告時間萃取**：由 `Content-Disposition`（如 `ExchangeRate@202611290925.csv`）精準解析台灣銀行牌告更新時間（`09:25`）。
- **單邊缺值自動備援**：`KRW / VND / MYR / PHP / IDR` 僅有現金牌告、`ZAR / SEK` 僅有即期牌告，解析 `0` 或 `-` 為 `null` 後，由 `resolveEffectiveBankRate()` 自動降級改用有效欄位並回傳 `usedFallback: true`。

### 2. 延伸 4 種非台銀掛牌貨幣 (`MOP / INR / NOK / DKK`)
為完整支援三級共 24 種內建貨幣（`TWD`＋23 外幣），`getBotRealtimeRates()` 會並行請求免費公開的 `https://open.er-api.com/v6/latest/USD`：
- 針對台銀 CSV 未掛牌的 `MOP（澳門幣）`、`INR（印度盧比）`、`NOK（挪威克朗）`、`DKK（丹麥克朗）`，以**台銀美元即期中間價**（`(spotBuy + spotSell) / 2`）除以該幣別對美元比率，交叉換算為對台幣參考匯率。
- 此 4 幣別於資料模型標記 `source: 'reference'`，前端 `FixedTwdBadge` 自動顯示紫藍色 **`國際參考價`** 徽章與「國際參考」副標題，清楚區分銀行臨櫃／網銀實際牌告。
- 若 `open.er-api.com` 暫時離線，不會影響台銀 19 種核心外幣的正常載入與換算。

---

## 資料軌二：中央銀行 5 年期歷史走勢引擎 (`cbcTrendService.ts`)

### 1. 原始 JSON 結構與報價方向精準校正
- **端點**：`https://cpx.cbc.gov.tw/API/DataAPI/Get?FileName=BP01D01`
- 實際結構為 `meta` + `data.structure.Table1`（欄位標籤陣列，需 `.trim()` 處理前導空白）+ `data.dataSets`（自 1993 年起之二維字串陣列，最新營業日位於尾端）。
- **報價方向校正**：優先解析 `Table1` 標籤中的 `USD/XXX` 與 `XXX/USD` 方向標記：
  - `USD/EUR`、`USD/GBP`、`USD/AUD` ➔ 取倒數 `1 / rawValue`
  - `CAD/USD`、`SGD/USD`、`NTD/USD` 等 ➔ 維持原值（避免單純用 `< 2` 誤反轉加幣與新加坡幣）
  - 補入基準幣 `USD: 1`、將 `NTD` 標準化為 `TWD`，自動濾除已停用歷史幣別（馬克／法郎／荷蘭幣）。

### 2. 美元基準交叉換算與 5 年期快取
$$\text{CrossRate}(A \to B) = \frac{\text{Rate}_{\text{USD} \to B}}{\text{Rate}_{\text{USD} \to A}}$$

僅截取尾端 **最近 1,300 個營業日（約 5 年）** 寫入快取，涵蓋 `30日 / 90日 / 180日 / 1年 (260) / 2年 (520) / 5年 (1300)` 所有區間，總體積約 230 KB。

---

## 分層快取與即時同步策略

| 資料類型 | Storage Key | TTL 有效期 | 容錯與同步機制 |
| :--- | :--- | :---: | :--- |
| 台銀牌告＋延伸參考價 | `botRealtimeCache_v2` | **5 分鐘** | 網路異常時優先退回舊快取並標示離線快取 |
| 央行 5 年歷史序列 | `cbcHistoryCache_v2` | **6 小時** | 背景非同步載入，不阻塞主換算面板 |
| 使用者偏好設定 | `twdRatePulseSettings` | **永久** | 儲存於 `chrome.storage.local`（自動相容舊版設定 Key），透過 `chrome.storage.onChanged` 即時推播至已開啟之 Popup |
