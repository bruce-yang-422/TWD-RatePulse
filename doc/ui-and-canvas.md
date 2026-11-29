# 前端互動狀態機、原生 Canvas 圖表與建置打包解析

> **語言切換**：**繁體中文** | [English](./ui-and-canvas.en.md)

> 本文件說明前端多幣別聯動狀態管理、可自訂基準貨幣、8 語系搜尋選單、無干擾千分位輸入格式化、零依賴高解析度 HTML5 `<canvas>` 折線圖與 `28px` 匯率時機解讀卡片運算，以及 Chrome Extension 多頁建置與純 Node ZIP 打包設計。

## 多幣別雙向換算狀態機 (`App.vue` + `QuickConverter.vue`)

### 狀態模型
- `baseCurrency: string`：來自偏好設定之基準貨幣（預設 `'TWD'`，可自由切換為任一 24 種貨幣）。
- `isBuyingForeign: boolean`：控制方向為「基準幣 ➔ 目標幣（賣出價）」或「目標幣 ➔ 基準幣（買入價）」。
- `twdAmount: number | null`：基準貨幣欄位之數值（預設 `1000`）。
- `foreignCodes: string[]` 與 `foreignAmounts: Array<number | null>`：平行維護 1～5 組目標貨幣列之代碼與金額。
- `activeSlotIndex: number`：標記焦點目標列，決定上方 `FixedTwdBadge`、下方 `TrendSection` 與 `⇄` 交換目標所對應的貨幣。
- `activeSource: 'twd' | { slotIndex: number }`：記錄最後手動編輯的欄位，確保切換即期／現金或手續費時以最後輸入值為錨點重算，不產生四捨五入漂移。
- `isChartExpanded: boolean`：初始化自後台設定 `trendDefaultExpanded`（可自由預設展開或收合）。

### 聯動、排序與還原規則
1. **`基準幣 ➔ 目標幣` 編輯基準金額**：以 `twdAmount` 依各目標列賣出價與手續費率同步更新所有目標列。
2. **`基準幣 ➔ 目標幣` 編輯任一目標列 `k`**：以列 `k` 反推基準金額，並同步重算其餘目標列 `i !== k`；焦點列左側以 `3px` 藍色指示條標示，並同步連動基準卡片與走勢圖。
3. **前端 `▲ / ▼` 上下移動順位 (`handleMoveSlot`)**：多幣別模式下，每個目標列左側提供 `22px` 精巧上下鈕；移動時同步調換 `foreignCodes` 與 `foreignAmounts`，並立即將 `activeSlotIndex` 鎖定至移動後位置，即時連動基準卡片、走勢圖與 `⇄` 交換目標。
4. **點選 `⇄` 切換至 `目標幣 ➔ 基準幣`**：聚焦顯示 `activeSlotIndex` 對應貨幣並套用銀行買入價；多幣別時上方呈現圓角幣別頁籤方便一鍵切換。
5. **條件式 `↺ 回復` 狀態偵測 (`canReset`)**：比對方向、`twdAmount === 1000`、`activeSource`、幣別清單與順位、手續費勾選狀態，有任一變動即於 `⇄` 旁顯示 `↺ 回復` 膠囊（零額外垂直高度），點擊一鍵還原預設狀態。
6. **頂部牌告時間智慧格式 (`botTimeDisplay` / `botUpdatedTitle`)**：比對 `botData.updatedDateText` 與本機今日日期，同日顯示 `HH:mm`、休市非今日自動顯示 `M/D HH:mm`（如 `10/30 09:25`），滑鼠懸停 `title` 整合 8 語系「台銀牌告日期時間」與 `fetchedAt`「上次檢查時間」。

---

## 三級 24 幣別多語搜尋與千分位格式化

### 1. 三級分組與 8 語系搜尋
- `src/constants/currencies.ts` 與 `src/i18n/messages.ts` 集中維護 24 種貨幣之 8 語系在地化名稱、中文別稱、英文名、符號（`NT$`、`¥`、`€`、`RM`、`MOP$`、`₹` 等）與分級（Tier 1～3）。
- `buildGroupedCurrencyOptions()` 產生 Naive UI `SelectGroupOption[]` 三個群組，搭配 `matchCurrencyKeyword()` 讓 `<n-select filterable>` 支援 8 國語言、別稱、ISO 4217 代碼與符號即時過濾。
- 後台設定頁 (`OptionsView.vue`) 手續費熱門快選採 **`grid-cols-2`（2×3 寬版卡片）**，確保台灣跨境購物平台說明文字完整易讀，點選卡片同步更新下方 `step="0.1"` 自訂輸入框並立即儲存。

