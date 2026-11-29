# GitHub Release 發布範本 / Release Notes Template

> 日後發布新版本時，複製本檔並更名為 `RELEASE_NOTES_vX.Y.Z.md`，修改下方程式碼區塊內的變更說明後即可一鍵複製貼上至 GitHub New Release 頁面。

## Release 表單欄位 / Release Form Fields

- **Tag**：`vX.Y.Z`
- **Target**：`main`
- **Release title**：`台幣匯率通｜TWD RatePulse vX.Y.Z`
- **Attach binaries**：`twd-rate-pulse-vX.Y.Z.zip`（執行 `npm run release` 產生）
- **Release label**：`None`（正式版）或 `Pre-release`（測試版）

## 複製下方內容貼至「Describe this release」

```markdown
> 一句話摘要本次版本重點。

### ✨ 新增功能
- **功能標題**：功能重點描述。

### 🔧 優化與調整
- **優化標題**：效能、介面或體驗調整內容。

### 🐛 問題修正
- **修正標題**：修正之問題與影響範圍（若無可移除本區塊）。

### 📦 安裝與更新方式
1. 下載下方附件 `twd-rate-pulse-vX.Y.Z.zip` 並解壓縮（更新時直接覆蓋原資料夾即可保留既有設定）。
2. 開啟 `chrome://extensions/`（Edge 為 `edge://extensions/`）並啟用右上角「開發人員模式」。
3. 初次安裝點擊「載入未封裝項目」選擇解壓縮資料夾；更新版本直接點擊擴充功能卡片上的「重新載入（↻）」。

### 📝 資料來源與免責聲明
- 資料來源：台灣銀行公開牌告 CSV、ExchangeRate-API Open Access（延伸幣別參考價）、中華民國中央銀行統計資料庫 `BP01D01`。
- 匯率與手續費試算結果僅供日常消費與換匯規劃參考，實際成交金額請以各銀行及發卡機構結算為準。

---

> One-line summary of this release.

### ✨ New Features
- **Feature Title**: Summary of the new capability.

### 🔧 Improvements
- **Improvement Title**: Performance, UI, or UX enhancement details.

### 🐛 Bug Fixes
- **Fix Title**: Description of the resolved issue (remove section if none).

### 📦 Installation & Upgrade
1. Download and extract `twd-rate-pulse-vX.Y.Z.zip` below (overwrite your existing folder when upgrading to preserve local settings).
2. Open `chrome://extensions/` (or `edge://extensions/`) and enable **Developer mode** in the top-right corner.
3. For first-time installation, click **Load unpacked** and select the extracted folder; for upgrades, click the **Reload (↻)** icon on the extension card.

### 📝 Data Sources & Disclaimer
- Data Sources: Bank of Taiwan public exchange rate CSV, ExchangeRate-API Open Access (extended reference currencies), and Central Bank of Taiwan `BP01D01`.
- Exchange rates and fee estimates are for reference only; actual settlement amounts are determined by your bank or card issuer.
```
