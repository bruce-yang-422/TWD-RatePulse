import {
  formatI18nText,
  getLocalizedCurrencyName,
  type SupportedLocale,
} from '../i18n'

export type TrendInsightState = 'strong' | 'neutral' | 'weak'

export interface TrendInsightCopy {
  /** 左側狀態徽章短文字（如「台幣偏強」「美元偏弱」「區間震盪」） */
  badge: string
  /** 換匯／買幣短解讀（支援動態帶入目標幣別 {currency} / {code}） */
  consumerTip: string
  /** 進出口時機短解讀 */
  tradeTip: string
  /** 滑鼠懸停完整解讀說明 */
  tooltip: string
}

export interface ResolvedTrendInsight extends TrendInsightCopy {
  state: TrendInsightState
  positionPct: number
  baseCurrency: string
  targetCurrency: string
}

/** 固定以 1 [基準貨幣] 兌 [目標貨幣] 之區間相對位置（0~100%）判斷強弱狀態 */
export function getTrendInsightState(basePositionPct: number): TrendInsightState {
  if (basePositionPct >= 70) return 'strong'
  if (basePositionPct <= 30) return 'weak'
  return 'neutral'
}

/** 取得適合放進左側徽章的基準貨幣簡稱 */
function getShortBaseLabel(baseCode: string, locale: SupportedLocale): string {
  const code = baseCode.toUpperCase()
  if (locale === 'zh-TW') {
    if (code === 'TWD') return '台幣'
    const name = getLocalizedCurrencyName(code, locale)
    return name.length <= 3 ? name : code
  }
  if (locale === 'zh-CN') {
    if (code === 'TWD') return '台币'
    const name = getLocalizedCurrencyName(code, locale)
    return name.length <= 3 ? name : code
  }
  return code
}

/** 取得適合放進單行卡片的目標貨幣簡稱（中文／日文優先顯示在地幣別名，過長則回退 3 碼代號） */
function getShortTargetLabel(targetCode: string, locale: SupportedLocale): string {
  const code = targetCode.toUpperCase()
  if (locale === 'zh-TW') {
    if (code === 'TWD') return '台幣'
    const name = getLocalizedCurrencyName(code, locale)
    return name.length <= 4 ? name : code
  }
  if (locale === 'zh-CN') {
    if (code === 'TWD') return '台币'
    const name = getLocalizedCurrencyName(code, locale)
    return name.length <= 4 ? name : code
  }
  if (locale === 'ja') {
    const name = getLocalizedCurrencyName(code, locale)
    return name.length <= 4 ? name : code
  }
  return code
}

export const TREND_INSIGHT_MESSAGES: Record<
  SupportedLocale,
  Record<TrendInsightState, TrendInsightCopy>
