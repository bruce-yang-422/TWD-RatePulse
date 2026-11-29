import type {
  CbcApiResponse,
  CbcDailyRecord,
  CbcHistoryCache,
  CbcTrendResult,
  TrendPoint,
  TrendRangeDays,
} from '../types/exchange'
import { extensionFetchText } from './extensionFetch'

export const CBC_API_URL = 'https://cpx.cbc.gov.tw/API/DataAPI/Get?FileName=BP01D01'
const CBC_CACHE_KEY = 'cbcHistoryCache_v2'
const CBC_CACHE_TTL_MS = 6 * 60 * 60 * 1000 // 6 小時快取有效期
const MAX_HISTORY_DAYS = 1300 // 最近 1300 個營業日（約涵蓋完整 5 年交易日）

const KNOWN_INVERSE_QUOTED = new Set(['EUR', 'GBP', 'AUD', 'NZD'])

interface ParsedColumn {
  colIndex: number
  code: string
  quoteDirection: 'USD_PER_FX' | 'FX_PER_USD' | 'UNKNOWN'
}

function parseStructureLabel(rawLabel: string, colIndex: number): ParsedColumn | null {
  const label = rawLabel.trim()
  if (!label) return null

  const match = label.match(/^(.+?)\s*([A-Z]{3})\s*\/\s*([A-Z]{3})$/)
  if (!match) return null

  const base = match[2].toUpperCase()
  const quote = match[3].toUpperCase()

  let code: string
  let quoteDirection: ParsedColumn['quoteDirection']

  if (base === 'USD' && quote !== 'USD') {
    code = quote === 'NTD' ? 'TWD' : quote
    quoteDirection = 'USD_PER_FX'
  } else if (quote === 'USD' && base !== 'USD') {
    code = base === 'NTD' ? 'TWD' : base
    quoteDirection = 'FX_PER_USD'
  } else {
    code = base === 'NTD' ? 'TWD' : base
    quoteDirection = 'UNKNOWN'
  }

  return { colIndex, code, quoteDirection }
}

