# GitHub Release 發布內容 / Release Notes (v1.0.0)

## Release 表單欄位 / Release Form Fields

- **Tag**：`v1.0.0`（點 `Select tag` 輸入 `v1.0.0` → 選 `Create new tag: v1.0.0 on publish`）
- **Target**：`main`
- **Release title**：`台幣匯率通｜TWD RatePulse v1.0.0`
- **Attach binaries**：`twd-rate-pulse-v1.0.0.zip`
- **Release label**：`None`（正式版）

## 複製下方內容貼至「Describe this release」

```markdown
> 首次正式版本發布：專為台灣日常消費、海外網購與長期分批換匯設計的多源即時匯率 Chrome 擴充功能（Manifest V3）。

### ✨ 核心功能
- **多源即時與 5 年期歷史匯率引擎**：整合台灣銀行 19 種核心外幣即期／現金買賣牌告、`open.er-api.com` 延伸 4 幣別國際參考價（`MOP / INR / NOK / DKK`），以及中央銀行 `BP01D01` 最近 5 年（1,300 個營業日）歷史日匯率，並由 Background Service Worker 統一代理跨來源請求。
- **三級 24 種內建貨幣與全方位搜尋**：依台灣使用頻率分為核心常用（7 種）、旅遊投資（9 種）與延伸支援（8 種），支援中文名稱／別稱、英文名稱、ISO 4217 代碼與貨幣符號即時搜尋。
- **四大生活換匯場景與防呆換算**：`TWD ➔ 外幣` 預設套用賣出價（直接修改外幣即可反推台幣成本），點擊 `⇄` 切為 `外幣 ➔ TWD` 時套用買入價並自動對調基準顯示（如 `1 USD = 32.865 TWD`）；支援多幣別同步換算、左側 `▲ / ▼` 即時調整順位，以及中軸 `↺ 回復` 一鍵還原。
- **實務金額格式與無卷軸精簡介面**：`JPY / KRW / VND / IDR` 自動取整數並加千分位逗號（如 `694,444`），其餘貨幣維持 2 位小數；`360px` 緊湊排版確保 1～2 種外幣展開走勢圖時不出現垂直卷軸。
- **零依賴高解析度原生 Canvas 走勢圖**：支援 `30日 / 90日 / 180日 / 1年` 與後台可開啟的 `2年 / 5年` 區間、台灣市場紅漲綠跌配色、區間相對位置條、Hover 單日準星讀數，並明確標註央行銀行間中間價來源。
- **獨立後台偏好設定頁面（點右上角 `⚙` 開啟）**：可自訂 1～5 種關注外幣與順序、2×3 台灣對外消費熱門手續費快選（`1.5% / 0% / 3% / 4.5% / 2.5% / 5%`）與自訂費率、走勢圖預設展開／收合，以及 2 年／5 年區間顯示開關。

### 📦 安裝方式
1. 下載下方附件 `twd-rate-pulse-v1.0.0.zip` 並解壓縮（確認資料夾內直接包含 `manifest.json`）。
2. 開啟 Chrome 前往 `chrome://extensions/`（Edge 為 `edge://extensions/`），開啟右上角「開發人員模式」。
3. 點擊「載入未封裝項目」，選擇剛解壓縮的資料夾。
4. 將 **台幣匯率通｜TWD RatePulse** 釘選（Pin）至工具列即可開始使用。

### 📝 資料來源與免責聲明
- 資料來源：台灣銀行公開牌告 CSV、ExchangeRate-API Open Access（`MOP / INR / NOK / DKK` 參考價）、中華民國中央銀行統計資料庫 `BP01D01`。
- 匯率與手續費試算結果僅供日常消費與換匯規劃參考，實際成交金額請以各銀行及發卡機構結算為準。

---

> Initial stable release: A multi-source real-time TWD exchange rate Chrome Extension (Manifest V3) built for daily spending, cross-border shopping, and long-term FX planning in Taiwan.

### ✨ Highlights
- **Multi-Source Real-Time & 5-Year Historical Engine**: Combines Bank of Taiwan real-time spot/cash buy & sell rates (19 currencies), `open.er-api.com` reference rates (`MOP / INR / NOK / DKK`), and 5-year (1,300 trading days) Central Bank of Taiwan daily history via a Manifest V3 Background Service Worker fetch proxy.
- **24 Built-In Currencies in 3 Tiers with Multilingual Search**: Organized by Taiwan usage frequency (7 Core / 9 Travel & Investment / 8 Extended), searchable by Chinese names & aliases, English names, ISO 4217 codes, and currency symbols.
- **Scenario-Aware Conversion & Safeguards**: Applies Bank Sell rate for `TWD ➔ FX` (including reverse foreign-amount entry) and switches to Bank Buy rate only when explicitly swapped to `FX ➔ TWD` (auto-flipping the benchmark rate display to `1 USD = 32.865 TWD`). Supports multi-currency live conversion, inline `▲ / ▼` reordering, and one-click `↺` reset.
- **Practical Formatting & Scroll-Free Compact UI**: Rounds `JPY / KRW / VND / IDR` to whole numbers with thousand separators (e.g., `694,444`) while keeping 2 decimal places for other currencies; `360px` layout fits 1–2 currencies with expanded charts below Chrome's `600px` ceiling without vertical scrollbars.
- **Zero-Dependency Retina HTML5 Canvas Trend Chart**: Supports `30D / 90D / 180D / 1Y` plus optional `2Y / 5Y` intervals, Taiwan market red-up/green-down palette, range position bar, interactive hover crosshair, and explicit Central Bank interbank mid-rate attribution.
- **Dedicated Options Page (`⚙`)**: Customize 1–5 favorite currencies & display order, choose from 6 popular Taiwan cross-border fee presets (`1.5% / 0% / 3% / 4.5% / 2.5% / 5%`) or enter a custom rate, toggle default chart expand/collapse state, and enable/disable `2Y / 5Y` intervals.

### 📦 Installation
1. Download and extract `twd-rate-pulse-v1.0.0.zip` below (ensure `manifest.json` is at the extracted folder root).
2. Open `chrome://extensions/` (or `edge://extensions/`) and enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the extracted folder.
4. Pin **台幣匯率通｜TWD RatePulse** to your browser toolbar to start converting.

### 📝 Data Sources & Disclaimer
- Data Sources: Bank of Taiwan public exchange rate CSV, ExchangeRate-API Open Access (`MOP / INR / NOK / DKK` reference rates), and Central Bank of Taiwan `BP01D01`.
- Exchange rates and fee estimates are for reference only; actual settlement amounts are determined by your bank or card issuer.
```
