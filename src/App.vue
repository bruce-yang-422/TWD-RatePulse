<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { GlobalThemeOverrides } from 'naive-ui'
import FixedTwdBadge from './components/FixedTwdBadge.vue'
import QuickConverter, { type ForeignSlotView } from './components/QuickConverter.vue'
import TrendSection from './components/TrendSection.vue'
import type {
  BotRealtimeCache,
  CbcHistoryCache,
  RateMode,
  TradeSide,
  UserSettings,
} from './types/exchange'
import {
  calcForeignToTwdBuyback,
  calcForeignToTwdCost,
  calcTwdToForeign,
  calcTwdToForeignBuyback,
  formatConvertedNumber,
  getBotRealtimeRates,
  resolveEffectiveBankRate,
} from './services/botRateService'
import { getCbcHistoryData } from './services/cbcTrendService'
import {
  DEFAULT_SETTINGS,
  loadSettings,
  openOptionsPage,
  subscribeSettingsChanged,
} from './services/settingsService'

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2563eb',
    primaryColorHover: '#1d4ed8',
    primaryColorPressed: '#1e40af',
    borderRadius: '8px',
  },
}

// 雙軌資料與偏好設定狀態
const botData = ref<BotRealtimeCache | null>(null)
const cbcData = ref<CbcHistoryCache | null>(null)
const settings = ref<UserSettings>({
  ...DEFAULT_SETTINGS,
  favoriteCurrencies: [...DEFAULT_SETTINGS.favoriteCurrencies],
})

const botLoading = ref(false)
const cbcLoading = ref(false)
const botError = ref<string | null>(null)
const isBotStale = ref(false)

// 換算核心狀態（預設：即期匯率、TWD 1,000 ➔ 使用者設定之外幣清單）
const rateMode = ref<RateMode>('spot')
const isBuyingForeign = ref(true)
const twdAmount = ref<number | null>(1000)
const foreignCodes = ref<string[]>(['JPY'])
const foreignAmounts = ref<Array<number | null>>([null])
const activeSlotIndex = ref(0)
const activeSource = ref<'twd' | { slotIndex: number }>('twd')
const includeCardFee = ref(false)
const isChartExpanded = ref(false)

const currencyNameMap = computed(() => {
  const map = new Map<string, string>()
  for (const c of botData.value?.currencies ?? []) {
    map.set(c.code, c.name)
  }
  return map
})

const activeForeignCode = computed(
  () => foreignCodes.value[activeSlotIndex.value] ?? foreignCodes.value[0] ?? 'JPY'
)

const activeForeignName = computed(
  () => currencyNameMap.value.get(activeForeignCode.value) ?? activeForeignCode.value
)

const tradeSide = computed<TradeSide>(() => (isBuyingForeign.value ? 'sell' : 'buy'))

const resolvedRate = computed(() => {
  const quote = botData.value?.rates[activeForeignCode.value]
  return resolveEffectiveBankRate(quote, rateMode.value, tradeSide.value)
})

const effectiveFeeRate = computed(() => {
  if (!isBuyingForeign.value || !settings.value.cardFeeEnabled || !includeCardFee.value) {
    return 0
  }
  return settings.value.cardFeePercent / 100
})

const foreignSlots = computed<ForeignSlotView[]>(() =>
  foreignCodes.value.map((code, idx) => ({
    code,
    name: currencyNameMap.value.get(code) ?? code,
    amount: foreignAmounts.value[idx] ?? null,
  }))
)

const trendFromCode = computed(() => (isBuyingForeign.value ? 'TWD' : activeForeignCode.value))
const trendToCode = computed(() => (isBuyingForeign.value ? activeForeignCode.value : 'TWD'))

const DEFAULT_TWD_AMOUNT = 1000

const expectedDefaultCodes = computed(() => {
  const validFavs = settings.value.favoriteCurrencies.filter((code) => {
    if (!botData.value) return true
    return Boolean(botData.value.rates[code])
  })
  return validFavs.length > 0 ? validFavs : ['JPY']
})

