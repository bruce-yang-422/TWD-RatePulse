<div align="center">
  <img src="./public/icons/icon.svg" alt="TWD RatePulse Logo" width="84" height="84" />
  <h1>TWD RatePulse (台幣匯率通)</h1>
  <p>
    <a href="./README.md">繁體中文</a> | <strong>English</strong>
  </p>
  <p>
    A multi-source real-time exchange rate Chrome Extension designed for daily spending, cross-border shopping, remittances, and long-term FX planning in Taiwan.<br />
    Combines <strong>Bank of Taiwan real-time spot/cash rates</strong>, <strong>24 tiered currencies</strong>, <strong>up to 5-year Central Bank trends</strong>, and an <strong>8-language FX timing insight card</strong> right in your browser toolbar.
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
    <a href="https://bruce-yang-422.github.io/TWD-RatePulse/">
      <img src="https://img.shields.io/badge/Live%20Website%20%26%20Demo-GitHub%20Pages-059669?style=for-the-badge&logo=githubpages&logoColor=white" alt="Open Live Website and Interactive Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/bruce-yang-422/TWD-RatePulse/releases/download/v1.0.0/twd-rate-pulse-v1.0.0.zip">
      <img src="https://img.shields.io/badge/Download%20Latest-twd--rate--pulse--v1.0.0.zip-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Download twd-rate-pulse-v1.0.0.zip" />
    </a>
  </p>
</div>

---

## Key Features

- **Multi-Source Real-Time & 5-Year Historical Engine**:
  - **19 Core Currencies (Bank of Taiwan)**: Real-time Spot & Cash Buy/Sell rates reflecting actual bank exchange costs; non-today (weekend/holiday) quotes automatically display a short date prefix (e.g., `10/30 09:25`) with a hover tooltip showing the latest check time, and single-mode currencies (e.g., KRW, VND, IDR cash-only; ZAR, SEK spot-only) automatically fall back with clear badges.
  - **4 Extended Currencies (`MOP`, `INR`, `NOK`, `DKK`)**: Supplemented via `open.er-api.com` international market rates and clearly labeled as **Ref. Mid-Rate**.
  - **Up to 5-Year Historical Trends (Central Bank `BP01D01`)**: Powered by the Central Bank of Taiwan interbank mid-rate daily series (~1,300 trading days), supporting `30D / 90D / 180D / 1Y` plus optional `2Y / 5Y` intervals.
- **Dynamic FX Trend Timing Insight Card**:
  - A compact `28px` single-line card right beneath the `<canvas>` trend chart that always evaluates relative range position (`positionPct`) on **`1 [Base Currency] ➔ [Target Currency]`** across the active interval: `>= 70%` strong (warm rose), `31%–69%` range-bound (neutral slate), and `<= 30%` weak (soft emerald).
  - Dynamically injects the **active interval prefix** and **target currency name/code** (e.g., `[ 30D · TWD Weak ] Pricier to buy JPY · Good for exports` or `[ 1Y · TWD Strong ] Cheaper to buy USD · Good for imports`), stays accurate even when direction is swapped (`⇄`), supports all 8 languages, and can be toggled in Settings.
- **8-Language i18n & Customizable Base Currency**:
  - Includes native Chrome `_locales` plus instant in-app switching across **8 languages**: Traditional Chinese (`zh-TW`), English (`en`), Indonesian (`id`), Vietnamese (`vi`), Thai (`th`), Japanese (`ja`), Korean (`ko`), and Simplified Chinese (`zh-CN`). Auto-detects browser locale by default while allowing free manual override in Settings.
  - **Flexible Base Currency**: Defaults to New Taiwan Dollar (`TWD`) and can be switched freely to any of the 24 built-in currencies in Settings. Non-Chinese locales preserve **Bank of Taiwan** and **Central Bank (CBC)** names for institutional clarity.
- **24 Built-In Currencies in 3 Tiers with Multilingual Search**:
  - Grouped by Taiwan real-world frequency into **Tier 1 Core (7)**, **Tier 2 Travel & Investment (9)**, and **Tier 3 Extended (8)**, searchable across **all 8 localized names**, Chinese aliases, English names (`Japanese Yen`, `Krone`, `Rupee`), **ISO 4217 codes**, and **currency symbols** (`¥`, `€`, `₹`, `฿`).
