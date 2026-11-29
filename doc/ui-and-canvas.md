# 前端互動狀態機、原生 Canvas 圖表與建置打包解析

> 本文件說明前端多幣別聯動狀態管理、三級搜尋選單、無干擾千分位輸入格式化、零依賴高解析度 HTML5 `<canvas>` 折線圖實作，以及 Chrome Extension 多頁建置與打包腳本設計。

## 多幣別雙向換算狀態機 (`App.vue` + `QuickConverter.vue`)

### 狀態模型
- `isBuyingForeign: boolean`：控制方向為「台幣換外幣（賣出價）」或「外幣換回台幣（買入價）」。
- `twdAmount: number | null`：錨定幣別新臺幣的數值（預設 `1000`）。
- `foreignCodes: string[]` 與 `foreignAmounts: Array<number | null>`：平行維護 1～5 組外幣列之代碼與金額。
- `activeSlotIndex: number`：標記焦點外幣列，決定上方 `FixedTwdBadge` 與下方 `TrendSection` 顯示哪個貨幣。
- `activeSource: 'twd' | { slotIndex: number }`：記錄最後手動編輯的欄位，確保切換即期／現金或手續費時以使用者最後輸入值為錨點重算，不產生四捨五入漂移。
- `isChartExpanded: boolean`：初始化自後台設定 `trendDefaultExpanded`（可自由預設展開或收合）。

### 聯動、排序與還原規則
1. **`TWD ➔ 外幣` 編輯台幣**：以 `twdAmount` 依各外幣列賣出價與手續費率同步更新所有外幣列。
2. **`TWD ➔ 外幣` 編輯任一外幣列 `k`**：以列 `k` 反推 `twdAmount`，並同步重算其餘外幣列 `i !== k`；焦點列左側以 `3px` 藍色指示條標示，並同步連動上方基準卡片與下方走勢圖。
3. **前端 `▲ / ▼` 上下移動順位 (`handleMoveSlot`)**：多幣別模式下，每個外幣列左側提供 `22px` 精巧上下鈕；點擊移動時同步調換 `foreignCodes` 與 `foreignAmounts`，並立即將 `activeSlotIndex` 鎖定至移動後位置，使基準卡片、走勢圖與 `⇄` 交換按鈕即時切換為該貨幣（例如一鍵把美元移至首位再點 `⇄` 直接換算美元）。
4. **點選 `⇄` 切換至 `外幣 ➔ TWD`**：聚焦顯示 `activeSlotIndex` 對應外幣並套用銀行買入價；多幣別時上方呈現圓角幣別頁籤方便一鍵切換要回售的外幣。
5. **條件式 `↺ 回復` 狀態偵測 (`canReset`)**：比對方向、`twdAmount === 1000`、`activeSource`、幣別清單與順位、手續費勾選狀態，有任一變動即於 `⇄` 旁顯示 `↺ 回復` 膠囊（不增加垂直高度），點擊一鍵還原初始狀態。

---

## 三級 24 幣別搜尋與千分位格式化

### 1. 三級分組與中／英／ISO／符號搜尋
- `src/constants/currencies.ts` 集中維護 24 種貨幣之中文名、英文名、符號（`NT$`、`¥`、`€`、`RM`、`MOP$`、`₹` 等）、分級（Tier 1～3）與常見別稱。
- `buildGroupedCurrencyOptions()` 產生 Naive UI `SelectGroupOption[]` 三個群組，搭配 `matchCurrencyKeyword()` 讓 `<n-select filterable>` 支援中英文、別稱、ISO 4217 代碼與符號即時過濾。
- 後台設定頁 (`OptionsView.vue`) 手續費熱門快選採 **`grid-cols-2`（2×3 寬版卡片）**，確保台灣跨境購物平台說明文字完整易讀，點選卡片同步更新下方 `step="0.1"` 自訂輸入框並立即儲存。

### 2. 幣別精度與千分位逗號
於 `botRateService.ts` 封裝格式化純函式並整合進 Naive UI `<n-input-number>` 的 `:format` 與 `:parse`：
- `ZERO_DECIMAL_CURRENCIES = Set(['JPY', 'KRW', 'VND', 'IDR'])` ➔ 強制取整數並加千分位逗號（如 `694,444`、`4,782`）。
- 其餘貨幣（`TWD`、`USD`、`EUR`、`MOP`、`INR` 等）➔ 維持小數點後最多 2 位並帶千分位（如 `1,000`、`32,865.5`）。
- `parseInputAmount()` 移除逗號並允許輸入中小數點尾碼（如 `"123."`），兼顧輸入流暢度與視覺清晰度。

---

## 零依賴高解析度 HTML5 `<canvas>` 走勢圖 (`TrendSection.vue`)

為符合 Manifest V3 CSP（禁止外部 CDN）並保持輕量 Bundle，本專案手寫原生 Canvas 折線圖：

### 1. Retina HiDPI 繪圖與無卷軸高度控制
```ts
const dpr = window.devicePixelRatio || 1
canvas.width = CANVAS_WIDTH * dpr
canvas.height = CANVAS_HEIGHT * dpr
ctx.scale(dpr, dpr)
```
- 搭配 CSS 邏輯尺寸 `332 × 104` 與直接條件渲染（`v-if="expanded"`）取代高度過渡動畫，避免 Chrome 彈窗高度重算期間出現假性卷軸，確保 1～2 個外幣展開後穩穩低於 `600px` 上限。
- 多幣別模式下，展開後頂部自動呈現「檢視走勢」外幣切換膠囊，一眼辨識並切換當前圖表幣別。

### 2. 台灣金融視覺語意與互動準星
- **紅漲綠跌**：末日匯率高於或等於首日採 `#ef4444`，低於首日採 `#10b981`，搭配 22% → 0% 垂直半透明面積漸層。
- **區間相對位置條**：計算 $\text{positionPct} = \text{round}\left(\frac{\text{last} - \min}{\max - \min} \times 100\right)$ 標示「相對低點／區間中段／相對高點」。
- **動態日期軸**：`30日/90日` 顯示 `M/D`、`180日/1年` 顯示 `YY/MM`、`2年/5年` 顯示 `YYYY/MM`。
- **Hover 準星**：滑鼠移動即吸附最近營業日，繪製垂直虛線與白邊高亮點，標題列即時顯示 `YYYY-MM-DD：匯率`。

---

## 多頁擴充功能建置與純 Node ZIP 打包

- **Vite + `@crxjs/vite-plugin`**：自動編譯 `manifest.json` 宣告的三個入口——Popup（`index.html`）、Options（`options.html`）與 Background Service Worker（`src/background.ts`），並透過 `unplugin-vue-components` 按需引入 Naive UI 元件。
- **樣式隔離**：`src/style.css` 僅針對 `body.popup-body` 套用 `width: 360px; overflow-x: hidden;`，讓 `options.html` 保持完整響應式頁寬。
- **零相依 ZIP 打包 (`scripts/zip-release.js`)**：使用 Node.js 內建 `node:zlib`（`deflateRawSync`）與標準 CRC32 將 `dist/` 打包為 `releases/twd-rate-pulse-v{version}.zip`（ZIP 內路徑統一正斜線 `/`、根目錄直接包含 `manifest.json`）。
