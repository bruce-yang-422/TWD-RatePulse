import type { SelectGroupOption } from 'naive-ui'
import type {
  BotCurrencyRate,
  BotRateResult,
  BotRealtimeCache,
  CurrencyOption,
  RateMode,
  ResolvedBankRate,
  TradeSide,
} from '../types/exchange'
import {
  CURRENCY_CATALOG,
  CURRENCY_META_MAP,
} from '../constants/currencies'
import {
  getLocalizedCurrencyName,
  getMessages,
  type SupportedLocale,
} from '../i18n'
import { extensionFetchText } from './extensionFetch'

export const BOT_CSV_URL = 'https://rate.bot.com.tw/xrt/flcsv/0/day'
export const OPEN_ER_API_URL = 'https://open.er-api.com/v6/latest/USD'
const BOT_CACHE_KEY = 'botRealtimeCache_v2'
const BOT_CACHE_TTL_MS = 5 * 60 * 1000 // 5 分鐘快取有效期

interface OpenErApiResponse {
  result?: string
  rates?: Record<string, number>
}

function getCurrencyOrder(code: string): number {
  return CURRENCY_META_MAP.get(code)?.order ?? 99
}

function toCurrencyOption(code: string): CurrencyOption {
  const meta = CURRENCY_META_MAP.get(code)
  if (meta) {
    return {
      code: meta.code,
      name: meta.name,
      symbol: meta.symbol,
      tier: meta.tier,
    }
  }
  return {
    code,
    name: code,
    symbol: code,
    tier: 3,
  }
}

function parsePositiveNumber(raw: string | undefined): number | null {
  if (!raw) return null
  const trimmed = raw.trim()
  if (!trimmed || trimmed === '-' || trimmed === '--') return null
  const num = Number(trimmed)
  return Number.isFinite(num) && num > 0 ? num : null
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

/** 從 Content-Disposition（ExchangeRate@202611290925.csv）解析台銀牌告時間 */
function parseTimestampFromDisposition(disposition: string | null): {
  dateText: string
  timeText: string
} {
  if (disposition) {
    const match = disposition.match(/ExchangeRate@(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})/)
    if (match) {
      return {
        dateText: `${match[1]}-${match[2]}-${match[3]}`,
        timeText: `${match[4]}:${match[5]}`,
      }
    }
  }
  const now = new Date()
  return {
    dateText: `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`,
    timeText: `${pad2(now.getHours())}:${pad2(now.getMinutes())}`,
  }
}

/**
 * 解析台灣銀行公開牌告 CSV（/xrt/flcsv/0/day）：
 * - [0] 幣別代碼、[2] 現金買入、[3] 即期買入、[12] 現金賣出、[13] 即期賣出
 */
export function parseBotCsv(
  csvText: string,
  disposition: string | null = null
): BotRealtimeCache {
  const cleaned = csvText.replace(/^\uFEFF/, '')
  const lines = cleaned
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  if (lines.length < 2) {
    throw new Error('台灣銀行 CSV 牌告資料格式異常')
  }

  const rates: Record<string, BotCurrencyRate> = {}
  const currencies: CurrencyOption[] = [toCurrencyOption('TWD')]

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',')
    if (cols.length < 14) continue

    const code = cols[0].trim().toUpperCase()
    if (!/^[A-Z]{3}$/.test(code)) continue

    const cashBuy = parsePositiveNumber(cols[2])
    const spotBuy = parsePositiveNumber(cols[3])
    const cashSell = parsePositiveNumber(cols[12])
    const spotSell = parsePositiveNumber(cols[13])

    if (cashBuy === null && spotBuy === null && cashSell === null && spotSell === null) {
      continue
    }

    const opt = toCurrencyOption(code)
    rates[code] = {
      code,
      name: opt.name,
      symbol: opt.symbol,
      source: 'bot',
      cashBuy,
      spotBuy,
      cashSell,
      spotSell,
    }
    currencies.push(opt)
  }

  if (Object.keys(rates).length === 0) {
    throw new Error('無法從台灣銀行 CSV 解析出有效外幣牌告')
  }

  currencies.sort((a, b) => {
    const oa = getCurrencyOrder(a.code)
    const ob = getCurrencyOrder(b.code)
    if (oa !== ob) return oa - ob
    return a.code.localeCompare(b.code)
  })

  const { dateText, timeText } = parseTimestampFromDisposition(disposition)

  return {
    fetchedAt: Date.now(),
    updatedDateText: dateText,
    updatedTimeText: timeText,
    rates,
    currencies,
  }
}

