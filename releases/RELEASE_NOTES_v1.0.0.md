# GitHub Release 發布內容 / Release Notes (v1.0.0)

## Release 表單欄位 / Release Form Fields

- **Tag**：`v1.0.0`（點 `Select tag` 輸入 `v1.0.0` → 選 `Create new tag: v1.0.0 on publish`）
- **Target**：`main`
- **Release title**：`台幣匯率通｜TWD RatePulse v1.0.0`
- **Attach binaries**：`twd-rate-pulse-v1.0.0.zip`
- **Release label**：`None`（正式版）

## 複製下方內容貼至「Describe this release」

```markdown
> 首次正式版本發布：專為台灣日常消費、海外網購、跨境匯款與長期分批換匯設計的多源即時匯率 Chrome 擴充功能（Manifest V3），完整支援 8 國多語系、24 種內建貨幣與動態匯率時機解讀小卡片。

### ✨ 核心功能
- **8 國多語系（i18n）與自由語言切換**：支援 **繁體中文（`zh-TW`）、英文（`en`）、印尼文（`id`）、越南文（`vi`）、泰文（`th`）、日文（`ja`）、韓文（`ko`）、簡體中文（`zh-CN`）** 與 Chrome 原生 `_locales`；預設自動偵測瀏覽器語言，亦可隨時於設定頁手動切換，非中文介面皆保留 `Bank of Taiwan` 與 `Central Bank (CBC)` 機構辨識。
- **可自訂基準貨幣與三級 24 種內建貨幣**：基準貨幣預設為新臺幣（`TWD`），亦可依使用習慣切換為任一 24 種內建貨幣（核心常用 7 種／旅遊投資 9 種／延伸支援 8 種），支援 8 語系在地化名稱、中文別稱、英文、ISO 4217 代碼與符號即時搜尋。
- **多源即時與 5 年期歷史匯率引擎**：整合台灣銀行 19 種核心外幣即期／現金買賣牌告（休市非今日牌告自動顯示短日期如 `10/30 09:25`，懸停同步顯示「上次檢查時間」）、`open.er-api.com` 延伸 4 幣別國際參考價（`MOP / INR / NOK / DKK`），以及中央銀行 `BP01D01` 近 5 年（1,300 個營業日）歷史日匯率，並由 Background Service Worker 統一代理跨來源請求。
- **零依賴 Retina Canvas 走勢圖＋匯率時機解讀小卡片**：支援 `30日 / 90日 / 180日 / 1年` 與可選 `2年 / 5年` 區間、紅漲綠跌配色、區間相對位置條與 Hover 準星；圖表下方內嵌 `28px` 單行時機解讀卡片，固定以 `1 [基準貨幣] 兌 [目標貨幣]` 判定強弱（`>=70%` 偏強／`31%～69%` 震盪／`<=30%` 偏弱），並自動帶入當前週期前綴與目標幣別名稱（如 `[ 30日 · 台幣偏弱 ] 買日圓變貴 · 有利出口`）。
- **四大生活換匯場景與防呆換算**：`基準幣 ➔ 目標幣` 預設套用銀行賣出價（直接修改目標幣金額即反推成本），點擊 `⇄` 切為回售方向才套用銀行買入價並自動對調基準顯示（如 `1 USD = 32.865 TWD`）；支援多幣別同步換算、左側 `▲ / ▼` 即時排序與中軸 `↺ 回復` 一鍵還原。
- **實務金額格式與無卷軸精簡介面**：`JPY / KRW / VND / IDR` 自動取整數並加千分位逗號（如 `694,444`），其餘貨幣維持 2 位小數；`360px` 緊湊排版確保 1～2 種目標貨幣展開走勢圖（含時機解讀卡片）仍低於 `600px` 無垂直卷軸。
- **獨立後台偏好設定頁面（點右上角 `⚙` 開啟）**：可自由切換 8 國介面與解讀語言、更換基準貨幣、自訂 1～5 種目標貨幣與順序、2×3 台灣熱門海外手續費快選（`1.5% / 0% / 3% / 4.5% / 2.5% / 5%`）與自訂費率、走勢圖預設展開／收合、顯示時機解讀卡片開關，以及 `2年 / 5年` 區間開關。

### 📦 安裝方式
1. 下載下方附件 `twd-rate-pulse-v1.0.0.zip` 並解壓縮（確認資料夾根目錄直接包含 `manifest.json`）。
2. 開啟 Chrome 前往 `chrome://extensions/`（Edge 為 `edge://extensions/`），開啟右上角「開發人員模式」。
3. 點擊「載入未封裝項目」，選擇剛解壓縮的資料夾。
4. 將 **台幣匯率通｜TWD RatePulse** 釘選（Pin）至工具列即可開始使用。

