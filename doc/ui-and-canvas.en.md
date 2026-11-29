# Frontend State Machine, Native Canvas Chart & Packaging

> **Language**: [繁體中文](./ui-and-canvas.md) | **English**

> This document covers the multi-currency reactive state machine, customizable base currency handling, 8-language search & formatting, zero-dependency Retina HTML5 `<canvas>` rendering, the `28px` FX trend timing insight card, and multi-entry Chrome Extension packaging.

## Multi-Currency Bidirectional State Machine (`App.vue` + `QuickConverter.vue`)

### State Model
- `baseCurrency: string`: Anchored base currency from `UserSettings` (defaults to `'TWD'`, switchable to any of the 24 currencies).
- `isBuyingForeign: boolean`: Toggles direction between `Base ➔ Target` (Bank Sell) and `Target ➔ Base` (Bank Buy).
- `twdAmount: number | null`: Current numeric value of the base currency input (defaults to `1000`).
- `foreignCodes: string[]` & `foreignAmounts: Array<number | null>`: Parallel arrays tracking 1–5 target currencies.
- `activeSlotIndex: number`: Identifies the focused target row driving `FixedTwdBadge`, `TrendSection`, and the `⇄` swap target.
- `activeSource: 'twd' | { slotIndex: number }`: Tracks the last user-edited input so toggling Spot/Cash or card fees recalculates cleanly without rounding drift.
- `isChartExpanded: boolean`: Initialized from `settings.trendDefaultExpanded`.

### Sync, Reordering & Reset Rules
1. **Editing Base Amount (`Base ➔ Target`)**: Recalculates all target rows simultaneously using each row's sell rate and active fee rate.
2. **Editing Any Target Row `k` (`Base ➔ Target`)**: Reverse-calculates the base amount using row `k`'s sell rate + fee, then updates all sibling target rows `i !== k`. The focused row is marked with a `3px` left blue bar and syncs with both the benchmark card and trend chart.
3. **Inline `▲ / ▼` Reordering (`handleMoveSlot`)**: Provides compact `22px` up/down buttons in multi-currency mode, swapping `foreignCodes` and `foreignAmounts` while tracking `activeSlotIndex` so the benchmark card, trend chart, and `⇄` swap target update immediately.
4. **Swapping to `Target ➔ Base` (`⇄`)**: Focuses `activeSlotIndex` using Bank Buy rate and renders quick-switch pills above the top input when multiple favorite currencies are configured.
5. **Conditional `↺ Reset` (`canReset`)**: Automatically appears beside `⇄` (zero extra vertical height) whenever direction, base amount (`≠ 1000`), edit source, currency order, or fee checkbox differs from saved defaults.
6. **Smart Header Quote Timestamp (`botTimeDisplay` / `botUpdatedTitle`)**: Compares `botData.updatedDateText` against local today, showing `HH:mm` intraday and `M/D HH:mm` (e.g., `10/30 09:25`) on non-trading days, while the hover tooltip combines the localized BOT quote timestamp with the latest `fetchedAt` check time.

---

## 3-Tier 24-Currency Multilingual Search & Formatting

### 1. Tiered Groups & 8-Language Search
- `src/constants/currencies.ts` + `src/i18n/messages.ts` index all 24 currencies across 8 locales (`zh-TW`, `en`, `id`, `vi`, `th`, `ja`, `ko`, `zh-CN`), Chinese aliases, English names, ISO 4217 codes, symbols (`NT$`, `¥`, `€`, `RM`, `MOP$`, `₹`), and 3 tiers.
- `buildGroupedCurrencyOptions()` feeds Naive UI `SelectGroupOption[]` groups with `matchCurrencyKeyword()` for instant filtering.
- `OptionsView.vue` renders overseas fee presets in a **`grid-cols-2` (2×3 wide card)** layout synced directly to the `step="0.1"` custom percentage input.

