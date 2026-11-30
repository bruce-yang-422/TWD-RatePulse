/* ==========================================================================
   台幣匯率通｜TWD RatePulse — Interactive GitHub Pages Logic
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Page Bilingual Dictionary (zh-TW / en)
     ------------------------------------------------------------------------ */
  const PAGE_I18N = {
    "zh-TW": {
      "navFeatures": "核心特色",
      "navI18n": "8 語系解讀",
      "navFees": "手續費快選",
      "navInstall": "安裝方式",
      "navFaq": "常見問題",
      "navDownload": "下載 v1.0.0",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0 正式版",
      "heroTitlePre": "點開瀏覽器工具列，",
      "heroTitleAccent": "一秒掌握真實台幣匯率",
      "heroDesc": "結合台灣銀行盤中即期／現金牌告、24 種三級貨幣、中央銀行最長 5 年歷史走勢與 8 國語系動態時機解讀卡片。專為台灣日常消費、海外網購、跨境匯款與長期分批換匯打造。",
      "heroBtnDownload": "免費下載 v1.0.0 (.zip)",
      "heroBtnInstall": "4 步驟安裝教學",
      "heroBtnGithub": "前往 GitHub",
      "pillBot": "台灣銀行即時牌告",
      "pillCbc": "中央銀行 5 年走勢",
      "pillI18n": "8 國多語系介面",
      "pillPrivacy": "零廣告 · 無追蹤",
      "demoHint": "✨ 即時互動預覽 — 試著輸入金額、切換 ⇄ 或點選 30日 / 1年 走勢",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "為台灣真實換匯場景而生的六大設計",
      "featSub": "不只顯示中間價，更貼近網銀換匯、臨櫃現鈔、海外刷卡與跨境匯款的實際成本",
      "f1Title": "多源即時＋5 年歷史引擎",
      "f1Desc": "19 種核心外幣串接台灣銀行即期／現金買賣價，MOP/INR/NOK/DKK 補齊國際參考價，走勢圖採用中央銀行 BP01D01 近 5 年日資料。",
      "f2Title": "走勢圖動態時機解讀小卡片",
      "f2Desc": "固定依「1 基準貨幣 兌 目標貨幣」區間位置判定偏強／震盪／偏弱，自動帶入週期前綴與目標幣別名稱（如「30日 · 台幣偏弱 買日圓變貴 · 有利出口」）。",
      "f3Title": "8 國多語系與可自訂基準貨幣",
      "f3Desc": "支援繁中、英、印、越、泰、日、韓、簡中與 Chrome 原生 _locales；基準貨幣預設 TWD 並可自由更換，非中文介面皆保留 Bank of Taiwan / CBC 辨識。",
      "f4Title": "四大生活場景與看標價防呆",
      "f4Desc": "TWD ➔ 外幣直接修改外幣金額仍以「銀行賣出價」反推成本，避免低估開銷；唯有點選 ⇄ 切回售模式才套用買入價，並附 ↺ 一鍵回復。",
      "f5Title": "24 種三級貨幣與多幣別同步",
      "f5Desc": "後台可自訂 1～5 種關注目標貨幣，前端支援 ▲ / ▼ 即時調整順位、8 語系關鍵字搜尋，以及 JPY/KRW/VND/IDR 整數千分位格式化。",
      "f6Title": "零依賴 Canvas 與無卷軸精簡介面",
      "f6Desc": "原生 Retina HTML5 Canvas 繪圖搭配紅漲綠跌視覺語意，嚴格控管 360px 高度讓 1～2 貨幣展開走勢圖穩低於 Chrome 600px 上限無卷軸。",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "8 國語系動態「匯率時機解讀」即時預覽",
      "i18nSub": "點選下方語系，立即查看「偏強／區間震盪／偏弱」三種狀態如何動態帶入目標幣別（以 JPY 為例）",
      "stateStrongMeta": "相對高點 · >= 70%",
      "stateNeutralMeta": "區間中段 · 31% ~ 69%",
      "stateWeakMeta": "相對低點 · <= 30%",
      "stateStrongNote": "基準貨幣偏強：買入目標貨幣成本較低，適合換匯、定存或進口採購。",
      "stateNeutralNote": "匯率平穩震盪：可依實際需求分批小額換匯，進出口成本均衡。",
      "stateWeakNote": "基準貨幣偏弱：買入目標貨幣成本較高，有利出口收匯換回基準幣。",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "後台 2×3 台灣熱門海外手續費快選",
      "feeSub": "針對台灣民眾最常使用的跨境網購與代購場景內建 6 組常用費率，亦可自由輸入 0%～20%",
      "fee1Title": "一般海外刷卡",
      "fee1Desc": "Amazon / Olive Young / 樂天 / 日韓官網標準海外交易費",
      "fee2Title": "免手續費 / 雙幣卡",
      "fee2Desc": "雙幣信用卡直接扣外幣，或高回饋卡別抵銷海外手續費",
      "fee3Title": "淘寶 / 跨境平台費",
      "fee3Desc": "淘寶刷卡平台手續費或日韓跨境平台基本服務費",
      "fee4Title": "淘寶＋銀行總計",
      "fee4Desc": "淘寶平台 3% 加上銀行海外刷卡 1.5% 完整總成本試算",
      "fee5Title": "PayPal 跨境結帳",
      "fee5Desc": "Gmarket / 歐美網站使用 PayPal 或跨境金流轉換參考",
      "fee6Title": "代購 / 匯差緩衝",
      "fee6Desc": "Mercari 煤爐代購或韓國代購預留匯差與手續費緩衝",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "三大公開金融資料源 × MV3 隱私優先架構",
      "archSub": "所有外部請求均經由 Manifest V3 Background Service Worker 白名單抓取並快取於本機，無任何中繼伺服器或追蹤腳本",
      "stat1Label": "三級內建貨幣",
      "stat2Label": "在地化支援語系",
      "stat3Label": "央行歷史營業日走勢",
      "stat4Label": "廣告與使用者追蹤",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "4 步驟立即安裝使用（免開發環境）",
      "installSub": "支援 Google Chrome、Microsoft Edge、Brave、Arc 等所有 Chromium 核心瀏覽器",
      "step1Title": "下載 v1.0.0 壓縮檔",
      "step1Desc": "點擊下方按鈕由 GitHub Releases 下載最新 twd-rate-pulse-v1.0.0.zip。",
      "step2Title": "解壓縮至固定資料夾",
      "step2Desc": "將 ZIP 解壓至本機固定位置（確認資料夾根目錄內直接包含 manifest.json）。",
      "step3Title": "載入未封裝項目",
      "step3Desc": "前往 chrome://extensions/ 開啟右上角「開發人員模式」，點擊「載入未封裝項目」選擇該資料夾。",
      "step4Title": "釘選至瀏覽器工具列",
      "step4Desc": "點擊網址列右側拼圖圖示將「台幣匯率通」釘選（Pin），點右上角 ⚙ 即可自由設定語系與幣別。",
      "installBtn": "立即下載 twd-rate-pulse-v1.0.0.zip",
      "installReleaseLink": "查看 GitHub Release v1.0.0 完整發行說明 →",
      "faqEyebrow": "FAQ",
      "faqTitle": "常見問題",
      "faq1Q": "為什麼晚上或週末時，右上角的台銀時間停在 09:25 或顯示日期（如 10/30 09:25）？",
      "faq1A": "右上角誠實顯示的是「台灣銀行最後一次實際掛牌時間」（來自 CSV 標頭）。台銀僅於營業日盤中更新牌告，夜間與週末假日休市時不會換盤；當牌告非今日時系統會自動加上簡短日期，滑鼠移至時間上方即可看到「上次檢查時間」，確認剛剛有成功連線更新。",
      "faq2Q": "如果我平常習慣以美元、日圓或其他貨幣計價，可以更改基準貨幣嗎？",
      "faq2A": "可以！點擊彈窗右上角 ⚙ 進入後台設定頁，在「基準貨幣」欄位即可自由切換為 24 種內建貨幣的任一種（預設為新臺幣 TWD），走勢圖與匯率時機解讀小卡片也會自動同步以你設定的基準貨幣計算。",
      "faq3Q": "擴充功能會收集我的瀏覽紀錄或換算資料嗎？",
      "faq3A": "完全不會。本專案採 Manifest V3 最小權限原則，僅宣告 storage 與三個公開金融資料源網址（台灣銀行、中央銀行、open.er-api.com），不存取任何網頁內容，所有偏好設定與快取皆僅存在你電腦的 chrome.storage.local 中。",
      "faq4Q": "支援 Edge、Brave 或 Arc 瀏覽器嗎？",
      "faq4A": "完全支援！只要是 Chromium 核心瀏覽器（Chrome、Edge、Brave、Arc、Vivaldi 等），皆可透過擴充功能管理頁面的「開發人員模式 → 載入未封裝項目」直接安裝使用。",
      "footerDesc": "專為台灣日常消費、海外網購、跨境匯款與長期分批換匯打造的多源即時匯率 Chrome 擴充功能。",
      "footerRepo": "GitHub 原始碼",
      "footerRelease": "v1.0.0 下載",
      "footerDocsZh": "技術文件 (繁中)",
      "footerDocsEn": "Docs (English)",
      "footerDisclaimer": "資料來源：台灣銀行公開牌告 CSV、ExchangeRate-API Open Access（MOP/INR/NOK/DKK 參考價）、中華民國中央銀行統計資料庫 BP01D01。本工具顯示之匯率、手續費試算與走勢時機解讀僅供日常規劃參考，不構成任何投資建議，實際成交金額請以各銀行及發卡機構結算為準。"
    },
    "en": {
      "navFeatures": "Features",
      "navI18n": "8-Lang Insights",
      "navFees": "Fee Presets",
      "navInstall": "Install",
      "navFaq": "FAQ",
      "navDownload": "Download v1.0.0",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0 Stable",
      "heroTitlePre": "Real-Time TWD Rates,",
      "heroTitleAccent": "One Click in Your Toolbar",
      "heroDesc": "Combines Bank of Taiwan real-time spot & cash quotes, 24 tiered currencies, up to 5-year Central Bank historical charts, and an 8-language dynamic FX timing insight card—built for daily spending, shopping, remittances, and FX planning in Taiwan.",
      "heroBtnDownload": "Download v1.0.0 (.zip)",
      "heroBtnInstall": "4-Step Install Guide",
      "heroBtnGithub": "View on GitHub",
      "pillBot": "Bank of Taiwan Quotes",
      "pillCbc": "5-Year CBC Trends",
      "pillI18n": "8 Languages Built-In",
      "pillPrivacy": "Zero Ads · No Tracking",
      "demoHint": "✨ Live Interactive Demo — Try typing an amount, clicking ⇄, or switching 30D / 1Y",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "Six Thoughtful Pillars Built for Real-World Taiwan FX",
      "featSub": "Goes beyond mid-market rates to reflect actual online banking, cash counter, card fee, and remittance costs",
      "f1Title": "Multi-Source Real-Time + 5-Year History",
      "f1Desc": "Bank of Taiwan spot/cash quotes for 19 core currencies, open.er-api.com reference rates for MOP/INR/NOK/DKK, and 5-year Central Bank BP01D01 daily trends.",
      "f2Title": "Dynamic FX Timing Insight Card",
      "f2Desc": "Always evaluates 1 [Base] ➔ [Target] range position (Strong / Range-Bound / Weak) with dynamic timeframe prefix and currency name (e.g., \"30D · TWD Weak · Pricier to buy JPY\").",
      "f3Title": "8-Language i18n & Custom Base Currency",
      "f3Desc": "Supports zh-TW, en, id, vi, th, ja, ko, and zh-CN plus Chrome _locales. Defaults to TWD and lets you freely switch base currency while keeping Bank of Taiwan & CBC labels clear.",
      "f4Title": "Scenario-Aware Conversion Safeguards",
      "f4Desc": "Editing a foreign price tag under Base ➔ Target still uses Bank Sell rate so you never underestimate cost; Bank Buy applies only when explicitly swapped via ⇄, with one-click ↺ reset.",
      "f5Title": "24 Tiered Currencies & Multi-Currency Sync",
      "f5Desc": "Track 1–5 target currencies simultaneously, reorder inline via ▲ / ▼, filter in 8 languages or symbols, and format JPY/KRW/VND/IDR as clean whole numbers with commas.",
      "f6Title": "Zero-Dependency Retina Canvas & Compact UI",
      "f6Desc": "Native HTML5 Canvas chart with Taiwan red-up/green-down palette and hover crosshair, carefully budgeted under Chrome’s 600px popup cap for scroll-free clarity.",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "Live 8-Language FX Timing Insight Preview",
      "i18nSub": "Select any language below to see how Strong, Range-Bound, and Weak insights dynamically inject the target currency (JPY example)",
      "stateStrongMeta": "Rel. High · >= 70%",
      "stateNeutralMeta": "Mid Range · 31% ~ 69%",
      "stateWeakMeta": "Rel. Low · <= 30%",
      "stateStrongNote": "Strong base currency: Cheaper to buy target currency and favorable for imports.",
      "stateNeutralNote": "Range-bound rate: Balanced level suited for gradual FX buying & normal schedules.",
      "stateWeakNote": "Weak base currency: Pricier to buy target currency; favorable for exporters converting FX back.",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "2×3 Popular Cross-Border Card Fee Presets",
      "feeSub": "Built-in presets for Taiwan’s most common international shopping & proxy checkout scenarios, plus custom 0%–20% input",
      "fee1Title": "Standard Overseas Card",
      "fee1Desc": "Typical 1.5% international card fee for Amazon, Olive Young, Rakuten & overseas stores",
      "fee2Title": "No Fee / Dual-Currency",
      "fee2Desc": "Dual-currency card direct FX billing or cashback offsetting foreign transaction fees",
      "fee3Title": "Taobao / Platform Fee",
      "fee3Desc": "Taobao card checkout platform surcharge or cross-border shopping service fee",
      "fee4Title": "Taobao + Bank Total",
      "fee4Desc": "Combined 3% platform surcharge plus 1.5% overseas bank transaction fee",
      "fee5Title": "PayPal Cross-Border",
      "fee5Desc": "Reference buffer for Gmarket or Western online stores via PayPal FX checkout",
      "fee6Title": "Proxy / Spread Buffer",
      "fee6Desc": "Extra buffer for Mercari Japan or Korean proxy buying & rate spread",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "Three Public Data Sources × Privacy-First MV3 Design",
      "archSub": "All API calls route through an allowlisted Manifest V3 Background Service Worker with local caching—zero backend servers, zero tracking",
      "stat1Label": "Tiered Built-In Currencies",
      "stat2Label": "Localized Languages",
      "stat3Label": "CBC Historical Trading Days",
      "stat4Label": "Ads & User Tracking",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "Ready in 4 Simple Steps (No Dev Setup)",
      "installSub": "Works on Google Chrome, Microsoft Edge, Brave, Arc, and all Chromium-based browsers",
      "step1Title": "Download v1.0.0 Archive",
      "step1Desc": "Click the button below to download twd-rate-pulse-v1.0.0.zip from GitHub Releases.",
      "step2Title": "Extract to a Permanent Folder",
      "step2Desc": "Unzip into a permanent local directory (verify manifest.json sits directly at the folder root).",
      "step3Title": "Load Unpacked Extension",
      "step3Desc": "Open chrome://extensions/, enable Developer mode in the top-right corner, and click Load unpacked.",
      "step4Title": "Pin to Your Toolbar",
      "step4Desc": "Pin TWD RatePulse from the extensions puzzle menu and click ⚙ anytime to customize language & currencies.",
      "installBtn": "Download twd-rate-pulse-v1.0.0.zip",
      "installReleaseLink": "Read full v1.0.0 release notes on GitHub →",
      "faqEyebrow": "FAQ",
      "faqTitle": "Frequently Asked Questions",
      "faq1Q": "Why does the top-right timestamp stay at 09:25 or show a date like 10/30 09:25 after hours?",
      "faq1A": "It honestly reflects Bank of Taiwan’s actual latest quote timestamp parsed from their CSV header. Because the bank only updates quotes during weekday trading hours, after-hours and weekend checks still return the last market quote. Non-today quotes automatically display a short date prefix, and hovering shows the exact \"Checked HH:mm\" time so you know the refresh succeeded.",
      "faq2Q": "Can I change the default base currency from TWD to USD, JPY, or another currency?",
      "faq2A": "Yes! Click ⚙ in the top-right of the popup to open Options and choose any of the 24 built-in currencies as your Base Currency (defaults to TWD). Both the converter and the FX timing insight card automatically recalculate around your chosen base currency.",
      "faq3Q": "Does this extension collect browsing history or conversion data?",
      "faq3A": "Never. Built under Manifest V3 least-privilege principles, it requests only local storage and three public financial data domains (Bank of Taiwan, Central Bank of Taiwan, open.er-api.com). It never reads web pages and stores all preferences strictly inside chrome.storage.local.",
      "faq4Q": "Does it work on Edge, Brave, or Arc?",
      "faq4A": "Yes! Any Chromium-based browser (Chrome, Edge, Brave, Arc, Vivaldi) supports loading the unpacked folder directly via Developer mode.",
      "footerDesc": "Multi-source real-time exchange rate Chrome Extension for daily spending, shopping, remittances, and FX planning in Taiwan.",
      "footerRepo": "GitHub Repository",
      "footerRelease": "v1.0.0 Release",
      "footerDocsZh": "Docs (繁中)",
      "footerDocsEn": "Technical Docs",
      "footerDisclaimer": "Data Sources: Bank of Taiwan public exchange rate CSV, ExchangeRate-API Open Access (MOP/INR/NOK/DKK reference rates), and Central Bank of Taiwan BP01D01. Displayed quotes, fee estimates, and trend timing insights are for informational reference only and do not constitute financial advice."
    },
    "id": {
      "navFeatures": "Fitur",
      "navI18n": "Wawasan 8-Lang",
      "navFees": "Preset Biaya",
      "navInstall": "Memasang",
      "navFaq": "Pertanyaan Umum",
      "navDownload": "Unduh v1.0.0",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0",
      "heroTitlePre": "Tarif TWD Waktu Nyata,",
      "heroTitleAccent": "Satu Klik di Toolbar Anda",
      "heroDesc": "Menggabungkan kuotasi spot & uang tunai real-time Bank Taiwan, 24 mata uang berjenjang, grafik historis Bank Sentral hingga 5 tahun, dan kartu wawasan waktu FX dinamis dalam 8 bahasa—dibuat untuk pembelanjaan harian, belanja, pengiriman uang, dan perencanaan Valas di Taiwan.",
      "heroBtnDownload": "Unduh v1.0.0 (.zip)",
      "heroBtnInstall": "Panduan Pemasangan 4 Langkah",
      "heroBtnGithub": "Lihat di GitHub",
      "pillBot": "Kutipan Bank Taiwan",
      "pillCbc": "Tren CBC 5 Tahun",
      "pillI18n": "8 Bahasa Bawaan",
      "pillPrivacy": "Tanpa Iklan · Tanpa Pelacakan",
      "demoHint": "✨ Demo Interaktif Langsung — Coba ketik jumlah, klik ⇄, atau ganti 30D / 1Y",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "Enam Pilar Bijaksana Dibangun untuk Taiwan FX di Dunia Nyata",
      "featSub": "Melampaui harga pasar menengah untuk mencerminkan perbankan online, konter tunai, biaya kartu, dan biaya pengiriman uang yang sebenarnya",
      "f1Title": "Multi-Sumber Real-Time + Riwayat 5 Tahun",
      "f1Desc": "Kutipan spot/tunai Bank Taiwan untuk 19 mata uang inti, kurs referensi open.er-api.com untuk MOP/INR/NOK/DKK, dan tren harian Bank Sentral BP01D01 5 tahun.",
      "f2Title": "Kartu Wawasan Waktu FX Dinamis",
      "f2Desc": "Selalu mengevaluasi 1 posisi rentang [Dasar] ➔ [Target] (Kuat / Terikat Rentang / Lemah) dengan awalan jangka waktu dinamis dan nama mata uang (misalnya, \"30D · TWD Lemah · Lebih mahal untuk membeli JPY\").",
      "f3Title": "i18n 8-Bahasa & Mata Uang Dasar Khusus",
      "f3Desc": "Mendukung zh-TW, en, id, vi, th, ja, ko, dan zh-CN plus Chrome _locales. Defaultnya adalah TWD dan memungkinkan Anda dengan bebas mengganti mata uang dasar sambil menjaga label Bank Taiwan & CBC tetap jelas.",
      "f4Title": "Perlindungan Konversi Sadar Skenario",
      "f4Desc": "Mengedit label harga luar negeri di bawah Base ➔ Target tetap menggunakan kurs Bank Sell sehingga Anda tidak pernah meremehkan biaya; Bank Buy hanya berlaku jika ditukar secara eksplisit melalui ⇄, dengan satu klik ↺ reset.",
      "f5Title": "24 Mata Uang Berjenjang & Sinkronisasi Multi-Mata Uang",
      "f5Desc": "Lacak 1–5 mata uang target secara bersamaan, susun ulang sebaris melalui ▲ / ▼, filter dalam 8 bahasa atau simbol, dan format JPY/KRW/VND/IDR sebagai bilangan bulat bersih dengan koma.",
      "f6Title": "Kanvas Retina Tanpa Ketergantungan & UI Ringkas",
      "f6Desc": "Bagan Kanvas HTML5 asli dengan palet merah-atas/hijau-bawah Taiwan dan garis bidik melayang, dianggarkan dengan cermat di bawah batas popup 600 piksel Chrome untuk kejelasan tanpa gulir.",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "Pratinjau Wawasan Waktu FX 8 Bahasa Langsung",
      "i18nSub": "Pilih bahasa apa pun di bawah ini untuk melihat bagaimana wawasan Kuat, Terikat Rentang, dan Lemah secara dinamis memasukkan mata uang target (contoh JPY)",
      "stateStrongMeta": "Rel. Tinggi · >= 70%",
      "stateNeutralMeta": "Kisaran Menengah · 31% ~ 69%",
      "stateWeakMeta": "Rel. Rendah · <= 30%",
      "stateStrongNote": "Mata uang dasar yang kuat: Lebih murah untuk membeli mata uang target dan menguntungkan untuk impor.",
      "stateNeutralNote": "Nilai tukar terikat kisaran: Level seimbang cocok untuk pembelian FX bertahap & jadwal normal.",
      "stateWeakNote": "Mata uang dasar yang lemah: Lebih mahal untuk membeli mata uang target; menguntungkan bagi eksportir yang mengkonversi FX kembali.",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "2×3 Preset Biaya Kartu Lintas Batas Populer",
      "feeSub": "Preset bawaan untuk skenario belanja internasional & checkout proxy yang paling umum di Taiwan, ditambah input khusus 0%–20%",
      "fee1Title": "Kartu Standar Luar Negeri",
      "fee1Desc": "Biaya kartu internasional sebesar 1,5% untuk toko Amazon, Olive Young, Rakuten & luar negeri",
      "fee2Title": "Tanpa Biaya / Mata Uang Ganda",
      "fee2Desc": "Penagihan FX langsung dengan kartu mata uang ganda atau cashback yang mengimbangi biaya transaksi luar negeri",
      "fee3Title": "Taobao / Biaya Platform",
      "fee3Desc": "Biaya tambahan platform checkout kartu Taobao atau biaya layanan belanja lintas batas",
      "fee4Title": "Taobao + Jumlah Bank",
      "fee4Desc": "Gabungan biaya tambahan platform 3% ditambah biaya transaksi bank luar negeri 1,5%.",
      "fee5Title": "PayPal Lintas Batas",
      "fee5Desc": "Buffer referensi untuk Gmarket atau toko online Barat melalui checkout PayPal FX",
      "fee6Title": "Proksi / Penyangga Penyebaran",
      "fee6Desc": "Buffer ekstra untuk pembelian proxy & selisih kurs Mercari Jepang atau Korea",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "Tiga Sumber Data Publik × Desain MV3 yang Mengutamakan Privasi",
      "archSub": "Semua panggilan API dirutekan melalui Manifest V3 Background Service Worker yang diizinkan dengan caching lokal—tanpa server backend, tanpa pelacakan",
      "stat1Label": "Mata Uang Bawaan Berjenjang",
      "stat2Label": "Bahasa Lokal",
      "stat3Label": "Hari Perdagangan Bersejarah CBC",
      "stat4Label": "Iklan & Pelacakan Pengguna",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "Siap dalam 4 Langkah Sederhana (Tanpa Pengaturan Dev)",
      "installSub": "Berfungsi di Google Chrome, Microsoft Edge, Brave, Arc, dan semua browser berbasis Chromium",
      "step1Title": "Unduh Arsip v1.0.0",
      "step1Desc": "Klik tombol di bawah untuk mengunduh twd-rate-pulse-v1.0.0.zip dari GitHub Releases.",
      "step2Title": "Ekstrak ke Folder Permanen",
      "step2Desc": "Buka zip ke direktori lokal permanen (pastikan manifest.json berada langsung di root folder).",
      "step3Title": "Muat Ekstensi yang Belum Dibongkar",
      "step3Desc": "Buka chrome://extensions/, aktifkan mode Pengembang di pojok kanan atas, dan klik Load unpacked.",
      "step4Title": "Sematkan ke Toolbar Anda",
      "step4Desc": "Sematkan TWD RatePulse dari menu teka-teki ekstensi dan klik ⚙ kapan saja untuk menyesuaikan bahasa & mata uang.",
      "installBtn": "Unduh twd-rate-pulse-v1.0.0.zip",
      "installReleaseLink": "Baca catatan rilis v1.0.0 selengkapnya di GitHub →",
      "faqEyebrow": "FAQ",
      "faqTitle": "Pertanyaan yang Sering Diajukan",
      "faq1Q": "Mengapa stempel waktu di kanan atas tetap pada 09:25 atau menampilkan tanggal seperti 30/10 09:25 setelah jam kerja?",
      "faq1A": "Ini sejujurnya mencerminkan stempel waktu penawaran terkini Bank Taiwan yang diurai dari header CSV mereka. Karena bank hanya memperbarui kuotasi selama jam perdagangan hari kerja, pemeriksaan setelah jam kerja dan akhir pekan masih mengembalikan kuotasi pasar terakhir. Kutipan non-hari ini secara otomatis menampilkan awalan tanggal pendek, dan melayang menunjukkan waktu \"Diperiksa HH:mm\" sehingga Anda tahu bahwa penyegaran berhasil.",
      "faq2Q": "Bisakah saya mengubah mata uang dasar default dari TWD ke USD, JPY, atau mata uang lainnya?",
      "faq2A": "Ya! Klik ⚙ di kanan atas popup untuk membuka Opsi dan pilih salah satu dari 24 mata uang bawaan sebagai Mata Uang Dasar Anda (defaultnya adalah TWD). Konverter dan kartu wawasan waktu FX secara otomatis menghitung ulang berdasarkan mata uang dasar pilihan Anda.",
      "faq3Q": "Apakah ekstensi ini mengumpulkan riwayat penelusuran atau data konversi?",
      "faq3A": "Tidak pernah. Dibangun berdasarkan prinsip hak istimewa paling rendah dari Manifest V3, ia hanya meminta penyimpanan lokal dan tiga domain data keuangan publik (Bank Taiwan, Bank Sentral Taiwan, open.er-api.com). Itu tidak pernah membaca halaman web dan menyimpan semua preferensi secara ketat di dalam chrome.storage.local.",
      "faq4Q": "Apakah ini berfungsi di Edge, Brave, atau Arc?",
      "faq4A": "Ya! Browser berbasis Chromium apa pun (Chrome, Edge, Brave, Arc, Vivaldi) mendukung pemuatan folder yang belum dibongkar secara langsung melalui mode Pengembang.",
      "footerDesc": "Ekstensi Chrome nilai tukar real-time multi-sumber untuk pembelanjaan harian, belanja, pengiriman uang, dan perencanaan FX di Taiwan.",
      "footerRepo": "Repositori GitHub",
      "footerRelease": "v1.0.0 Rilis",
      "footerDocsZh": "Dokumen (繁中)",
      "footerDocsEn": "Dokumen Teknis",
      "footerDisclaimer": "Sumber Data: CSV nilai tukar publik Bank Taiwan, ExchangeRate-API Open Access (nilai tukar referensi MOP/INR/NOK/DKK), dan Bank Sentral Taiwan BP01D01. Kutipan yang ditampilkan, perkiraan biaya, dan wawasan waktu tren hanya untuk referensi informasional dan bukan merupakan nasihat keuangan."
    },
    "vi": {
      "navFeatures": "Đặc trưng",
      "navI18n": "Thông tin chi tiết 8-Lang",
      "navFees": "Đặt trước phí",
      "navInstall": "Cài đặt",
      "navFaq": "Câu hỏi thường gặp",
      "navDownload": "Tải xuống v1.0.0",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0",
      "heroTitlePre": "Tỷ giá TWD theo thời gian thực,",
      "heroTitleAccent": "Một cú nhấp chuột vào Thanh công cụ của bạn",
      "heroDesc": "Kết hợp báo giá tiền mặt và giao ngay theo thời gian thực của Ngân hàng Đài Loan, 24 loại tiền tệ, biểu đồ lịch sử của Ngân hàng Trung ương lên đến 5 năm và thẻ hiểu biết sâu sắc về thời gian FX động bằng 8 ngôn ngữ—được xây dựng để chi tiêu hàng ngày, mua sắm, chuyển tiền và lập kế hoạch ngoại hối ở Đài Loan.",
      "heroBtnDownload": "Tải xuống v1.0.0 (.zip)",
      "heroBtnInstall": "Hướng dẫn cài đặt 4 bước",
      "heroBtnGithub": "Xem trên GitHub",
      "pillBot": "Báo giá của Ngân hàng Đài Loan",
      "pillCbc": "Xu hướng CBC 5 năm",
      "pillI18n": "Tích hợp 8 ngôn ngữ",
      "pillPrivacy": "Không có quảng cáo · Không theo dõi",
      "demoHint": "✨ Bản demo tương tác trực tiếp - Hãy thử nhập số tiền, nhấp vào ⇄ hoặc chuyển đổi 30D / 1Y",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "Sáu trụ cột chu đáo được xây dựng cho FX Đài Loan trong thế giới thực",
      "featSub": "Vượt xa tỷ giá trung bình trên thị trường để phản ánh chi phí ngân hàng trực tuyến, máy đếm tiền, phí thẻ và chuyển tiền thực tế",
      "f1Title": "Thời gian thực đa nguồn + Lịch sử 5 năm",
      "f1Desc": "Báo giá tiền mặt/giao ngay của Ngân hàng Đài Loan cho 19 loại tiền tệ cốt lõi, tỷ giá tham chiếu open.er-api.com cho MOP/INR/NOK/DKK và xu hướng hàng ngày BP01D01 của Ngân hàng Trung ương 5 năm.",
      "f2Title": "Thẻ thông tin chuyên sâu về thời gian FX động",
      "f2Desc": "Luôn đánh giá 1 vị trí trong phạm vi [Cơ sở] ➔ [Mục tiêu] (Mạnh / Giới hạn phạm vi / Yếu) với tiền tố khung thời gian động và tên tiền tệ (ví dụ: \"30D · TWD Yếu · Giá cao hơn để mua JPY\").",
      "f3Title": "8-ngôn ngữ i18n & Tiền tệ cơ sở tùy chỉnh",
      "f3Desc": "Hỗ trợ zh-TW, en, id, vi, th, ja, ko và zh-CN cộng với _locales của Chrome. Mặc định là TWD và cho phép bạn tự do chuyển đổi tiền tệ cơ bản trong khi vẫn giữ nhãn của Ngân hàng Đài Loan & CBC rõ ràng.",
      "f4Title": "Các biện pháp bảo vệ chuyển đổi nhận biết kịch bản",
      "f4Desc": "Chỉnh sửa thẻ giá nước ngoài theo Cơ sở ➔ Mục tiêu vẫn sử dụng tỷ giá Bán của Ngân hàng để bạn không bao giờ đánh giá thấp chi phí; Mua ngân hàng chỉ áp dụng khi được hoán đổi rõ ràng qua ⇄, chỉ bằng một cú nhấp chuột ↺ đặt lại.",
      "f5Title": "24 loại tiền tệ và đồng bộ hóa nhiều loại tiền tệ",
      "f5Desc": "Theo dõi đồng thời 1–5 loại tiền tệ mục tiêu, sắp xếp lại nội tuyến thông qua ▲ / ▼, lọc bằng 8 ngôn ngữ hoặc ký hiệu và định dạng JPY/KRW/Đồng/IDR dưới dạng số nguyên rõ ràng bằng dấu phẩy.",
      "f6Title": "Canvas Retina không phụ thuộc và giao diện người dùng nhỏ gọn",
      "f6Desc": "Biểu đồ Canvas HTML5 gốc với bảng màu đỏ lên/xanh xuống của Đài Loan và hình chữ thập di chuột, được phân bổ cẩn thận dưới giới hạn cửa sổ bật lên 600px của Chrome để mang lại độ rõ ràng khi cuộn.",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "Xem trước thông tin chi tiết về thời gian FX 8 ngôn ngữ trực tiếp",
      "i18nSub": "Chọn bất kỳ ngôn ngữ nào bên dưới để xem thông tin chi tiết Mạnh, Giới hạn phạm vi và Yếu được đưa vào đơn vị tiền tệ mục tiêu một cách linh hoạt như thế nào (ví dụ về JPY)",
      "stateStrongMeta": "Liên quan. Cao · >= 70%",
      "stateNeutralMeta": "Dải trung · 31% ~ 69%",
      "stateWeakMeta": "Liên quan. Thấp · <= 30%",
      "stateStrongNote": "Đồng tiền cơ sở mạnh: Mua đồng tiền mục tiêu rẻ hơn và thuận lợi cho việc nhập khẩu.",
      "stateNeutralNote": "Tỷ lệ giới hạn phạm vi: Mức cân bằng phù hợp cho việc mua ngoại hối dần dần và lịch trình thông thường.",
      "stateWeakNote": "Đồng tiền cơ sở yếu: Mua đồng tiền mục tiêu có giá cao hơn; thuận lợi cho các nhà xuất khẩu chuyển đổi ngoại hối trở lại.",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "Cài đặt trước phí thẻ xuyên biên giới phổ biến 2 × 3",
      "feeSub": "Các cài đặt trước tích hợp sẵn cho các trường hợp mua sắm quốc tế và thanh toán proxy phổ biến nhất ở Đài Loan, cùng với đầu vào 0%–20% tùy chỉnh",
      "fee1Title": "Thẻ tiêu chuẩn ở nước ngoài",
      "fee1Desc": "Phí thẻ quốc tế thông thường là 1,5% đối với các cửa hàng Amazon, Olive Young, Rakuten và nước ngoài",
      "fee2Title": "Không tính phí / Hai loại tiền tệ",
      "fee2Desc": "Thanh toán FX trực tiếp bằng thẻ hai loại tiền tệ hoặc hoàn tiền bù đắp phí giao dịch nước ngoài",
      "fee3Title": "Phí nền tảng / taobao",
      "fee3Desc": "Phụ phí nền tảng thanh toán thẻ Taobao hoặc phí dịch vụ mua sắm xuyên biên giới",
      "fee4Title": "Tổng số tiền của ngân hàng + Taobao",
      "fee4Desc": "Kết hợp phụ phí nền tảng 3% cộng với 1,5% phí giao dịch ngân hàng nước ngoài",
      "fee5Title": "PayPal xuyên biên giới",
      "fee5Desc": "Bộ đệm tham chiếu cho các cửa hàng trực tuyến Gmarket hoặc phương Tây thông qua thanh toán PayPal FX",
      "fee6Title": "Bộ đệm proxy / trải rộng",
      "fee6Desc": "Khoảng đệm bổ sung cho việc mua ủy quyền của Mercari Nhật Bản hoặc Hàn Quốc và chênh lệch tỷ giá",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "Ba nguồn dữ liệu công khai × Thiết kế MV3 ưu tiên quyền riêng tư",
      "archSub": "Tất cả các lệnh gọi API đều định tuyến thông qua một Manifest V3 Background Service Worker có trong danh sách cho phép với bộ nhớ đệm cục bộ—không có máy chủ phụ trợ, không theo dõi",
      "stat1Label": "Tiền tệ tích hợp theo cấp độ",
      "stat2Label": "Ngôn ngữ bản địa hóa",
      "stat3Label": "Ngày giao dịch lịch sử của CBC",
      "stat4Label": "Quảng cáo & Theo dõi người dùng",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "Sẵn sàng trong 4 bước đơn giản (Không cần thiết lập dành cho nhà phát triển)",
      "installSub": "Hoạt động trên Google Chrome, Microsoft Edge, Brave, Arc và tất cả các trình duyệt dựa trên Chrome",
      "step1Title": "Tải xuống bản lưu trữ v1.0.0",
      "step1Desc": "Nhấp vào nút bên dưới để tải xuống twd-rate-Pulse-v1.0.0.zip từ Bản phát hành GitHub.",
      "step2Title": "Trích xuất vào một thư mục vĩnh viễn",
      "step2Desc": "Giải nén vào một thư mục cục bộ cố định (xác minh tệp kê khai.json nằm ngay tại thư mục gốc).",
      "step3Title": "Tải tiện ích mở rộng đã giải nén",
      "step3Desc": "Mở chrome://extensions/, bật Chế độ nhà phát triển ở góc trên bên phải và nhấp vào Tải giải nén.",
      "step4Title": "Ghim vào Thanh công cụ của bạn",
      "step4Desc": "Ghim TWD RatePulse từ menu câu đố tiện ích mở rộng và nhấp vào ⚙ bất kỳ lúc nào để tùy chỉnh ngôn ngữ và tiền tệ.",
      "installBtn": "Tải xuống twd-rate-Pulse-v1.0.0.zip",
      "installReleaseLink": "Đọc ghi chú phát hành v1.0.0 đầy đủ trên GitHub →",
      "faqEyebrow": "FAQ",
      "faqTitle": "Câu hỏi thường gặp",
      "faq1Q": "Tại sao dấu thời gian phía trên bên phải vẫn là 09:25 hoặc hiển thị ngày như 30/10 09:25 sau nhiều giờ?",
      "faq1A": "Nó phản ánh trung thực dấu thời gian báo giá thực tế mới nhất của Ngân hàng Đài Loan được phân tích cú pháp từ tiêu đề CSV của họ. Bởi vì ngân hàng chỉ cập nhật báo giá trong giờ giao dịch các ngày trong tuần nên kiểm tra ngoài giờ và cuối tuần vẫn trả về báo giá thị trường cuối cùng. Các trích dẫn không phải hôm nay sẽ tự động hiển thị tiền tố ngày ngắn và việc di chuột sẽ hiển thị chính xác thời gian \"Đã kiểm tra HH:mm\" để bạn biết quá trình làm mới đã thành công.",
      "faq2Q": "Tôi có thể thay đổi loại tiền cơ sở mặc định từ TWD sang USD, JPY hoặc loại tiền khác không?",
      "faq2A": "Đúng! Nhấp vào ⚙ ở phía trên bên phải của cửa sổ bật lên để mở Tùy chọn và chọn bất kỳ loại tiền nào trong số 24 loại tiền tệ được tích hợp sẵn làm Tiền tệ cơ bản của bạn (mặc định là TWD). Cả bộ chuyển đổi và thẻ thông tin chi tiết về thời gian FX đều tự động tính toán lại xung quanh loại tiền tệ cơ bản mà bạn đã chọn.",
      "faq3Q": "Tiện ích mở rộng này có thu thập lịch sử duyệt web hoặc dữ liệu chuyển đổi không?",
      "faq3A": "Không bao giờ. Được xây dựng theo nguyên tắc đặc quyền tối thiểu của Manifest V3, nó chỉ yêu cầu lưu trữ cục bộ và ba miền dữ liệu tài chính công (Ngân hàng Đài Loan, Ngân hàng Trung ương Đài Loan, open.er-api.com). Nó không bao giờ đọc các trang web và lưu trữ tất cả các tùy chọn một cách nghiêm ngặt bên trong chrome.storage.local.",
      "faq4Q": "Nó có hoạt động trên Edge, Brave hay Arc không?",
      "faq4A": "Đúng! Bất kỳ trình duyệt dựa trên Chrome nào (Chrome, Edge, Brave, Arc, Vivaldi) đều hỗ trợ tải thư mục đã giải nén trực tiếp qua chế độ Nhà phát triển.",
      "footerDesc": "Tỷ giá hối đoái theo thời gian thực đa nguồn Tiện ích mở rộng của Chrome dành cho chi tiêu hàng ngày, mua sắm, chuyển tiền và lập kế hoạch ngoại hối tại Đài Loan.",
      "footerRepo": "Kho lưu trữ GitHub",
      "footerRelease": "Bản phát hành v1.0.0",
      "footerDocsZh": "Tài liệu (繁中)",
      "footerDocsEn": "Tài liệu kỹ thuật",
      "footerDisclaimer": "Nguồn dữ liệu: CSV tỷ giá hối đoái công khai của Ngân hàng Đài Loan, Truy cập mở ExchangeRate-API (tỷ giá tham chiếu MOP/INR/NOK/DKK) và Ngân hàng Trung ương Đài Loan BP01D01. Các báo giá, ước tính phí và thông tin chi tiết về thời điểm xu hướng được hiển thị chỉ nhằm mục đích tham khảo thông tin và không cấu thành tư vấn tài chính."
    },
    "th": {
      "navFeatures": "คุณสมบัติ",
      "navI18n": "ข้อมูลเชิงลึก 8 หลา",
      "navFees": "ค่าธรรมเนียมที่ตั้งไว้ล่วงหน้า",
      "navInstall": "ติดตั้ง",
      "navFaq": "คำถามที่พบบ่อย",
      "navDownload": "ดาวน์โหลด v1.0.0",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0",
      "heroTitlePre": "อัตรา TWD แบบเรียลไทม์",
      "heroTitleAccent": "คลิกเพียงครั้งเดียวในแถบเครื่องมือของคุณ",
      "heroDesc": "รวมสปอตและราคาเงินสดแบบเรียลไทม์ของ Bank of Taiwan สกุลเงิน 24 ลำดับชั้น แผนภูมิประวัติของธนาคารกลางสูงสุด 5 ปี และการ์ดข้อมูลเชิงลึกด้านเวลา FX แบบไดนามิก 8 ภาษา สร้างขึ้นสำหรับการใช้จ่ายรายวัน การช็อปปิ้ง การโอนเงิน และการวางแผน FX ในไต้หวัน",
      "heroBtnDownload": "ดาวน์โหลด v1.0.0 (.zip)",
      "heroBtnInstall": "คู่มือการติดตั้ง 4 ขั้นตอน",
      "heroBtnGithub": "ดูบน GitHub",
      "pillBot": "ราคาของธนาคารแห่งไต้หวัน",
      "pillCbc": "แนวโน้ม CBC 5 ปี",
      "pillI18n": "8 ภาษาในตัว",
      "pillPrivacy": "ไม่มีโฆษณา · ไม่มีการติดตาม",
      "demoHint": "✨ การสาธิตแบบโต้ตอบสด — ลองพิมพ์จำนวนเงิน คลิก ⇄ หรือสลับ 30D / 1Y",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "เสาหลักหกประการที่สร้างขึ้นสำหรับ FX ของไต้หวันในโลกแห่งความเป็นจริง",
      "featSub": "ก้าวไปไกลกว่าอัตราตลาดกลางเพื่อสะท้อนถึงการธนาคารออนไลน์ เคาน์เตอร์เงินสด ค่าธรรมเนียมบัตร และค่าใช้จ่ายในการโอนเงิน",
      "f1Title": "เรียลไทม์หลายแหล่ง + ประวัติ 5 ปี",
      "f1Desc": "ราคาสปอต/เงินสดของธนาคารแห่งไต้หวันสำหรับสกุลเงินหลัก 19 สกุลเงิน อัตราอ้างอิง open.er-api.com สำหรับ MOP/INR/NOK/DKK และแนวโน้มรายวันของธนาคารกลาง 5 ปี BP01D01",
      "f2Title": "การ์ดข้อมูลเชิงลึกกำหนดเวลา FX แบบไดนามิก",
      "f2Desc": "ประเมินตำแหน่งช่วง 1 [ฐาน] ➔ [เป้าหมาย] เสมอ (แข็งแกร่ง / ขอบเขตขอบเขต / อ่อนแอ) พร้อมด้วยคำนำหน้ากรอบเวลาแบบไดนามิกและชื่อสกุลเงิน (เช่น \"30D · TWD อ่อนแอ · มีราคาแพงกว่าที่จะซื้อ JPY\")",
      "f3Title": "i18n 8 ภาษา และสกุลเงินฐานที่กำหนดเอง",
      "f3Desc": "รองรับ zh-TW, en, id, vi, th, ja, ko และ zh-CN รวมถึง Chrome _locales มีค่าเริ่มต้นเป็น TWD และช่วยให้คุณสามารถเปลี่ยนสกุลเงินหลักได้อย่างอิสระ โดยที่ยังคงรักษาป้ายกำกับของธนาคารแห่งไต้หวันและ CBC ไว้ชัดเจน",
      "f4Title": "การป้องกันการแปลงแบบ Scenario-Aware",
      "f4Desc": "การแก้ไขป้ายราคาต่างประเทศภายใต้ Base ➔ Target ยังคงใช้อัตราการขายของธนาคาร ดังนั้นคุณจึงไม่ประมาทต้นทุน การซื้อผ่านธนาคารจะใช้ได้เฉพาะเมื่อมีการสลับอย่างชัดเจนผ่าน ⇄ ด้วยการรีเซ็ตเพียงคลิกเดียว ↺",
      "f5Title": "24 สกุลเงินตามลำดับชั้นและการซิงค์หลายสกุลเงิน",
      "f5Desc": "ติดตามสกุลเงินเป้าหมาย 1–5 สกุลเงินพร้อมกัน เรียงลำดับอินไลน์ใหม่ผ่าน ▲ / ▼ กรอง 8 ภาษาหรือสัญลักษณ์ และจัดรูปแบบ JPY/KRW/VND/IDR ให้ล้างตัวเลขทั้งหมดด้วยเครื่องหมายจุลภาค",
      "f6Title": "Retina Canvas แบบไม่ต้องพึ่งพิงและ UI ขนาดกะทัดรัด",
      "f6Desc": "แผนภูมิผ้าใบ HTML5 ดั้งเดิมพร้อมจานสีสีแดงขึ้น/เขียวลงของไต้หวันและครอสแฮร์แบบโฮเวอร์ ได้รับการจัดสรรงบประมาณอย่างระมัดระวังภายใต้ป๊อปอัปสูงสุด 600px ของ Chrome เพื่อความชัดเจนโดยไม่ต้องเลื่อนหน้าจอ",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "ดูตัวอย่างข้อมูลเชิงลึกเกี่ยวกับเวลา FX 8 ภาษาแบบสด",
      "i18nSub": "เลือกภาษาใดๆ ด้านล่างเพื่อดูว่าข้อมูลเชิงลึกที่แข็งแกร่ง มีขอบเขตขอบเขต และอ่อนแอแทรกซึมสกุลเงินเป้าหมายแบบไดนามิกอย่างไร (ตัวอย่าง JPY)",
      "stateStrongMeta": "ญาติ สูง · >= 70%",
      "stateNeutralMeta": "ช่วงกลาง · 31% ~ 69%",
      "stateWeakMeta": "ญาติ ต่ำ · <= 30%",
      "stateStrongNote": "สกุลเงินฐานที่แข็งแกร่ง: ถูกกว่าในการซื้อสกุลเงินเป้าหมายและเอื้อต่อการนำเข้า",
      "stateNeutralNote": "อัตราที่ถูกผูกไว้: ระดับที่สมดุลเหมาะสำหรับการซื้อ FX แบบค่อยเป็นค่อยไปและกำหนดการปกติ",
      "stateWeakNote": "สกุลเงินหลักที่อ่อนแอ: มีราคาแพงกว่าในการซื้อสกุลเงินเป้าหมาย เอื้ออำนวยต่อผู้ส่งออกที่แปลง FX กลับมา",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "2×3 ค่าธรรมเนียมบัตรข้ามพรมแดนยอดนิยมที่ตั้งไว้ล่วงหน้า",
      "feeSub": "ค่าที่ตั้งล่วงหน้าในตัวสำหรับการช็อปปิ้งระหว่างประเทศและการชำระเงินผ่านพร็อกซีที่พบบ่อยที่สุดของไต้หวัน พร้อมอินพุต 0%–20% แบบกำหนดเอง",
      "fee1Title": "บัตรมาตรฐานต่างประเทศ",
      "fee1Desc": "ค่าธรรมเนียมบัตรระหว่างประเทศทั่วไป 1.5% สำหรับร้านค้า Amazon, Olive Young, Rakuten และในต่างประเทศ",
      "fee2Title": "ไม่มีค่าธรรมเนียม / สกุลเงินคู่",
      "fee2Desc": "การเรียกเก็บเงิน FX โดยตรงของบัตรสองสกุลเงินหรือการคืนเงินชดเชยค่าธรรมเนียมการทำธุรกรรมต่างประเทศ",
      "fee3Title": "ค่าธรรมเนียม Taobao / แพลตฟอร์ม",
      "fee3Desc": "ค่าธรรมเนียมแพลตฟอร์มชำระเงินด้วยบัตร Taobao หรือค่าธรรมเนียมบริการช้อปปิ้งข้ามพรมแดน",
      "fee4Title": "Taobao + ยอดรวมธนาคาร",
      "fee4Desc": "รวมค่าธรรมเนียมแพลตฟอร์ม 3% บวกค่าธรรมเนียมการทำธุรกรรมธนาคารต่างประเทศ 1.5%",
      "fee5Title": "PayPal ข้ามพรมแดน",
      "fee5Desc": "บัฟเฟอร์อ้างอิงสำหรับ Gmarket หรือร้านค้าออนไลน์แบบตะวันตกผ่านการชำระเงิน PayPal FX",
      "fee6Title": "พร็อกซี / บัฟเฟอร์การแพร่กระจาย",
      "fee6Desc": "บัฟเฟอร์พิเศษสำหรับ Mercari Japan หรือการซื้อพร็อกซีเกาหลีและค่าสเปรด",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "แหล่งข้อมูลสาธารณะสามแหล่ง × การออกแบบ MV3 ที่ให้ความสำคัญกับความเป็นส่วนตัวเป็นหลัก",
      "archSub": "การเรียก API ทั้งหมดกำหนดเส้นทางผ่าน Manifest V3 Background Service Worker ที่ได้รับอนุญาตพร้อมการแคชในเครื่อง—เซิร์ฟเวอร์แบ็กเอนด์เป็นศูนย์ และการติดตามเป็นศูนย์",
      "stat1Label": "สกุลเงินในตัวแบบฉัตร",
      "stat2Label": "ภาษาท้องถิ่น",
      "stat3Label": "วันซื้อขายย้อนหลังของ CBC",
      "stat4Label": "โฆษณาและการติดตามผู้ใช้",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "พร้อมใน 4 ขั้นตอนง่ายๆ (ไม่มีการตั้งค่า Dev)",
      "installSub": "ใช้งานได้บน Google Chrome, Microsoft Edge, Brave, Arc และเบราว์เซอร์ที่ใช้ Chromium ทั้งหมด",
      "step1Title": "ดาวน์โหลดเอกสาร v1.0.0",
      "step1Desc": "คลิกปุ่มด้านล่างเพื่อดาวน์โหลด twd-rate-pulse-v1.0.0.zip จาก GitHub Releases",
      "step2Title": "แยกไปยังโฟลเดอร์ถาวร",
      "step2Desc": "คลายซิปลงในไดเร็กทอรีในเครื่องถาวร (ตรวจสอบว่า manifest.json อยู่ที่รูทโฟลเดอร์โดยตรง)",
      "step3Title": "โหลดส่วนขยายที่คลายการแพ็ก",
      "step3Desc": "เปิด chrome://extensions/ เปิดใช้งานโหมดนักพัฒนาซอฟต์แวร์ที่มุมขวาบน แล้วคลิกโหลดที่คลายแพ็ก",
      "step4Title": "ปักหมุดไปที่แถบเครื่องมือของคุณ",
      "step4Desc": "ปักหมุด TWD RatePulse จากเมนูปริศนาส่วนขยาย แล้วคลิก ⚙ ได้ตลอดเวลาเพื่อปรับแต่งภาษาและสกุลเงิน",
      "installBtn": "ดาวน์โหลด twd-rate-pulse-v1.0.0.zip",
      "installReleaseLink": "อ่านบันทึกประจำรุ่น v1.0.0 ฉบับเต็มบน GitHub →",
      "faqEyebrow": "FAQ",
      "faqTitle": "คำถามที่พบบ่อย",
      "faq1Q": "เหตุใดการประทับเวลาด้านขวาบนจึงอยู่ที่ 09:25 น. หรือแสดงวันที่เช่น 30/10 09:25 น. นอกเวลาทำการ",
      "faq1A": "โดยสะท้อนถึงการประทับเวลาการเสนอราคาล่าสุดของ Bank of Taiwan โดยแยกวิเคราะห์จากส่วนหัว CSV เนื่องจากธนาคารจะอัปเดตราคาในช่วงเวลาซื้อขายวันธรรมดาเท่านั้น การตรวจสอบนอกเวลาทำการและสุดสัปดาห์ยังคงส่งคืนราคาตลาดล่าสุด ใบเสนอราคาที่ไม่ใช่วันนี้จะแสดงคำนำหน้าวันที่แบบสั้นโดยอัตโนมัติ และการวางเมาส์เหนือจะแสดงเวลา \"ตรวจสอบแล้ว HH:mm\" เพื่อให้คุณทราบว่าการรีเฟรชสำเร็จ",
      "faq2Q": "ฉันสามารถเปลี่ยนสกุลเงินฐานเริ่มต้นจาก TWD เป็น USD, JPY หรือสกุลเงินอื่นได้หรือไม่",
      "faq2A": "ใช่! คลิก ⚙ ที่มุมขวาบนของป๊อปอัปเพื่อเปิดตัวเลือก และเลือกสกุลเงินในตัวเครื่อง 24 สกุลเงินเป็นสกุลเงินหลักของคุณ (ค่าเริ่มต้นคือ TWD) ทั้งตัวแปลงและการ์ดข้อมูลเชิงลึกด้านเวลา FX จะคำนวณใหม่ตามสกุลเงินหลักที่คุณเลือกโดยอัตโนมัติ",
      "faq3Q": "ส่วนขยายนี้รวบรวมประวัติการเข้าชมหรือข้อมูล Conversion หรือไม่",
      "faq3A": "ไม่เคย. สร้างขึ้นภายใต้หลักการสิทธิ์ขั้นต่ำสุดของ Manifest V3 โดยขอเฉพาะพื้นที่จัดเก็บในตัวเครื่องและโดเมนข้อมูลทางการเงินสาธารณะสามโดเมน (Bank of Taiwan, Central Bank of Taiwan, open.er-api.com) มันไม่เคยอ่านหน้าเว็บและจัดเก็บการตั้งค่าทั้งหมดไว้ใน chrome.storage.local อย่างเคร่งครัด",
      "faq4Q": "มันใช้งานได้กับ Edge, Brave หรือ Arc หรือไม่?",
      "faq4A": "ใช่! เบราว์เซอร์ที่ใช้ Chromium (Chrome, Edge, Brave, Arc, Vivaldi) รองรับการโหลดโฟลเดอร์ที่คลายแพ็กโดยตรงผ่านโหมดนักพัฒนาซอฟต์แวร์",
      "footerDesc": "ส่วนขยาย Chrome อัตราแลกเปลี่ยนแบบเรียลไทม์หลายแหล่งสำหรับการใช้จ่ายรายวัน การช็อปปิ้ง การโอนเงิน และการวางแผน FX ในไต้หวัน",
      "footerRepo": "พื้นที่เก็บข้อมูล GitHub",
      "footerRelease": "v1.0.0 ปล่อย",
      "footerDocsZh": "เอกสาร (繁中)",
      "footerDocsEn": "เอกสารทางเทคนิค",
      "footerDisclaimer": "แหล่งข้อมูล: CSV อัตราแลกเปลี่ยนสาธารณะของธนาคารแห่งไต้หวัน, ExchangeRate-API Open Access (อัตราอ้างอิง MOP/INR/NOK/DKK) และธนาคารกลางของไต้หวัน BP01D01 ราคาที่แสดง การประมาณการค่าธรรมเนียม และข้อมูลเชิงลึกเกี่ยวกับจังหวะของแนวโน้มมีไว้เพื่อใช้อ้างอิงข้อมูลเท่านั้น และไม่ถือเป็นคำแนะนำทางการเงิน"
    },
    "ja": {
      "navFeatures": "特徴",
      "navI18n": "8-Lang の洞察",
      "navFees": "料金のプリセット",
      "navInstall": "インストール",
      "navFaq": "よくある質問",
      "navDownload": "v1.0.0をダウンロード",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0",
      "heroTitlePre": "リアルタイム TWD レート、",
      "heroTitleAccent": "ツールバーでワンクリック",
      "heroDesc": "台湾銀行のリアルタイムのスポット相場と現金相場、24 段階の通貨、最大 5 年間の中央銀行履歴チャート、および 8 言語のダイナミック FX タイミング インサイト カードが組み合わされており、台湾での日々の支出、ショッピング、送金、為替計画のために構築されています。",
      "heroBtnDownload": "v1.0.0 (.zip) をダウンロード",
      "heroBtnInstall": "4 ステップのインストール ガイド",
      "heroBtnGithub": "GitHub で見る",
      "pillBot": "台湾銀行の相場",
      "pillCbc": "5年間のCBCの傾向",
      "pillI18n": "8言語内蔵",
      "pillPrivacy": "広告なし・追跡なし",
      "demoHint": "✨ ライブ インタラクティブ デモ — 金額を入力するか、⇄ をクリックするか、30D / 1Y を切り替えてみてください。",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "現実世界の台湾FXのために構築された6つの思慮深い柱",
      "featSub": "市場の中間レートを超えて、実際のオンライン バンキング、キャッシュ カウンター、カード手数料、送金コストを反映します。",
      "f1Title": "マルチソースのリアルタイム + 5 年間の履歴",
      "f1Desc": "19 のコア通貨の台湾銀行のスポット/現金相場、MOP/INR/NOK/DKK の open.er-api.com 参照レート、および 5 年間の中央銀行 BP01D01 の日次傾向。",
      "f2Title": "ダイナミック FX タイミング インサイト カード",
      "f2Desc": "動的タイムフレームプレフィックスと通貨名を使用して、常に 1 つの [ベース] ➔ [ターゲット] レンジポジション (強 / レンジ内 / 弱) を評価します (例: 「30D · TWD 弱 · JPY を買うのが高い」)。",
      "f3Title": "8 言語 i18n およびカスタム基本通貨",
      "f3Desc": "zh-TW、en、id、vi、th、ja、ko、zh-CN と Chrome _locales をサポートします。デフォルトは TWD で、台湾銀行と CBC のラベルを明確にしたまま、基本通貨を自由に切り替えることができます。",
      "f4Title": "シナリオに応じた変換の安全対策",
      "f4Desc": "Base ➔ Target の下で外国の価格タグを編集しても、引き続き銀行販売レートが使用されるため、コストを過小評価することはありません。バンク購入は、ワンクリック ↺ リセットで ⇄ を介して明示的に交換された場合にのみ適用されます。",
      "f5Title": "24 段階の通貨と複数通貨の同期",
      "f5Desc": "1 ～ 5 の対象通貨を同時に追跡し、▲ / ▼ でインラインで再注文し、8 つの言語または記号でフィルタリングし、JPY/KRW/VND/IDR をカンマ付きのきれいな整数としてフォーマットします。",
      "f6Title": "依存性ゼロの Retina Canvas とコンパクトな UI",
      "f6Desc": "台湾の赤上/緑下パレットとホバー十字線を備えたネイティブ HTML5 キャンバス チャート。スクロールなしで明瞭に表示できるように、Chrome の 600 ピクセルのポップアップ キャップの下で慎重に予算が設定されています。",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "8 言語の FX タイミング インサイトのライブ プレビュー",
      "i18nSub": "以下の言語を選択して、強い、レンジ限定、弱いインサイトがどのようにターゲット通貨を動的に注入するかを確認してください (円の例)",
      "stateStrongMeta": "リリース高 · >= 70%",
      "stateNeutralMeta": "中域・31%～69%",
      "stateWeakMeta": "リリース低い · <= 30%",
      "stateStrongNote": "強い基軸通貨: 対象通貨の購入が安くなり、輸入に有利です。",
      "stateNeutralNote": "レンジ内レート: 緩やかなFXの購入と通常のスケジュールに適したバランスのとれたレベル。",
      "stateWeakNote": "基本通貨が弱い: ターゲット通貨を購入する方が高価です。 FXを元に戻す輸出業者にとって有利です。",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "2×3 人気のクロスボーダーカード手数料プリセット",
      "feeSub": "台湾で最も一般的な海外ショッピングおよび代理チェックアウトのシナリオに対応した内蔵プリセットと、カスタム 0% ～ 20% 入力",
      "fee1Title": "海外スタンダードカード",
      "fee1Desc": "Amazon、Olive Young、楽天および海外のストアの場合、通常 1.5% の国際カード手数料",
      "fee2Title": "手数料無料/二通貨対応",
      "fee2Desc": "二重通貨カードによる直接FX請求または外国取引手数料を相殺するキャッシュバック",
      "fee3Title": "タオバオ / プラットフォーム料金",
      "fee3Desc": "タオバオ カード チェックアウト プラットフォームの追加料金または国境を越えたショッピング サービス料金",
      "fee4Title": "タオバオ + 銀行合計",
      "fee4Desc": "3% のプラットフォーム追加料金と 1.5% の海外銀行取引手数料の合計",
      "fee5Title": "PayPal クロスボーダー",
      "fee5Desc": "PayPal FX チェックアウトを介した Gmarket または欧米のオンライン ストアの参照バッファ",
      "fee6Title": "プロキシ/スプレッドバッファ",
      "fee6Desc": "メルカリジャパンまたは韓国の代理購入とレートスプレッドの追加バッファー",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "3 つのパブリック データ ソース × プライバシー最優先の MV3 設計",
      "archSub": "すべての API 呼び出しは、ホワイトリストに登録されたマニフェスト V3 バックグラウンド サービス ワーカーを介してルーティングされ、ローカル キャッシュが使用されます (バックエンド サーバーなし、追跡なし)。",
      "stat1Label": "段階的な組み込み通貨",
      "stat2Label": "ローカライズされた言語",
      "stat3Label": "CBC 過去の取引日",
      "stat4Label": "広告とユーザー追跡",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "4 つの簡単なステップで準備完了 (開発セットアップなし)",
      "installSub": "Google Chrome、Microsoft Edge、Brave、Arc、およびすべての Chromium ベースのブラウザで動作します",
      "step1Title": "v1.0.0 アーカイブをダウンロード",
      "step1Desc": "下のボタンをクリックして、GitHub Releases から twd-rate-pulse-v1.0.0.zip をダウンロードします。",
      "step2Title": "永続フォルダーに抽出する",
      "step2Desc": "永続的なローカル ディレクトリに解凍します (manifest.json がフォルダー ルートに直接配置されていることを確認します)。",
      "step3Title": "解凍された拡張機能をロードする",
      "step3Desc": "chrome://extensions/ を開き、右上隅で開発者モードを有効にして、「解凍してロード」をクリックします。",
      "step4Title": "ツールバーにピン留めする",
      "step4Desc": "拡張機能パズル メニューから TWD RatePulse を固定し、いつでも ⚙ をクリックして言語と通貨をカスタマイズします。",
      "installBtn": "twd-rate-pulse-v1.0.0.zip をダウンロードします。",
      "installReleaseLink": "GitHub で v1.0.0 リリース ノートの全文を読む→",
      "faqEyebrow": "FAQ",
      "faqTitle": "よくある質問",
      "faq1Q": "右上のタイムスタンプが 09:25 のままになったり、営業時間外に 10/30 09:25 のような日付が表示されたりするのはなぜですか?",
      "faq1A": "これは、CSV ヘッダーから解析された台湾銀行の実際の最新の相場タイムスタンプを正直に反映しています。同銀行は平日の取引時間中にのみ相場を更新するため、時間外や週末の小切手では依然として最新の市場相場が返されます。今日以外の相場には短い日付のプレフィックスが自動的に表示され、マウスを移動すると正確な「Checked HH:mm」時間が表示されるため、更新が成功したことがわかります。",
      "faq2Q": "デフォルトの基本通貨を TWD から USD、JPY、または別の通貨に変更できますか?",
      "faq2A": "はい！ポップアップの右上にある ⚙ をクリックしてオプションを開き、24 の組み込み通貨のいずれかを基本通貨として選択します (デフォルトは TWD)。コンバーターと FX タイミング インサイト カードは両方とも、選択した基本通貨を中心に自動的に再計算されます。",
      "faq3Q": "この拡張機能は閲覧履歴やコンバージョンデータを収集しますか?",
      "faq3A": "一度もない。 Manifest V3 の最小特権原則に基づいて構築されており、ローカル ストレージと 3 つの公的金融データ ドメイン (台湾銀行、台湾中央銀行、open.er-api.com) のみを要求します。 Web ページを読み取ることはなく、すべての設定は chrome.storage.local 内に厳密に保存されます。",
      "faq4Q": "Edge、Brave、または Arc で動作しますか?",
      "faq4A": "はい！ Chromium ベースのブラウザ (Chrome、Edge、Brave、Arc、Vivaldi) は、開発者モードによる解凍されたフォルダーの直接読み込みをサポートしています。",
      "footerDesc": "台湾での日常支出、ショッピング、送金、為替計画のためのマルチソースのリアルタイム為替レート Chrome 拡張機能。",
      "footerRepo": "GitHub リポジトリ",
      "footerRelease": "v1.0.0 リリース",
      "footerDocsZh": "ドキュメント (繁中)",
      "footerDocsEn": "技術文書",
      "footerDisclaimer": "データ ソース: 台湾銀行の公開為替レート CSV、ExchangeRate-API オープン アクセス (MOP/INR/NOK/DKK 参照レート)、および台湾中央銀行 BP01D01。表示される相場、料金見積もり、およびトレンドタイミングの洞察は情報参考のみを目的としており、財務上のアドバイスを構成するものではありません。"
    },
    "ko": {
      "navFeatures": "특징",
      "navI18n": "8랭 인사이트",
      "navFees": "수수료 사전 설정",
      "navInstall": "설치하다",
      "navFaq": "FAQ",
      "navDownload": "v1.0.0 다운로드",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0",
      "heroTitlePre": "실시간 TWD 환율,",
      "heroTitleAccent": "툴바에서 한 번의 클릭",
      "heroDesc": "대만 은행의 실시간 현물 및 현금 시세, 24개 계층 통화, 최대 5년간의 중앙은행 과거 차트, 8개 언어의 동적 FX 타이밍 통찰력 카드를 결합하여 대만의 일일 지출, 쇼핑, 송금 및 FX 계획을 위해 제작되었습니다.",
      "heroBtnDownload": "v1.0.0(.zip) 다운로드",
      "heroBtnInstall": "4단계 설치 가이드",
      "heroBtnGithub": "GitHub에서 보기",
      "pillBot": "대만 은행 시세",
      "pillCbc": "5년간 CBC 동향",
      "pillI18n": "8개 언어 내장",
      "pillPrivacy": "제로 광고 · 추적 없음",
      "demoHint": "✨ 실시간 대화형 데모 — 금액을 입력하거나 ⇄를 클릭하거나 30D/1Y를 전환해 보세요.",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "실제 대만 FX를 위해 구축된 6가지 사려 깊은 원칙",
      "featSub": "실제 온라인 뱅킹, 현금창구, 카드수수료, 송금비용 등을 반영하여 미드마켓 환율을 뛰어넘는다.",
      "f1Title": "멀티소스 실시간 + 5년 역사",
      "f1Desc": "19개 핵심 통화에 대한 대만 은행 현물/현금 시세, MOP/INR/NOK/DKK에 대한 open.er-api.com 참조 환율 및 5년 중앙 은행 BP01D01 일일 추세.",
      "f2Title": "다이나믹 FX 타이밍 인사이트 카드",
      "f2Desc": "항상 동적 시간대 접두어 및 통화 이름(예: \"30D · TWD 약함 · JPY 구매 가격이 더 높음\")을 사용하여 1 [기본] ➔ [대상] 범위 위치(강함 / 범위 제한 / 약함)를 평가합니다.",
      "f3Title": "8개 언어 i18n 및 맞춤 기본 통화",
      "f3Desc": "zh-TW, en, id, vi, th, ja, ko, zh-CN 및 Chrome _locales를 지원합니다. 기본값은 TWD이며, Bank of Taiwan 및 CBC 라벨을 명확하게 유지하면서 기본 통화를 자유롭게 전환할 수 있습니다.",
      "f4Title": "시나리오 인식 전환 보호 장치",
      "f4Desc": "Base ➔ Target에서 외국 가격표를 편집하면 여전히 은행 판매율이 사용되므로 비용을 과소평가하지 않습니다. 은행 구매는 ⇄를 통해 명시적으로 교환한 경우에만 적용되며 원클릭 ↺ 재설정이 가능합니다.",
      "f5Title": "24개 계층 통화 및 다중 통화 동기화",
      "f5Desc": "1~5개의 대상 통화를 동시에 추적하고, ▲ / ▼를 통해 인라인으로 재정렬하고, 8개 언어 또는 기호로 필터링하고, JPY/KRW/VND/IDR을 쉼표를 사용하여 깨끗한 정수로 형식화합니다.",
      "f6Title": "종속성이 없는 Retina 캔버스 및 컴팩트 UI",
      "f6Desc": "스크롤 없는 명확성을 위해 Chrome의 600px 팝업 캡 아래에 신중하게 예산이 책정된 대만 빨간색/녹색 아래 팔레트와 호버 십자선이 포함된 기본 HTML5 캔버스 차트입니다.",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "실시간 8개 언어 FX Timing Insight 미리보기",
      "i18nSub": "Strong, Range-Bound 및 Weak 통찰력이 대상 통화를 동적으로 주입하는 방법을 보려면 아래 언어를 선택하십시오(JPY 예).",
      "stateStrongMeta": "상대. 높음 · >= 70%",
      "stateNeutralMeta": "중간 범위 · 31% ~ 69%",
      "stateWeakMeta": "상대. 낮음 · <= 30%",
      "stateStrongNote": "강력한 기준통화: 목표통화 구매 비용이 저렴하고 수입에 유리합니다.",
      "stateNeutralNote": "범위 제한 금리: 점진적인 FX 구매 및 일반적인 일정에 적합한 균형 잡힌 수준입니다.",
      "stateWeakNote": "약한 기본 통화: 목표 통화 구매 가격이 더 높습니다. FX를 다시 변환하는 수출업자에게 유리합니다.",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "2×3 인기 있는 해외 카드 수수료 사전 설정",
      "feeSub": "대만에서 가장 일반적인 국제 쇼핑 및 대리 결제 시나리오를 위한 사전 설정과 사용자 정의 0%~20% 입력이 내장되어 있습니다.",
      "fee1Title": "표준해외카드",
      "fee1Desc": "아마존, 올리브영, 낙천 및 해외 매장의 경우 해외 카드 수수료 일반 1.5%",
      "fee2Title": "수수료 없음 / 이중 통화",
      "fee2Desc": "이중 통화 카드 직접 FX 청구 또는 캐시백으로 해외 거래 수수료 상쇄",
      "fee3Title": "타오바오 / 플랫폼 수수료",
      "fee3Desc": "타오바오 카드 체크아웃 플랫폼 추가요금 또는 해외 쇼핑 서비스 수수료",
      "fee4Title": "타오바오 + 은행 합계",
      "fee4Desc": "플랫폼 수수료 3% + 해외은행 거래수수료 1.5% 합산",
      "fee5Title": "PayPal 국경 간",
      "fee5Desc": "PayPal FX 체크아웃을 통한 Gmarket 또는 Western 온라인 상점에 대한 참조 버퍼",
      "fee6Title": "프록시/확산 버퍼",
      "fee6Desc": "Mercari Japan 또는 한국 대리 매수 및 환율 스프레드를 위한 추가 완충 장치",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "세 가지 공개 데이터 소스 × 개인 정보 보호 우선 MV3 디자인",
      "archSub": "모든 API 호출은 로컬 캐싱(백엔드 서버 없음, 추적 없음)을 사용하여 허용 목록에 있는 Manifest V3 백그라운드 서비스 워커를 통해 라우팅됩니다.",
      "stat1Label": "계층화된 내장 통화",
      "stat2Label": "현지화된 언어",
      "stat3Label": "CBC 역사적 거래일",
      "stat4Label": "광고 및 사용자 추적",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "간단한 4단계로 준비(개발자 설정 없음)",
      "installSub": "Google Chrome, Microsoft Edge, Brave, Arc 및 모든 Chromium 기반 브라우저에서 작동합니다.",
      "step1Title": "v1.0.0 아카이브 다운로드",
      "step1Desc": "GitHub 릴리스에서 twd-rate-pulse-v1.0.0.zip을 다운로드하려면 아래 버튼을 클릭하세요.",
      "step2Title": "영구 폴더로 추출",
      "step2Desc": "영구 로컬 디렉터리에 압축을 푼다(manifest.json이 폴더 루트에 직접 있는지 확인).",
      "step3Title": "압축이 풀린 확장 프로그램 로드",
      "step3Desc": "chrome://extensions/를 열고 오른쪽 상단에서 개발자 모드를 활성화한 다음 압축이 풀린 항목 로드를 클릭하세요.",
      "step4Title": "툴바에 고정",
      "step4Desc": "확장 퍼즐 메뉴에서 TWD RatePulse를 고정하고 언제든지 ⚙를 클릭하여 언어 및 통화를 맞춤설정하세요.",
      "installBtn": "twd-rate-pulse-v1.0.0.zip 다운로드",
      "installReleaseLink": "GitHub에서 전체 v1.0.0 릴리스 노트 읽기 →",
      "faqEyebrow": "FAQ",
      "faqTitle": "자주 묻는 질문",
      "faq1Q": "오른쪽 상단 타임스탬프가 09:25에 유지되거나 영업 시간 이후 10/30 09:25와 같은 날짜를 표시하는 이유는 무엇입니까?",
      "faq1A": "이는 CSV 헤더에서 구문 분석된 대만 은행의 실제 최신 견적 타임스탬프를 정직하게 반영합니다. 은행은 주중 거래 시간에만 시세를 업데이트하므로 영업 시간 외 및 주말 수표에서는 여전히 마지막 시장 시세를 반환합니다. 오늘이 아닌 인용문에는 짧은 날짜 접두사가 자동으로 표시되며, 마우스를 가져가면 정확한 \"확인된 HH:mm\" 시간이 표시되므로 새로 고침이 성공했음을 알 수 있습니다.",
      "faq2Q": "기본 기본 통화를 TWD에서 USD, JPY 또는 다른 통화로 변경할 수 있나요?",
      "faq2A": "예! 팝업 오른쪽 상단에 있는 ⚙를 클릭하여 옵션을 열고 24개의 내장 통화 중 하나를 기본 통화로 선택하세요(기본값은 TWD). 변환기와 FX 타이밍 통찰력 카드 모두 선택한 기본 통화를 중심으로 자동으로 다시 계산됩니다.",
      "faq3Q": "이 확장 프로그램은 검색 기록이나 전환 데이터를 수집합니까?",
      "faq3A": "절대. Manifest V3 최소 권한 원칙에 따라 구축된 이 제품은 로컬 스토리지와 3개의 공용 금융 데이터 도메인(대만 은행, 대만 중앙 은행, open.er-api.com)만 요청합니다. 웹페이지를 읽지 않으며 모든 기본 설정을 chrome.storage.local 내에 엄격하게 저장합니다.",
      "faq4Q": "Edge, Brave 또는 Arc에서 작동합니까?",
      "faq4A": "예! 모든 Chromium 기반 브라우저(Chrome, Edge, Brave, Arc, Vivaldi)는 개발자 모드를 통해 압축이 풀린 폴더를 직접 로드하는 것을 지원합니다.",
      "footerDesc": "대만의 일일 지출, 쇼핑, 송금 및 외환 계획을 위한 다중 소스 실시간 환율 Chrome 확장 프로그램입니다.",
      "footerRepo": "GitHub 저장소",
      "footerRelease": "v1.0.0 출시",
      "footerDocsZh": "문서(繁中)",
      "footerDocsEn": "기술 문서",
      "footerDisclaimer": "데이터 소스: 대만 은행 공개 환율 CSV, ExchangeRate-API Open Access(MOP/INR/NOK/DKK 기준 환율) 및 대만 중앙 은행 BP01D01. 표시된 견적, 수수료 추정 및 추세 타이밍 통찰력은 정보 참조용일 뿐이며 재정적 조언을 구성하지 않습니다."
    },
    "zh-CN": {
      "navFeatures": "特征",
      "navI18n": "8-Lang 见解",
      "navFees": "费用预设",
      "navInstall": "安装",
      "navFaq": "常问问题",
      "navDownload": "下载v1.0.0",
      "heroBadge": "Chrome Extension · Manifest V3 · v1.0.0",
      "heroTitlePre": "实时新台币汇率，",
      "heroTitleAccent": "一键单击工具栏",
      "heroDesc": "结合了台湾银行实时现货和现金报价、24 种分级货币、长达 5 年的央行历史图表以及 8 种语言的动态外汇时机洞察卡，专为台湾的日常支出、购物、汇款和外汇规划而设计。",
      "heroBtnDownload": "下载 v1.0.0 (.zip)",
      "heroBtnInstall": "4 步安装指南",
      "heroBtnGithub": "在 GitHub 上查看",
      "pillBot": "台湾银行行情",
      "pillCbc": "五年 CBC 趋势",
      "pillI18n": "内置 8 种语言",
      "pillPrivacy": "零广告·无追踪",
      "demoHint": "✨ 现场互动演示 — 尝试输入金额，单击 ⇄，或切换 30D / 1Y",
      "featEyebrow": "KEY FEATURES",
      "featTitle": "为现实世界的台湾外汇打造的六大深思熟虑的支柱",
      "featSub": "超出中间市场费率，反映实际的网上银行、现金柜台、卡费和汇款成本",
      "f1Title": "多源实时+5年历史",
      "f1Desc": "台湾银行 19 种核心货币现货/现金报价、open.er-api.com 澳门币/印度卢比/挪威克朗/丹麦克朗参考汇率以及 5 年央行 BP01D01 每日走势。",
      "f2Title": "动态 FX 时序洞察卡",
      "f2Desc": "始终使用动态时间范围前缀和货币名称（例如，“30D · TWD 弱 · 购买日元的价格更高”）评估 1 [基础] ➔ [目标] 范围位置（强/范围限制/弱）。",
      "f3Title": "8 种语言 i18n 和自定义基础货币",
      "f3Desc": "支持 zh-TW、en、id、vi、th、ja、ko 和 zh-CN 以及 Chrome _locales。默认为 TWD，让您自由切换基础货币，同时保持台湾银行和 CBC 标签清晰。",
      "f4Title": "场景感知转换保障措施",
      "f4Desc": "在 Base ➔ Target 下编辑外国价格标签仍使用银行卖出价，因此您永远不会低估成本；银行买入仅适用于通过 ⇄ 明确交换并一键 ↺ 重置的情况。",
      "f5Title": "24 级货币及多币种同步",
      "f5Desc": "同时跟踪 1-5 种目标货币，通过 ▲ / ▼ 重新排序，以 8 种语言或符号进行过滤，并将 JPY/KRW/VND/IDR 格式化为带逗号的干净整数。",
      "f6Title": "零依赖 Retina Canvas 和紧凑的 UI",
      "f6Desc": "原生 HTML5 Canvas 图表，带有台湾向上/向下绿色调色板和悬停十字准线，在 Chrome 的 600 像素弹出窗口上限下仔细预算，以实现无滚动的清晰度。",
      "i18nEyebrow": "8-LANGUAGE FX INSIGHTS",
      "i18nTitle": "实时 8 语言 FX Timing Insight 预览",
      "i18nSub": "选择下面的任何语言，查看强、区间和弱洞察如何动态注入目标货币（日元示例）",
      "stateStrongMeta": "相对。高 · >= 70%",
      "stateNeutralMeta": "中档 · 31% ~ 69%",
      "stateWeakMeta": "相对。低 · <= 30%",
      "stateStrongNote": "坚挺的基础货币：购买目标货币更便宜，有利于进口。",
      "stateNeutralNote": "区间汇率：适合逐步外汇购买和正常计划的平衡水平。",
      "stateWeakNote": "基础货币疲弱：购买目标货币的价格更高；有利于出口商兑换回外汇。",
      "feeEyebrow": "CROSS-BORDER SHOPPING",
      "feeTitle": "2×3热门跨境卡费率预设",
      "feeSub": "针对台湾最常见的国际购物和代理结账场景的内置预设，以及自定义 0%–20% 输入",
      "fee1Title": "标准海外卡",
      "fee1Desc": "亚马逊、Olive Young、乐天及海外商店的国际卡费用通常为 1.5%",
      "fee2Title": "免费/双币",
      "fee2Desc": "双币卡直接外汇结算或现金返还抵消国外交易费用",
      "fee3Title": "淘宝/平台费用",
      "fee3Desc": "淘宝卡结账平台附加费或跨境购物服务费",
      "fee4Title": "淘宝+银行合计",
      "fee4Desc": "综合3%平台附加费加1.5%海外银行交易费",
      "fee5Title": "贝宝跨境",
      "fee5Desc": "通过 PayPal FX 结帐为 Gmarket 或西方在线商店提供参考缓冲区",
      "fee6Title": "代理/传播缓冲区",
      "fee6Desc": "Mercari 日本或韩国代理购买和价差的额外缓冲",
      "archEyebrow": "TRANSPARENT ARCHITECTURE",
      "archTitle": "三大公开数据源×隐私第一的MV3设计",
      "archSub": "所有 API 调用都通过具有本地缓存​​的允许列表 Manifest V3 后台服务工作线程进行路由 — 零后端服务器、零跟踪",
      "stat1Label": "分层内置货币",
      "stat2Label": "本地化语言",
      "stat3Label": "CBC 历史交易日",
      "stat4Label": "广告和用户跟踪",
      "installEyebrow": "QUICK INSTALL",
      "installTitle": "只需 4 个简单步骤即可完成（无需开发设置）",
      "installSub": "适用于 Google Chrome、Microsoft Edge、Brave、Arc 和所有基于 Chromium 的浏览器",
      "step1Title": "下载 v1.0.0 存档",
      "step1Desc": "单击下面的按钮从 GitHub Releases 下载 twd-rate-pulse-v1.0.0.zip。",
      "step2Title": "解压到永久文件夹",
      "step2Desc": "解压缩到永久本地目录（验证manifest.json 直接位于文件夹根目录）。",
      "step3Title": "加载解压的扩展",
      "step3Desc": "打开chrome://extensions/，右上角启用开发者模式，点击加载解压。",
      "step4Title": "固定到您的工具栏",
      "step4Desc": "从扩展拼图菜单中固定 TWD RatePulse，然后随时单击 ⚙ 自定义语言和货币。",
      "installBtn": "下载 twd-rate-pulse-v1.0.0.zip",
      "installReleaseLink": "在 GitHub 上阅读完整的 v1.0.0 发行说明 →",
      "faqEyebrow": "FAQ",
      "faqTitle": "常见问题解答",
      "faq1Q": "为什么右上角的时间戳停留在 09:25 或在下班后显示类似 10/30 09:25 的日期？",
      "faq1A": "它诚实地反映了台湾银行从 CSV 标头解析出的实际最新报价时间戳。由于银行仅在工作日交易时间内更新报价，盘后和周末检查仍会返回最后的市场报价。非今日报价会自动显示一个短日期前缀，并且悬停会显示准确的“检查 HH:mm”时间，以便您知道刷新成功。",
      "faq2Q": "我可以将默认基础货币从新台币更改为美元、日元或其他货币吗？",
      "faq2A": "是的！单击弹出窗口右上角的 ⚙ 打开选项，然后选择 24 种内置货币中的任意一种作为您的基础货币（默认为 TWD）。转换器和外汇计时洞察卡都会围绕您选择的基础货币自动重新计算。",
      "faq3Q": "此扩展程序是否收集浏览历史记录或转换数据？",
      "faq3A": "绝不。它根据 Manifest V3 最低权限原则构建，仅请求本地存储和三个公共金融数据域（台湾银行、台湾中央银行、open.er-api.com）。它从不读取网页并将所有首选项严格存储在 chrome.storage.local 内。",
      "faq4Q": "它适用于 Edge、Brave 或 Arc 吗？",
      "faq4A": "是的！任何基于 Chromium 的浏览器（Chrome、Edge、Brave、Arc、Vivaldi）都支持通过开发者模式直接加载解压的文件夹。",
      "footerDesc": "多源实时汇率 Chrome 扩展程序，用于台湾的日常消费、购物、汇款和外汇规划。",
      "footerRepo": "GitHub 存储库",
      "footerRelease": "v1.0.0 发布",
      "footerDocsZh": "文档 (繁中)",
      "footerDocsEn": "技术文档",
      "footerDisclaimer": "数据来源：台湾银行公开汇率 CSV、ExchangeRate-API Open Access（MOP/INR/NOK/DKK 参考汇率）、台湾中央银行 BP01D01。显示的报价、费用估算和趋势时机见解仅供参考，并不构成财务建议。"
    }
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
    pageLang = Object.prototype.hasOwnProperty.call(PAGE_I18N, lang) ? lang : 'zh-TW';
    const languageTags = { 'zh-TW': 'zh-Hant-TW', en: 'en', id: 'id', vi: 'vi', th: 'th', ja: 'ja', ko: 'ko', 'zh-CN': 'zh-Hans-CN' };
    const meta = PAGE_META[pageLang] || PAGE_META.en;
    document.documentElement.lang = languageTags[pageLang];
    document.title = pageLang === 'zh-TW' ? PAGE_META['zh-TW'].title : 'TWD RatePulse — ' + PAGE_I18N[pageLang].heroTitleAccent;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', PAGE_I18N[pageLang].heroDesc || meta.description);

    const dict = PAGE_I18N[pageLang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    const languageSelect = document.getElementById('pageLanguageSelect');
    if (languageSelect) languageSelect.value = pageLang;
    const languageLabel = document.getElementById('pageLanguageLabel');
    if (languageLabel) {
      const labels = {
        'zh-TW': '選擇網站語言',
        en: 'Website language',
        id: 'Bahasa situs',
        vi: 'Ngôn ngữ trang web',
        th: 'ภาษาของเว็บไซต์',
        ja: 'サイトの表示言語',
        ko: '웹사이트 언어',
        'zh-CN': '选择网站语言',
      };
      languageLabel.textContent = labels[pageLang];
    }
    const sourceImage = document.getElementById('sourcesFlowImage');
    if (sourceImage) sourceImage.src = './assets/svg/sources-flow.' + pageLang + '.svg';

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
    const pageLanguageSelect = document.getElementById('pageLanguageSelect');
    if (pageLanguageSelect) {
      pageLanguageSelect.addEventListener('change', function () {
        applyPageLanguage(pageLanguageSelect.value);
      });
    }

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
      const queryLocales = { en: 'en', id: 'id', vi: 'vi', th: 'th', ja: 'ja', ko: 'ko', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW', zh: 'zh-TW' };
      queryLang = queryLocales[rawLang] || null;
    } catch (_) {
      // ignore
    }

    let savedLang = null;
    try {
      savedLang = localStorage.getItem('twdRatePulseLandingLang');
    } catch (_) {
      // ignore
    }
    const browserLocale = (navigator.language || '').toLowerCase();
    const detected = browserLocale.startsWith('zh-cn') || browserLocale.startsWith('zh-hans') ? 'zh-CN'
      : browserLocale.startsWith('zh') ? 'zh-TW'
        : ['en', 'id', 'vi', 'th', 'ja', 'ko'].find(function (code) { return browserLocale.startsWith(code); }) || 'zh-TW';
    applyPageLanguage(queryLang || savedLang || detected);
  });
})();
