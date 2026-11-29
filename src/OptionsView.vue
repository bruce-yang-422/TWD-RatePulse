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
  getAllSupportedForeignCurrencies,
} from './services/botRateService'
import {
  DEFAULT_SETTINGS,
  MAX_FAVORITE_CURRENCIES,
  POPULAR_CARD_FEE_PRESETS,
  loadSettings,
  saveSettings,
} from './services/settingsService'

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2563eb',
    primaryColorHover: '#1d4ed8',
    primaryColorPressed: '#1e40af',
    borderRadius: '8px',
  },
}

const POPULAR_CODES = POPULAR_FOREIGN_QUICK_CODES

const allForeignCurrencies = getAllSupportedForeignCurrencies()
const currencyNameMap = new Map(allForeignCurrencies.map((c) => [c.code, c.name]))
const currencySymbolMap = new Map(allForeignCurrencies.map((c) => [c.code, c.symbol]))

const currencySelectOptions = computed<SelectGroupOption[]>(() =>
  buildGroupedCurrencyOptions(allForeignCurrencies, { includeTwd: false, labelStyle: 'paren' })
)

const settings = ref<UserSettings>({
  ...DEFAULT_SETTINGS,
  favoriteCurrencies: [...DEFAULT_SETTINGS.favoriteCurrencies],
})
const savedNotice = ref(false)
const limitNotice = ref(false)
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

function filterCurrency(pattern: string, option: SelectOption): boolean {
  const code = String(option.value ?? '')
  if (matchCurrencyKeyword(code, pattern)) return true
  const kw = pattern.trim().toLowerCase()
  return String(option.label ?? '').toLowerCase().includes(kw)
}

function getCurrencyTitle(code: string): string {
  const meta = CURRENCY_META_MAP.get(code)
  return meta ? `${meta.name} (${meta.englishName})` : code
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
  await persist({
    ...DEFAULT_SETTINGS,
    favoriteCurrencies: [...DEFAULT_SETTINGS.favoriteCurrencies],
  })
}