### 2. Currency Precision & Thousand Separators
Integrated into Naive UI `<n-input-number>` via `:format` and `:parse` from `botRateService.ts`:
- `ZERO_DECIMAL_CURRENCIES = Set(['JPY', 'KRW', 'VND', 'IDR'])` ➔ whole numbers with thousand separators (`694,444`, `4,782`).
- All other currencies (`TWD`, `USD`, `EUR`, `MOP`, `INR`, etc.) ➔ up to 2 decimal places with commas (`1,000`, `32,865.5`).
- `parseInputAmount()` strips commas while preserving trailing decimal points during active typing (e.g., `"123."`).

---

## Native HTML5 `<canvas>` Chart & `28px` Timing Insight Card (`TrendSection.vue`)

Built natively with the Canvas 2D API to strictly satisfy Manifest V3 CSP (no external CDN) and minimize bundle footprint:

### 1. Retina HiDPI Scaling & Scroll-Free Height Budget
```ts
const dpr = window.devicePixelRatio || 1
canvas.width = CANVAS_WIDTH * dpr
canvas.height = CANVAS_HEIGHT * dpr
ctx.scale(dpr, dpr)
```
- **Precision Height Budget**: Uses a **`332 × 88`** CSS canvas (`PAD_BOTTOM = 17`) paired with the **`28px` single-line timing insight card** and source caption below, rendered via direct `v-if="expanded"` (no CSS height animation) so 1–2 expanded currencies (~`567px`) stay safely below Chrome's `600px` popup ceiling without transient vertical scrollbars.
- In multi-currency mode, quick-switch pills appear above the chart so users can switch the active trend currency in one click.

### 2. Visual Semantics & Interactive Crosshair
- **Red-Up / Green-Down**: Follows Taiwan financial convention (`#ef4444` when latest ≥ first; `#10b981` otherwise) with a 22% → 0% vertical area gradient.
- **Range Position Bar**: Computes $\text{positionPct} = \text{round}\left(\frac{\text{last} - \min}{\max - \min} \times 100\right)$ to indicate Rel. Low / Mid / Rel. High.
- **Adaptive Date Axis**: Formats ticks as `M/D` (`30D/90D`), `YY/MM` (`180D/1Y`), or `YYYY/MM` (`2Y/5Y`).
- **Hover Crosshair**: Snaps to the nearest trading day with a vertical dashed guide, highlighted dot, and live `YYYY-MM-DD: rate` readout.

### 3. FX Timing Insight Card Computation (`trendInsight`)
- **Zero Redundant Loops & Swap-Safe Evaluation**:
  - In forward mode (`fromCode === baseCurrency`), directly reuses `stats.value.positionPct` without re-scanning the series.
  - When swapped (`toCode === baseCurrency`), evaluates `buildTrendSeries(history, baseCurrency, targetCurrency, rangeDays)` on `1 [Base Currency] ➔ [Target Currency]` so strength/weakness signals never invert when reversing conversion direction.
- **Dynamic Interval Prefix & Target Currency**: Combines `activeRangeLabel` with `trendInsight.badge` (e.g., `30D · TWD Weak`, `1Y · USD Strong`), pairs it with `trendInsight.consumerTip · trendInsight.tradeTip` (e.g., `Pricier to buy JPY · Good for exports`), surfaces the full explanation on hover (`title`), and respects the `showTrendInsight` toggle in Settings.

---

## Multi-Entry Build & Zero-Dependency ZIP Packaging

- **Vite 6 + `@crxjs/vite-plugin`**: Compiles `index.html` (Popup), `options.html` (Options), `src/background.ts` (Service Worker), copies `public/_locales/*` (all 8 languages) into `dist/_locales/`, and on-demand imports Naive UI components via `unplugin-vue-components`.
- **Style Isolation**: `src/style.css` scopes `width: 360px; overflow-x: hidden;` strictly to `body.popup-body`, keeping `options.html` fully responsive.
- **Pure Node ZIP Packager (`scripts/zip-release.js`)**: Uses Node's built-in `node:zlib` (`deflateRawSync`) + CRC32 to package `dist/` into `releases/twd-rate-pulse-v{version}.zip` with forward-slash ZIP paths and `manifest.json` at the root.
