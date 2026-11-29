import type { UserSettings } from '../types/exchange'
import { isSupportedLocale, type LocaleSetting } from '../i18n'

const SETTINGS_KEY = 'twdRatePulseSettings'
const LEGACY_SETTINGS_KEY = 'twdQuickRateSettings'

export const DEFAULT_SETTINGS: UserSettings = {
  locale: 'auto',
  baseCurrency: 'TWD',
  favoriteCurrencies: ['JPY'],
  cardFeeEnabled: true,
  cardFeeDefaultChecked: false,
  cardFeePercent: 1.5,
  trendDefaultExpanded: false,
  showTrendInsight: true,
  showTrend2Y: false,
  showTrend5Y: false,
}

export interface CardFeePreset {
  value: number
  label: string
  title: string
  desc: string
}

export const POPULAR_CARD_FEE_PRESETS: CardFeePreset[] = [
  {
    value: 1.5,
    label: '1.5%',
    title: '一般海外刷卡',
    desc: 'Amazon / Olive Young / 樂天 / 日韓官網',
  },
  {
    value: 0,
    label: '0%',
    title: '免手續費 / 雙幣卡',
    desc: '雙幣卡扣外幣 / 高回饋抵銷手續費',
  },
  {
    value: 3,
    label: '3%',
    title: '淘寶 / 跨境平台費',
    desc: '淘寶刷卡平台費 / 日韓代購平台服務費',
  },
  {
    value: 4.5,
    label: '4.5%',
    title: '淘寶＋銀行總計',
    desc: '淘寶平台 3% ＋ 銀行海外刷卡 1.5%',
  },
  {
    value: 2.5,
    label: '2.5%',
    title: 'PayPal 跨境結帳',
    desc: 'Gmarket / 歐美網站 PayPal 匯率轉換',
  },
  {
    value: 5,
    label: '5%',
    title: '代購 / 匯差緩衝',
    desc: 'Mercari 煤爐代購 / 韓國代購抓緩衝',
  },
]

export const MAX_FAVORITE_CURRENCIES = 5

export function sanitizeSettings(raw: Partial<UserSettings> | null | undefined): UserSettings {
  const input = raw ?? {}

  const rawBase =
    typeof input.baseCurrency === 'string' ? input.baseCurrency.trim().toUpperCase() : ''
  const baseCurrency = /^[A-Z]{3}$/.test(rawBase) ? rawBase : DEFAULT_SETTINGS.baseCurrency

  const rawList = Array.isArray(input.favoriteCurrencies) ? input.favoriteCurrencies : []
  const deduped: string[] = []
  for (const item of rawList) {
    if (typeof item !== 'string') continue
    const code = item.trim().toUpperCase()
    if (!code || code === baseCurrency || deduped.includes(code)) continue
    deduped.push(code)
    if (deduped.length >= MAX_FAVORITE_CURRENCIES) break
  }

  const fallbackTarget = baseCurrency === 'JPY' ? 'TWD' : 'JPY'

  const feeNum = Number(input.cardFeePercent)
  const validFee =
    Number.isFinite(feeNum) && feeNum >= 0 && feeNum <= 20
      ? Number(feeNum.toFixed(2))
      : DEFAULT_SETTINGS.cardFeePercent

  const rawLocale = input.locale
  const validLocale: LocaleSetting =
    rawLocale === 'auto' || (typeof rawLocale === 'string' && isSupportedLocale(rawLocale))
      ? rawLocale
      : DEFAULT_SETTINGS.locale

  return {
    locale: validLocale,
    baseCurrency,
    favoriteCurrencies: deduped.length > 0 ? deduped : [fallbackTarget],
    cardFeeEnabled:
      typeof input.cardFeeEnabled === 'boolean'
        ? input.cardFeeEnabled
        : DEFAULT_SETTINGS.cardFeeEnabled,
    cardFeeDefaultChecked:
      typeof input.cardFeeDefaultChecked === 'boolean'
        ? input.cardFeeDefaultChecked
        : DEFAULT_SETTINGS.cardFeeDefaultChecked,
    cardFeePercent: validFee,
    trendDefaultExpanded:
      typeof input.trendDefaultExpanded === 'boolean'
        ? input.trendDefaultExpanded
        : DEFAULT_SETTINGS.trendDefaultExpanded,
    showTrendInsight:
      typeof input.showTrendInsight === 'boolean'
        ? input.showTrendInsight
        : DEFAULT_SETTINGS.showTrendInsight,
    showTrend2Y:
      typeof input.showTrend2Y === 'boolean' ? input.showTrend2Y : DEFAULT_SETTINGS.showTrend2Y,
    showTrend5Y:
      typeof input.showTrend5Y === 'boolean' ? input.showTrend5Y : DEFAULT_SETTINGS.showTrend5Y,
  }
}

function isChromeLocalStorageAvailable(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local)
}

export async function loadSettings(): Promise<UserSettings> {
  try {
    if (isChromeLocalStorageAvailable()) {
      const result = await chrome.storage.local.get([SETTINGS_KEY, LEGACY_SETTINGS_KEY])
      const raw = (result[SETTINGS_KEY] ?? result[LEGACY_SETTINGS_KEY]) as
        | Partial<UserSettings>
        | undefined
      return sanitizeSettings(raw)
    }

    const raw = localStorage.getItem(SETTINGS_KEY) ?? localStorage.getItem(LEGACY_SETTINGS_KEY)
    if (!raw) return sanitizeSettings(DEFAULT_SETTINGS)
    return sanitizeSettings(JSON.parse(raw) as Partial<UserSettings>)
  } catch {
    return sanitizeSettings(DEFAULT_SETTINGS)
  }
}

export async function saveSettings(next: UserSettings): Promise<UserSettings> {
  const clean = sanitizeSettings(next)
  try {
    if (isChromeLocalStorageAvailable()) {
      await chrome.storage.local.set({ [SETTINGS_KEY]: clean })
      return clean
    }
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(clean))
  } catch {
    // 忽略儲存空間異常
  }
  return clean
}

export function subscribeSettingsChanged(callback: (settings: UserSettings) => void): () => void {
  if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
    const listener = (
      changes: Record<string, chrome.storage.StorageChange>,
      areaName: string
    ) => {
      if (areaName === 'local' && changes[SETTINGS_KEY]) {
        callback(sanitizeSettings(changes[SETTINGS_KEY].newValue as Partial<UserSettings>))
      }
    }
    chrome.storage.onChanged.addListener(listener)
    return () => chrome.storage.onChanged.removeListener(listener)
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key === SETTINGS_KEY && e.newValue) {
      try {
        callback(sanitizeSettings(JSON.parse(e.newValue) as Partial<UserSettings>))
      } catch {
        // ignore invalid json
      }
    }
  }
  window.addEventListener('storage', onStorage)
  return () => window.removeEventListener('storage', onStorage)
}

export function openOptionsPage(): void {
  if (typeof chrome !== 'undefined' && chrome.runtime?.openOptionsPage) {
    chrome.runtime.openOptionsPage()
    return
  }
  window.open('/options.html', '_blank')
}