const canReset = computed(() => {
  if (!isBuyingForeign.value) return true
  if (twdAmount.value !== DEFAULT_TWD_AMOUNT) return true
  if (activeSource.value !== 'twd') return true
  const defaultFeeChecked =
    settings.value.cardFeeEnabled && settings.value.cardFeeDefaultChecked
  if (includeCardFee.value !== defaultFeeChecked) return true
  const defaults = expectedDefaultCodes.value
  if (foreignCodes.value.length !== defaults.length) return true
  return foreignCodes.value.some((code, idx) => code !== defaults[idx])
})

function handleReset() {
  isBuyingForeign.value = true
  twdAmount.value = DEFAULT_TWD_AMOUNT
  foreignCodes.value = [...expectedDefaultCodes.value]
  foreignAmounts.value = expectedDefaultCodes.value.map(() => null)
  activeSlotIndex.value = 0
  activeSource.value = 'twd'
  includeCardFee.value =
    settings.value.cardFeeEnabled && settings.value.cardFeeDefaultChecked
  recalculate()
}

function resolveRateForCode(code: string) {
  return resolveEffectiveBankRate(botData.value?.rates[code], rateMode.value, tradeSide.value)
}

function recalculate() {
  if (!botData.value) return

  const fee = effectiveFeeRate.value
  const nextForeignAmounts = [...foreignAmounts.value]

  if (isBuyingForeign.value) {
    // TWD ➔ 1 或多個外幣（套用賣出價＋選用刷卡手續費）
    let baseTwd = twdAmount.value

    if (activeSource.value !== 'twd') {
      const idx = activeSource.value.slotIndex
      const code = foreignCodes.value[idx]
      const amt = foreignAmounts.value[idx]
      const rate = code ? resolveRateForCode(code) : null

      if (amt === null) {
        twdAmount.value = null
        foreignAmounts.value = foreignCodes.value.map(() => null)
        return
      }
      if (rate) {
        baseTwd = formatConvertedNumber(
          calcForeignToTwdCost(amt, rate.twdPerForeign, fee),
          'TWD'
        )
        twdAmount.value = baseTwd
      }
    }

    if (baseTwd === null) {
      foreignAmounts.value = foreignCodes.value.map(() => null)
      return
    }

    foreignCodes.value.forEach((code, idx) => {
      if (activeSource.value !== 'twd' && activeSource.value.slotIndex === idx) {
        return
      }
      const rate = resolveRateForCode(code)
      if (!rate) {
        nextForeignAmounts[idx] = null
        return
      }
      nextForeignAmounts[idx] = formatConvertedNumber(
        calcTwdToForeign(baseTwd as number, rate.twdPerForeign, fee),
        code
      )
    })

    foreignAmounts.value = nextForeignAmounts
  } else {
    // 外幣 ➔ TWD（銀行回售，套用買入價）
    const idx = activeSlotIndex.value
    const code = activeForeignCode.value
    const rate = resolveRateForCode(code)
    if (!rate) return

    if (activeSource.value === 'twd') {
      if (twdAmount.value === null) {
        nextForeignAmounts[idx] = null
        foreignAmounts.value = nextForeignAmounts
        return
      }
      nextForeignAmounts[idx] = formatConvertedNumber(
        calcTwdToForeignBuyback(twdAmount.value, rate.twdPerForeign),
        code
      )
      foreignAmounts.value = nextForeignAmounts
    } else {
      const fxAmt = foreignAmounts.value[idx]
      if (fxAmt === null) {
        twdAmount.value = null
        return
      }
      twdAmount.value = formatConvertedNumber(
        calcForeignToTwdBuyback(fxAmt, rate.twdPerForeign),
        'TWD'
      )
    }
  }
}

function applySettings(next: UserSettings, syncSlots: boolean) {
  settings.value = next
  includeCardFee.value = next.cardFeeEnabled ? next.cardFeeDefaultChecked : false
  isChartExpanded.value = next.trendDefaultExpanded

  if (syncSlots) {
    const validFavs = next.favoriteCurrencies.filter((code) => {
      if (!botData.value) return true
      return Boolean(botData.value.rates[code])
    })
    const finalCodes = validFavs.length > 0 ? validFavs : ['JPY']
    foreignCodes.value = [...finalCodes]
    foreignAmounts.value = finalCodes.map(() => null)
    activeSlotIndex.value = 0
    activeSource.value = isBuyingForeign.value ? 'twd' : { slotIndex: 0 }
  }
  recalculate()
}

