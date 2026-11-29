<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { GlobalThemeOverrides, SelectGroupOption, SelectOption } from 'naive-ui'
import type { UserSettings } from './types/exchange'
import {
  CURRENCY_META_MAP,
  POPULAR_FOREIGN_QUICK_CODES,
  matchCurrencyKeyword,
} from './constants/currencies'
import {
  buildGroupedCurrencyOptions,
  getAllSupportedCurrencies,
} from './services/botRateService'
import {
  DEFAULT_SETTINGS,
  MAX_FAVORITE_CURRENCIES,
  POPULAR_CARD_FEE_PRESETS,
  loadSettings,
  saveSettings,
} from './services/settingsService'
import {
  LOCALE_OPTIONS,
  formatI18nText,
  getLocaleMeta,
  getLocalizedCurrencyName,
  getMessages,
  resolveLocale,
  type LocaleSetting,
} from './i18n'

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2563eb',
    primaryColorHover: '#1d4ed8',
    primaryColorPressed: '#1e40af',
    borderRadius: '8px',
  },
}

const allSupportedCurrencies = getAllSupportedCurrencies()
const currencySymbolMap = new Map(allSupportedCurrencies.map((c) => [c.code, c.symbol]))

const settings = ref<UserSettings>({
  ...DEFAULT_SETTINGS,
  favoriteCurrencies: [...DEFAULT_SETTINGS.favoriteCurrencies],
})

const activeLocale = computed(() => resolveLocale(settings.value.locale))
const t = computed(() => getMessages(activeLocale.value))

const baseCurrencyOptions = computed<SelectGroupOption[]>(() =>
  buildGroupedCurrencyOptions(allSupportedCurrencies, {
    includeTwd: true,
    labelStyle: 'paren',
    locale: activeLocale.value,
  })
)

const currencySelectOptions = computed<SelectGroupOption[]>(() =>
  buildGroupedCurrencyOptions(allSupportedCurrencies, {
    includeTwd: true,
    excludeCode: settings.value.baseCurrency,
    labelStyle: 'paren',
    locale: activeLocale.value,
  })
)

const quickPickCodes = computed(() => {
  const base = settings.value.baseCurrency
  const pool =
    base === 'TWD'
      ? POPULAR_FOREIGN_QUICK_CODES
      : ['TWD', ...POPULAR_FOREIGN_QUICK_CODES.filter((c) => c !== base)]
  return pool.slice(0, 8)
})

const languageSelectOptions = computed<Array<SelectOption | SelectGroupOption>>(() => [
  {
    label: t.value.langAutoOption,
    value: 'auto',
  },
  {
    type: 'group',
    key: 'lang-tier-1',
    label: t.value.langTier1Group,
    children: LOCALE_OPTIONS.filter((o) => o.tier === 1).map((o) => ({
      label: `${o.nativeLabel} (${o.code})`,
      value: o.code,
    })),
  },
  {
    type: 'group',
    key: 'lang-tier-2',
    label: t.value.langTier2Group,
    children: LOCALE_OPTIONS.filter((o) => o.tier === 2).map((o) => ({
      label: `${o.nativeLabel} (${o.code})`,
      value: o.code,
    })),
  },
])

const savedNotice = ref(false)
const limitNotice = ref(false)
/** 當使用者切換至某語系且其對應常用目標貨幣尚未排在第 1 位時，顯示貼心一鍵切換提示 */
const suggestedHomeCurrency = ref<{ primary: string; alt?: string } | null>(null)
let noticeTimer: ReturnType<typeof setTimeout> | null = null

function showSavedNotice() {
  savedNotice.value = true
  if (noticeTimer) clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => {
    savedNotice.value = false
  }, 1800)
}

async function persist(next: UserSettings) {
  const clean = await saveSettings(next)
  settings.value = clean
  showSavedNotice()
}

function getDisplayName(code: string): string {
  return getLocalizedCurrencyName(code, activeLocale.value)
}

