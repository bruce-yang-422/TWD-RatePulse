<script setup lang="ts">
import { computed } from 'vue'
import type { ResolvedBankRate } from '../types/exchange'
import { formatRateDisplay } from '../services/botRateService'
import { getMessages, type SupportedLocale } from '../i18n'

const props = defineProps<{
  baseCode: string
  foreignCode: string
  foreignName: string
  resolvedRate: ResolvedBankRate | null
  isBuyingForeign: boolean
  loading: boolean
  locale: SupportedLocale
}>()

const t = computed(() => getMessages(props.locale))

const formattedTargetPerBase = computed(() => {
  if (!props.resolvedRate) return '—'
  return formatRateDisplay(props.resolvedRate.targetPerBase)
})

const formattedBasePerTarget = computed(() => {
  if (!props.resolvedRate) return '—'
  return formatRateDisplay(props.resolvedRate.basePerTarget)
})

const isSellSide = computed(() => props.resolvedRate?.appliedSide !== 'buy')
const isReferenceSource = computed(() => props.resolvedRate?.source === 'reference')

const localizedRateLabel = computed(() => {
  const rate = props.resolvedRate
  if (!rate) return ''
  if (rate.source === 'reference') return t.value.rateReference
  if (rate.appliedSide === 'sell') {
    return rate.appliedMode === 'spot' ? t.value.rateSpotSell : t.value.rateCashSell
  }
  return rate.appliedMode === 'spot' ? t.value.rateSpotBuy : t.value.rateCashBuy
})
</script>

<template>
  <div
    class="mx-3 mt-2 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50/90 to-slate-50/70 px-3 py-1.5"
  >
    <div class="flex items-center justify-between gap-2">
      <!-- 基準貨幣 ➔ 目標貨幣：1 BASE = ? TARGET；交換後對調為 1 TARGET = ? BASE -->
      <div
        v-if="isBuyingForeign"
        class="flex min-w-0 items-baseline gap-1 text-[15px] font-semibold text-[#1e3a8a] tabular-nums"
      >
        <span v-if="baseCode === 'TWD'" class="text-[14px]" aria-hidden="true">🇹🇼</span>
        <span>1 {{ baseCode }} =</span>
        <span class="text-[17px] font-bold text-[#1d4ed8]">
          {{ loading && !resolvedRate ? '...' : formattedTargetPerBase }}
        </span>
        <span class="text-[14px] font-semibold text-[#1e40af]">
          {{ foreignCode }}
        </span>
      </div>

      <div
        v-else
        class="flex min-w-0 items-baseline gap-1 text-[15px] font-semibold text-[#1e3a8a] tabular-nums"
      >
        <span>1 {{ foreignCode }} =</span>
        <span class="text-[17px] font-bold text-[#1d4ed8]">
          {{ loading && !resolvedRate ? '...' : formattedBasePerTarget }}
        </span>
        <span class="text-[14px] font-semibold text-[#1e40af]">
          {{ baseCode }}
        </span>
        <span v-if="baseCode === 'TWD'" class="text-[14px]" aria-hidden="true">🇹🇼</span>
      </div>

      <!-- 當前套用牌告類型標籤 -->
      <span
        v-if="resolvedRate"
        class="shrink-0 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium"
        :class="
          isReferenceSource
            ? 'bg-indigo-100/90 text-indigo-800'
            : isSellSide
              ? 'bg-blue-100/90 text-blue-800'
              : 'bg-amber-100/90 text-amber-800'
        "
      >
        {{ localizedRateLabel }}
      </span>
    </div>

    <!-- 輔助行：顯示另一側對照比例與備援提醒 -->
    <div class="mt-0.5 flex items-center justify-between gap-2 text-[11.5px] text-[#64748b] tabular-nums">
      <span v-if="isBuyingForeign" class="truncate">
        {{ isReferenceSource ? t.refQuotePrefix : t.botQuotePrefix }}: 1 {{ foreignName }} = {{ formattedBasePerTarget }} {{ baseCode }}
      </span>
      <span v-else class="truncate">
        {{ isReferenceSource ? t.refQuotePrefix : t.botQuotePrefix }}: 1 {{ baseCode }} = {{ formattedTargetPerBase }} {{ foreignCode }}
      </span>
      <span
        v-if="resolvedRate?.usedFallback"
        class="shrink-0 rounded bg-slate-200/80 px-1.5 py-0.5 text-[10.5px] text-slate-700"
        :title="t.fallbackTooltip"
      >
        {{ resolvedRate.appliedMode === 'cash' ? t.fallbackOnlyCash : t.fallbackOnlySpot }}
      </span>
    </div>
  </div>
</template>
