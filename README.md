<div align="center">
  <img src="./public/icons/icon.svg" alt="台幣匯率通｜TWD RatePulse Logo" width="84" height="84" />
  <h1>台幣匯率通｜TWD RatePulse</h1>
  <p>
    <strong>繁體中文</strong> | <a href="./README.en.md">English</a>
  </p>
  <p>
    專為台灣日常消費與長期分批換匯設計的多源即時匯率 Chrome 擴充功能。<br />
    結合 <strong>台灣銀行盤中即期／現金牌告</strong>、<strong>延伸 24 種三級貨幣</strong> 與 <strong>中央銀行最長 5 年歷史走勢</strong>，點開工具列一秒完成換算。
  </p>

  <p>
    <img src="https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-4285F4?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome Extension Manifest V3" />
    <img src="https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Naive%20UI-On--Demand-18A058?style=flat-square" alt="Naive UI" />
    <img src="https://img.shields.io/badge/Vite-6%20%2B%20CRXJS-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite + CRXJS" />
    <a href="https://github.com/bruce-yang-422/TWD-RatePulse/releases/tag/v1.0.0">
      <img src="https://img.shields.io/badge/Release-v1.0.0-1D4ED8?style=flat-square&logo=github" alt="Release v1.0.0" />
    </a>
  </p>
  <p>
    <a href="https://github.com/bruce-yang-422/TWD-RatePulse/releases/download/v1.0.0/twd-rate-pulse-v1.0.0.zip">
      <img src="https://img.shields.io/badge/下載最新版-twd--rate--pulse--v1.0.0.zip-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="下載 twd-rate-pulse-v1.0.0.zip" />
    </a>
  </p>
</div>

---

## 核心特色

- **多源即時與歷史資料引擎**：
  - **核心 19 種外幣**：即時串接**台灣銀行牌告（即期／現金買賣價）**，貼近真實銀行換匯成本；單邊缺值幣別（如韓元、越南盾、南非蘭特）自動降級備援並標示提示。
  - **延伸 4 種貨幣（`MOP` 澳門幣、`INR` 印度盧比、`NOK` 挪威克朗、`DKK` 丹麥克朗）**：整合 `open.er-api.com` 國際即時市場匯率，並於基準卡片清楚標註 `國際參考價`。
  - **最長 5 年歷史走勢**：串接**中央銀行統計資料庫（BP01D01 銀行間中間價）**，輔助判斷長期分批換匯進場點。
- **三級 24 種內建貨幣與全方位搜尋**：
  - 依台灣使用頻率分為 **核心常用（7 種）**、**旅遊與投資（9 種）**、**延伸支援（8 種）**，預設視野與後台快捷列優先呈現前 8 種熱門貨幣。
  - 下拉選單支援以**中文名稱及別稱**（如「日幣」「馬幣」「澳門」）、**英文名稱**（如 `Japanese Yen`、`Krone`、`Rupee`）、**ISO 4217 代碼**或**貨幣符號**（`¥`、`€`、`₹`、`฿`）即時過濾。
- **貼合台灣四大換匯場景與防呆**：
  - **網銀分批存匯／外幣保單**：預設即期賣出價，搭配走勢圖與「區間相對位置條」判斷相對高低點。
  - **出國領現鈔**：頂部一鍵切換「現金（臨櫃）」。
  - **海外網購／跨境消費**：一鍵勾選海外手續費試算，後台提供 **2×3 台灣熱門費率寬版快選**（`1.5%` 一般海外刷卡含 Amazon/Olive Young/樂天、`0%` 雙幣卡／免手續費、`3%` 淘寶／日韓代購平台、`4.5%` 淘寶＋銀行總計、`2.5%` Gmarket/PayPal 跨境結帳、`5%` Mercari 煤爐／韓國代購緩衝）與自訂百分比。
  - **看標價／代購防呆與一鍵回復**：在 `TWD ➔ 外幣` 下直接修改外幣金額即以**銀行賣出價**反推台幣成本；唯有點擊 `⇄` 切為 `外幣 ➔ TWD` 時才套用**銀行買入價**。任意修改金額、幣別或方向後，中軸旁自動出現 **`↺ 回復`** 鈕一鍵還原預設狀態。