function filterCurrency(pattern: string, option: SelectOption): boolean {
  const code = String(option.value ?? '')
  if (matchCurrencyKeyword(code, pattern, activeLocale.value)) return true
  const kw = pattern.trim().toLowerCase()
  return String(option.label ?? '').toLowerCase().includes(kw)
}

function getCurrencyTitle(code: string): string {
  const meta = CURRENCY_META_MAP.get(code)
  const localName = getDisplayName(code)
  return meta ? `${localName} (${meta.englishName})` : code
}

async function handleLocaleChange(nextLocale: LocaleSetting) {
  await persist({
    ...settings.value,
    locale: nextLocale,
  })

  const resolved = resolveLocale(nextLocale)
  const meta = getLocaleMeta(resolved)
  if (
    meta &&
    meta.suggestedCurrency !== settings.value.baseCurrency &&
    settings.value.favoriteCurrencies[0] !== meta.suggestedCurrency
  ) {
    suggestedHomeCurrency.value = {
      primary: meta.suggestedCurrency,
      alt:
        meta.altCurrency && meta.altCurrency !== settings.value.baseCurrency
          ? meta.altCurrency
          : undefined,
    }
  } else {
    suggestedHomeCurrency.value = null
  }
}

async function handleBaseCurrencyChange(nextBase: string) {
  if (!nextBase || nextBase === settings.value.baseCurrency) return
  const prevBase = settings.value.baseCurrency
  let nextFavorites = settings.value.favoriteCurrencies.filter((c) => c !== nextBase)
  if (nextFavorites.length === 0) {
    nextFavorites = [prevBase !== nextBase ? prevBase : 'TWD']
  }
  suggestedHomeCurrency.value = null
  await persist({
    ...settings.value,
    baseCurrency: nextBase,
    favoriteCurrencies: nextFavorites,
  })
}

async function applySuggestedCurrency(code: string) {
  const current = settings.value.favoriteCurrencies.filter((c) => c !== code)
  const nextList = [code, ...current].slice(0, MAX_FAVORITE_CURRENCIES)
  suggestedHomeCurrency.value = null
  await persist({
    ...settings.value,
    favoriteCurrencies: nextList,
  })
}

function handleFavoritesSelect(values: string[]) {
  limitNotice.value = false
  if (values.length === 0) return
  if (values.length > MAX_FAVORITE_CURRENCIES) {
    limitNotice.value = true
    return
  }
  persist({
    ...settings.value,
    favoriteCurrencies: [...values],
  })
}

function togglePopularCurrency(code: string) {
  limitNotice.value = false
  const current = [...settings.value.favoriteCurrencies]
  const idx = current.indexOf(code)
  if (idx >= 0) {
    if (current.length <= 1) return
    current.splice(idx, 1)
  } else {
    if (current.length >= MAX_FAVORITE_CURRENCIES) {
      limitNotice.value = true
      return
    }
    current.push(code)
  }
  persist({
    ...settings.value,
    favoriteCurrencies: current,
  })
}

function moveFavorite(index: number, delta: -1 | 1) {
  const nextIndex = index + delta
  const list = [...settings.value.favoriteCurrencies]
  if (nextIndex < 0 || nextIndex >= list.length) return
  const [item] = list.splice(index, 1)
  list.splice(nextIndex, 0, item)
  persist({
    ...settings.value,
    favoriteCurrencies: list,
  })
}

function handleCardFeeEnabledChange(val: boolean) {
  persist({
    ...settings.value,
    cardFeeEnabled: val,
    cardFeeDefaultChecked: val ? settings.value.cardFeeDefaultChecked : false,
  })
}

function handleCardFeeDefaultCheckedChange(val: boolean) {
  persist({
    ...settings.value,
    cardFeeDefaultChecked: val,
  })
}

