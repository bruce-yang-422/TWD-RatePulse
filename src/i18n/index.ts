import {
  LOCALIZED_CURRENCY_NAMES,
  LOCALE_OPTIONS,
  MESSAGES,
  type I18nMessages,
  type LocaleOptionMeta,
  type LocaleSetting,
  type SupportedLocale,
} from './messages'

export type { I18nMessages, LocaleOptionMeta, LocaleSetting, SupportedLocale }
export { LOCALE_OPTIONS }

const SUPPORTED_SET = new Set<SupportedLocale>(LOCALE_OPTIONS.map((o) => o.code))

export function isSupportedLocale(value: string): value is SupportedLocale {
  return SUPPORTED_SET.has(value as SupportedLocale)
}

/** 依瀏覽器／Chrome 語系自動對應最合適之支援語言，預設為 zh-TW */
export function detectBrowserLocale(): SupportedLocale {
  let raw = ''
  if (typeof chrome !== 'undefined' && chrome.i18n?.getUILanguage) {
    raw = chrome.i18n.getUILanguage()
  } else if (typeof navigator !== 'undefined') {
    raw = navigator.language || ''
  }

  const normalized = raw.replace('_', '-').toLowerCase()
  if (normalized.startsWith('zh-cn') || normalized.startsWith('zh-sg') || normalized.startsWith('zh-hans')) {
    return 'zh-CN'
  }
  if (normalized.startsWith('zh')) return 'zh-TW'
  if (normalized.startsWith('id') || normalized.startsWith('in')) return 'id'
  if (normalized.startsWith('vi')) return 'vi'
  if (normalized.startsWith('th')) return 'th'
  if (normalized.startsWith('ja')) return 'ja'
  if (normalized.startsWith('ko')) return 'ko'
  if (normalized.startsWith('en')) return 'en'

  return 'zh-TW'
}

export function resolveLocale(setting: LocaleSetting | undefined): SupportedLocale {
  if (!setting || setting === 'auto') {
    return detectBrowserLocale()
  }
  return isSupportedLocale(setting) ? setting : 'zh-TW'
}

export function getMessages(locale: SupportedLocale): I18nMessages {
  return MESSAGES[locale] ?? MESSAGES['zh-TW']
}

export function formatI18nText(
  template: string,
  params: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    params[key] !== undefined ? String(params[key]) : `{${key}}`
  )
}

export function getLocalizedCurrencyName(code: string, locale: SupportedLocale): string {
  const upper = code.toUpperCase()
  return (
    LOCALIZED_CURRENCY_NAMES[locale]?.[upper] ??
    LOCALIZED_CURRENCY_NAMES['zh-TW']?.[upper] ??
    upper
  )
}

export function getLocaleMeta(locale: SupportedLocale): LocaleOptionMeta | undefined {
  return LOCALE_OPTIONS.find((item) => item.code === locale)
}
