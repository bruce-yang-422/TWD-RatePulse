# Product Design Thinking & Taiwan FX Scenarios

> **Language**: [繁體中文](./design-thinking.md) | **English**

> This document explains the product positioning, 8-language inclusivity, customizable base currency, FX trend timing insight card, 3-tier 24-currency strategy, conversion safeguards, and UX polish behind **TWD RatePulse (台幣匯率通)**.

## Why a Multi-Source Architecture?

Single-source currency widgets fall short for real-life Taiwan transactions:

| User Need | Mid-Market Only | Bank of Taiwan CSV Only | TWD RatePulse Multi-Source Solution |
| :--- | :--- | :--- | :--- |
| **True exchange cost** | Ignores bank spreads (cash VND/JPY can differ 5%–15%) | Accurate real-time spot & cash buy/sell quotes | **Bank of Taiwan real-time quotes for 19 core currencies** |
| **Extended travel currencies** | Covers MOP, INR, NOK, DKK | Only 19 listed currencies | **Integrates `open.er-api.com` reference rates clearly tagged `Ref. Mid-Rate`** |
| **Long-term batch timing** | Multi-year daily history | Current day only | **Central Bank (CBC) 5-year history clearly labeled as interbank mid-rate** |

---

## 8-Language Inclusivity & Flexible Base Currency

With over 1 million international residents, professionals, and students living and working in Taiwan alongside local residents, the extension supports **8 languages** in two tiers:
- **Tier 1 (Core — 6 languages)**: Traditional Chinese (`zh-TW`), English (`en`), Indonesian (`id`), Vietnamese (`vi`), Thai (`th`), Japanese (`ja`).
- **Tier 2 (Extended — 2 languages)**: Korean (`ko`), Simplified Chinese (`zh-CN`).

### Key Localization Principles
1. **Not Locked to Browser Language**: Automatically detects browser locale by default (`Auto`), while allowing users to switch freely to any of the 8 languages in the Options page at any time.
2. **Neutral Terminology & Customizable Base Currency**: Defaults to **New Taiwan Dollar (`TWD`)** as the primary **Base Currency** for daily life in Taiwan, while allowing users to switch `baseCurrency` to any of the 24 currencies in Settings. All UI copy and documentation use neutral financial terms (`Base Currency` / `Target Currency`) suitable for every user background.
3. **Non-Intrusive Suggested Target Currency**: Switching to a language optionally surfaces a gentle one-click suggestion banner to prioritize a commonly paired currency (e.g., `IDR`, `VND`, `THB`, `JPY`, `KRW`, `USD / PHP`) without ever overwriting existing favorites automatically.
4. **Recognizable Institution Names**: Preserves **Bank of Taiwan** and **Central Bank (CBC)** in non-Chinese locales so international residents in Taiwan can immediately map quotes to real local institutions.

---

## UX Craft Behind the FX Trend Timing Insight Card

Even with a clean trend line, users often hesitate over whether a low point means "cheap to buy" or "expensive to buy." Beneath the Canvas chart sits a compact `28px` single-line insight card built on four deliberate UX choices:

1. **Always Anchored to `1 [Base Currency] ➔ [Target Currency]`**: Even when the user clicks `⇄` to reverse the chart direction, the insight card still evaluates the Base Currency's relative strength so interpretations never flip unexpectedly:
   - **`>= 70%` (Strong — warm rose)**: Base currency is near its interval high; buying the target currency is cheaper and favors imports.
   - **`31%–69%` (Range-Bound — neutral slate)**: Fair mid-range level suited for gradual FX buying and balanced trade.
   - **`<= 30%` (Weak — soft emerald)**: Base currency is near its interval low; buying the target currency is pricier and favors exports.