function handleCardFeePercentChange(val: number | null) {
  if (val === null || !Number.isFinite(val)) return
  const clamped = Math.max(0, Math.min(20, Number(val.toFixed(2))))
  persist({
    ...settings.value,
    cardFeePercent: clamped,
  })
}

function handleTrendDefaultExpandedChange(val: boolean) {
  persist({
    ...settings.value,
    trendDefaultExpanded: val,
  })
}

function handleTrendInsightChange(val: boolean) {
  persist({
    ...settings.value,
    showTrendInsight: val,
  })
}

function handleTrend2YChange(val: boolean) {
  persist({
    ...settings.value,
    showTrend2Y: val,
  })
}

function handleTrend5YChange(val: boolean) {
  persist({
    ...settings.value,
    showTrend5Y: val,
  })
}

async function resetDefaults() {
  limitNotice.value = false
  suggestedHomeCurrency.value = null
  await persist({
    ...DEFAULT_SETTINGS,
    favoriteCurrencies: [...DEFAULT_SETTINGS.favoriteCurrencies],
  })
}

function getLocalizedFeePreset(value: number, fallbackTitle: string, fallbackDesc: string) {
  const key = String(value)
  return t.value.feePresets[key] ?? { title: fallbackTitle, desc: fallbackDesc }
}