- **Tailored for Real-Life Taiwan FX Scenarios**:
  - **Batch FX / Foreign Currency Policies**: Defaults to Spot Sell rate (`Base ➔ Target`) paired with trend charts, a range position bar, and the timing insight card.
  - **Cash Exchange for Travel**: One-click top toggle between `Spot (Online)` and `Cash (Counter)`.
  - **Cross-Border Online Shopping**: Toggleable overseas card fee estimator with **2×3 Taiwan popular fee presets** (`1.5%` Amazon/Olive Young/Rakuten, `0%` Dual-Currency Card, `3%` Taobao/Platform fee, `4.5%` Taobao + Bank total, `2.5%` PayPal/Gmarket, `5%` Mercari/Proxy buffer) plus custom percentage input.
  - **Price Tag Reverse-Calculation Safeguard & One-Click Reset**: Directly editing a target amount under `Base ➔ Target` keeps applying **Bank Sell** to estimate true cost; **Bank Buy** is applied only when explicitly swapped via `⇄` (auto-flipping the benchmark display to `1 USD = 32.865 TWD`). Any change reveals a one-click **`↺ Reset`** button beside `⇄`.
- **Multi-Currency Sync, Inline Reordering & Scroll-Free Compact UI**:
  - Open the dedicated Options page (`⚙`) to track **1–5 target currencies** simultaneously, toggle default chart expand/collapse, toggle the timing insight card, and enable `2Y / 5Y` intervals.
  - Inline **`▲ / ▼`** buttons promote any target row to drive the benchmark card, trend chart, and `⇄` swap target; `JPY / KRW / VND / IDR` format as whole numbers with thousand separators (`694,444`); 1–2 currencies with expanded charts (including the insight card) stay below Chrome's `600px` popup ceiling without vertical scrollbars.

---

## Technical Architecture

```mermaid
flowchart LR
  subgraph API["Public Data Sources"]
    BOT["Bank of Taiwan CSV\n(19 Spot/Cash Buy & Sell Rates)"]
    ER["open.er-api.com\n(MOP/INR/NOK/DKK Reference)"]
    CBC["Central Bank of Taiwan API\n(BP01D01 5-Year Daily History)"]
  end

  subgraph Core["Extension Core, i18n & Background Layer (TypeScript)"]
    BG["Background Service Worker\n(src/background.ts)\nAllowlisted Cross-Origin Proxy"]
    BotSvc["botRateService.ts\nCSV Parser · 24-Currency Merge · Math"]
    CbcSvc["cbcTrendService.ts\nQuote Normalization · 5Y Cross Series"]
    I18n["i18n/ & locales/trendInsight.ts\n8-Language UI · Dynamic Timing Insights"]
    SetSvc["settingsService.ts\nSettings Storage · Live Sync Listener"]
    Cache[("chrome.storage.local\nBOT 5m / CBC 6h / User Settings")]
  end

  subgraph UI["Vue 3 + Tailwind v4 + Naive UI"]
    Popup["Popup Window (360px)\nBenchmark Card · Converter · Canvas & Insight Card"]
    Options["Options Page (options.html)\n8 Languages · Base Currency · 24 Currencies · Fees & Chart"]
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
  I18n --> Options
```

### Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| Extension Platform | Chrome Extension Manifest V3 | `storage`, scoped `host_permissions`, Background Service Worker, `_locales`, and `options_ui` |
| Build & HMR | Vite 6 + `@crxjs/vite-plugin` | Multi-entry bundling for Popup, Options, and Service Worker with HMR |
| Framework & Types | Vue 3 (`<script setup>`) + TypeScript | Strict type safety integrated with `@types/chrome` |
| Styling & UI | Tailwind CSS v4 + Naive UI (on-demand) | `unplugin-vue-components` auto-imports `NSelect`, `NInputNumber`, `NSwitch`, etc. |
| Charting | Native HTML5 `<canvas>` | Zero external charting dependencies, Retina DPR scaling, hover crosshair & timing insight card |
| Release Packaging | Built-in Node.js `node:zlib` (`scripts/zip-release.js`) | Cross-platform zero-dependency packager outputting `releases/twd-rate-pulse-v{version}.zip` |

### Project Structure

