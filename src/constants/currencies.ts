export type CurrencyTier = 1 | 2 | 3

export interface CurrencyMeta {
  /** ISO 4217 貨幣代碼 */
  code: string
  /** 繁體中文正式名稱 */
  name: string
  /** 英文名稱（供關鍵字搜尋） */
  englishName: string
  /** 貨幣符號 */
  symbol: string
  /** 分級：1=核心常用, 2=旅遊與投資常用, 3=延伸支援 */
  tier: CurrencyTier
  /** 排序權重 */
  order: number
  /** 常用中文／英文別稱（供搜尋容錯） */
  aliases: string[]
}

/** 內建完整 24 種貨幣定義（三級分層） */
export const CURRENCY_CATALOG: CurrencyMeta[] = [
  // 第一級：核心常用貨幣（7 種）
  {
    code: 'TWD',
    name: '新臺幣',
    englishName: 'New Taiwan Dollar',
    symbol: 'NT$',
    tier: 1,
    order: 0,
    aliases: ['台幣', '新台幣', 'ntd', 'taiwan'],
  },
  {
    code: 'USD',
    name: '美元',
    englishName: 'US Dollar',
    symbol: '$',
    tier: 1,
    order: 1,
    aliases: ['美金', 'usa', 'america', 'dollar'],
  },
  {
    code: 'JPY',
    name: '日圓',
    englishName: 'Japanese Yen',
    symbol: '¥',
    tier: 1,
    order: 2,
    aliases: ['日幣', '日元', 'japan', 'yen'],
  },
  {
    code: 'KRW',
    name: '韓元',
    englishName: 'South Korean Won',
    symbol: '₩',
    tier: 1,
    order: 3,
    aliases: ['韓幣', '韓圜', 'korea', 'won'],
  },
  {
    code: 'CNY',
    name: '人民幣',
    englishName: 'Chinese Yuan',
    symbol: '¥',
    tier: 1,
    order: 4,
    aliases: ['rmb', 'renminbi', 'china', '陸幣'],
  },
  {
    code: 'HKD',
    name: '港幣',
    englishName: 'Hong Kong Dollar',
    symbol: 'HK$',
    tier: 1,
    order: 5,
    aliases: ['港元', 'hong kong'],
  },
  {
    code: 'EUR',
    name: '歐元',
    englishName: 'Euro',
    symbol: '€',
    tier: 1,
    order: 6,
    aliases: ['europe', 'eurozone'],
  },

  // 第二級：旅遊及投資常用貨幣（9 種）
  {
    code: 'THB',
    name: '泰銖',
    englishName: 'Thai Baht',
    symbol: '฿',
    tier: 2,
    order: 7,
    aliases: ['泰幣', 'thailand', 'baht'],
  },
  {
    code: 'SGD',
    name: '新加坡幣',
    englishName: 'Singapore Dollar',
    symbol: 'S$',
    tier: 2,
    order: 8,
    aliases: ['新幣', '坡幣', '新加坡元', 'singapore'],
  },
  {
    code: 'VND',
    name: '越南盾',
    englishName: 'Vietnamese Dong',
    symbol: '₫',
    tier: 2,
    order: 9,
    aliases: ['越盾', 'vietnam', 'dong'],
  },
  {
    code: 'GBP',
    name: '英鎊',
    englishName: 'British Pound',
    symbol: '£',
    tier: 2,
    order: 10,
    aliases: ['pound', 'sterling', 'uk', 'britain'],
  },
  {
    code: 'AUD',
    name: '澳幣',
    englishName: 'Australian Dollar',
    symbol: 'A$',
    tier: 2,
    order: 11,
    aliases: ['澳元', 'australia'],
  },
  {
    code: 'CAD',
    name: '加拿大幣',
    englishName: 'Canadian Dollar',
    symbol: 'C$',
    tier: 2,
    order: 12,
    aliases: ['加幣', 'canada'],
  },
  {
    code: 'MYR',
    name: '馬來西亞令吉',
    englishName: 'Malaysian Ringgit',
    symbol: 'RM',
    tier: 2,
    order: 13,
    aliases: ['馬幣', '馬來幣', '馬來西亞幣', 'malaysia', 'ringgit'],
  },
  {
    code: 'PHP',
    name: '菲律賓披索',
    englishName: 'Philippine Peso',
    symbol: '₱',
    tier: 2,
    order: 14,
    aliases: ['披索', '菲幣', 'philippines', 'peso'],
  },
  {
    code: 'IDR',
    name: '印尼盾',
    englishName: 'Indonesian Rupiah',
    symbol: 'Rp',
    tier: 2,
    order: 15,
    aliases: ['印尼盧比', 'indonesia', 'rupiah'],
  },

  // 第三級：延伸支援貨幣（8 種）
  {
    code: 'CHF',
    name: '瑞士法郎',
    englishName: 'Swiss Franc',
    symbol: 'CHF',
    tier: 3,
    order: 16,
    aliases: ['瑞郎', 'switzerland', 'franc'],
  },
  {
    code: 'NZD',
    name: '紐西蘭幣',
    englishName: 'New Zealand Dollar',
    symbol: 'NZ$',
    tier: 3,
    order: 17,
    aliases: ['紐幣', '紐元', 'new zealand'],
  },
  {
    code: 'MOP',
    name: '澳門幣',
    englishName: 'Macanese Pataca',
    symbol: 'MOP$',
    tier: 3,
    order: 18,
    aliases: ['葡幣', '澳門元', 'macau', 'macao', 'pataca'],
  },
  {
    code: 'INR',
    name: '印度盧比',
    englishName: 'Indian Rupee',
    symbol: '₹',
    tier: 3,
    order: 19,
    aliases: ['盧比', 'india', 'rupee'],
  },
  {
    code: 'SEK',
    name: '瑞典克朗',
    englishName: 'Swedish Krona',
    symbol: 'kr',
    tier: 3,
    order: 20,
    aliases: ['瑞典幣', 'sweden', 'krona'],
  },
  {
    code: 'NOK',
    name: '挪威克朗',
    englishName: 'Norwegian Krone',
    symbol: 'kr',
    tier: 3,
    order: 21,
    aliases: ['挪威幣', 'norway', 'krone'],
  },
  {
    code: 'DKK',
    name: '丹麥克朗',
    englishName: 'Danish Krone',
    symbol: 'kr',
    tier: 3,
    order: 22,
    aliases: ['丹麥幣', 'denmark', 'krone'],
  },
  {
    code: 'ZAR',
    name: '南非蘭特',
    englishName: 'South African Rand',
    symbol: 'R',
    tier: 3,
    order: 23,
    aliases: ['南非幣', 'south africa', 'rand'],
  },
]