onMounted(async () => {
  settings.value = await loadSettings()
})
</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <div class="mx-auto max-w-[700px] px-5 py-8">
      <!-- 頂部品牌標題列 -->
      <header class="mb-6 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3.5">
          <img
            src="/icons/icon-128.png"
            :alt="t.brandFull"
            class="h-[72px] w-[72px] shrink-0 drop-shadow-xs"
          />
          <div>
            <h1 class="text-[22px] leading-tight font-bold tracking-tight text-[#0f172a]">
              {{ t.optionsTitle }}
            </h1>
            <p class="mt-1 text-[13.5px] leading-snug text-[#64748b]">
              {{ t.optionsSubtitle }}
            </p>
          </div>
        </div>

        <div class="flex shrink-0 items-center gap-2.5">
          <span
            v-if="savedNotice"
            class="rounded-full bg-emerald-50 px-3 py-1 text-[12.5px] font-medium text-emerald-700"
          >
            {{ t.savedBadge }}
          </span>
          <n-button size="medium" secondary @click="resetDefaults">
            {{ t.resetDefaultsBtn }}
          </n-button>
        </div>
      </header>

      <div class="flex flex-col gap-5">
        <!-- 區塊 1：顯示語言（8 國語系 + 常用目標貨幣提示） -->
        <section class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-2xs">
          <h2 class="text-[16.5px] font-semibold text-[#0f172a]">
            {{ t.secLangTitle }}
          </h2>
          <p class="mt-1 text-[13.5px] text-[#64748b]">
            {{ t.secLangDesc }}
          </p>

          <!-- Auto 與 8 國語系快速切換按鈕 -->
          <div class="mt-3.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              class="cursor-pointer rounded-full border px-3 py-1 text-[13px] font-medium transition-all"
              :class="
                settings.locale === 'auto'
                  ? 'border-[#2563eb] bg-[#2563eb] text-white shadow-2xs'
                  : 'border-[#cbd5e1] bg-white text-[#334155] hover:border-[#2563eb] hover:text-[#2563eb]'
              "
              @click="handleLocaleChange('auto')"
            >
              Auto
            </button>
            <button
              v-for="item in LOCALE_OPTIONS"
              :key="item.code"
              type="button"
              class="cursor-pointer rounded-full border px-3 py-1 text-[13px] font-medium transition-all"
              :class="
                settings.locale === item.code
                  ? 'border-[#2563eb] bg-[#2563eb] text-white shadow-2xs'
                  : 'border-[#cbd5e1] bg-white text-[#334155] hover:border-[#2563eb] hover:text-[#2563eb]'
              "
              @click="handleLocaleChange(item.code)"
            >
              {{ item.nativeLabel }}
            </button>
          </div>

          <div class="mt-3.5 max-w-[360px]">
            <n-select
              :value="settings.locale"
              :options="languageSelectOptions"
              size="medium"
              @update:value="handleLocaleChange"
            />
          </div>

          <!-- 切換語系後的常用目標貨幣一鍵提示 -->
          <div
            v-if="suggestedHomeCurrency"
            class="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 rounded-lg border border-blue-200 bg-blue-50/80 px-3.5 py-2.5"
          >
            <p class="text-[13px] font-medium text-[#1e3a8a]">
              💡
              {{
                formatI18nText(t.homeCurrencyPrompt, {
                  base: settings.baseCurrency,
                  name: getDisplayName(suggestedHomeCurrency.primary),
                  code: suggestedHomeCurrency.primary,
                })
              }}
            </p>
            <div class="flex flex-wrap items-center gap-2">
              <n-button
                type="primary"
                size="small"
                @click="applySuggestedCurrency(suggestedHomeCurrency.primary)"
              >
                {{
                  formatI18nText(t.homeCurrencyApplyBtn, {
                    base: settings.baseCurrency,
                    code: suggestedHomeCurrency.primary,
                  })
                }}
              </n-button>
              <n-button
                v-if="suggestedHomeCurrency.alt && suggestedHomeCurrency.alt !== settings.favoriteCurrencies[0]"
                type="primary"
                secondary
                size="small"
                @click="applySuggestedCurrency(suggestedHomeCurrency.alt)"
              >
                {{
                  formatI18nText(t.homeCurrencyApplyBtn, {
                    base: settings.baseCurrency,
                    code: suggestedHomeCurrency.alt,
                  })
                }}
              </n-button>
              <n-button
                size="small"
                quaternary
                @click="suggestedHomeCurrency = null"
              >
                {{ t.homeCurrencyDismissBtn }}
              </n-button>
            </div>
          </div>
        </section>

        <!-- 區塊 2：基準貨幣與常用目標貨幣 -->
        <section class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-2xs">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h2 class="text-[16.5px] font-semibold text-[#0f172a]">
                {{ t.secCurrenciesTitle }}
              </h2>
              <p class="mt-1 text-[13.5px] leading-relaxed text-[#64748b]">
                {{ formatI18nText(t.secCurrenciesDesc, { max: MAX_FAVORITE_CURRENCIES }) }}
              </p>
            </div>
            <span class="shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-[12.5px] font-medium text-[#1d4ed8]">
              {{
                formatI18nText(t.selectedCountBadge, {
                  count: settings.favoriteCurrencies.length,
                  max: MAX_FAVORITE_CURRENCIES,
                })
              }}
            </span>
          </div>

          <!-- 基準貨幣選擇（預設 TWD，可自由更換） -->
          <div class="mt-4 rounded-lg border border-[#f1f5f9] bg-[#f8fafc] p-3.5">
            <p class="mb-1.5 text-[13px] font-medium text-[#1e293b]">
              {{ t.baseCurrencyLabel }}
            </p>
            <div class="max-w-[340px]">
              <n-select
                :value="settings.baseCurrency"
                :options="baseCurrencyOptions"
                :filter="filterCurrency"
                filterable
                size="medium"
                @update:value="handleBaseCurrencyChange"
              />
            </div>
            <p class="mt-1.5 text-[12px] text-[#64748b]">
              {{ t.baseCurrencyHint }}
            </p>
          </div>

          <!-- 熱門目標貨幣快捷切換（8 種） -->
          <div class="mt-4">
            <p class="mb-2 text-[12.5px] font-medium text-[#475569]">{{ t.quickPickLabel }}</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="code in quickPickCodes"
                :key="code"
                type="button"
                :title="getCurrencyTitle(code)"
                class="cursor-pointer rounded-full border px-3 py-1 text-[13.5px] font-medium transition-all"
                :class="
                  settings.favoriteCurrencies.includes(code)
                    ? 'border-[#2563eb] bg-[#2563eb] text-white shadow-2xs'
                    : 'border-[#cbd5e1] bg-white text-[#334155] hover:border-[#2563eb] hover:text-[#2563eb]'
                "
                @click="togglePopularCurrency(code)"
              >
                <span class="mr-0.5 opacity-80">{{ currencySymbolMap.get(code) }}</span>
                {{ getDisplayName(code) }} {{ code }}
              </button>
            </div>
          </div>

          <!-- 完整 24 種內建貨幣 -->
          <div class="mt-4">
            <p class="mb-1.5 text-[12.5px] font-medium text-[#475569]">
              {{ t.searchAllCurrenciesLabel }}
            </p>
            <n-select
              :value="settings.favoriteCurrencies"
              :options="currencySelectOptions"
              :filter="filterCurrency"
              multiple
              filterable
              :placeholder="t.searchCurrenciesPlaceholder"
              @update:value="handleFavoritesSelect"
            />
            <p v-if="limitNotice" class="mt-1.5 text-[12.5px] text-amber-600">
              {{ formatI18nText(t.maxCurrenciesWarning, { max: MAX_FAVORITE_CURRENCIES }) }}
            </p>
          </div>

          <!-- 顯示順序微調 -->
          <div
            v-if="settings.favoriteCurrencies.length > 1"
            class="mt-4 rounded-lg bg-[#f8fafc] p-3.5"
          >
            <p class="mb-2 text-[12.5px] font-medium text-[#475569]">
              {{ t.displayOrderLabel }}
            </p>
            <div class="flex flex-wrap gap-2">
              <div
                v-for="(code, idx) in settings.favoriteCurrencies"
                :key="code"
                class="flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-[13.5px] text-[#1e293b]"
              >
                <span class="rounded bg-blue-50 px-1.5 py-0.5 text-[11.5px] font-bold text-[#1d4ed8]">
                  #{{ idx + 1 }}
                </span>
                <span class="font-medium">{{ getDisplayName(code) }} {{ code }}</span>
                <button
                  type="button"
                  class="cursor-pointer rounded px-1 text-[#64748b] hover:bg-slate-100 hover:text-[#0f172a] disabled:opacity-30"
                  :disabled="idx === 0"
                  :title="t.moveLeftTooltip"
                  @click="moveFavorite(idx, -1)"
                >
                  ←
                </button>
                <button
                  type="button"
                  class="cursor-pointer rounded px-1 text-[#64748b] hover:bg-slate-100 hover:text-[#0f172a] disabled:opacity-30"
                  :disabled="idx === settings.favoriteCurrencies.length - 1"
                  :title="t.moveRightTooltip"
                  @click="moveFavorite(idx, 1)"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 區塊 3：海外刷卡手續費設定（2×3 寬版卡片） -->
        <section class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-2xs">
          <div class="flex items-center justify-between gap-4">
            <div>
              <h2 class="text-[16.5px] font-semibold text-[#0f172a]">
                {{ t.secFeeTitle }}
              </h2>
              <p class="mt-0.5 text-[13.5px] text-[#64748b]">
                {{ t.secFeeDesc }}
              </p>
            </div>
            <n-switch
              :value="settings.cardFeeEnabled"
              @update:value="handleCardFeeEnabledChange"
            />
          </div>

          <div
            v-if="settings.cardFeeEnabled"
            class="mt-4 space-y-4 border-t border-[#f1f5f9] pt-4"
          >
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">{{ t.feeDefaultCheckedTitle }}</p>
                <p class="text-[12.5px] text-[#64748b]">
                  {{ t.feeDefaultCheckedDesc }}
                </p>
              </div>
              <n-switch
                :value="settings.cardFeeDefaultChecked"
                size="medium"
                @update:value="handleCardFeeDefaultCheckedChange"
              />
            </div>

            <div>
              <p class="mb-2 text-[13.5px] font-medium text-[#334155]">
                {{ t.feePresetsLabel }}
              </p>
              <div class="grid grid-cols-2 gap-2.5">
                <button
                  v-for="preset in POPULAR_CARD_FEE_PRESETS"
                  :key="preset.value"
                  type="button"
                  class="flex cursor-pointer flex-col items-start justify-center rounded-lg border px-3.5 py-2.5 text-left transition-all"
                  :class="
                    settings.cardFeePercent === preset.value
                      ? 'border-[#2563eb] bg-blue-50/80 text-[#1d4ed8] shadow-2xs'
                      : 'border-[#e2e8f0] bg-white text-[#334155] hover:border-[#94a3b8]'
                  "
                  @click="handleCardFeePercentChange(preset.value)"
                >
                  <div class="flex w-full items-baseline gap-2">
                    <span class="text-[16px] font-bold tabular-nums">{{ preset.label }}</span>
                    <span class="text-[13px] font-semibold text-[#1e293b]">
                      {{ getLocalizedFeePreset(preset.value, preset.title, preset.desc).title }}
                    </span>
                  </div>
                  <span class="mt-1 text-[12px] leading-snug text-[#64748b]">
                    {{ getLocalizedFeePreset(preset.value, preset.title, preset.desc).desc }}
                  </span>
                </button>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <span class="text-[13.5px] font-medium text-[#334155]">{{ t.feeCustomLabel }}</span>
              <div class="w-[140px]">
                <n-input-number
                  :value="settings.cardFeePercent"
                  :min="0"
                  :max="20"
                  :step="0.1"
                  size="medium"
                  @update:value="handleCardFeePercentChange"
                >
                  <template #suffix>%</template>
                </n-input-number>
              </div>
              <span class="text-[12.5px] text-[#64748b]">{{ t.feeCustomHint }}</span>
            </div>
          </div>
        </section>

        <!-- 區塊 4：匯率走勢圖顯示與區間設定 -->
        <section class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-2xs">
          <h2 class="text-[16.5px] font-semibold text-[#0f172a]">
            {{ t.secTrendTitle }}
          </h2>
          <p class="mt-1 text-[13.5px] text-[#64748b]">
            {{ t.secTrendDesc }}
          </p>

          <div class="mt-4 divide-y divide-[#f1f5f9] rounded-lg border border-[#f1f5f9] bg-[#f8fafc]/60 px-4">
            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">{{ t.trendDefaultExpandedTitle }}</p>
                <p class="text-[12.5px] text-[#64748b]">{{ t.trendDefaultExpandedDesc }}</p>
              </div>
              <n-switch
                :value="settings.trendDefaultExpanded"
                @update:value="handleTrendDefaultExpandedChange"
              />
            </div>

            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">{{ t.trendInsightToggleTitle }}</p>
                <p class="text-[12.5px] text-[#64748b]">
                  {{ formatI18nText(t.trendInsightToggleDesc, { base: settings.baseCurrency }) }}
                </p>
              </div>
              <n-switch
                :value="settings.showTrendInsight"
                @update:value="handleTrendInsightChange"
              />
            </div>

            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">{{ t.trend2YTitle }}</p>
                <p class="text-[12.5px] text-[#64748b]">{{ t.trend2YDesc }}</p>
              </div>
              <n-switch
                :value="settings.showTrend2Y"
                @update:value="handleTrend2YChange"
              />
            </div>

            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">{{ t.trend5YTitle }}</p>
                <p class="text-[12.5px] text-[#64748b]">{{ t.trend5YDesc }}</p>
              </div>
              <n-switch
                :value="settings.showTrend5Y"
                @update:value="handleTrend5YChange"
              />
            </div>
          </div>

          <p class="mt-3 text-[12.5px] text-[#64748b]">
            {{ t.trendSourceNote }}
          </p>
        </section>
      </div>
    </div>
  </n-config-provider>
</template>