function handleRateModeChange(nextMode: RateMode) {
  if (rateMode.value === nextMode) return
  rateMode.value = nextMode
  recalculate()
}

function handleTwdAmountChange(val: number | null) {
  activeSource.value = 'twd'
  twdAmount.value = val
  recalculate()
}

function handleSlotAmountChange(payload: { index: number; value: number | null }) {
  activeSlotIndex.value = payload.index
  activeSource.value = { slotIndex: payload.index }
  const next = [...foreignAmounts.value]
  next[payload.index] = payload.value
  foreignAmounts.value = next
  recalculate()
}

function handleSelectSlot(index: number) {
  if (index < 0 || index >= foreignCodes.value.length) return
  if (activeSlotIndex.value === index) return
  activeSlotIndex.value = index

  if (!isBuyingForeign.value) {
    // 回售模式切換外幣頁籤時，以該外幣金額（或預設 1000）重算台幣
    if (foreignAmounts.value[index] === null) {
      const next = [...foreignAmounts.value]
      next[index] = 1000
      foreignAmounts.value = next
    }
    activeSource.value = { slotIndex: index }
    recalculate()
  }
}

function handleMoveSlot(payload: { index: number; delta: -1 | 1 }) {
  const { index, delta } = payload
  const nextIndex = index + delta
  if (nextIndex < 0 || nextIndex >= foreignCodes.value.length) return

  const nextCodes = [...foreignCodes.value]
  const nextAmounts = [...foreignAmounts.value]
  const [movedCode] = nextCodes.splice(index, 1)
  const [movedAmt] = nextAmounts.splice(index, 1)
  nextCodes.splice(nextIndex, 0, movedCode)
  nextAmounts.splice(nextIndex, 0, movedAmt)

  foreignCodes.value = nextCodes
  foreignAmounts.value = nextAmounts

  // 移動後自動將焦點鎖定在被移動（尤其是移至第一列）的外幣，立即連動基準牌告、走勢與交換鈕
  activeSlotIndex.value = nextIndex
  if (activeSource.value !== 'twd') {
    if (activeSource.value.slotIndex === index) {
      activeSource.value = { slotIndex: nextIndex }
    } else if (activeSource.value.slotIndex === nextIndex) {
      activeSource.value = { slotIndex: index }
    }
  }
}

function handleSlotCurrencyChange(payload: { index: number; code: string }) {
  const { index, code } = payload
  if (code === 'TWD') {
    // 單幣別模式下，將外幣欄選為 TWD 時直接反轉方向（台幣錨定防呆）
    handleSwap()
    return
  }

  const nextCodes = [...foreignCodes.value]
  const existingIdx = nextCodes.indexOf(code)
  if (existingIdx >= 0 && existingIdx !== index) {
    // 若使用者選到已在其他列顯示的幣別，直接對調兩列位置避免重複
    const prev = nextCodes[index]
    nextCodes[index] = code
    nextCodes[existingIdx] = prev
  } else {
    nextCodes[index] = code
  }

  foreignCodes.value = nextCodes
  activeSlotIndex.value = index
  activeSource.value = isBuyingForeign.value ? 'twd' : { slotIndex: index }
  recalculate()
}

function handleTopCurrencyChange(nextCode: string) {
  if (nextCode === 'TWD') return
  // TWD ➔ 外幣 時將上列改為外幣：自動切為 外幣 ➔ TWD
  const existingIdx = foreignCodes.value.indexOf(nextCode)
  if (existingIdx >= 0) {
    activeSlotIndex.value = existingIdx
  } else {
    const nextCodes = [...foreignCodes.value]
    nextCodes[activeSlotIndex.value] = nextCode
    foreignCodes.value = nextCodes
  }
  isBuyingForeign.value = false
  if (foreignAmounts.value[activeSlotIndex.value] === null) {
    const nextAmts = [...foreignAmounts.value]
    nextAmts[activeSlotIndex.value] = 1000
    foreignAmounts.value = nextAmts
  }
  activeSource.value = { slotIndex: activeSlotIndex.value }
  recalculate()
}

