import type { LocaleSetting } from '../i18n'

export type RateMode = 'spot' | 'cash'
export type TradeSide = 'sell' | 'buy'
export type TrendRangeDays = 30 | 90 | 180 | 260 | 520 | 1300

export type RateSource = 'bot' | 'reference'

export interface CurrencyOption {
  code: string
  name: string
  symbol: string
  tier: 1 | 2 | 3
}

/** 使用者後台偏好設定（儲存於 chrome.storage.local） */
export interface UserSettings {
  /** 顯示語言設定（'auto' 自動偵測瀏覽器，或手動選擇 8 種語系之一） */
  locale: LocaleSetting
  /** 基準貨幣（預設 'TWD'，可自訂切換為任一內建貨幣） */
  baseCurrency: string
  /** 預設／關注之目標貨幣清單（至少 1 種；選擇 2 種以上時前端開啟同時顯示多幣別換算） */
  favoriteCurrencies: string[]
  /** 是否顯示海外刷卡手續費功能 */
  cardFeeEnabled: boolean
  /** 開啟小工具時是否預設勾選海外刷卡手續費 */
  cardFeeDefaultChecked: boolean
  /** 海外刷卡手續費率（單位：%，例如 1.5 表示 1.5%） */
  cardFeePercent: number
  /** 開啟小工具時是否預設展開匯率走勢圖（false=預設收合，true=預設展開） */
  trendDefaultExpanded: boolean
  /** 是否在走勢圖下方顯示「匯率時機解讀小卡片」 */
  showTrendInsight: boolean
  /** 趨勢圖是否顯示「2 年」區間按鈕 */
  showTrend2Y: boolean
  /** 趨勢圖是否顯示「5 年」區間按鈕 */
  showTrend5Y: boolean
}

/** 單一外幣牌告（皆為「1 外幣 = X 台幣」） */
export interface BotCurrencyRate {
  code: string
  name: string
  symbol: string
  source: RateSource
  cashBuy: number | null
  spotBuy: number | null
  cashSell: number | null
  spotSell: number | null
}

/** 台灣銀行即時牌告快取結構（TTL 5 分鐘） */
export interface BotRealtimeCache {
  fetchedAt: number
  /** 牌告時間 HH:mm（例如 09:25） */
  updatedTimeText: string
  /** 牌告日期 YYYY-MM-DD */
  updatedDateText: string
  /** 各外幣代碼對應之台銀買賣牌告 */
  rates: Record<string, BotCurrencyRate>
  /** 下拉選單用幣別清單（含 TWD 與 19 種台銀掛牌貨幣） */
  currencies: CurrencyOption[]
}

export interface BotRateResult {
  data: BotRealtimeCache
  fromCache: boolean
  isStaleFallback?: boolean
}

/** 依使用場景與即期/現金模式解析出之實際套用匯率 */
export interface ResolvedBankRate {
  /** 1 目標貨幣 = ? 基準貨幣 */
  basePerTarget: number
  /** 1 基準貨幣 = ? 目標貨幣 */
  targetPerBase: number
  /** 1 外幣 = ? 台幣（保留相容欄位，等同 basePerTarget） */
  twdPerForeign: number
  /** 1 台幣 = ? 外幣（保留相容欄位，等同 targetPerBase） */
  foreignPerTwd: number
  /** 實際套用之牌告類型（若所選類型無報價則自動備援切換） */
  appliedMode: RateMode
  /** 銀行賣出（以基準幣買目標幣）或銀行買入（目標幣換回基準幣） */
  appliedSide: TradeSide
  /** 報價來源：bot=台灣銀行牌告，reference=國際參考／交叉匯率 */
  source: RateSource
  /** 是否因該幣別無所選報價而自動使用備援報價 */
  usedFallback: boolean
  /** 顯示標籤 */
  label: string
}

/** 中央銀行單日歷史紀錄（皆標準化為 1 USD = X 該幣別） */
export interface CbcDailyRecord {
  date: string
  rates: Record<string, number>
}

/** 中央銀行歷史走勢快取結構（TTL 6 小時，最長涵蓋最近 5 年 / 1300 個營業日） */
export interface CbcHistoryCache {
  fetchedAt: number
  lastUpdated: string
  sourceTitle: string
  availableCodes: string[]
  history: CbcDailyRecord[]
}

export interface CbcTrendResult {
  data: CbcHistoryCache
  fromCache: boolean
  isStaleFallback?: boolean
}

export interface TrendPoint {
  date: string
  rate: number
}

export interface CbcApiMeta {
  title?: string
  sender?: string
  prepared?: string
  last_updated?: string
}

export interface CbcStructureItem {
  data?: string
  ID?: string
  Name?: string
}

export interface CbcApiResponse {
  meta?: CbcApiMeta
  data?: {
    dataSets?: string[][]
    structure?: {
      Table1?: CbcStructureItem[]
    }
  }
}