- **多幣別同步換算、即時排序與無卷軸排版**：
  - 點擊右上角 `⚙` 開啟獨立設定頁，可自訂 **1～5 種**關注外幣；選 2 種以上時開啟即同步多列換算，每列左側提供 **`▲ / ▼` 上下移動鈕**可一鍵將任一外幣移至首位作為基準卡片、走勢圖與 `⇄` 交換的當前計算目標（焦點列附左側藍條，走勢圖頂部亦附切換膠囊）。
  - 設定頁同時支援手續費開關與費率、走勢圖**預設展開或收合**，以及是否顯示 **2 年／5 年**長週期。
  - `JPY`、`KRW`、`VND`、`IDR` 自動取整數加千分位逗號（如 `694,444`）；基準卡片交換時自動上下對調（如 `1 USD = 32.865 TWD`）；1～2 種外幣展開走勢圖皆低於 Chrome `600px` 高度上限，不出現垂直卷軸。

---

## 技術架構

```mermaid
flowchart LR
  subgraph API["公開資料來源"]
    BOT["台灣銀行即時牌告 CSV\n(19 種外幣即期/現金買賣價)"]
    ER["open.er-api.com\n(MOP/INR/NOK/DKK 參考價)"]
    CBC["中央銀行統計 API\n(BP01D01 近 5 年日資料)"]
  end

  subgraph Core["Extension 核心與背景層 (TypeScript)"]
    BG["Background Service Worker\n(src/background.ts)\n白名單跨來源 fetch 代理"]
    BotSvc["botRateService.ts\nCSV 解析 · 24 幣別合併 · 四場景換算"]
    CbcSvc["cbcTrendService.ts\n報價方向校正 · 5 年美元交叉序列"]
    SetSvc["settingsService.ts\n偏好設定讀寫 · 變更即時監聽"]
    Cache[("chrome.storage.local\n台銀 5m / 央行 6h / 偏好設定")]
  end

  subgraph UI["Vue 3 + Tailwind v4 + Naive UI"]
    Popup["Popup 彈窗 (360px)\n基準卡片 · 單/多幣別換算 · Canvas 走勢"]
    Options["後台設定頁 (options.html)\n24 幣別 · 2×3 手續費 · 走勢設定"]
  end

  BOT --> BG
  ER --> BG
  CBC --> BG
  BG <--> BotSvc
  BG <--> CbcSvc
  BotSvc <--> Cache
  CbcSvc <--> Cache
  SetSvc <--> Cache
  Cache -.->|onChanged| Popup
  Core --> Popup
  SetSvc --> Options
```

### 技術選型

| 層級 | 技術與工具 | 用途說明 |
| :--- | :--- | :--- |
| 擴充功能規格 | Chrome Extension Manifest V3 | `storage`、三組公開 API `host_permissions`、Background Service Worker 與 `options_ui` |
| 建置與熱更新 | Vite 6 + `@crxjs/vite-plugin` | 自動打包 Popup、Options 與 Service Worker，支援開發期 HMR |
| 前端框架與型別 | Vue 3 (`<script setup>`) + TypeScript | 嚴格型別檢查，整合 `@types/chrome` |
| UI 與樣式 | Tailwind CSS v4 + Naive UI（按需引入） | `unplugin-vue-components` 按需引入 `NSelect`、`NInputNumber`、`NSwitch` 等 |
| 圖表繪製 | 原生 HTML5 `<canvas>` | 零第三方圖表依賴，Retina DPR 縮放與 Hover 準星 |
| 發行打包 | Node.js 內建 `node:zlib`（`scripts/zip-release.js`） | 跨平台零相依自動打包為 `releases/twd-rate-pulse-v{version}.zip` |

### 專案目錄

```text
twd_rate_pulse/
├── public/icons/                   # 品牌向量 Logo (icon.svg) 與 16/32/48/128px PNG
├── scripts/zip-release.js          # 自動讀取版本號並將 dist/ 打包至 releases/
├── doc/                            # 產品設計思維、系統架構與 Canvas 技術文件
├── src/
│   ├── background.ts               # MV3 Background Service Worker（白名單跨來源抓取）
│   ├── constants/currencies.ts     # 24 種三級貨幣目錄、符號與中英代碼搜尋索引
│   ├── types/exchange.ts           # 台銀牌告、國際參考價、央行歷史與偏好設定型別
│   ├── services/
│   │   ├── extensionFetch.ts       # Service Worker 訊息代理與本機預覽降級封裝
│   │   ├── botRateService.ts       # 台銀 CSV + 延伸參考價合併、5 分鐘快取與格式化
│   │   ├── cbcTrendService.ts      # 央行 BP01D01 抓取、6 小時快取與 5 年歷史序列
│   │   └── settingsService.ts      # chrome.storage.local 偏好設定與變更監聽
│   ├── components/
│   │   ├── FixedTwdBadge.vue       # 主貨幣基準卡片（支援交換對調與國際參考價標示）
│   │   ├── QuickConverter.vue      # 單／多外幣雙向換算、▲▼排序、手續費與 ↺ 回復
│   │   └── TrendSection.vue        # 可折疊原生 Canvas 走勢圖（30日～5年）
│   ├── App.vue                     # 360px Popup 主容器與頂部狀態列
│   └── OptionsView.vue             # 獨立後台設定頁面（24 幣別與 2×3 手續費快選）
├── index.html                      # Popup 入口
├── options.html                    # Options 設定頁入口
├── manifest.json                   # Chrome Extension Manifest V3 設定
└── releases/                       # 發行用 ZIP 輸出目錄
```

