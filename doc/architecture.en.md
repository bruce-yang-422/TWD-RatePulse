# System Architecture, Multi-Source API Parsing & Caching

> **Language**: [繁體中文](./architecture.md) | **English**

> This document details the Chrome Extension Manifest V3 architecture, Background Service Worker cross-origin proxy, three public financial data sources, quote-direction normalization, 8-language i18n & FX timing insight engine, and tiered caching strategy.

## Overall System Architecture

```mermaid
flowchart TB
  subgraph Browser["Google Chrome (Manifest V3)"]
    subgraph Popup["Popup Window (index.html / App.vue)"]
      Header["Top Bar: Spot/Cash Toggle · Refresh · Settings Shortcut"]
      Badge["FixedTwdBadge.vue\nBenchmark Rate Card (BOT & Reference Labels)"]
      Conv["QuickConverter.vue\nMulti-Currency Converter · ▲▼ Reorder · Fee · ↺ Reset"]
      Trend["TrendSection.vue\nCollapsible Native Canvas Chart (30D–5Y) + Timing Insight Card"]
    end

    subgraph Options["Options Page (options.html / OptionsView.vue)"]
      OptForm["8-Language i18n · Base Currency · 24 Currencies · 2×3 Fees · Chart & Insight Prefs"]
    end

    subgraph Core["Core Services, i18n & Constants (src/)"]
      I18n["i18n/ (messages.ts / index.ts)\n8-Language UI & 24 Localized Currency Names"]
      Insight["locales/trendInsight.ts\n8-Language Timing Insight Engine (Dynamic Base & Target)"]
      Catalog["constants/currencies.ts\n24 Tiered Currencies & Multilingual Search Index"]
      BotSvc["services/botRateService.ts\nBOT CSV + Extended Reference Merge & Cross-Rate Math"]
      CbcSvc["services/cbcTrendService.ts\nCBC JSON Parser & 5-Year Cross-Rate Series"]
      SetSvc["services/settingsService.ts\nPreferences Storage & Live Sync Listener"]
      ExtFetch["services/extensionFetch.ts\nUnified Message Bridge"]
    end

    BG["Background Service Worker\n(src/background.ts)\nAllowlisted Cross-Origin Fetch (credentials: omit)"]

    Storage[("chrome.storage.local\nbotRealtimeCache_v2 (5m)\ncbcHistoryCache_v2 (6h)\ntwdRatePulseSettings")]
  end

  BOT[("Bank of Taiwan Public CSV\nrate.bot.com.tw/xrt/flcsv/0/day")]
  ER[("International Reference API\nopen.er-api.com/v6/latest/USD")]
  CBC[("Central Bank of Taiwan API\ncpx.cbc.gov.tw/.../BP01D01")]

  Popup --> Core
  Options --> SetSvc
  Options --> Catalog
  Options --> I18n
  BotSvc --> Catalog
  Insight --> I18n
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

## Manifest V3 Cross-Origin Proxy (`src/background.ts`)

Bank of Taiwan responds with `Access-Control-Allow-Origin: https://rate.bot.com.tw` and `SameSite=Strict` cookies. Fetching directly from a Popup (`index.html`) can fail CORS checks when permissions are updated or cookies are attached.

To solve this cleanly, all external requests are routed through the **Background Service Worker**:
- `manifest.json` explicitly declares minimal `host_permissions`:
  - `https://rate.bot.com.tw/*`
  - `https://cpx.cbc.gov.tw/*`
  - `https://open.er-api.com/*`
- `src/background.ts` enforces a strict URL prefix allowlist and fetches with `credentials: 'omit'` and `cache: 'no-store'`, returning raw text and the `Content-Disposition` header.
- `src/services/extensionFetch.ts` bridges Popup calls via `chrome.runtime.sendMessage` in Chrome and falls back to standard `fetch()` in local Vite preview.

---

## Track 1: Bank of Taiwan Real-Time Rates & Extended Reference Currencies (`botRateService.ts`)

### 1. Bank of Taiwan CSV Mapping (19 Core Currencies)
- **Endpoint**: `https://rate.bot.com.tw/xrt/flcsv/0/day`
- **Column Indices**:

| Index | Source Header | Field | Description |
| :---: | :--- | :--- | :--- |
| `0` | `幣別` | `code` | ISO 4217 3-letter code (`USD`, `JPY`, `VND`, etc.) |
| `2` | `本行買入 → 現金` | `cashBuy` | Selling foreign banknotes at bank counter for TWD |
| `3` | `本行買入 → 即期` | `spotBuy` | Selling foreign currency in online account for TWD |
| `12` | `本行賣出 → 現金` | `cashSell` | Buying foreign banknotes at bank counter with TWD |
| `13` | `本行賣出 → 即期` | `spotSell` | Buying foreign currency in online account with TWD |