2. **Dynamic Timeframe Prefix**: Mirrors the user's active chart interval (`30D / 90D / 180D / 1Y / 2Y / 5Y`) right inside the badge—such as **`[ 30D · TWD Weak ]`** or **`[ 1Y · TWD Strong ]`**—serving both short-term shopping and long-term FX savings simultaneously.
3. **Dynamic Target Currency Label (No Ambiguous "Overseas" Wording)**: Across 8 languages and diverse user backgrounds, "abroad/overseas" is ambiguous and overly shopping-centric. Injecting the active target currency directly (e.g., **`Pricier to buy JPY · Good for exports`**, **`買日圓變貴 · 有利出口`**) is shorter, clearer, and covers cash exchange, FX deposits, policies, shopping, and remittances equally well.
4. **Toggleable & Scroll-Free**: Trimming Canvas height to `88px` and tightening row spacing makes room for the `28px` card so 1–2 expanded currencies (including the card and CBC caption) sit comfortably around `567px` (below Chrome's `600px` popup ceiling), paired with a dedicated Settings toggle (`Show trend timing insight card`).

---

## 3-Tier 24 Built-In Currencies & Multilingual Search

| Tier | Currencies (24 Total) | Typical Usage |
| :--- | :--- | :--- |
| **Tier 1: Core (7)** | `TWD (NT$)`, `USD ($)`, `JPY (¥)`, `KRW (₩)`, `CNY (¥)`, `HKD (HK$)`, `EUR (€)` | Daily baseline, USD deposits/ETFs/policies, Japan/Korea/Europe travel & shopping |
| **Tier 2: Travel & Investment (9)** | `THB (฿)`, `SGD (S$)`, `VND (₫)`, `GBP (£)`, `AUD (A$)`, `CAD (C$)`, `MYR (RM)`, `PHP (₱)`, `IDR (Rp)` | Southeast Asia travel & remittances, study abroad, high-yield FX |
| **Tier 3: Extended (8)** | `CHF`, `NZD (NZ$)`, `MOP (MOP$)`, `INR (₹)`, `SEK (kr)`, `NOK (kr)`, `DKK (kr)`, `ZAR (R)` | Macau/Nordic/Swiss travel, India business, hedging |

Search matches **all 8 localized names**, Traditional/Simplified Chinese aliases, English names, ISO 4217 codes, and currency symbols (`¥`, `€`, `₹`, `฿`).

---

## Four Core Life Scenarios & Safeguards

1. **Online Banking Batch FX / Foreign Currency Policies**: Default `Spot` mode + `Base ➔ Target` applies **Spot Sell**, paired with `30D–5Y` CBC trend charts, a range position bar, and the timing insight card.
2. **Cash Exchange for Travel**: One-click switch to `Cash` mode (**Cash Sell**), with automatic fallback notices for cash-only or spot-only currencies.
3. **Cross-Border Online Shopping**: Toggleable overseas fee calculator with **2×3 wide preset cards** (`1.5%` Amazon/Olive Young/Rakuten, `0%` Dual-Currency Card, `3%` Taobao/Platform fee, `4.5%` Taobao + Bank total, `2.5%` PayPal/Gmarket, `5%` Mercari/Proxy buffer) plus custom `0.1%`-step input.
4. **Price-Tag Cost Reverse-Calculation Safeguard**: Editing a target price directly under `Base ➔ Target` keeps applying **Bank Sell** to avoid underestimating real cost; **Bank Buy** is applied only when explicitly swapped via `⇄` to `Target ➔ Base`.

---

## UX Craft Details

- **Benchmark Card Auto-Flip**: Displays `1 TWD = 4.7824 JPY` in `Base ➔ Target` and flips to `1 USD = 32.865 TWD` when swapped to `Target ➔ Base`.
- **Whole-Number Formatting for Large Denominations**: Rounds `JPY`, `KRW`, `VND`, and `IDR` to integers with thousand separators (`694,444`); keeps 2 decimal places for other currencies.
- **Multi-Currency `▲ / ▼` Reordering & `↺ Reset`**: Track 1–5 target currencies simultaneously, promote any row via `▲ / ▼` to drive the benchmark card, trend chart, and `⇄` swap target, and reset to defaults in one click via `↺`.
- **Scroll-Free Compact Height**: Carefully budgeted `360px` layout keeps 1–2 currencies with expanded charts, the `28px` timing insight card, and source caption around `567px`—comfortably under Chrome's `600px` popup ceiling without vertical scrollbars.
- **Transparent Quote vs. Check Timestamps**: The top bar displays Bank of Taiwan's actual last quote time—prefixing a short date (e.g., `10/30 09:25`) on non-trading days—while the hover tooltip also shows the latest local check time (`Checked HH:mm`) so users immediately know refreshes succeeded even when the bank is closed.