---

## 快速開始

### 方式一：直接下載安裝（推薦一般使用者，免安裝開發環境）

1. 點擊下載最新版壓縮檔：**[twd-rate-pulse-v1.0.0.zip](https://github.com/bruce-yang-422/TWD-RatePulse/releases/download/v1.0.0/twd-rate-pulse-v1.0.0.zip)**（或前往 [GitHub Releases v1.0.0](https://github.com/bruce-yang-422/TWD-RatePulse/releases/tag/v1.0.0) 查看完整版本說明）。
2. 將 ZIP 解壓縮至任意固定資料夾（確認解壓縮後根目錄內直接包含 `manifest.json`）。
3. 開啟 Google Chrome（或 Edge／Brave／Arc）前往 `chrome://extensions/`（Edge 為 `edge://extensions/`）。
4. 開啟右上角 **「開發人員模式」**，點擊 **「載入未封裝項目」** 並選擇剛解壓縮的資料夾。
5. 將 **台幣匯率通｜TWD RatePulse** 釘選（Pin）至瀏覽器工具列，點擊圖示即可開始使用；點擊彈窗右上角 `⚙` 可開啟偏好設定分頁。

### 方式二：開發者本地建置

#### 環境需求
- Node.js `>= 20`（建議 v22 LTS）
- Google Chrome 或相容 Chromium 核心瀏覽器

```bash
# 1. 複製專案並安裝相依套件
git clone https://github.com/bruce-yang-422/TWD-RatePulse.git
cd TWD-RatePulse
npm install

# 2. 開發模式（支援 HMR，即時輸出至 dist/）
npm run dev

# 3. 正式環境型別檢查與編譯（輸出至 dist/）
npm run build

# 4. 編譯並產出可上傳 GitHub Releases 的 ZIP 壓縮檔（輸出至 releases/）
npm run release
```

編譯完成後，於 `chrome://extensions/` 啟用開發人員模式並點擊 **「載入未封裝項目」** 選擇專案內的 `dist/` 資料夾即可載入測試。

---

## 技術與設計文件

深入瞭解本專案的業務邏輯、資料處理與前端實作細節，請參閱 `doc/` 目錄：

- **[產品設計思維與台灣民眾換匯邏輯](./doc/design-thinking.md)** — 多源架構思維、三級 24 幣別分層、四大生活場景防呆、6 大跨境消費費率快選與無卷軸排版設計。
- **[系統架構、多源 API 解析與快取設計](./doc/architecture.md)** — MV3 Background Service Worker 跨來源代理、台銀 CSV＋`open.er-api.com` 合併、央行 `USD/XXX` 報價方向校正與三層快取策略。
- **[前端互動狀態機、原生 Canvas 圖表與建置打包解析](./doc/ui-and-canvas.md)** — 多幣別聯動狀態機、三級搜尋選單、千分位無干擾格式化、Retina Canvas 繪圖與純 Node ZIP 打包實作。

---

## 資料來源與免責聲明

- **即時銀行牌告**：[台灣銀行牌告匯率](https://rate.bot.com.tw/xrt?Lang=zh-TW)（公開 CSV 端點）
- **延伸貨幣參考價**：[ExchangeRate-API Open Access](https://open.er-api.com/)（用於補齊 `MOP`、`INR`、`NOK`、`DKK` 國際市場參考價）
- **歷史走勢資料**：[中華民國中央銀行統計資料庫](https://cpx.cbc.gov.tw/)（`BP01D01` 銀行間即期中間價日資料）
- 本工具顯示之匯率與手續費試算結果僅供日常消費與換匯規劃參考，實際交易匯率與結算金額請以各銀行及發卡機構最終成交為準。