function handleBottomTwdCurrencyChange(nextCode: string) {
  if (nextCode === 'TWD') return
  // 外幣 ➔ TWD 時將下列改為外幣：自動切回 TWD ➔ 外幣
  const existingIdx = foreignCodes.value.indexOf(nextCode)
  if (existingIdx >= 0) {
    activeSlotIndex.value = existingIdx
  } else {
    const nextCodes = [...foreignCodes.value]
    nextCodes[activeSlotIndex.value] = nextCode
    foreignCodes.value = nextCodes
  }
  isBuyingForeign.value = true
  activeSource.value = 'twd'
  recalculate()
}

function handleCardFeeChange(checked: boolean) {
  includeCardFee.value = checked
  recalculate()
}

function handleSwap() {
  isBuyingForeign.value = !isBuyingForeign.value
  if (isBuyingForeign.value) {
    if (twdAmount.value === null) twdAmount.value = 1000
    activeSource.value = 'twd'
  } else {
    const nextAmts = [...foreignAmounts.value]
    if (nextAmts[activeSlotIndex.value] === null) {
      nextAmts[activeSlotIndex.value] = 1000
      foreignAmounts.value = nextAmts
    }
    activeSource.value = { slotIndex: activeSlotIndex.value }
  }
  recalculate()
}

async function loadBotRates(forceRefresh = false) {
  botLoading.value = true
  botError.value = null
  try {
    const res = await getBotRealtimeRates(forceRefresh)
    botData.value = res.data
    isBotStale.value = Boolean(res.isStaleFallback)

    // 確認目前顯示之外幣皆存在於台銀牌告中
    const validCodes = foreignCodes.value.filter((code) => Boolean(res.data.rates[code]))
    if (validCodes.length === 0) {
      const fallback = res.data.rates.JPY ? 'JPY' : (Object.keys(res.data.rates)[0] ?? 'USD')
      foreignCodes.value = [fallback]
      foreignAmounts.value = [null]
      activeSlotIndex.value = 0
    } else if (validCodes.length !== foreignCodes.value.length) {
      foreignCodes.value = validCodes
      foreignAmounts.value = validCodes.map(() => null)
      activeSlotIndex.value = 0
    }
    recalculate()
  } catch (err) {
    botError.value = err instanceof Error ? err.message : '無法載入台灣銀行牌告'
  } finally {
    botLoading.value = false
  }
}

async function loadCbcHistory(forceRefresh = false) {
  cbcLoading.value = true
  try {
    const res = await getCbcHistoryData(forceRefresh)
    cbcData.value = res.data
  } catch {
    // 央行歷史抓取失敗不影響台銀即時換算主功能
  } finally {
    cbcLoading.value = false
  }
}

async function handleManualRefresh() {
  await Promise.all([loadBotRates(true), loadCbcHistory(false)])
}

let unsubscribeSettings: (() => void) | null = null

onMounted(async () => {
  const loadedSettings = await loadSettings()
  applySettings(loadedSettings, true)

  unsubscribeSettings = subscribeSettingsChanged((updated) => {
    applySettings(updated, true)
  })

  loadBotRates(false)
  loadCbcHistory(false)
})