> = {
  'zh-TW': {
    strong: {
      badge: '{base}偏強',
      consumerTip: '買{currency}較便宜',
      tradeTip: '有利進口',
      tooltip: '{base}偏強（相對高點）：買{currencyFull}成本較低，適合換匯、外幣理財或海外消費；有利進口採購',
    },
    neutral: {
      badge: '區間震盪',
      consumerTip: '換匯價格持平',
      tradeTip: '進出口均衡',
      tooltip: '匯率平穩（區間中段）：{currencyFull}換匯價格持平，可依需求分批小額換匯；進出口均衡',
    },
    weak: {
      badge: '{base}偏弱',
      consumerTip: '買{currency}變貴',
      tradeTip: '有利出口',
      tooltip: '{base}偏弱（相對低點）：買{currencyFull}成本較高建議觀望；出口外幣換回{base}更有利',
    },
  },
  en: {
    strong: {
      badge: '{base} Strong',
      consumerTip: 'Cheaper to buy {code}',
      tradeTip: 'Good for imports',
      tooltip: 'Strong {base} (Rel. High): Cheaper to buy {code} — great for FX savings, travel, or imports',
    },
    neutral: {
      badge: 'Range-Bound',
      consumerTip: 'Neutral {code} rate',
      tradeTip: 'Balanced trade',
      tooltip: 'Neutral Range (Mid): Balanced {code} rate suitable for gradual FX buying & normal trade',
    },
    weak: {
      badge: '{base} Weak',
      consumerTip: 'Pricier to buy {code}',
      tradeTip: 'Good for exports',
      tooltip: 'Weak {base} (Rel. Low): Pricier to buy {code}; favorable for exporters converting {code} to {base}',
    },
  },
  id: {
    strong: {
      badge: '{base} Kuat',
      consumerTip: 'Beli {code} lebih murah',
      tradeTip: 'Baik untuk impor',
      tooltip: '{base} Kuat (Tinggi): Beli {code} lebih murah — bagus untuk kirim uang, tabungan valas, & impor',
    },
    neutral: {
      badge: 'Stabil',
      consumerTip: 'Kurs {code} stabil',
      tradeTip: 'Seimbang',
      tooltip: 'Kurs Stabil (Menengah): Kurs {code} wajar — cocok untuk tukar bertahap sesuai kebutuhan',
    },
    weak: {
      badge: '{base} Lemah',
      consumerTip: 'Beli {code} lebih mahal',
      tradeTip: 'Baik untuk ekspor',
      tooltip: '{base} Lemah (Rendah): Beli {code} lebih mahal; lebih menguntungkan untuk konversi ekspor ke {base}',
    },
  },
  vi: {
    strong: {
      badge: '{base} Mạnh',
      consumerTip: 'Mua {code} rẻ hơn',
      tradeTip: 'Lợi thế nhập khẩu',
      tooltip: '{base} Mạnh (Vùng cao): Mua {code} rẻ hơn — thuận lợi cho chuyển tiền, tích lũy ngoại tệ & nhập khẩu',
    },
    neutral: {
      badge: 'Ổn định',
      consumerTip: 'Tỷ giá {code} ổn định',
      tradeTip: 'Cân bằng',
      tooltip: 'Biến động trung bình: Tỷ giá {code} ổn định — phù hợp đổi chia nhỏ từng đợt',
    },
    weak: {
      badge: '{base} Yếu',
      consumerTip: 'Mua {code} đắt hơn',
      tradeTip: 'Lợi thế xuất khẩu',
      tooltip: '{base} Yếu (Vùng thấp): Mua {code} đắt hơn; có lợi cho xuất khẩu thu {code} đổi về {base}',
    },
  },
  th: {
    strong: {
      badge: '{base} แข็ง',
      consumerTip: 'ซื้อ {code} ถูกลง',
      tradeTip: 'ดีต่อการนำเข้า',
      tooltip: '{base} แข็งค่า (โซนสูง): ซื้อ {code} ถูกลง เหมาะสำหรับแลกเงิน ออมสกุลเงินต่างประเทศ และลดต้นทุนนำเข้า',
    },
    neutral: {
      badge: 'ทรงตัว',
      consumerTip: 'เรท {code} ทรงตัว',
      tradeTip: 'สมดุล',
      tooltip: 'แกว่งตัวกลางกรอบ: เรท {code} ทรงตัว เหมาะสำหรับทยอยแลกตามแผนการใช้งาน',
    },
    weak: {
      badge: '{base} อ่อน',
      consumerTip: 'ซื้อ {code} แพงขึ้น',
      tradeTip: 'ดีต่อการส่งออก',
      tooltip: '{base} อ่อนค่า (โซนต่ำ): ซื้อ {code} แพงขึ้น แต่เป็นผลดีต่อผู้ส่งออกที่รับ {code} แลกกลับเป็น {base}',
    },
  },
  ja: {
    strong: {
      badge: '{base}高',
      consumerTip: '{currency}買いがお得',
      tradeTip: '輸入に有利',
      tooltip: '{baseFull}高（高値圏）：{currencyFull}購入・両替がお得／輸入コスト低下',
    },
    neutral: {
      badge: 'レンジ推移',
      consumerTip: '{currency}相場は横ばい',
      tradeTip: '均衡',
      tooltip: 'レンジ中位：{currencyFull}相場は横ばい／分散両替に適した水準',
    },
    weak: {
      badge: '{base}安',
      consumerTip: '{currency}買いが割高',
      tradeTip: '輸出に有利',
      tooltip: '{baseFull}安（安値圏）：{currencyFull}購入が割高／輸出企業の外貨受取に有利',
    },
  },
  ko: {
    strong: {
      badge: '{base} 강세',
      consumerTip: '{code} 매수 유리',
      tradeTip: '수입 유리',
      tooltip: '{baseFull} 강세(고점 구간): {code} 매수·환전에 유리하며 수입 원가 하락',
    },
    neutral: {
      badge: '박스권 횡보',
      consumerTip: '{code} 환율 안정',
      tradeTip: '균형',
      tooltip: '중간 구간: {code} 환율 안정적 — 필요에 따라 분할 환전에 적합',
    },
    weak: {
      badge: '{base} 약세',
      consumerTip: '{code} 매수 부담',
      tradeTip: '수출 유리',
      tooltip: '{baseFull} 약세(저점 구간): {code} 매수 비용 증가 / 수출 대금 환전에 유리',
    },
  },
  'zh-CN': {
    strong: {
      badge: '{base}偏强',
      consumerTip: '买{currency}较便宜',
      tradeTip: '有利进口',
      tooltip: '{base}偏强（相对高点）：买{currencyFull}成本较低，适合换汇、外币理财或海外消费；有利进口采购',
    },
    neutral: {
      badge: '区间震荡',
      consumerTip: '换汇价格持平',
      tradeTip: '进出口均衡',
      tooltip: '汇率平稳（区间中段）：{currencyFull}换汇价格持平，可按需分批小额换汇；进出口均衡',
    },
    weak: {
      badge: '{base}偏弱',
      consumerTip: '买{currency}变贵',
      tradeTip: '有利出口',
      tooltip: '{base}偏弱（相对低点）：买{currencyFull}成本较高建议观望；出口外币换回{base}更有利',
    },
  },
}

export function getTrendInsight(
  basePositionPct: number,
  locale: SupportedLocale,
  baseCurrency = 'TWD',
  targetCurrency = 'JPY'
): ResolvedTrendInsight {
  const baseCode = (baseCurrency || 'TWD').toUpperCase()
  const targetCode = (targetCurrency || 'JPY').toUpperCase()
  const clamped = Math.max(0, Math.min(100, Math.round(basePositionPct)))
  const state = getTrendInsightState(clamped)
  const localePack = TREND_INSIGHT_MESSAGES[locale] ?? TREND_INSIGHT_MESSAGES['zh-TW']
  const raw = localePack[state]

  const base = getShortBaseLabel(baseCode, locale)
  const baseFull = getLocalizedCurrencyName(baseCode, locale)
  const currency = getShortTargetLabel(targetCode, locale)
  const currencyFull = getLocalizedCurrencyName(targetCode, locale)

  const params = {
    base,
    baseFull,
    baseCode,
    currency,
    currencyFull,
    code: targetCode,
  }

  return {
    state,
    positionPct: clamped,
    baseCurrency: baseCode,
    targetCurrency: targetCode,
    badge: formatI18nText(raw.badge, params),
    consumerTip: formatI18nText(raw.consumerTip, params),
    tradeTip: formatI18nText(raw.tradeTip, params),
    tooltip: formatI18nText(raw.tooltip, params),
  }
}