function formatRawDate(raw: string): string | null {
  const cleaned = raw.trim()
  if (/^\d{8}$/.test(cleaned)) {
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 6)}-${cleaned.slice(6, 8)}`
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) {
    return cleaned
  }
  return null
}

/**
 * 將央行報價標準化為「1 USD = X 該幣別」：
 * - USD/EUR、USD/GBP、USD/AUD 取倒數 1 / value
 * - 明確標示 XXX/USD（如 CAD/USD、SGD/USD）保持原值
 * - 若未標示報價方向且數值 < 2 或屬反向報價幣別則自動取倒數
 */
function normalizeRateToPerUsd(
  rawValue: number,
  quoteDirection: ParsedColumn['quoteDirection'],
  code: string
): number {
  if (quoteDirection === 'USD_PER_FX') return 1 / rawValue
  if (quoteDirection === 'FX_PER_USD') return rawValue
  if (KNOWN_INVERSE_QUOTED.has(code) || rawValue < 2) return 1 / rawValue
  return rawValue
}

/** 解析中央銀行 BP01D01 歷史資料，萃取最近 260 個營業日（約 1 年） */
export function parseCbcHistoryResponse(payload: CbcApiResponse): CbcHistoryCache {
  const tableColumns = payload.data?.structure?.Table1
  const rawRows = payload.data?.dataSets

  if (!Array.isArray(tableColumns) || !Array.isArray(rawRows) || rawRows.length === 0) {
    throw new Error('中央銀行歷史匯率資料格式異常')
  }

  const columns: ParsedColumn[] = []
  tableColumns.forEach((item, idx) => {
    const label = item.data ?? item.Name ?? ''
    const parsed = parseStructureLabel(label, idx + 1)
    if (parsed) columns.push(parsed)
  })

  if (columns.length === 0) {
    throw new Error('無法解析中央銀行匯率欄位定義')
  }

  const recentRecords: CbcDailyRecord[] = []
  for (let i = rawRows.length - 1; i >= 0 && recentRecords.length < MAX_HISTORY_DAYS; i--) {
    const row = rawRows[i]
    if (!Array.isArray(row) || row.length < 2) continue

    const formattedDate = formatRawDate(String(row[0] ?? ''))
    if (!formattedDate) continue

    const rates: Record<string, number> = { USD: 1 }

    for (const col of columns) {
      const cell = row[col.colIndex]
      if (cell === undefined || cell === null) continue
      const text = String(cell).trim()
      if (!text || text === '-' || text === '--' || text === 'N/A') continue

      const parsedNum = Number(text)
      if (!Number.isFinite(parsedNum) || parsedNum <= 0) continue

      rates[col.code] = normalizeRateToPerUsd(parsedNum, col.quoteDirection, col.code)
    }

    if (typeof rates.TWD === 'number' && rates.TWD > 0) {
      recentRecords.push({ date: formattedDate, rates })
    }
  }

  if (recentRecords.length === 0) {
    throw new Error('查無有效之央行歷史匯率資料')
  }

  recentRecords.reverse()
  const latest = recentRecords[recentRecords.length - 1]
  const availableCodes = Object.keys(latest.rates)

  return {
    fetchedAt: Date.now(),
    lastUpdated: latest.date,
    sourceTitle: payload.meta?.title ?? '中央銀行主要貿易對手通貨匯率',
    availableCodes,
    history: recentRecords,
  }
}

function isChromeStorageAvailable(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local)
}

async function readCbcCache(): Promise<CbcHistoryCache | null> {
  try {
    if (isChromeStorageAvailable()) {
      const res = await chrome.storage.local.get(CBC_CACHE_KEY)
      const cached = res[CBC_CACHE_KEY] as CbcHistoryCache | undefined
      if (cached && Array.isArray(cached.history) && cached.history.length > 0) {
        return cached
      }
      return null
    }
    const raw = localStorage.getItem(CBC_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CbcHistoryCache
    if (parsed && Array.isArray(parsed.history) && parsed.history.length > 0) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

async function writeCbcCache(data: CbcHistoryCache): Promise<void> {
  try {
    if (isChromeStorageAvailable()) {
      await chrome.storage.local.set({ [CBC_CACHE_KEY]: data })
      return
    }
    localStorage.setItem(CBC_CACHE_KEY, JSON.stringify(data))
  } catch {
    // 忽略儲存配額錯誤
  }
}

/** 取得中央銀行 1 年期（260 營業日）歷史匯率序列（6 小時快取） */
export async function getCbcHistoryData(forceRefresh = false): Promise<CbcTrendResult> {
  const cached = await readCbcCache()

  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CBC_CACHE_TTL_MS) {
    return {
      data: cached,
      fromCache: true,
    }
  }

  try {
    const response = await extensionFetchText(CBC_API_URL)
    if (!response.ok) {
      throw new Error(`中央銀行 API 連線失敗（${response.error ?? `HTTP ${response.status}`}）`)
    }

    const json = JSON.parse(response.text) as CbcApiResponse
    const parsed = parseCbcHistoryResponse(json)
    await writeCbcCache(parsed)

    return {
      data: parsed,
      fromCache: false,
    }
  } catch (error) {
    if (cached) {
      return {
        data: cached,
        fromCache: true,
        isStaleFallback: true,
      }
    }
    throw error instanceof Error ? error : new Error('無法取得央行歷史趨勢資料')
  }
}

/**
 * 透過 USD 交叉換算取得「1 來源幣別 = ? 目標幣別」的歷史走勢序列
 */
export function buildTrendSeries(
  history: CbcDailyRecord[],
  fromCode: string,
  toCode: string,
  days: TrendRangeDays
): TrendPoint[] {
  const sliced = history.slice(-days)
  const points: TrendPoint[] = []

  for (const rec of sliced) {
    const fromVal = rec.rates[fromCode]
    const toVal = rec.rates[toCode]
    if (!fromVal || !toVal || fromVal <= 0 || toVal <= 0) continue

    const crossRate = toVal / fromVal
    if (Number.isFinite(crossRate) && crossRate > 0) {
      points.push({ date: rec.date, rate: crossRate })
    }
  }

  return points
}