### 📝 資料來源與免責聲明
- 資料來源：台灣銀行公開牌告 CSV、ExchangeRate-API Open Access（`MOP / INR / NOK / DKK` 參考價）、中華民國中央銀行統計資料庫 `BP01D01`。
- 匯率、手續費試算與走勢時機解讀僅供日常消費與換匯規劃參考，實際成交金額請以各銀行及發卡機構結算為準。

---

> Initial stable release: A multi-source real-time exchange rate Chrome Extension (Manifest V3) built for daily spending, cross-border shopping, remittances, and long-term FX planning in Taiwan, featuring 8-language i18n, 24 built-in currencies, and a dynamic FX timing insight card.

### ✨ Highlights
- **8-Language i18n & Free Language Switching**: Full support for **Traditional Chinese (`zh-TW`), English (`en`), Indonesian (`id`), Vietnamese (`vi`), Thai (`th`), Japanese (`ja`), Korean (`ko`), and Simplified Chinese (`zh-CN`)** plus native Chrome `_locales`. Auto-detects browser language by default while allowing free manual switching in Settings, retaining **Bank of Taiwan** and **Central Bank (CBC)** names in non-Chinese locales.
- **Customizable Base Currency & 24 Currencies in 3 Tiers**: Defaults to New Taiwan Dollar (`TWD`) and allows switching to any of the 24 built-in currencies (7 Core / 9 Travel & Investment / 8 Extended), searchable across all 8 localized names, English names, ISO 4217 codes, and currency symbols.
- **Multi-Source Real-Time & 5-Year Historical Engine**: Combines Bank of Taiwan real-time spot/cash buy & sell rates for 19 core currencies (with short date prefixes like `10/30 09:25` on non-trading days and a hover tooltip showing the last-checked time), `open.er-api.com` reference rates (`MOP / INR / NOK / DKK`), and 5-year (1,300 trading days) Central Bank of Taiwan daily history via a Manifest V3 Background Service Worker fetch proxy.
- **Zero-Dependency Retina Canvas Chart + FX Timing Insight Card**: Supports `30D / 90D / 180D / 1Y` plus optional `2Y / 5Y` intervals, Taiwan market red-up/green-down palette, range position bar, and interactive hover crosshair. Includes a `28px` single-line insight card below the chart evaluating `1 [Base] ➔ [Target]` range position (`>=70%` strong / `31%–69%` neutral / `<=30%` weak) with dynamic interval prefix and target currency label (e.g., `[ 30D · TWD Weak ] Pricier to buy JPY · Good for exports`).
- **Scenario-Aware Conversion & Safeguards**: Applies Bank Sell rate for `Base ➔ Target` (including reverse target-amount entry) and switches to Bank Buy rate only when explicitly swapped via `⇄` (auto-flipping the benchmark display to `1 USD = 32.865 TWD`). Supports multi-currency live conversion, inline `▲ / ▼` reordering, and one-click `↺` reset.
- **Practical Formatting & Scroll-Free Compact UI**: Rounds `JPY / KRW / VND / IDR` to whole numbers with thousand separators (e.g., `694,444`) while keeping 2 decimal places for other currencies; `360px` layout fits 1–2 currencies with expanded charts and the insight card below Chrome's `600px` ceiling without vertical scrollbars.
- **Dedicated Options Page (`⚙`)**: Switch freely between 8 languages (or Auto), customize base currency and 1–5 target currencies, choose from 2×3 popular cross-border fee presets (`1.5% / 0% / 3% / 4.5% / 2.5% / 5%`) or custom rates, toggle default chart expand/collapse, toggle the timing insight card, and enable/disable `2Y / 5Y` intervals.

### 📦 Installation
1. Download and extract `twd-rate-pulse-v1.0.0.zip` below (ensure `manifest.json` is at the extracted folder root).
2. Open `chrome://extensions/` (or `edge://extensions/`) and enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the extracted folder.
4. Pin **台幣匯率通｜TWD RatePulse** to your browser toolbar to start converting.

### 📝 Data Sources & Disclaimer
- Data Sources: Bank of Taiwan public exchange rate CSV, ExchangeRate-API Open Access (`MOP / INR / NOK / DKK` reference rates), and Central Bank of Taiwan `BP01D01`.
- Exchange rates, fee estimates, and trend timing insights are for reference only; actual settlement amounts are determined by your bank or card issuer.
```
