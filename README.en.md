<div align="center">
  <img src="./public/icons/icon.svg" alt="TWD RatePulse Logo" width="84" height="84" />
  <h1>TWD RatePulse (台幣匯率通)</h1>
  <p>
    <a href="./README.md">繁體中文</a> | <strong>English</strong>
  </p>
  <p>
    A multi-source real-time TWD exchange rate Chrome Extension designed for daily spending, cross-border shopping, and long-term FX planning in Taiwan.<br />
    Combines <strong>Bank of Taiwan real-time spot/cash rates</strong>, <strong>24 tiered built-in currencies</strong>, and <strong>up to 5-year Central Bank historical trends</strong> right in your browser toolbar.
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
      <img src="https://img.shields.io/badge/Download%20Latest-twd--rate--pulse--v1.0.0.zip-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Download twd-rate-pulse-v1.0.0.zip" />
    </a>
  </p>
</div>

---

## Key Features

- **Multi-Source Real-Time & Historical Rate Engine**:
  - **19 Core Currencies (Bank of Taiwan)**: Real-time Spot & Cash Buy/Sell rates reflecting actual bank exchange costs, with automatic fallback and clear badges for single-mode currencies (e.g., KRW, VND, IDR cash-only; ZAR, SEK spot-only).
  - **4 Extended Currencies (`MOP`, `INR`, `NOK`, `DKK`)**: Supplemented via `open.er-api.com` international market rates and clearly labeled as **International Reference Rate (`國際參考價`)**.
  - **Up to 5-Year Historical Trends**: Powered by the Central Bank of Taiwan (`BP01D01` interbank mid-rate daily series) to support long-term batch FX planning.
- **24 Built-In Currencies in 3 Tiers with Multilingual Search**:
  - Grouped by Taiwan real-world frequency into **Tier 1 Core (7)**, **Tier 2 Travel & Investment (9)**, and **Tier 3 Extended (8)**, with the top 8 popular currencies immediately visible.
  - Filterable dropdowns support **Traditional Chinese names & aliases**, **English names** (e.g., `Japanese Yen`, `Krone`, `Rupee`), **ISO 4217 codes**, and **currency symbols** (`¥`, `€`, `₹`, `฿`).
- **Tailored for Real-Life Taiwan FX Scenarios**:
  - **Online Banking / FX Policy Batch Buying**: Defaults to Spot Sell rate (`TWD ➔ FX`) paired with a trend range position bar (`Low ──●── High`).
  - **Cash Exchange for Travel**: One-click top toggle between `Spot (Online)` and `Cash (Counter)`.
  - **Cross-Border Online Shopping**: Toggleable overseas card fee estimator with **2×3 Taiwan popular fee presets** (`1.5%` Amazon/Olive Young/Rakuten, `0%` Dual-Currency Card, `3%` Taobao/Platform fee, `4.5%` Taobao + Bank total, `2.5%` PayPal/Gmarket, `5%` Mercari/Proxy buffer) plus custom percentage input.
  - **Price Tag Reverse-Calculation & Buyback Safeguard**: Directly editing a foreign amount in `TWD ➔ FX` still applies the **Bank Sell** rate to estimate true TWD cost; Bank Buy rate is applied only when explicitly swapped via `⇄` to `FX ➔ TWD`. Any edit reveals a one-click **`↺ Reset`** button beside `⇄`.
- **Multi-Currency Sync, Inline Reordering & Scroll-Free Compact UI**:
  - Open the dedicated Options page (`⚙`) to track **1–5 favorite currencies** simultaneously, reorder currencies inline via **`▲ / ▼`** buttons (syncing the benchmark card, trend chart, and `⇄` swap target), toggle default chart expand/collapse, and enable `2Y / 5Y` intervals.
  - Formats `JPY`, `KRW`, `VND`, and `IDR` as whole numbers with thousand separators (e.g., `694,444`), auto-flips the benchmark display to `1 USD = 32.865 TWD` when swapped, and keeps 1–2 currencies with expanded charts below Chrome's `600px` popup ceiling without vertical scrollbars.

---

## Technical Architecture