### 2. 幣別精度與千分位逗號
於 `botRateService.ts` 封裝格式化純函式並整合進 Naive UI `<n-input-number>` 的 `:format` 與 `:parse`：
- `ZERO_DECIMAL_CURRENCIES = Set(['JPY', 'KRW', 'VND', 'IDR'])` ➔ 強制取整數並加千分位逗號（如 `694,444`、`4,782`）。
- 其餘貨幣（`TWD`、`USD`、`EUR`、`MOP`、`INR` 等）➔ 維持小數點後最多 2 位並帶千分位（如 `1,000`、`32,865.5`）。
- `parseInputAmount()` 移除逗號並保留輸入中小數點尾碼（如 `"123."`），兼顧輸入流暢度與閱讀清晰度。

---

## 原生 HTML5 `<canvas>` 走勢圖與 `28px` 時機解讀卡片 (`TrendSection.vue`)

為符合 Manifest V3 CSP（禁止外部 CDN）並維持輕量 Bundle，本專案手寫原生 Canvas 折線圖並內嵌緊湊單行解讀卡片：

### 1. Retina HiDPI 繪圖與無卷軸高度預算
```ts
const dpr = window.devicePixelRatio || 1
canvas.width = CANVAS_WIDTH * dpr
canvas.height = CANVAS_HEIGHT * dpr
ctx.scale(dpr, dpr)
```
- **精準高度配置**：Canvas 邏輯尺寸採 **`332 × 88`**（`PAD_BOTTOM = 17`），下方配置 **`28px` 單行圓角時機解讀卡片** 與資料來源列，並以直接條件渲染（`v-if="expanded"`）取代高度過渡動畫，避免 Chrome 彈窗高度重算時產生假性卷軸，確保 1～2 種目標貨幣展開後（約 `567px`）穩穩低於 `600px` 硬上限。
- 多幣別模式下，展開後頂部自動呈現外幣切換膠囊，一眼辨識並切換當前走勢圖幣別。

### 2. 台灣金融視覺語意與互動準星
- **紅漲綠跌**：末日匯率高於或等於首日採 `#ef4444`，低於首日採 `#10b981`，搭配 22% → 0% 垂直半透明面積漸層。
- **區間相對位置條**：計算 $\text{positionPct} = \text{round}\left(\frac{\text{last} - \min}{\max - \min} \times 100\right)$ 標示「相對低點／區間中段／相對高點」。
- **動態日期軸**：`30日/90日` 顯示 `M/D`、`180日/1年` 顯示 `YY/MM`、`2年/5年` 顯示 `YYYY/MM`。
- **Hover 準星**：滑鼠移動即吸附最近營業日，繪製垂直虛線與白邊高亮點，標題列即時顯示 `YYYY-MM-DD：匯率`。

### 3. 匯率時機解讀小卡片運算 (`trendInsight`)
- **零多餘遍歷與反轉防護**：
  - 當圖表為正向（`fromCode === baseCurrency`）時，直接沿用 `stats.value.positionPct`，不重複掃描陣列。
  - 當使用者點擊 `⇄` 反轉方向（`toCode === baseCurrency`）時，透過 `buildTrendSeries(history, baseCurrency, targetCurrency, rangeDays)` 以 `1 [基準貨幣] 兌 [目標貨幣]` 精準計算 `basePosPct`，確保強弱判定不因反轉而顛倒。
- **動態週期前綴與目標幣別**：左側徽章組合 `activeRangeLabel` 與 `trendInsight.badge`（如 `30日 · 台幣偏弱`、`1年 · 美元偏強`），右側顯示 `trendInsight.consumerTip · trendInsight.tradeTip`（如 `買日圓變貴 · 有利出口`），滑鼠懸停 `title` 顯示該週期完整解讀，並可於後台 `showTrendInsight` 開關自由隱藏。

---

## 多頁擴充功能建置與純 Node ZIP 打包

- **Vite 6 + `@crxjs/vite-plugin`**：自動編譯 `manifest.json` 宣告的三個入口——Popup（`index.html`）、Options（`options.html`）與 Background Service Worker（`src/background.ts`），完整複製 `public/_locales/`（8 語系）至 `dist/_locales/`，並透過 `unplugin-vue-components` 按需引入 Naive UI 元件。
- **樣式隔離**：`src/style.css` 僅針對 `body.popup-body` 套用 `width: 360px; overflow-x: hidden;`，讓 `options.html` 維持完整響應式頁寬。
- **零相依 ZIP 打包 (`scripts/zip-release.js`)**：使用 Node.js 內建 `node:zlib`（`deflateRawSync`）與標準 CRC32 將 `dist/` 打包為 `releases/twd-rate-pulse-v{version}.zip`（ZIP 內路徑統一正斜線 `/`、根目錄直接包含 `manifest.json`）。