onMounted(async () => {
  settings.value = await loadSettings()
})
</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <div class="mx-auto max-w-[680px] px-5 py-8">
      <!-- 頂部品牌標題列 -->
      <header class="mb-6 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <img
            src="/icons/icon-48.png"
            alt="台幣匯率通｜TWD RatePulse"
            class="h-11 w-11 rounded-xl shadow-sm"
          />
          <div>
            <h1 class="text-[22px] font-bold tracking-tight text-[#0f172a]">
              台幣匯率通｜TWD RatePulse — 偏好設定
            </h1>
            <p class="mt-0.5 text-[13.5px] text-[#64748b]">
              自訂常用關注外幣、海外刷卡手續費與長期走勢區間，修改後即時儲存生效
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <span
            v-if="savedNotice"
            class="rounded-full bg-emerald-50 px-3 py-1 text-[12.5px] font-medium text-emerald-700"
          >
            ✓ 設定已儲存
          </span>
          <n-button size="medium" secondary @click="resetDefaults">
            恢復預設值
          </n-button>
        </div>
      </header>

      <div class="flex flex-col gap-5">
        <!-- 區塊 1：預設／關注外國貨幣 -->
        <section class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-2xs">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h2 class="text-[16.5px] font-semibold text-[#0f172a]">
                1. 預設與關注外國貨幣
              </h2>
              <p class="mt-1 text-[13.5px] leading-relaxed text-[#64748b]">
                選擇 1 種時，開啟小工具即預設顯示該貨幣；選擇
                <strong class="font-semibold text-[#1e3a8a]">2 種以上（最多 {{ MAX_FAVORITE_CURRENCIES }} 種）</strong>
                時，開啟小工具將同時顯示多組外幣即時換算。
              </p>
            </div>
            <span class="shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-[12.5px] font-medium text-[#1d4ed8]">
              已選 {{ settings.favoriteCurrencies.length }} / {{ MAX_FAVORITE_CURRENCIES }}
            </span>
          </div>

          <!-- 熱門外幣快捷切換（預設顯示 8 種熱門外幣） -->
          <div class="mt-4">
            <p class="mb-2 text-[12.5px] font-medium text-[#475569]">常用外幣快捷點選（8 種熱門）：</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="code in POPULAR_CODES"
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
                {{ currencyNameMap.get(code) }} {{ code }}
              </button>
            </div>
          </div>

          <!-- 完整 24 種內建貨幣（三級分組，支援中文／英文／ISO 代碼／符號搜尋） -->
          <div class="mt-4">
            <p class="mb-1.5 text-[12.5px] font-medium text-[#475569]">
              或從全部內建 24 種貨幣搜尋選擇（支援中文名稱、英文名稱及 ISO 4217 代碼）：
            </p>
            <n-select
              :value="settings.favoriteCurrencies"
              :options="currencySelectOptions"
              :filter="filterCurrency"
              multiple
              filterable
              placeholder="輸入中文、英文（如 Yen / Krone）或代碼（如 MOP / INR）搜尋"
              @update:value="handleFavoritesSelect"
            />
            <p v-if="limitNotice" class="mt-1.5 text-[12.5px] text-amber-600">
              最多可同時顯示 {{ MAX_FAVORITE_CURRENCIES }} 種關注外幣，以維持小工具視窗簡潔好讀。
            </p>
          </div>

          <!-- 顯示順序微調 -->
          <div
            v-if="settings.favoriteCurrencies.length > 1"
            class="mt-4 rounded-lg bg-[#f8fafc] p-3.5"
          >
            <p class="mb-2 text-[12.5px] font-medium text-[#475569]">
              前端開啟顯示順序（第 1 順位為預設主顯示與走勢圖幣別）：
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
                <span class="font-medium">{{ currencyNameMap.get(code) ?? code }} {{ code }}</span>
                <button
                  type="button"
                  class="cursor-pointer rounded px-1 text-[#64748b] hover:bg-slate-100 hover:text-[#0f172a] disabled:opacity-30"
                  :disabled="idx === 0"
                  title="往前移"
                  @click="moveFavorite(idx, -1)"
                >
                  ←
                </button>
                <button
                  type="button"
                  class="cursor-pointer rounded px-1 text-[#64748b] hover:bg-slate-100 hover:text-[#0f172a] disabled:opacity-30"
                  :disabled="idx === settings.favoriteCurrencies.length - 1"
                  title="往後移"
                  @click="moveFavorite(idx, 1)"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 區塊 2：海外刷卡手續費設定 -->
        <section class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-2xs">
          <div class="flex items-center justify-between gap-4">
            <div>
              <h2 class="text-[16.5px] font-semibold text-[#0f172a]">
                2. 海外刷卡手續費設定
              </h2>
              <p class="mt-0.5 text-[13.5px] text-[#64748b]">
                在換算器顯示海外手續費選項，並自訂預設手續費率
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
                <p class="text-[14.5px] font-medium text-[#1e293b]">預設是否自動勾選套用</p>
                <p class="text-[12.5px] text-[#64748b]">
                  開啟後，每次打開小工具即自動勾選海外刷卡手續費試算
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
                預設手續費率（熱門快選）：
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
                      {{ preset.title }}
                    </span>
                  </div>
                  <span class="mt-1 text-[12px] leading-snug text-[#64748b]">
                    {{ preset.desc }}
                  </span>
                </button>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <span class="text-[13.5px] font-medium text-[#334155]">自訂手續費率 (%)：</span>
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
              <span class="text-[12.5px] text-[#64748b]">（步進 0.1%，範圍 0% ~ 20%）</span>
            </div>
          </div>
        </section>

        <!-- 區塊 3：匯率走勢圖顯示與區間設定 -->
        <section class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-2xs">
          <h2 class="text-[16.5px] font-semibold text-[#0f172a]">
            3. 匯率走勢圖顯示與區間設定
          </h2>
          <p class="mt-1 text-[13.5px] text-[#64748b]">
            自訂開啟小工具時的走勢圖展開狀態，以及是否顯示 2 年／5 年長週期按鈕：
          </p>

          <div class="mt-4 divide-y divide-[#f1f5f9] rounded-lg border border-[#f1f5f9] bg-[#f8fafc]/60 px-4">
            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">開啟小工具時預設展開走勢圖</p>
                <p class="text-[12.5px] text-[#64748b]">關閉時為預設收合（精簡視窗）；開啟後點開小工具即直接呈現走勢圖</p>
              </div>
              <n-switch
                :value="settings.trendDefaultExpanded"
                @update:value="handleTrendDefaultExpandedChange"
              />
            </div>

            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">顯示「2年」長期走勢選項</p>
                <p class="text-[12.5px] text-[#64748b]">涵蓋最近 520 個營業日之央行銀行間中間價走勢</p>
              </div>
              <n-switch
                :value="settings.showTrend2Y"
                @update:value="handleTrend2YChange"
              />
            </div>

            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="text-[14.5px] font-medium text-[#1e293b]">顯示「5年」長期走勢選項</p>
                <p class="text-[12.5px] text-[#64748b]">涵蓋最近 1,300 個營業日，掌握長線大波段高低點</p>
              </div>
              <n-switch
                :value="settings.showTrend5Y"
                @update:value="handleTrend5YChange"
              />
            </div>
          </div>

          <p class="mt-3 text-[12.5px] text-[#64748b]">
            資料來源：中央銀行 BP01D01（銀行間中間價走勢），與台灣銀行現鈔／即期買賣牌告之價差屬正常市場現象。
          </p>
        </section>
      </div>
    </div>
  </n-config-provider>
</template>