/**
 * 補齊非台銀掛牌之延伸貨幣（如 MOP、INR、NOK、DKK）：
 * 以台銀 USD 即期中間價（或 open.er-api TWD 基準）交叉換算，標記 source='reference'
 */
export function mergeExtendedReferenceRates(
  botCache: BotRealtimeCache,
  erPayload: OpenErApiResponse | null
): BotRealtimeCache {
  const erRates = erPayload?.rates
  if (!erRates || typeof erRates !== 'object') {
    return botCache
  }

  const usdQuote = botCache.rates.USD
  let usdToTwd = erRates.TWD
  if (usdQuote?.spotBuy && usdQuote?.spotSell) {
    usdToTwd = (usdQuote.spotBuy + usdQuote.spotSell) / 2
  } else if (usdQuote?.spotSell) {
    usdToTwd = usdQuote.spotSell
  }

  if (!Number.isFinite(usdToTwd) || usdToTwd <= 0) {
    return botCache
  }

  const nextRates: Record<string, BotCurrencyRate> = { ...botCache.rates }
  const existingCodes = new Set(botCache.currencies.map((c) => c.code))
  const nextCurrencies = [...botCache.currencies]

  for (const meta of CURRENCY_CATALOG) {
    if (meta.code === 'TWD' || nextRates[meta.code]) continue
    const perUsd = erRates[meta.code]
    if (!Number.isFinite(perUsd) || perUsd <= 0) continue

    const twdPerForeign = usdToTwd / perUsd
    nextRates[meta.code] = {
      code: meta.code,
      name: meta.name,
      symbol: meta.symbol,
      source: 'reference',
      cashBuy: null,
      spotBuy: twdPerForeign,
      cashSell: null,
      spotSell: twdPerForeign,
    }

    if (!existingCodes.has(meta.code)) {
      nextCurrencies.push(toCurrencyOption(meta.code))
      existingCodes.add(meta.code)
    }
  }

  nextCurrencies.sort((a, b) => {
    const oa = getCurrencyOrder(a.code)
    const ob = getCurrencyOrder(b.code)
    if (oa !== ob) return oa - ob
    return a.code.localeCompare(b.code)
  })

  return {
    ...botCache,
    rates: nextRates,
    currencies: nextCurrencies,
  }
}

function isChromeStorageAvailable(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local)
}