```text
twd_rate_pulse/
├── public/
│   ├── _locales/                   # Native Chrome _locales for 8 languages
│   └── icons/                      # Vector logo (icon.svg) and 16/32/48/128px PNG icons
├── scripts/zip-release.js          # Packs dist/ into releases/twd-rate-pulse-v{version}.zip
├── docs/                           # Bilingual technical & design docs (*.md / *.en.md)
├── website/                        # GitHub Pages product landing site & interactive demo (index.html / css / js / assets)
├── .github/workflows/              # GitHub Actions workflow deploying website/ to GitHub Pages
├── src/
│   ├── background.ts               # MV3 Background Service Worker (allowlisted fetch proxy)
│   ├── i18n/                       # 8-language UI dictionary, locale detection & 24 currency names
│   ├── locales/
│   │   └── trendInsight.ts         # 8-language FX timing insight engine (dynamic base & target)
│   ├── constants/currencies.ts     # 24 tiered currencies, symbols & multilingual search index
│   ├── types/exchange.ts           # TypeScript definitions for rates, history, and settings
│   ├── services/
│   │   ├── extensionFetch.ts       # Service Worker message bridge with dev-mode fallback
│   │   ├── botRateService.ts       # BOT CSV + extended merge, cross-rate math & formatters
│   │   ├── cbcTrendService.ts      # CBC BP01D01 parser, 6h cache & 5-year cross-rate series
│   │   └── settingsService.ts      # chrome.storage.local settings & onChanged listener
│   ├── components/
│   │   ├── FixedTwdBadge.vue       # Benchmark rate card with swap flip & reference badge
│   │   ├── QuickConverter.vue      # Multi-currency converter, ▲/▼ reorder, fee & ↺ reset
│   │   └── TrendSection.vue        # Collapsible native Canvas chart (30D–5Y) & timing insight card
│   ├── App.vue                     # 360px Popup root container & top status bar
│   └── OptionsView.vue             # Dedicated Options page (8 languages, base currency, fees & chart)
├── index.html                      # Popup entry
├── options.html                    # Options page entry
├── manifest.json                   # Chrome Extension Manifest V3 manifest (with _locales)
└── releases/                       # Bilingual release notes templates, notes, and local ZIP output
```

---

## Quick Start

### Option 1: Direct Install (Recommended for End Users)

1. Download the latest archive: **[twd-rate-pulse-v1.0.0.zip](https://github.com/bruce-yang-422/TWD-RatePulse/releases/download/v1.0.0/twd-rate-pulse-v1.0.0.zip)** (or view full release notes on [GitHub Releases v1.0.0](https://github.com/bruce-yang-422/TWD-RatePulse/releases/tag/v1.0.0)).
2. Extract the ZIP to a permanent local folder (ensure `manifest.json` is at the root of the extracted folder).
3. Open Google Chrome (or Edge / Brave / Arc) and navigate to `chrome://extensions/` (or `edge://extensions/`).
4. Enable **Developer mode** in the top-right corner, click **Load unpacked**, and select the extracted folder.
5. Pin **台幣匯率通｜TWD RatePulse** to your toolbar and click `⚙` inside the popup anytime to customize preferences.

### Option 2: Build from Source (For Developers)

#### Prerequisites
- Node.js `>= 20` (v22 LTS recommended)
- Google Chrome or a Chromium-based browser

```bash
# 1. Clone the repository and install dependencies
git clone https://github.com/bruce-yang-422/TWD-RatePulse.git
cd TWD-RatePulse
npm install

# 2. Start development mode with HMR (outputs to dist/)
npm run dev

# 3. Typecheck and build production bundle (outputs to dist/)
npm run build

# 4. Build and package a GitHub Release ZIP (outputs to releases/)
npm run release
```

After building, enable **Developer mode** at `chrome://extensions/` and click **Load unpacked** on the generated `dist/` folder.

---

## Technical & Design Documentation

For deep-dives into product decisions, API normalization, i18n, and Canvas rendering, see the `docs/` directory (available in both English and Traditional Chinese):

- **[Product Design Thinking & Taiwan FX Scenarios](./docs/design-thinking.en.md)** — Multi-source rationale, 8-language & neutral base currency design, FX timing insight copy strategy, 3-tier 24-currency catalog, 4 conversion safeguards, and 2×3 fee presets.
- **[System Architecture, Multi-Source Parsing & Caching](./docs/architecture.en.md)** — MV3 Background Service Worker proxy, Bank of Taiwan CSV + `open.er-api.com` merge, Central Bank `USD/XXX` normalization, Chrome `_locales`, and tiered caching.
- **[Frontend State Machine, Native Canvas Chart & Packaging](./docs/ui-and-canvas.en.md)** — Multi-currency reactivity, inline `▲/▼` reordering, multilingual search, thousand-separator formatting, Retina Canvas rendering, 28px insight card math, and zero-dependency ZIP packaging.

---

## Data Sources & Disclaimer

- **Real-Time Bank Rates**: [Bank of Taiwan Exchange Rates](https://rate.bot.com.tw/xrt?Lang=zh-TW) (public CSV endpoint)
- **Extended Reference Rates**: [ExchangeRate-API Open Access](https://open.er-api.com/) (used for `MOP`, `INR`, `NOK`, `DKK` market reference rates)
- **Historical Trends**: [Central Bank of the Republic of China (Taiwan) Statistical Database](https://cpx.cbc.gov.tw/) (`BP01D01` interbank mid-rate daily series)
- Exchange rates, fee estimates, and trend timing insights displayed by this extension are for daily shopping and FX planning reference only and do not constitute financial advice. Actual settlement amounts are determined by your bank or card issuer.