onUnmounted(() => {
  if (unsubscribeSettings) unsubscribeSettings()
})
</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <main class="w-[360px] bg-white text-[#0f172a]">
      <!-- 頂部狀態列：品牌 + 即期/現金切換膠囊 + 更新時間 + 刷新與設定捷徑 -->
      <header
        class="flex items-center justify-between gap-1 border-b border-[#e2e8f0] bg-white px-2.5 py-1.5"
      >
        <div class="flex min-w-0 items-center gap-1.5">
          <img
            src="/icons/icon-32.png"
            alt="台幣匯率通｜TWD RatePulse"
            class="h-5 w-5 shrink-0 rounded"
          />
          <span class="shrink-0 text-[13px] font-bold tracking-tight text-[#1e3a8a]">
            台幣匯率通
          </span>

          <!-- 即期(網銀) | 現金(臨櫃) 切換膠囊 -->
          <div class="flex shrink-0 items-center rounded-full bg-[#f1f5f9] p-0.5 text-[11px]">
            <button
              type="button"
              class="cursor-pointer rounded-full px-1.5 py-0.5 font-medium transition-all"
              :class="
                rateMode === 'spot'
                  ? 'bg-[#2563eb] text-white shadow-2xs'
                  : 'text-[#475569] hover:text-[#0f172a]'
              "
              @click="handleRateModeChange('spot')"
            >
              即期(網銀)
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-full px-1.5 py-0.5 font-medium transition-all"
              :class="
                rateMode === 'cash'
                  ? 'bg-[#2563eb] text-white shadow-2xs'
                  : 'text-[#475569] hover:text-[#0f172a]'
              "
              @click="handleRateModeChange('cash')"
            >
              現金(臨櫃)
            </button>
          </div>
        </div>

        <!-- 右側：台銀更新時間 + 刷新鈕 + 後台設定頁捷徑 -->
        <div class="flex shrink-0 items-center gap-0.5">
          <span
            class="mr-0.5 text-[11px] text-[#64748b] tabular-nums"
            :title="
              botData
                ? `台灣銀行牌告 ${botData.updatedDateText} ${botData.updatedTimeText}${isBotStale ? '（離線快取）' : ''}`
                : '載入台灣銀行牌告中'
            "
          >
            {{ botData ? botData.updatedTimeText : '...' }}
          </span>
          <button
            type="button"
            class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[15px] text-[#475569] transition-colors hover:bg-blue-50 hover:text-[#2563eb] disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="botLoading"
            title="立即重新抓取台灣銀行最新牌告"
            @click="handleManualRefresh"
          >
            <span class="inline-block leading-none" :class="{ 'animate-spin': botLoading }">↻</span>
          </button>
          <button
            type="button"
            class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#475569] transition-colors hover:bg-blue-50 hover:text-[#2563eb]"
            title="開啟偏好設定頁面"
            @click="openOptionsPage"
          >
            <svg
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
              />
            </svg>
          </button>
        </div>
      </header>

      <!-- 無快取且台銀連線失敗時之重試畫面 -->
      <div
        v-if="botError && !botData"
        class="flex flex-col items-center justify-center px-4 py-8 text-center"
      >
        <p class="text-[14px] font-medium text-red-600">{{ botError }}</p>
        <n-button
          type="primary"
          size="small"
          class="mt-3"
          @click="loadBotRates(true)"
        >
          重新抓取台銀牌告
        </n-button>
      </div>

      <!-- 主介面：固定基準小 UI + 多幣別雙向換算器 + 可展開歷史走勢圖 -->
      <template v-else>
        <FixedTwdBadge
          :foreign-code="activeForeignCode"
          :foreign-name="activeForeignName"
          :resolved-rate="resolvedRate"
          :is-buying-foreign="isBuyingForeign"
          :loading="botLoading"
        />

        <QuickConverter
          :currencies="botData?.currencies ?? []"
          :is-buying-foreign="isBuyingForeign"
          :twd-amount="twdAmount"
          :foreign-slots="foreignSlots"
          :active-slot-index="activeSlotIndex"
          :card-fee-enabled="settings.cardFeeEnabled"
          :card-fee-percent="settings.cardFeePercent"
          :include-card-fee="includeCardFee"
          :resolved-rate="resolvedRate"
          :can-reset="canReset"
          @update:twd-amount="handleTwdAmountChange"
          @update:slot-amount="handleSlotAmountChange"
          @update:slot-currency="handleSlotCurrencyChange"
          @update:top-currency="handleTopCurrencyChange"
          @update:bottom-twd-currency="handleBottomTwdCurrencyChange"
          @select-slot="handleSelectSlot"
          @move-slot="handleMoveSlot"
          @update:include-card-fee="handleCardFeeChange"
          @swap="handleSwap"
          @reset="handleReset"
        />

        <TrendSection
          :expanded="isChartExpanded"
          :history="cbcData?.history ?? []"
          :from-code="trendFromCode"
          :to-code="trendToCode"
          :loading="cbcLoading"
          :last-updated="cbcData?.lastUpdated ?? ''"
          :show-trend-2-y="settings.showTrend2Y"
          :show-trend-5-y="settings.showTrend5Y"
          :currency-tabs="foreignSlots.map((s) => ({ code: s.code, name: s.name }))"
          :active-slot-index="activeSlotIndex"
          @toggle="isChartExpanded = !isChartExpanded"
          @select-slot="handleSelectSlot"
        />
      </template>
    </main>
  </n-config-provider>
</template>