async function readBotCache(): Promise<BotRealtimeCache | null> {
  try {
    if (isChromeStorageAvailable()) {
      const res = await chrome.storage.local.get(BOT_CACHE_KEY)
      const cached = res[BOT_CACHE_KEY] as BotRealtimeCache | undefined
      if (cached && cached.rates && Object.keys(cached.rates).length > 0) {
        return cached
      }
      return null
    }
    const raw = localStorage.getItem(BOT_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as BotRealtimeCache
    if (parsed && parsed.rates && Object.keys(parsed.rates).length > 0) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

async function writeBotCache(data: BotRealtimeCache): Promise<void> {
  try {
    if (isChromeStorageAvailable()) {
      await chrome.storage.local.set({ [BOT_CACHE_KEY]: data })
      return
    }
    localStorage.setItem(BOT_CACHE_KEY, JSON.stringify(data))
  } catch {
    // 忽略儲存配額錯誤
  }
}

async function fetchExtendedReferenceRates(): Promise<OpenErApiResponse | null> {
  try {
    const res = await extensionFetchText(OPEN_ER_API_URL)
    if (!res.ok) return null
    const json = JSON.parse(res.text) as OpenErApiResponse
    return json.result === 'success' ? json : null
  } catch {
    return null
  }
}

/** 取得即時匯率（台銀 19 種牌告為主，同步補齊 MOP/INR/NOK/DKK 國際參考價，5 分鐘快取） */
export async function getBotRealtimeRates(forceRefresh = false): Promise<BotRateResult> {
  const cached = await readBotCache()

  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < BOT_CACHE_TTL_MS) {
    return {
      data: cached,
      fromCache: true,
    }
  }

  try {
    const [botResponse, erPayload] = await Promise.all([
      extensionFetchText(BOT_CSV_URL),
      fetchExtendedReferenceRates(),
    ])

    if (!botResponse.ok) {
      throw new Error(`台灣銀行牌告連線失敗（${botResponse.error ?? `HTTP ${botResponse.status}`}）`)
    }

    const baseParsed = parseBotCsv(botResponse.text, botResponse.contentDisposition)
    const merged = mergeExtendedReferenceRates(baseParsed, erPayload)
    await writeBotCache(merged)

    return {
      data: merged,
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
    throw error instanceof Error ? error : new Error('無法取得台灣銀行即時匯率，請稍後再試')
  }
}

/**
 * 依牌告模式（即期/現金）與買賣方向解析「基準貨幣 ↔ 目標貨幣」實際匯率：
 * - 當基準貨幣為 TWD（預設）：直接套用台灣銀行買賣牌告（或延伸幣別國際參考價）
 * - 當基準貨幣為其他外幣（例如 USD ➔ JPY）：透過對 TWD 基準交叉換算
 */
export function resolveEffectiveBankRate(
  quote: BotCurrencyRate | undefined,
  preferredMode: RateMode,
  side: TradeSide
): ResolvedBankRate | null {
  if (!quote) return null

  if (quote.source === 'reference') {
    const value = quote.spotSell ?? quote.spotBuy
    if (value === null || value <= 0) return null
    return {
      basePerTarget: value,
      targetPerBase: 1 / value,
      twdPerForeign: value,
      foreignPerTwd: 1 / value,
      appliedMode: 'spot',
      appliedSide: side,
      source: 'reference',
      usedFallback: false,
      label: '國際參考價',
    }
  }

  let value: number | null = null
  let appliedMode: RateMode = preferredMode
  let usedFallback = false

  if (side === 'sell') {
    if (preferredMode === 'spot') {
      if (quote.spotSell !== null) {
        value = quote.spotSell
      } else if (quote.cashSell !== null) {
        value = quote.cashSell
        appliedMode = 'cash'
        usedFallback = true
      }
    } else {
      if (quote.cashSell !== null) {
        value = quote.cashSell
      } else if (quote.spotSell !== null) {
        value = quote.spotSell
        appliedMode = 'spot'
        usedFallback = true
      }
    }
  } else {
    if (preferredMode === 'spot') {
      if (quote.spotBuy !== null) {
        value = quote.spotBuy
      } else if (quote.cashBuy !== null) {
        value = quote.cashBuy
        appliedMode = 'cash'
        usedFallback = true
      }
    } else {
      if (quote.cashBuy !== null) {
        value = quote.cashBuy
      } else if (quote.spotBuy !== null) {
        value = quote.spotBuy
        appliedMode = 'spot'
        usedFallback = true
      }
    }
  }

  if (value === null || value <= 0) return null

  const modeLabel = appliedMode === 'spot' ? '即期' : '現金'
  const sideLabel = side === 'sell' ? '賣出' : '買入'

  return {
    basePerTarget: value,
    targetPerBase: 1 / value,
    twdPerForeign: value,
    foreignPerTwd: 1 / value,
    appliedMode,
    appliedSide: side,
    source: 'bot',
    usedFallback,
    label: `${modeLabel}${sideLabel}`,
  }
}

/** 解析任意「基準貨幣 baseCode ↔ 目標貨幣 targetCode」的有效匯率 */
export function resolvePairRate(
  rates: Record<string, BotCurrencyRate> | undefined,
  baseCode: string,
  targetCode: string,
  preferredMode: RateMode,
  side: TradeSide
): ResolvedBankRate | null {
  if (!rates || !baseCode || !targetCode) return null
  if (baseCode === targetCode) {
    return {
      basePerTarget: 1,
      targetPerBase: 1,
      twdPerForeign: 1,
      foreignPerTwd: 1,
      appliedMode: preferredMode,
      appliedSide: side,
      source: 'reference',
      usedFallback: false,
      label: '1:1',
    }
  }

  if (baseCode === 'TWD') {
    return resolveEffectiveBankRate(rates[targetCode], preferredMode, side)
  }

  // 若目標貨幣為 TWD（例如 base=USD, target=TWD），反向取 base 對 TWD 的對立側牌告
  if (targetCode === 'TWD') {
    const oppositeSide: TradeSide = side === 'sell' ? 'buy' : 'sell'
    const baseVsTwd = resolveEffectiveBankRate(rates[baseCode], preferredMode, oppositeSide)
    if (!baseVsTwd || baseVsTwd.twdPerForeign <= 0) return null
    const basePerTarget = 1 / baseVsTwd.twdPerForeign
    return {
      basePerTarget,
      targetPerBase: baseVsTwd.twdPerForeign,
      twdPerForeign: basePerTarget,
      foreignPerTwd: baseVsTwd.twdPerForeign,
      appliedMode: baseVsTwd.appliedMode,
      appliedSide: oppositeSide,
      source: baseVsTwd.source,
      usedFallback: baseVsTwd.usedFallback,
      label: baseVsTwd.label,
    }
  }

  // 非 TWD 對非 TWD（例如 base=USD, target=JPY）：以對 TWD 匯率進行交叉換算
  const baseMid = resolveEffectiveBankRate(rates[baseCode], preferredMode, 'buy')
  const targetMid = resolveEffectiveBankRate(rates[targetCode], preferredMode, 'sell')
  if (!baseMid || !targetMid || baseMid.twdPerForeign <= 0 || targetMid.twdPerForeign <= 0) {
    return null
  }
  const basePerTarget = targetMid.twdPerForeign / baseMid.twdPerForeign
  return {
    basePerTarget,
    targetPerBase: 1 / basePerTarget,
    twdPerForeign: basePerTarget,
    foreignPerTwd: 1 / basePerTarget,
    appliedMode: preferredMode,
    appliedSide: side,
    source: 'reference',
    usedFallback: baseMid.usedFallback || targetMid.usedFallback,
    label: '交叉參考價',
  }
}

/** TWD ➔ 外幣（正向輸入台幣）：外幣金額 = 台幣金額 / (賣出價 × (1 + 手續費率)) */
export function calcTwdToForeign(
  twdAmount: number,
  sellRate: number,
  feeRate = 0
): number {
  if (!Number.isFinite(twdAmount) || sellRate <= 0) return 0
  return twdAmount / (sellRate * (1 + feeRate))
}

/** TWD ➔ 外幣（反向輸入外幣成本試算）：台幣金額 = 外幣金額 × 賣出價 × (1 + 手續費率) */
export function calcForeignToTwdCost(
  foreignAmount: number,
  sellRate: number,
  feeRate = 0
): number {
  if (!Number.isFinite(foreignAmount) || sellRate <= 0) return 0
  return foreignAmount * sellRate * (1 + feeRate)
}

/** 外幣 ➔ TWD（正向輸入外幣換回台幣）：台幣金額 = 外幣金額 × 買入價 */
export function calcForeignToTwdBuyback(
  foreignAmount: number,
  buyRate: number
): number {
  if (!Number.isFinite(foreignAmount) || buyRate <= 0) return 0
  return foreignAmount * buyRate
}

/** 外幣 ➔ TWD（反向輸入目標台幣反推所需外幣）：外幣金額 = 台幣金額 / 買入價 */
export function calcTwdToForeignBuyback(
  twdAmount: number,
  buyRate: number
): number {
  if (!Number.isFinite(twdAmount) || buyRate <= 0) return 0
  return twdAmount / buyRate
}

/** 實務換匯無小數點之大面額貨幣（取整數，不顯示小數位） */
export const ZERO_DECIMAL_CURRENCIES = new Set(['JPY', 'KRW', 'VND', 'IDR'])

/** 取得該幣別的預設顯示小數位數（大面額貨幣為 0，其餘為 2） */
export function getCurrencyFractionDigits(currencyCode: string): number {
  return ZERO_DECIMAL_CURRENCIES.has(currencyCode.toUpperCase()) ? 0 : 2
}

/** 依匯率數值量級智慧格式化顯示小數位數（含千分位逗號） */
export function formatRateDisplay(rate: number): string {
  if (!Number.isFinite(rate) || rate <= 0) return '—'
  let digits = 4
  if (rate >= 100) digits = 2
  else if (rate >= 10) digits = 3
  else if (rate >= 0.01) digits = 4
  else digits = 5

  return rate.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

/** 依幣別規則四捨五入換算金額（JPY/KRW/VND/IDR 取整數，其餘維持小數點後 2 位） */
export function formatConvertedNumber(value: number, currencyCode = 'TWD'): number {
  if (!Number.isFinite(value)) return 0
  const abs = Math.abs(value)
  if (abs === 0) return 0

  const digits = getCurrencyFractionDigits(currencyCode)
  if (digits === 0) {
    return Math.round(value)
  }
  if (abs < 0.01) {
    return Number(value.toFixed(4))
  }
  return Number(value.toFixed(digits))
}

/** 依幣別規則格式化為帶千分位逗號之輸入框顯示字串 */
export function formatInputAmount(value: number | null, currencyCode: string): string {
  if (value === null || !Number.isFinite(value)) return ''
  const digits = getCurrencyFractionDigits(currencyCode)
  return value.toLocaleString('en-US', {
    maximumFractionDigits: digits,
  })
}

/** 解析使用者輸入之含千分位逗號數值字串 */
export function parseInputAmount(input: string): number | null {
  const cleaned = input.replace(/,/g, '').trim()
  if (!cleaned) return null
  if (/^\d+(\.\d*)?$/.test(cleaned)) {
    const num = Number(cleaned)
    return Number.isFinite(num) ? num : null
  }
  return Number.NaN
}

/** 匯出內建全部 24 種貨幣靜態清單（供後台設定頁基準貨幣與關注貨幣選用） */
export function getAllSupportedCurrencies(): CurrencyOption[] {
  return CURRENCY_CATALOG.map((c) => ({
    code: c.code,
    name: c.name,
    symbol: c.symbol,
    tier: c.tier,
  }))
}

/** 匯出內建全部 23 種非台幣貨幣靜態清單（相容保留） */
export function getAllSupportedForeignCurrencies(): CurrencyOption[] {
  return getAllSupportedCurrencies().filter((c) => c.code !== 'TWD')
}

/** 建立 Naive UI 三級分組下拉選單（依當前語系顯示分組名稱與貨幣名稱） */
export function buildGroupedCurrencyOptions(
  currencies: CurrencyOption[],
  options: {
    includeTwd?: boolean
    excludeCode?: string
    labelStyle?: 'space' | 'paren'
    locale?: SupportedLocale
  } = {}
): SelectGroupOption[] {
  const { includeTwd = true, excludeCode, labelStyle = 'space', locale = 'zh-TW' } = options
  const msg = getMessages(locale)
  const tierLabels: Record<1 | 2 | 3, string> = {
    1: msg.tier1Label,
    2: msg.tier2Label,
    3: msg.tier3Label,
  }

  const filtered = currencies
    .filter((c) => {
      if (!includeTwd && c.code === 'TWD') return false
      if (excludeCode && c.code === excludeCode) return false
      return true
    })
    .slice()
    .sort((a, b) => {
      const oa = getCurrencyOrder(a.code)
      const ob = getCurrencyOrder(b.code)
      if (oa !== ob) return oa - ob
      return a.code.localeCompare(b.code)
    })

  const formatLabel = (c: CurrencyOption) => {
    const meta = CURRENCY_META_MAP.get(c.code)
    const sym = meta?.symbol ?? c.symbol
    const displayName = getLocalizedCurrencyName(c.code, locale)
    if (labelStyle === 'paren') {
      return `${displayName} ${sym} (${c.code})`
    }
    return `${displayName} ${c.code}`
  }

  const groups: SelectGroupOption[] = []
  for (const tier of [1, 2, 3] as const) {
    const items = filtered
      .filter((c) => (CURRENCY_META_MAP.get(c.code)?.tier ?? c.tier ?? 3) === tier)
      .map((c) => {
        const meta = CURRENCY_META_MAP.get(c.code)
        return {
          label: formatLabel(c),
          value: c.code,
          symbol: meta?.symbol ?? c.symbol,
          englishName: meta?.englishName ?? '',
        }
      })

    if (items.length > 0) {
      groups.push({
        type: 'group',
        key: `tier-${tier}`,
        label: tierLabels[tier],
        children: items,
      })
    }
  }
  return groups
}
