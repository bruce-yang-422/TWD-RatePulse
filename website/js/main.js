/* ==========================================================================
   台幣匯率通｜TWD RatePulse — Interactive GitHub Pages Logic
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Page Bilingual Dictionary (zh-TW / en)
     ------------------------------------------------------------------------ */
  const PAGE_I18N = {
    'zh-TW': {
      navFeatures: '核心特色',
      navI18n: '8 語系解讀',
      navFees: '手續費快選',
      navInstall: '安裝方式',
      navFaq: '常見問題',
      navDownload: '下載 v1.0.0',
      heroBadge: 'Chrome Extension · Manifest V3 · v1.0.0 正式版',
      heroTitlePre: '點開瀏覽器工具列，',
      heroTitleAccent: '一秒掌握真實台幣匯率',
      heroDesc:
        '結合台灣銀行盤中即期／現金牌告、24 種三級貨幣、中央銀行最長 5 年歷史走勢與 8 國語系動態時機解讀卡片。專為台灣日常消費、海外網購、跨境匯款與長期分批換匯打造。',
      heroBtnDownload: '免費下載 v1.0.0 (.zip)',
      heroBtnInstall: '4 步驟安裝教學',
      heroBtnGithub: '前往 GitHub',
      pillBot: '台灣銀行即時牌告',
      pillCbc: '中央銀行 5 年走勢',
      pillI18n: '8 國多語系介面',
      pillPrivacy: '零廣告 · 無追蹤',
      demoHint: '✨ 即時互動預覽 — 試著輸入金額、切換 ⇄ 或點選 30日 / 1年 走勢',
      featEyebrow: 'KEY FEATURES',
      featTitle: '為台灣真實換匯場景而生的六大設計',
      featSub: '不只顯示中間價，更貼近網銀換匯、臨櫃現鈔、海外刷卡與跨境匯款的實際成本',
      f1Title: '多源即時＋5 年歷史引擎',
      f1Desc:
        '19 種核心外幣串接台灣銀行即期／現金買賣價，MOP/INR/NOK/DKK 補齊國際參考價，走勢圖採用中央銀行 BP01D01 近 5 年日資料。',
      f2Title: '走勢圖動態時機解讀小卡片',
      f2Desc:
        '固定依「1 基準貨幣 兌 目標貨幣」區間位置判定偏強／震盪／偏弱，自動帶入週期前綴與目標幣別名稱（如「30日 · 台幣偏弱 買日圓變貴 · 有利出口」）。',
      f3Title: '8 國多語系與可自訂基準貨幣',
      f3Desc:
        '支援繁中、英、印、越、泰、日、韓、簡中與 Chrome 原生 _locales；基準貨幣預設 TWD 並可自由更換，非中文介面皆保留 Bank of Taiwan / CBC 辨識。',
      f4Title: '四大生活場景與看標價防呆',
      f4Desc:
        'TWD ➔ 外幣直接修改外幣金額仍以「銀行賣出價」反推成本，避免低估開銷；唯有點選 ⇄ 切回售模式才套用買入價，並附 ↺ 一鍵回復。',
      f5Title: '24 種三級貨幣與多幣別同步',
      f5Desc:
        '後台可自訂 1～5 種關注目標貨幣，前端支援 ▲ / ▼ 即時調整順位、8 語系關鍵字搜尋，以及 JPY/KRW/VND/IDR 整數千分位格式化。',
      f6Title: '零依賴 Canvas 與無卷軸精簡介面',
      f6Desc:
        '原生 Retina HTML5 Canvas 繪圖搭配紅漲綠跌視覺語意，嚴格控管 360px 高度讓 1～2 貨幣展開走勢圖穩低於 Chrome 600px 上限無卷軸。',
      i18nEyebrow: '8-LANGUAGE FX INSIGHTS',
      i18nTitle: '8 國語系動態「匯率時機解讀」即時預覽',
      i18nSub: '點選下方語系，立即查看「偏強／區間震盪／偏弱」三種狀態如何動態帶入目標幣別（以 JPY 為例）',
      stateStrongMeta: '相對高點 · >= 70%',
      stateNeutralMeta: '區間中段 · 31% ~ 69%',
      stateWeakMeta: '相對低點 · <= 30%',
      stateStrongNote: '基準貨幣偏強：買入目標貨幣成本較低，適合換匯、定存或進口採購。',
      stateNeutralNote: '匯率平穩震盪：可依實際需求分批小額換匯，進出口成本均衡。',
      stateWeakNote: '基準貨幣偏弱：買入目標貨幣成本較高，有利出口收匯換回基準幣。',
      feeEyebrow: 'CROSS-BORDER SHOPPING',
      feeTitle: '後台 2×3 台灣熱門海外手續費快選',
      feeSub: '針對台灣民眾最常使用的跨境網購與代購場景內建 6 組常用費率，亦可自由輸入 0%～20%',
      fee1Title: '一般海外刷卡',
      fee1Desc: 'Amazon / Olive Young / 樂天 / 日韓官網標準海外交易費',
      fee2Title: '免手續費 / 雙幣卡',
      fee2Desc: '雙幣信用卡直接扣外幣，或高回饋卡別抵銷海外手續費',
      fee3Title: '淘寶 / 跨境平台費',
      fee3Desc: '淘寶刷卡平台手續費或日韓跨境平台基本服務費',
      fee4Title: '淘寶＋銀行總計',
      fee4Desc: '淘寶平台 3% 加上銀行海外刷卡 1.5% 完整總成本試算',
      fee5Title: 'PayPal 跨境結帳',
      fee5Desc: 'Gmarket / 歐美網站使用 PayPal 或跨境金流轉換參考',
      fee6Title: '代購 / 匯差緩衝',
      fee6Desc: 'Mercari 煤爐代購或韓國代購預留匯差與手續費緩衝',
      archEyebrow: 'TRANSPARENT ARCHITECTURE',
      archTitle: '三大公開金融資料源 × MV3 隱私優先架構',
      archSub: '所有外部請求均經由 Manifest V3 Background Service Worker 白名單抓取並快取於本機，無任何中繼伺服器或追蹤腳本',
      stat1Label: '三級內建貨幣',
      stat2Label: '在地化支援語系',
      stat3Label: '央行歷史營業日走勢',
      stat4Label: '廣告與使用者追蹤',
      installEyebrow: 'QUICK INSTALL',
      installTitle: '4 步驟立即安裝使用（免開發環境）',
      installSub: '支援 Google Chrome、Microsoft Edge、Brave、Arc 等所有 Chromium 核心瀏覽器',
      step1Title: '下載 v1.0.0 壓縮檔',
      step1Desc: '點擊下方按鈕由 GitHub Releases 下載最新 twd-rate-pulse-v1.0.0.zip。',
      step2Title: '解壓縮至固定資料夾',
      step2Desc: '將 ZIP 解壓至本機固定位置（確認資料夾根目錄內直接包含 manifest.json）。',
      step3Title: '載入未封裝項目',
      step3Desc: '前往 chrome://extensions/ 開啟右上角「開發人員模式」，點擊「載入未封裝項目」選擇該資料夾。',
      step4Title: '釘選至瀏覽器工具列',
      step4Desc: '點擊網址列右側拼圖圖示將「台幣匯率通」釘選（Pin），點右上角 ⚙ 即可自由設定語系與幣別。',
      installBtn: '立即下載 twd-rate-pulse-v1.0.0.zip',
      installReleaseLink: '查看 GitHub Release v1.0.0 完整發行說明 →',
      faqEyebrow: 'FAQ',
      faqTitle: '常見問題',
      faq1Q: '為什麼晚上或週末時，右上角的台銀時間停在 09:25 或顯示日期（如 10/30 09:25）？',
      faq1A:
        '右上角誠實顯示的是「台灣銀行最後一次實際掛牌時間」（來自 CSV 標頭）。台銀僅於營業日盤中更新牌告，夜間與週末假日休市時不會換盤；當牌告非今日時系統會自動加上簡短日期，滑鼠移至時間上方即可看到「上次檢查時間」，確認剛剛有成功連線更新。',
      faq2Q: '如果我平常習慣以美元、日圓或其他貨幣計價，可以更改基準貨幣嗎？',
      faq2A:
        '可以！點擊彈窗右上角 ⚙ 進入後台設定頁，在「基準貨幣」欄位即可自由切換為 24 種內建貨幣的任一種（預設為新臺幣 TWD），走勢圖與匯率時機解讀小卡片也會自動同步以你設定的基準貨幣計算。',
      faq3Q: '擴充功能會收集我的瀏覽紀錄或換算資料嗎？',
      faq3A:
        '完全不會。本專案採 Manifest V3 最小權限原則，僅宣告 storage 與三個公開金融資料源網址（台灣銀行、中央銀行、open.er-api.com），不存取任何網頁內容，所有偏好設定與快取皆僅存在你電腦的 chrome.storage.local 中。',
      faq4Q: '支援 Edge、Brave 或 Arc 瀏覽器嗎？',
      faq4A:
        '完全支援！只要是 Chromium 核心瀏覽器（Chrome、Edge、Brave、Arc、Vivaldi 等），皆可透過擴充功能管理頁面的「開發人員模式 → 載入未封裝項目」直接安裝使用。',
      footerDesc: '專為台灣日常消費、海外網購、跨境匯款與長期分批換匯打造的多源即時匯率 Chrome 擴充功能。',
      footerRepo: 'GitHub 原始碼',
      footerRelease: 'v1.0.0 下載',
      footerDocsZh: '技術文件 (繁中)',
      footerDocsEn: 'Docs (English)',
      footerDisclaimer:
        '資料來源：台灣銀行公開牌告 CSV、ExchangeRate-API Open Access（MOP/INR/NOK/DKK 參考價）、中華民國中央銀行統計資料庫 BP01D01。本工具顯示之匯率、手續費試算與走勢時機解讀僅供日常規劃參考，不構成任何投資建議，實際成交金額請以各銀行及發卡機構結算為準。',
    },
    en: {
      navFeatures: 'Features',
      navI18n: '8-Lang Insights',
      navFees: 'Fee Presets',
      navInstall: 'Install',
      navFaq: 'FAQ',
      navDownload: 'Download v1.0.0',
      heroBadge: 'Chrome Extension · Manifest V3 · v1.0.0 Stable',
      heroTitlePre: 'Real-Time TWD Rates,',
      heroTitleAccent: 'One Click in Your Toolbar',
      heroDesc:
        'Combines Bank of Taiwan real-time spot & cash quotes, 24 tiered currencies, up to 5-year Central Bank historical charts, and an 8-language dynamic FX timing insight card—built for daily spending, shopping, remittances, and FX planning in Taiwan.',
      heroBtnDownload: 'Download v1.0.0 (.zip)',
      heroBtnInstall: '4-Step Install Guide',
      heroBtnGithub: 'View on GitHub',
      pillBot: 'Bank of Taiwan Quotes',
      pillCbc: '5-Year CBC Trends',
      pillI18n: '8 Languages Built-In',
      pillPrivacy: 'Zero Ads · No Tracking',
      demoHint: '✨ Live Interactive Demo — Try typing an amount, clicking ⇄, or switching 30D / 1Y',
      featEyebrow: 'KEY FEATURES',
      featTitle: 'Six Thoughtful Pillars Built for Real-World Taiwan FX',
      featSub: 'Goes beyond mid-market rates to reflect actual online banking, cash counter, card fee, and remittance costs',
      f1Title: 'Multi-Source Real-Time + 5-Year History',
      f1Desc:
        'Bank of Taiwan spot/cash quotes for 19 core currencies, open.er-api.com reference rates for MOP/INR/NOK/DKK, and 5-year Central Bank BP01D01 daily trends.',
      f2Title: 'Dynamic FX Timing Insight Card',
      f2Desc:
        'Always evaluates 1 [Base] ➔ [Target] range position (Strong / Range-Bound / Weak) with dynamic timeframe prefix and currency name (e.g., "30D · TWD Weak · Pricier to buy JPY").',
      f3Title: '8-Language i18n & Custom Base Currency',
      f3Desc:
        'Supports zh-TW, en, id, vi, th, ja, ko, and zh-CN plus Chrome _locales. Defaults to TWD and lets you freely switch base currency while keeping Bank of Taiwan & CBC labels clear.',
      f4Title: 'Scenario-Aware Conversion Safeguards',
      f4Desc:
        'Editing a foreign price tag under Base ➔ Target still uses Bank Sell rate so you never underestimate cost; Bank Buy applies only when explicitly swapped via ⇄, with one-click ↺ reset.',
      f5Title: '24 Tiered Currencies & Multi-Currency Sync',
      f5Desc:
        'Track 1–5 target currencies simultaneously, reorder inline via ▲ / ▼, filter in 8 languages or symbols, and format JPY/KRW/VND/IDR as clean whole numbers with commas.',
      f6Title: 'Zero-Dependency Retina Canvas & Compact UI',
      f6Desc:
        'Native HTML5 Canvas chart with Taiwan red-up/green-down palette and hover crosshair, carefully budgeted under Chrome’s 600px popup cap for scroll-free clarity.',
      i18nEyebrow: '8-LANGUAGE FX INSIGHTS',
      i18nTitle: 'Live 8-Language FX Timing Insight Preview',
      i18nSub: 'Select any language below to see how Strong, Range-Bound, and Weak insights dynamically inject the target currency (JPY example)',
      stateStrongMeta: 'Rel. High · >= 70%',
      stateNeutralMeta: 'Mid Range · 31% ~ 69%',
      stateWeakMeta: 'Rel. Low · <= 30%',
      stateStrongNote: 'Strong base currency: Cheaper to buy target currency and favorable for imports.',
      stateNeutralNote: 'Range-bound rate: Balanced level suited for gradual FX buying & normal schedules.',
      stateWeakNote: 'Weak base currency: Pricier to buy target currency; favorable for exporters converting FX back.',
      feeEyebrow: 'CROSS-BORDER SHOPPING',
      feeTitle: '2×3 Popular Cross-Border Card Fee Presets',
      feeSub: 'Built-in presets for Taiwan’s most common international shopping & proxy checkout scenarios, plus custom 0%–20% input',
      fee1Title: 'Standard Overseas Card',
      fee1Desc: 'Typical 1.5% international card fee for Amazon, Olive Young, Rakuten & overseas stores',
      fee2Title: 'No Fee / Dual-Currency',
      fee2Desc: 'Dual-currency card direct FX billing or cashback offsetting foreign transaction fees',
      fee3Title: 'Taobao / Platform Fee',
      fee3Desc: 'Taobao card checkout platform surcharge or cross-border shopping service fee',
      fee4Title: 'Taobao + Bank Total',
      fee4Desc: 'Combined 3% platform surcharge plus 1.5% overseas bank transaction fee',
      fee5Title: 'PayPal Cross-Border',
      fee5Desc: 'Reference buffer for Gmarket or Western online stores via PayPal FX checkout',
      fee6Title: 'Proxy / Spread Buffer',
      fee6Desc: 'Extra buffer for Mercari Japan or Korean proxy buying & rate spread',
      archEyebrow: 'TRANSPARENT ARCHITECTURE',
      archTitle: 'Three Public Data Sources × Privacy-First MV3 Design',
      archSub: 'All API calls route through an allowlisted Manifest V3 Background Service Worker with local caching—zero backend servers, zero tracking',
      stat1Label: 'Tiered Built-In Currencies',
      stat2Label: 'Localized Languages',
      stat3Label: 'CBC Historical Trading Days',
      stat4Label: 'Ads & User Tracking',
      installEyebrow: 'QUICK INSTALL',
      installTitle: 'Ready in 4 Simple Steps (No Dev Setup)',
      installSub: 'Works on Google Chrome, Microsoft Edge, Brave, Arc, and all Chromium-based browsers',
      step1Title: 'Download v1.0.0 Archive',
      step1Desc: 'Click the button below to download twd-rate-pulse-v1.0.0.zip from GitHub Releases.',
      step2Title: 'Extract to a Permanent Folder',
      step2Desc: 'Unzip into a permanent local directory (verify manifest.json sits directly at the folder root).',
      step3Title: 'Load Unpacked Extension',
      step3Desc: 'Open chrome://extensions/, enable Developer mode in the top-right corner, and click Load unpacked.',
      step4Title: 'Pin to Your Toolbar',
      step4Desc: 'Pin TWD RatePulse from the extensions puzzle menu and click ⚙ anytime to customize language & currencies.',
      installBtn: 'Download twd-rate-pulse-v1.0.0.zip',
      installReleaseLink: 'Read full v1.0.0 release notes on GitHub →',
      faqEyebrow: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Why does the top-right timestamp stay at 09:25 or show a date like 10/30 09:25 after hours?',
      faq1A:
        'It honestly reflects Bank of Taiwan’s actual latest quote timestamp parsed from their CSV header. Because the bank only updates quotes during weekday trading hours, after-hours and weekend checks still return the last market quote. Non-today quotes automatically display a short date prefix, and hovering shows the exact "Checked HH:mm" time so you know the refresh succeeded.',
      faq2Q: 'Can I change the default base currency from TWD to USD, JPY, or another currency?',
      faq2A:
        'Yes! Click ⚙ in the top-right of the popup to open Options and choose any of the 24 built-in currencies as your Base Currency (defaults to TWD). Both the converter and the FX timing insight card automatically recalculate around your chosen base currency.',
      faq3Q: 'Does this extension collect browsing history or conversion data?',
      faq3A:
        'Never. Built under Manifest V3 least-privilege principles, it requests only local storage and three public financial data domains (Bank of Taiwan, Central Bank of Taiwan, open.er-api.com). It never reads web pages and stores all preferences strictly inside chrome.storage.local.',
      faq4Q: 'Does it work on Edge, Brave, or Arc?',
      faq4A:
        'Yes! Any Chromium-based browser (Chrome, Edge, Brave, Arc, Vivaldi) supports loading the unpacked folder directly via Developer mode.',
      footerDesc: 'Multi-source real-time exchange rate Chrome Extension for daily spending, shopping, remittances, and FX planning in Taiwan.',
      footerRepo: 'GitHub Repository',
      footerRelease: 'v1.0.0 Release',
      footerDocsZh: 'Docs (繁中)',
      footerDocsEn: 'Technical Docs',
      footerDisclaimer:
        'Data Sources: Bank of Taiwan public exchange rate CSV, ExchangeRate-API Open Access (MOP/INR/NOK/DKK reference rates), and Central Bank of Taiwan BP01D01. Displayed quotes, fee estimates, and trend timing insights are for informational reference only and do not constitute financial advice.',
    },
  };

  /* ------------------------------------------------------------------------
     2. 8-Language FX Timing Insight Showcase Data (Synced with trendInsight.ts)
     ------------------------------------------------------------------------ */
  const INSIGHT_LOCALES = [
    {
      code: 'zh-TW',
      label: '繁體中文',
      strong: { badge: '1年 · 台幣偏強', tip: '買日圓較便宜 · 有利進口' },
      neutral: { badge: '90日 · 區間震盪', tip: '換匯價格持平 · 進出口均衡' },
      weak: { badge: '30日 · 台幣偏弱', tip: '買日圓變貴 · 有利出口' },
    },
    {
      code: 'en',
      label: 'English',
      strong: { badge: '1Y · TWD Strong', tip: 'Cheaper to buy JPY · Good for imports' },
      neutral: { badge: '90D · Range-Bound', tip: 'Neutral JPY rate · Balanced trade' },
      weak: { badge: '30D · TWD Weak', tip: 'Pricier to buy JPY · Good for exports' },
    },
    {
      code: 'id',
      label: 'Bahasa Indonesia',
      strong: { badge: '1T · TWD Kuat', tip: 'Beli JPY lebih murah · Baik untuk impor' },
      neutral: { badge: '90H · Stabil', tip: 'Kurs JPY stabil · Seimbang' },
      weak: { badge: '30H · TWD Lemah', tip: 'Beli JPY lebih mahal · Baik untuk ekspor' },
    },
    {
      code: 'vi',
      label: 'Tiếng Việt',
      strong: { badge: '1N · TWD Mạnh', tip: 'Mua JPY rẻ hơn · Lợi thế nhập khẩu' },
      neutral: { badge: '90N · Ổn định', tip: 'Tỷ giá JPY ổn định · Cân bằng' },
      weak: { badge: '30N · TWD Yếu', tip: 'Mua JPY đắt hơn · Lợi thế xuất khẩu' },
    },
    {
      code: 'th',
      label: 'ภาษาไทย',
      strong: { badge: '1ป · TWD แข็ง', tip: 'ซื้อ JPY ถูกลง · ดีต่อการนำเข้า' },
      neutral: { badge: '90ว · ทรงตัว', tip: 'เรท JPY ทรงตัว · สมดุล' },
      weak: { badge: '30ว · TWD อ่อน', tip: 'ซื้อ JPY แพงขึ้น · ดีต่อการส่งออก' },
    },
    {
      code: 'ja',
      label: '日本語',
      strong: { badge: '1年 · TWD高', tip: '日本円買いがお得 · 輸入に有利' },
      neutral: { badge: '90日 · レンジ推移', tip: '日本円相場は横ばい · 均衡' },
      weak: { badge: '30日 · TWD安', tip: '日本円買いが割高 · 輸出に有利' },
    },
    {
      code: 'ko',
      label: '한국어',
      strong: { badge: '1년 · TWD 강세', tip: 'JPY 매수 유리 · 수입 유리' },
      neutral: { badge: '90일 · 박스권 횡보', tip: 'JPY 환율 안정 · 균형' },
      weak: { badge: '30일 · TWD 약세', tip: 'JPY 매수 부담 · 수출 유리' },
    },
    {
      code: 'zh-CN',
      label: '简体中文',
      strong: { badge: '1年 · 台币偏强', tip: '买日元较便宜 · 有利进口' },
      neutral: { badge: '90天 · 区间震荡', tip: '换汇价格持平 · 进出口均衡' },
      weak: { badge: '30天 · 台币偏弱', tip: '买日元变贵 · 有利出口' },
    },
  ];

  /* ------------------------------------------------------------------------
     3. Interactive Popup Simulator Data & State
     ------------------------------------------------------------------------ */
  const SIM_CURRENCIES = {
    JPY: {
      zh: '日圓',
      en: 'Japanese Yen',
      int: true,
      spotSell: 0.2091,
      spotBuy: 0.2051,
      cashSell: 0.2108,
      cashBuy: 0.198,
      series: {
        '30': [4.892, 4.885, 4.918, 4.948, 4.962, 4.955, 4.978, 4.961, 4.936, 4.952, 4.941, 4.915, 4.892, 4.876, 4.859, 4.864, 4.841, 4.852],
        '90': [4.76, 4.79, 4.84, 4.88, 4.93, 4.97, 4.95, 4.91, 4.87, 4.82, 4.85, 4.9, 4.94, 4.91, 4.88, 4.86, 4.852],
        '1Y': [4.46, 4.51, 4.58, 4.62, 4.55, 4.68, 4.75, 4.82, 4.79, 4.86, 4.91, 4.88, 4.94, 4.89, 4.852],
        '5Y': [3.62, 3.81, 4.05, 4.22, 4.48, 4.39, 4.65, 4.78, 4.96, 4.84, 4.92, 4.852],
      },
    },
    USD: {
      zh: '美元',
      en: 'US Dollar',
      int: false,
      spotSell: 32.515,
      spotBuy: 32.415,
      cashSell: 32.785,
      cashBuy: 32.115,
      series: {
        '30': [0.0312, 0.0311, 0.0313, 0.0314, 0.0312, 0.031, 0.0309, 0.0311, 0.0308, 0.0307, 0.0309, 0.03075],
        '90': [0.0304, 0.0307, 0.031, 0.0314, 0.0316, 0.0312, 0.0309, 0.0311, 0.0308, 0.03075],
        '1Y': [0.0319, 0.0316, 0.0312, 0.0309, 0.0306, 0.0304, 0.0307, 0.031, 0.0308, 0.03075],
        '5Y': [0.0358, 0.0352, 0.0334, 0.0318, 0.0312, 0.0309, 0.0305, 0.03075],
      },
    },
    KRW: {
      zh: '韓元',
      en: 'Korean Won',
      int: true,
      spotSell: 0.0241,
      spotBuy: 0.0222,
      cashSell: 0.0241,
      cashBuy: 0.0222,
      series: {
        '30': [42.1, 42.3, 42.6, 42.5, 42.8, 42.9, 43.1, 42.9, 43.2, 43.4, 43.3, 43.5],
        '90': [41.4, 41.8, 42.2, 42.5, 42.1, 42.6, 43.0, 43.2, 43.5],
        '1Y': [40.2, 40.9, 41.5, 42.0, 41.8, 42.4, 42.9, 43.3, 43.5],
        '5Y': [39.1, 40.4, 41.8, 42.2, 41.9, 42.8, 43.5],
      },
    },
    IDR: {
      zh: '印尼盾',
      en: 'Indonesian Rupiah',
      int: true,
      spotSell: 0.00228,
      spotBuy: 0.00178,
      cashSell: 0.00228,
      cashBuy: 0.00178,
      series: {
        '30': [491, 493, 496, 494, 498, 501, 499, 503, 502, 505, 504],
        '90': [484, 488, 492, 495, 499, 496, 501, 504],
        '1Y': [476, 482, 489, 494, 498, 502, 504],
        '5Y': [468, 479, 488, 493, 499, 504],
      },
    },
    VND: {
      zh: '越南盾',
      en: 'Vietnamese Dong',
      int: true,
      spotSell: 0.00141,
      spotBuy: 0.00105,
      cashSell: 0.00141,
      cashBuy: 0.00105,
      series: {
        '30': [786, 789, 792, 795, 791, 793, 790, 788, 791, 792],
        '90': [776, 781, 786, 790, 795, 792, 789, 792],
        '1Y': [762, 770, 779, 785, 791, 795, 792],
        '5Y': [740, 755, 769, 782, 788, 792],
      },
    },
  };

  let pageLang = 'zh-TW';
  const simState = {
    mode: 'spot', // 'spot' | 'cash'
    isBuyingForeign: true,
    targetCode: 'JPY',
    twdAmount: 1000,
    includeFee: false,
    rangeKey: '30',
    hoverIndex: null,
  };

  function formatRate(val) {
    if (!Number.isFinite(val)) return '—';
    if (val >= 100) return val.toFixed(2);
    if (val >= 10) return val.toFixed(3);
    return val.toFixed(4);
  }

  function formatAmount(val, isInt) {
    if (!Number.isFinite(val)) return '';
    if (isInt) return Math.round(val).toLocaleString('en-US');
    return Number(val.toFixed(2)).toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  function parseNumeric(raw) {
    const cleaned = String(raw || '').replace(/,/g, '').trim();
    if (!cleaned) return null;
    const num = Number(cleaned);
    return Number.isFinite(num) && num >= 0 ? num : null;
  }

  function getActiveRate() {
    const cur = SIM_CURRENCIES[simState.targetCode];
    if (simState.isBuyingForeign) {
      return simState.mode === 'spot' ? cur.spotSell : cur.cashSell;
    }
    return simState.mode === 'spot' ? cur.spotBuy : cur.cashBuy;
  }

  function getRangeLabel(key) {
    if (pageLang === 'en') {
      return key === '30' ? '30D' : key === '90' ? '90D' : key;
    }
    if (key === '30') return '30日';
    if (key === '90') return '90日';
    if (key === '1Y') return '1年';
    return '5年';
  }

  function getSeriesStats(points) {
    let min = Infinity;
    let max = -Infinity;
    for (let i = 0; i < points.length; i++) {
      if (points[i] < min) min = points[i];
      if (points[i] > max) max = points[i];
    }
    const first = points[0];
    const last = points[points.length - 1];
    const changePct = first > 0 ? ((last - first) / first) * 100 : 0;
    const posPct = max > min ? Math.max(0, Math.min(100, Math.round(((last - min) / (max - min)) * 100))) : 50;
    return { min, max, first, last, changePct, posPct, isUp: last >= first };
  }

  function getSimInsight(posPct, code) {
    const cur = SIM_CURRENCIES[code];
    const rangeLbl = getRangeLabel(simState.rangeKey);
    const state = posPct >= 70 ? 'strong' : posPct <= 30 ? 'weak' : 'neutral';

    if (pageLang === 'en') {
      if (state === 'strong') {
        return { state, badge: rangeLbl + ' · TWD Strong', text: 'Cheaper to buy ' + code + ' · Good for imports' };
      }
      if (state === 'weak') {
        return { state, badge: rangeLbl + ' · TWD Weak', text: 'Pricier to buy ' + code + ' · Good for exports' };
      }
      return { state, badge: rangeLbl + ' · Range-Bound', text: 'Neutral ' + code + ' rate · Balanced trade' };
    }

    if (state === 'strong') {
      return { state, badge: rangeLbl + ' · 台幣偏強', text: '買' + cur.zh + '較便宜 · 有利進口' };
    }
    if (state === 'weak') {
      return { state, badge: rangeLbl + ' · 台幣偏弱', text: '買' + cur.zh + '變貴 · 有利出口' };
    }
    return { state, badge: rangeLbl + ' · 區間震盪', text: '換匯價格持平 · 進出口均衡' };
  }

  /* ------------------------------------------------------------------------
     4. Render Interactive Simulator UI & Retina Canvas
     ------------------------------------------------------------------------ */
  function renderSimulator(sourceField) {
    const cur = SIM_CURRENCIES[simState.targetCode];
    const rate = getActiveRate(); // TWD per 1 foreign
    const targetPerTwd = 1 / rate;
    const feeRate = simState.isBuyingForeign && simState.includeFee ? 0.015 : 0;

    // Header labels
    const brandNameEl = document.getElementById('simBrandName');
    const spotBtn = document.getElementById('simSpotBtn');
    const cashBtn = document.getElementById('simCashBtn');
    if (brandNameEl) brandNameEl.textContent = pageLang === 'en' ? 'RatePulse' : '台幣匯率通';
    if (spotBtn) {
      spotBtn.textContent = pageLang === 'en' ? 'Spot' : '即期(網銀)';
      spotBtn.classList.toggle('active', simState.mode === 'spot');
    }
    if (cashBtn) {
      cashBtn.textContent = pageLang === 'en' ? 'Cash' : '現金(臨櫃)';
      cashBtn.classList.toggle('active', simState.mode === 'cash');
    }

    // Benchmark card
    const badgeMain = document.getElementById('simBadgeMain');
    const badgeSide = document.getElementById('simBadgeSide');
    const badgeSub = document.getElementById('simBadgeSub');

    if (badgeMain) {
      if (simState.isBuyingForeign) {
        badgeMain.innerHTML =
          '🇹🇼 1 TWD = <strong>' + formatRate(targetPerTwd) + '</strong> ' + simState.targetCode;
      } else {
        badgeMain.innerHTML =
          '1 ' + simState.targetCode + ' = <strong>' + formatRate(rate) + '</strong> TWD 🇹🇼';
      }
    }

    if (badgeSide) {
      badgeSide.classList.toggle('is-buy', !simState.isBuyingForeign);
      if (pageLang === 'en') {
        badgeSide.textContent = simState.isBuyingForeign
          ? simState.mode === 'spot' ? 'Spot Sell' : 'Cash Sell'
          : simState.mode === 'spot' ? 'Spot Buy' : 'Cash Buy';
      } else {
        badgeSide.textContent = simState.isBuyingForeign
          ? simState.mode === 'spot' ? '即期賣出' : '現金賣出'
          : simState.mode === 'spot' ? '即期買入' : '現金買入';
      }
    }

    if (badgeSub) {
      const prefix = pageLang === 'en' ? 'Bank of Taiwan' : '台銀牌告';
      const cName = pageLang === 'en' ? simState.targetCode : cur.zh;
      if (simState.isBuyingForeign) {
        badgeSub.textContent = prefix + ': 1 ' + cName + ' = ' + formatRate(rate) + ' TWD';
      } else {
        badgeSub.textContent = prefix + ': 1 TWD = ' + formatRate(targetPerTwd) + ' ' + simState.targetCode;
      }
    }

    // Inputs & direction
    const topInput = document.getElementById('simTopInput');
    const bottomInput = document.getElementById('simBottomInput');
    const topLabelWrap = document.getElementById('simTopCurrencyWrap');
    const bottomLabelWrap = document.getElementById('simBottomCurrencyWrap');
    const feeWrap = document.getElementById('simFeeWrap');
    const buybackWrap = document.getElementById('simBuybackWrap');
    const feeTag = document.getElementById('simFeeTag');
    const feeText = document.getElementById('simFeeText');
    const buybackText = document.getElementById('simBuybackText');
    const topRow = document.getElementById('simTopRow');
    const bottomRow = document.getElementById('simBottomRow');

    if (topRow && bottomRow) {
      topRow.classList.toggle('active-target', !simState.isBuyingForeign);
      bottomRow.classList.toggle('active-target', simState.isBuyingForeign);
    }

    // Populate currency select options label
    const selectEl = document.getElementById('simCurrencySelect');
    if (selectEl) {
      Array.from(selectEl.options).forEach(function (opt) {
        const meta = SIM_CURRENCIES[opt.value];
        if (meta) {
          opt.textContent = (pageLang === 'en' ? meta.en : meta.zh) + ' ' + opt.value;
        }
      });
      selectEl.value = simState.targetCode;
    }

    // Place select in target slot (bottom in TWD -> FX, top in FX -> TWD)
    const staticTwdText = pageLang === 'en' ? 'Taiwan Dollar TWD' : '新臺幣 TWD';
    const staticEl = document.getElementById('simStaticTwd');
    if (staticEl) staticEl.textContent = staticTwdText;

    if (topLabelWrap && bottomLabelWrap && selectEl && staticEl) {
      if (simState.isBuyingForeign) {
        if (topLabelWrap.firstElementChild !== staticEl) topLabelWrap.appendChild(staticEl);
        if (bottomLabelWrap.firstElementChild !== selectEl) bottomLabelWrap.appendChild(selectEl);
      } else {
        if (topLabelWrap.firstElementChild !== selectEl) topLabelWrap.appendChild(selectEl);
        if (bottomLabelWrap.firstElementChild !== staticEl) bottomLabelWrap.appendChild(staticEl);
      }
    }

    // Fee vs Buyback middle bar
    if (feeWrap && buybackWrap) {
      feeWrap.style.display = simState.isBuyingForeign ? 'inline-flex' : 'none';
      buybackWrap.style.display = simState.isBuyingForeign ? 'none' : 'inline-flex';
    }
    if (feeText) feeText.textContent = pageLang === 'en' ? '+1.5% Card Fee' : '含 1.5% 海外手續費';
    if (buybackText) {
      buybackText.textContent = pageLang === 'en' ? 'FX ➔ TWD · Bank Buy Rate' : '外幣換回台幣・銀行買入價';
    }

    // Calculate amounts
    let foreignAmt;
    if (simState.isBuyingForeign) {
      foreignAmt = simState.twdAmount / (rate * (1 + feeRate));
      if (sourceField !== 'top' && topInput) {
        topInput.value = formatAmount(simState.twdAmount, false);
      }
      if (sourceField !== 'bottom' && bottomInput) {
        bottomInput.value = formatAmount(foreignAmt, cur.int);
      }
      if (feeTag) {
        if (simState.includeFee && simState.twdAmount > 0) {
          const pureFee = simState.twdAmount - simState.twdAmount / (1 + feeRate);
          feeTag.style.display = 'inline-block';
          feeTag.textContent = '+NT$' + Math.round(pureFee).toLocaleString('en-US');
        } else {
          feeTag.style.display = 'none';
        }
      }
    } else {
      foreignAmt = simState.twdAmount / rate;
      if (sourceField !== 'top' && topInput) {
        topInput.value = formatAmount(foreignAmt, cur.int);
      }
      if (sourceField !== 'bottom' && bottomInput) {
        bottomInput.value = formatAmount(simState.twdAmount, false);
      }
    }

    // Trend chart (always compute TWD -> target for insight; display direction-adjusted series)
    const rawTwdSeries = cur.series[simState.rangeKey];
    const displaySeries = simState.isBuyingForeign
      ? rawTwdSeries
      : rawTwdSeries.map(function (v) {
          return 1 / v;
        });

    const displayStats = getSeriesStats(displaySeries);
    const twdStats = getSeriesStats(rawTwdSeries);
    const color = displayStats.isUp ? '#ef4444' : '#10b981';

    // Range buttons
    document.querySelectorAll('.sim-range-btn').forEach(function (btn) {
      const k = btn.getAttribute('data-range');
      btn.textContent = getRangeLabel(k);
      btn.classList.toggle('active', k === simState.rangeKey);
    });

    // Trend header
    const pctEl = document.getElementById('simTrendPct');
    const subEl = document.getElementById('simTrendSub');
    if (pctEl && subEl) {
      if (simState.hoverIndex !== null && displaySeries[simState.hoverIndex] !== undefined) {
        pctEl.style.color = '#0f172a';
        pctEl.textContent =
          (pageLang === 'en' ? 'Sample #' : '區間日點 #') +
          (simState.hoverIndex + 1) +
          ': ' +
          formatRate(displaySeries[simState.hoverIndex]);
        subEl.textContent = '';
      } else {
        pctEl.style.color = color;
        pctEl.textContent = (displayStats.changePct >= 0 ? '+' : '') + displayStats.changePct.toFixed(2) + '%';
        subEl.textContent = pageLang === 'en' ? 'CBC Interbank Mid-Rate' : '央行日匯率（中間價走勢）';
      }
    }

    // High / Low / Position
    const hiLoEl = document.getElementById('simHiLo');
    const posTextEl = document.getElementById('simPosText');
    const posFill = document.getElementById('simPosFill');
    const posDot = document.getElementById('simPosDot');
    const barLow = document.getElementById('simBarLow');
    const barHigh = document.getElementById('simBarHigh');

    if (hiLoEl) {
      hiLoEl.innerHTML =
        (pageLang === 'en' ? 'H: ' : '高：') +
        '<strong>' + formatRate(displayStats.max) + '</strong> &nbsp;' +
        (pageLang === 'en' ? 'L: ' : '低：') +
        '<strong>' + formatRate(displayStats.min) + '</strong>';
    }
    if (posTextEl) {
      const posLbl =
        displayStats.posPct <= 25
          ? pageLang === 'en' ? 'Rel. Low' : '相對低點'
          : displayStats.posPct >= 75
            ? pageLang === 'en' ? 'Rel. High' : '相對高點'
            : pageLang === 'en' ? 'Mid' : '區間中段';
      posTextEl.textContent =
        (pageLang === 'en' ? 'Range ' : '區間 ') + displayStats.posPct + '% (' + posLbl + ')';
    }
    if (posFill) {
      posFill.style.width = displayStats.posPct + '%';
      posFill.style.backgroundColor = color;
    }
    if (posDot) {
      posDot.style.left = displayStats.posPct + '%';
      posDot.style.backgroundColor = color;
    }
    if (barLow) barLow.textContent = pageLang === 'en' ? 'Low' : '低';
    if (barHigh) barHigh.textContent = pageLang === 'en' ? 'High' : '高';

    // Insight card (always evaluated on 1 TWD -> Target!)
    const insight = getSimInsight(twdStats.posPct, simState.targetCode);
    const insightCard = document.getElementById('simInsightCard');
    const insightBadge = document.getElementById('simInsightBadge');
    const insightText = document.getElementById('simInsightText');
    if (insightCard && insightBadge && insightText) {
      insightCard.className = 'insight-card is-' + insight.state;
      insightBadge.textContent = insight.badge;
      insightText.textContent = insight.text;
    }

    const footerSrc = document.getElementById('simFooterSrc');
    if (footerSrc) {
      footerSrc.textContent =
        pageLang === 'en'
          ? 'Source: Central Bank (CBC) BP01D01 · Demo preview values'
          : '資料來源：中央銀行 BP01D01 銀行間中間價（網頁互動示範數據）';
    }

    drawSimCanvas(displaySeries, displayStats, color);
  }

  function drawSimCanvas(points, stats, color) {
    const canvas = document.getElementById('simCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const W = 332;
    const H = 88;
    const PAD_L = 48;
    const PAD_R = 10;
    const PAD_T = 8;
    const PAD_B = 14;

    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    const plotW = W - PAD_L - PAD_R;
    const plotH = H - PAD_T - PAD_B;
    const span = stats.max - stats.min;
    const pad = span > 0 ? span * 0.14 : stats.max * 0.01 || 1;
    const yMin = stats.min - pad;
    const yMax = stats.max + pad;
    const yRange = yMax - yMin || 1;

    const coords = points.map(function (v, idx) {
      return {
        x: PAD_L + (points.length <= 1 ? plotW / 2 : (idx / (points.length - 1)) * plotW),
        y: PAD_T + plotH - ((v - yMin) / yRange) * plotH,
      };
    });

    // Horizontal grid + Y labels
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#64748b';
    ctx.font = '10px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    [yMax, (yMax + yMin) / 2, yMin].forEach(function (val, i) {
      const y = PAD_T + (plotH / 2) * i;
      ctx.beginPath();
      ctx.moveTo(PAD_L, y);
      ctx.lineTo(PAD_L + plotW, y);
      ctx.stroke();
      ctx.fillText(formatRate(val), PAD_L - 6, y);
    });

    // Area gradient
    const grad = ctx.createLinearGradient(0, PAD_T, 0, PAD_T + plotH);
    grad.addColorStop(0, stats.isUp ? 'rgba(239, 68, 68, 0.22)' : 'rgba(16, 185, 129, 0.22)');
    grad.addColorStop(1, stats.isUp ? 'rgba(239, 68, 68, 0)' : 'rgba(16, 185, 129, 0)');

    ctx.beginPath();
    ctx.moveTo(coords[0].x, PAD_T + plotH);
    coords.forEach(function (c) {
      ctx.lineTo(c.x, c.y);
    });
    ctx.lineTo(coords[coords.length - 1].x, PAD_T + plotH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line stroke
    ctx.beginPath();
    coords.forEach(function (c, i) {
      if (i === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Last point or hover crosshair
    if (simState.hoverIndex !== null && coords[simState.hoverIndex]) {
      const t = coords[simState.hoverIndex];
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(t.x, PAD_T);
      ctx.lineTo(t.x, PAD_T + plotH);
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(t.x, t.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = color;
      ctx.stroke();
    } else {
      const last = coords[coords.length - 1];
      ctx.beginPath();
      ctx.arc(last.x, last.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }

    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     5. Apply Page Language & 8-Language Showcase
     ------------------------------------------------------------------------ */
  const PAGE_META = {
    'zh-TW': {
      htmlLang: 'zh-Hant-TW',
      title: '台幣匯率通｜TWD RatePulse — 台灣銀行即時匯率、日圓美元換算與央行 5 年走勢 Chrome 擴充功能',
      description:
        '專為台灣日常消費、海外網購、跨境匯款與長期分批換匯設計的多源即時匯率 Chrome 擴充功能。整合台灣銀行盤中即期／現金牌告、24 種三級貨幣、中央銀行 5 年歷史走勢與 8 國語系動態匯率時機解讀小卡片，零廣告免費使用。',
    },
    en: {
      htmlLang: 'en',
      title: 'TWD RatePulse — Real-Time Bank of Taiwan FX Rates & 5-Year Central Bank Trends Chrome Extension',
      description:
        'Multi-source real-time TWD exchange rate Chrome Extension combining Bank of Taiwan spot/cash quotes, 24 tiered currencies, 5-year Central Bank historical charts, and an 8-language FX timing insight card. Free, zero ads, no tracking.',
    },
  };

  function applyPageLanguage(lang) {
    pageLang = lang === 'en' ? 'en' : 'zh-TW';
    const meta = PAGE_META[pageLang];
    document.documentElement.lang = meta.htmlLang;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const dict = PAGE_I18N[pageLang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === pageLang);
    });

    try {
      localStorage.setItem('twdRatePulseLandingLang', pageLang);
    } catch (_) {
      // ignore storage restrictions
    }

    renderSimulator();
    renderInsightShowcase(pageLang);
  }

  function renderInsightShowcase(localeCode) {
    const entry =
      INSIGHT_LOCALES.find(function (item) {
        return item.code === localeCode;
      }) || INSIGHT_LOCALES[0];

    document.querySelectorAll('.locale-pill').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-showcase-locale') === entry.code);
    });

    const strongBadge = document.getElementById('showcaseStrongBadge');
    const strongTip = document.getElementById('showcaseStrongTip');
    const neutralBadge = document.getElementById('showcaseNeutralBadge');
    const neutralTip = document.getElementById('showcaseNeutralTip');
    const weakBadge = document.getElementById('showcaseWeakBadge');
    const weakTip = document.getElementById('showcaseWeakTip');

    if (strongBadge) strongBadge.textContent = entry.strong.badge;
    if (strongTip) strongTip.textContent = entry.strong.tip;
    if (neutralBadge) neutralBadge.textContent = entry.neutral.badge;
    if (neutralTip) neutralTip.textContent = entry.neutral.tip;
    if (weakBadge) weakBadge.textContent = entry.weak.badge;
    if (weakTip) weakTip.textContent = entry.weak.tip;
  }

  /* ------------------------------------------------------------------------
     6. Bind All Interactive Events on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    // 1) Page language switcher
    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyPageLanguage(btn.getAttribute('data-lang'));
      });
    });

    // 2) Simulator controls
    const spotBtn = document.getElementById('simSpotBtn');
    const cashBtn = document.getElementById('simCashBtn');
    const swapBtn = document.getElementById('simSwapBtn');
    const feeCheck = document.getElementById('simFeeCheck');
    const selectEl = document.getElementById('simCurrencySelect');
    const topInput = document.getElementById('simTopInput');
    const bottomInput = document.getElementById('simBottomInput');
    const canvas = document.getElementById('simCanvas');

    if (spotBtn) {
      spotBtn.addEventListener('click', function () {
        simState.mode = 'spot';
        renderSimulator();
      });
    }
    if (cashBtn) {
      cashBtn.addEventListener('click', function () {
        simState.mode = 'cash';
        renderSimulator();
      });
    }
    if (swapBtn) {
      swapBtn.addEventListener('click', function () {
        simState.isBuyingForeign = !simState.isBuyingForeign;
        simState.hoverIndex = null;
        renderSimulator();
      });
    }
    if (feeCheck) {
      feeCheck.addEventListener('change', function () {
        simState.includeFee = feeCheck.checked;
        renderSimulator();
      });
    }
    if (selectEl) {
      selectEl.addEventListener('change', function () {
        simState.targetCode = selectEl.value;
        simState.hoverIndex = null;
        renderSimulator();
      });
    }

    if (topInput) {
      topInput.addEventListener('input', function () {
        const val = parseNumeric(topInput.value);
        if (val === null) return;
        const rate = getActiveRate();
        if (simState.isBuyingForeign) {
          simState.twdAmount = val;
        } else {
          simState.twdAmount = val * rate;
        }
        renderSimulator('top');
      });
    }

    if (bottomInput) {
      bottomInput.addEventListener('input', function () {
        const val = parseNumeric(bottomInput.value);
        if (val === null) return;
        const rate = getActiveRate();
        const feeRate = simState.isBuyingForeign && simState.includeFee ? 0.015 : 0;
        if (simState.isBuyingForeign) {
          // Reverse-calculate TWD cost using Bank Sell + Fee!
          simState.twdAmount = val * rate * (1 + feeRate);
        } else {
          simState.twdAmount = val;
        }
        renderSimulator('bottom');
      });
    }

    document.querySelectorAll('.sim-range-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        simState.rangeKey = btn.getAttribute('data-range') || '30';
        simState.hoverIndex = null;
        renderSimulator();
      });
    });

    if (canvas) {
      canvas.addEventListener('mousemove', function (e) {
        const cur = SIM_CURRENCIES[simState.targetCode];
        const len = cur.series[simState.rangeKey].length;
        const rect = canvas.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 332;
        const plotW = 332 - 48 - 10;
        const clamped = Math.max(48, Math.min(48 + plotW, x));
        const idx = Math.round(((clamped - 48) / plotW) * (len - 1));
        if (simState.hoverIndex !== idx) {
          simState.hoverIndex = idx;
          renderSimulator();
        }
      });
      canvas.addEventListener('mouseleave', function () {
        if (simState.hoverIndex !== null) {
          simState.hoverIndex = null;
          renderSimulator();
        }
      });
    }

    // 3) 8-Language Insight Showcase Pills
    const pillContainer = document.getElementById('localePills');
    if (pillContainer) {
      INSIGHT_LOCALES.forEach(function (item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'locale-pill';
        btn.setAttribute('data-showcase-locale', item.code);
        btn.textContent = item.label;
        btn.addEventListener('click', function () {
          renderInsightShowcase(item.code);
        });
        pillContainer.appendChild(btn);
      });
      renderInsightShowcase('zh-TW');
    }

    // 4) FAQ Accordion
    document.querySelectorAll('.faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    // 5) Initial page language (?lang=en / ?lang=zh-TW takes precedence for SEO hreflang)
    let queryLang = null;
    try {
      const params = new URLSearchParams(window.location.search);
      const rawLang = (params.get('lang') || '').toLowerCase();
      if (rawLang === 'en') queryLang = 'en';
      else if (rawLang === 'zh-tw' || rawLang === 'zh') queryLang = 'zh-TW';
    } catch (_) {
      // ignore
    }

    let savedLang = null;
    try {
      savedLang = localStorage.getItem('twdRatePulseLandingLang');
    } catch (_) {
      // ignore
    }
    const browserIsEn = (navigator.language || '').toLowerCase().startsWith('en');
    applyPageLanguage(queryLang || savedLang || (browserIsEn ? 'en' : 'zh-TW'));
  });
})();