- **Quote Timestamp & Last-Checked Tooltip**: Parsed directly from `Content-Disposition` (`ExchangeRate@YYYYMMDDHHmm.csv`) with fallback to local fetch time. When the quote date is not today (weekends or holidays), the header automatically prefixes the short date (e.g., `10/30 09:25`), and hovering reveals both the Bank of Taiwan quote timestamp and the latest local check time (`fetchedAt`) so users immediately know refreshes succeeded even after market hours.
- **Single-Mode Fallback**: Currencies quoted in only one mode at BOT (`KRW / VND / MYR / PHP / IDR` cash-only; `ZAR / SEK` spot-only) normalize `0` / `-` to `null` and automatically fall back via `resolveEffectiveBankRate()` with `usedFallback: true`.

### 2. Extended Currencies (`MOP / INR / NOK / DKK`) & Flexible Base Currency
- `getBotRealtimeRates()` fetches `https://open.er-api.com/v6/latest/USD` in parallel to cover the 4 built-in currencies not listed by BOT (`MOP`, `INR`, `NOK`, `DKK`), anchored to BOT's USD spot mid-rate `(spotBuy + spotSell) / 2` and tagged `source: 'reference'` so `FixedTwdBadge` displays the **Ref. Mid-Rate** badge.
- If `open.er-api.com` is temporarily unavailable, the 19 core BOT currencies continue working uninterrupted.
- `resolvePairRate()` supports both the default `baseCurrency = 'TWD'` (direct Bank of Taiwan buy/sell quotes) and any user-selected `baseCurrency` (computing cross-rates via `TWD` while preserving directional semantics).

---

## Track 2: Central Bank 5-Year Historical Engine (`cbcTrendService.ts`)

### 1. JSON Structure & Quote-Direction Normalization
- **Endpoint**: `https://cpx.cbc.gov.tw/API/DataAPI/Get?FileName=BP01D01`
- The payload consists of `meta`, `data.structure.Table1` (trimmed header labels), and `data.dataSets` (2D string matrix since 1993, latest trading day at the tail).
- **Direction Normalization**: Parses `USD/XXX` vs `XXX/USD` markers in `Table1`:
  - `USD/EUR`, `USD/GBP`, `USD/AUD` ➔ inverted (`1 / rawValue`)
  - `CAD/USD`, `SGD/USD`, `NTD/USD`, etc. ➔ kept as-is (avoiding false inversion of values `< 2`)
  - Injects `USD: 1`, normalizes `NTD` to `TWD`, and filters out legacy discontinued currencies (DEM/FRF/NLG).

### 2. USD-Anchored Cross-Rate Calculation & 5-Year Retention
$$\text{CrossRate}(A \to B) = \frac{\text{Rate}_{\text{USD} \to B}}{\text{Rate}_{\text{USD} \to A}}$$

Retains the most recent **1,300 trading days (~5 years)** in `cbcHistoryCache_v2` (~230 KB), covering `30D / 90D / 180D / 1Y (260) / 2Y (520) / 5Y (1300)`.

---

## Chrome Native `_locales`, 8-Language i18n & Timing Insight Engine

- **Store & Manifest Localization**: `public/_locales/{zh_TW,en,id,vi,th,ja,ko,zh_CN}/messages.json` powers `__MSG_extName__` and `__MSG_extDescription__` in `manifest.json` (`default_locale: "zh_TW"`).
- **In-App Language Freedom**: `settings.locale` defaults to `'auto'` (detecting `chrome.i18n.getUILanguage()` / `navigator.language`) while allowing users to freely override to any of the 8 supported languages in Settings. Non-Chinese locales preserve **Bank of Taiwan** and **Central Bank (CBC)** names for immediate institutional clarity.
- **8-Language FX Timing Insight Module (`src/locales/trendInsight.ts`)**:
  - Accepts `basePositionPct`, `locale`, `baseCurrency`, and `targetCurrency`, classifying range position into `strong` (`>= 70%`), `neutral` (`31%–69%`), and `weak` (`<= 30%`).
  - Interpolates `{base}`, `{currency}`, and `{code}` into compact badges, buying tips, and import/export hints, automatically falling back to 3-letter ISO codes for long CJK currency names to stay cleanly within `360px`.

---

## Tiered Cache & Live Sync Strategy

| Data Type | Storage Key | TTL | Fallback & Sync Behavior |
| :--- | :--- | :---: | :--- |
| BOT Rates + Extended Reference | `botRealtimeCache_v2` | **5 min** | Falls back to stale cache on network outage with offline tooltip |
| CBC 5-Year History | `cbcHistoryCache_v2` | **6 hours** | Loaded asynchronously without blocking converter UI |
| User Preferences | `twdRatePulseSettings` | **Persistent** | Stored in `chrome.storage.local` (locale, base currency, favorites, fees, default expand, insight card toggle, 2Y/5Y toggles) with `chrome.storage.onChanged` live sync |