```mermaid
flowchart LR
  subgraph API["Public Data Sources"]
    BOT["Bank of Taiwan CSV\n(19 Spot/Cash Buy & Sell Rates)"]
    ER["open.er-api.com\n(MOP/INR/NOK/DKK Reference)"]
    CBC["Central Bank of Taiwan API\n(BP01D01 5-Year Daily History)"]
  end

  subgraph Core["Extension Core & Background Layer (TypeScript)"]
    BG["Background Service Worker\n(src/background.ts)\nAllowlisted Cross-Origin Proxy"]
    BotSvc["botRateService.ts\nCSV Parser · 24-Currency Merge · Math"]
    CbcSvc["cbcTrendService.ts\nQuote Normalization · 5Y Cross Series"]
    SetSvc["settingsService.ts\nSettings Storage · Live Sync Listener"]
    Cache[("chrome.storage.local\nBOT 5m / CBC 6h / User Settings")]
  end

  subgraph UI["Vue 3 + Tailwind v4 + Naive UI"]
    Popup["Popup Window (360px)\nBenchmark Card · Converter · Canvas Chart"]
    Options["Options Page (options.html)\n24 Currencies · 2×3 Fees · Chart Prefs"]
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

### Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| Extension Platform | Chrome Extension Manifest V3 | `storage`, scoped `host_permissions`, Background Service Worker, and `options_ui` |
| Build & HMR | Vite 6 + `@crxjs/vite-plugin` | Multi-entry bundling for Popup, Options, and Service Worker with HMR |
| Framework & Types | Vue 3 (`<script setup>`) + TypeScript | Strict type safety integrated with `@types/chrome` |
| Styling & UI | Tailwind CSS v4 + Naive UI (on-demand) | `unplugin-vue-components` auto-imports `NSelect`, `NInputNumber`, `NSwitch`, etc. |
| Charting | Native HTML5 `<canvas>` | Zero external charting dependencies, Retina DPR scaling & hover crosshair |
| Release Packaging | Built-in Node.js `node:zlib` (`scripts/zip-release.js`) | Cross-platform zero-dependency packager outputting `releases/twd-rate-pulse-v{version}.zip` |

### Project Structure

```text
twd_rate_pulse/
├── public/icons/                   # Vector logo (icon.svg) and 16/32/48/128px PNG icons
├── scripts/zip-release.js          # Packs dist/ into releases/twd-rate-pulse-v{version}.zip
├── doc/                            # Design thinking, architecture, and Canvas deep-dives
├── src/
│   ├── background.ts               # MV3 Background Service Worker (allowlisted fetch proxy)
│   ├── constants/currencies.ts     # 24 tiered currencies, symbols & zh/en/ISO search index
│   ├── types/exchange.ts           # TypeScript definitions for rates, history, and settings
│   ├── services/
│   │   ├── extensionFetch.ts       # Service Worker message bridge with dev-mode fallback
│   │   ├── botRateService.ts       # BOT CSV + extended reference merge, 5m cache & formatters
│   │   ├── cbcTrendService.ts      # CBC BP01D01 parser, 6h cache & 5-year cross-rate series
│   │   └── settingsService.ts      # chrome.storage.local settings & onChanged listener
│   ├── components/
│   │   ├── FixedTwdBadge.vue       # Benchmark rate card with swap flip & reference badge
│   │   ├── QuickConverter.vue      # Multi-currency converter, ▲/▼ reorder, fee & ↺ reset
│   │   └── TrendSection.vue        # Collapsible native Canvas trend chart (30D–5Y)
│   ├── App.vue                     # 360px Popup root container & top status bar
│   └── OptionsView.vue             # Dedicated Options page (24 currencies & 2×3 fee presets)
├── index.html                      # Popup entry
├── options.html                    # Options page entry
├── manifest.json                   # Chrome Extension Manifest V3 manifest
└── releases/                       # Release notes templates and local ZIP output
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

For deep-dives into product decisions, API normalization, and Canvas rendering (written in Traditional Chinese), see the `doc/` directory:

- **[Product Design Thinking & Taiwan FX Scenarios](./doc/design-thinking.md)** — Multi-source rationale, 3-tier 24-currency strategy, 4 real-life conversion safeguards, 6 cross-border fee presets, and scroll-free layout.
- **[System Architecture, Multi-Source Parsing & Caching](./doc/architecture.md)** — MV3 Background Service Worker fetch proxy, Bank of Taiwan CSV + `open.er-api.com` merge, Central Bank `USD/XXX` quote-direction normalization, and tiered caching.
- **[Frontend State Machine, Native Canvas Chart & Packaging](./doc/ui-and-canvas.md)** — Multi-currency reactivity, inline `▲/▼` reordering, trilingual search, thousand-separator formatting, Retina Canvas rendering, and zero-dependency ZIP packaging.

---

## Data Sources & Disclaimer

- **Real-Time Bank Rates**: [Bank of Taiwan Exchange Rates](https://rate.bot.com.tw/xrt?Lang=zh-TW) (public CSV endpoint)
- **Extended Reference Rates**: [ExchangeRate-API Open Access](https://open.er-api.com/) (used for `MOP`, `INR`, `NOK`, `DKK` market reference rates)
- **Historical Trends**: [Central Bank of the Republic of China (Taiwan) Statistical Database](https://cpx.cbc.gov.tw/) (`BP01D01` interbank mid-rate daily series)
- Exchange rates and fee estimates displayed by this extension are for daily shopping and FX planning reference only. Actual transaction rates and final billing amounts are determined by your bank or card issuer.