export const CURRENCY_META_MAP = new Map<string, CurrencyMeta>(
  CURRENCY_CATALOG.map((item) => [item.code, item])
)

/** 預設快速顯示之 8 種常用貨幣（含 TWD 與最常用 7 種外幣） */
export const DEFAULT_QUICK_CODES = ['TWD', 'USD', 'JPY', 'KRW', 'CNY', 'HKD', 'EUR', 'THB']

/** 後台快捷點選之 8 種熱門外幣 */
export const POPULAR_FOREIGN_QUICK_CODES = ['USD', 'JPY', 'KRW', 'CNY', 'HKD', 'EUR', 'THB', 'SGD']

import { getLocalizedCurrencyName, type SupportedLocale } from '../i18n'

/** 依中文名稱、英文名稱、目前語系名稱、ISO 4217 代碼、符號與別稱比對搜尋關鍵字 */
export function matchCurrencyKeyword(
  code: string,
  pattern: string,
  locale: SupportedLocale = 'zh-TW'
): boolean {
  const kw = pattern.trim().toLowerCase()
  if (!kw) return true

  const upper = code.toUpperCase()
  const meta = CURRENCY_META_MAP.get(upper)
  const localized = getLocalizedCurrencyName(upper, locale).toLowerCase()
  if (!meta) {
    return upper.toLowerCase().includes(kw) || localized.includes(kw)
  }

  return (
    meta.code.toLowerCase().includes(kw) ||
    meta.name.toLowerCase().includes(kw) ||
    meta.englishName.toLowerCase().includes(kw) ||
    localized.includes(kw) ||
    meta.symbol.toLowerCase().includes(kw) ||
    meta.aliases.some((alias) => alias.toLowerCase().includes(kw))
  )
}
