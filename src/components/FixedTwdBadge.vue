<script setup lang="ts">
import { computed } from 'vue'
import type { ResolvedBankRate } from '../types/exchange'
import { formatRateDisplay } from '../services/botRateService'

const props = defineProps<{
  foreignCode: string
  foreignName: string
  resolvedRate: ResolvedBankRate | null
  isBuyingForeign: boolean
  loading: boolean
}>()

const formattedForeignPerTwd = computed(() => {
  if (!props.resolvedRate) return '—'
  return formatRateDisplay(props.resolvedRate.foreignPerTwd)
})

const formattedTwdPerForeign = computed(() => {
  if (!props.resolvedRate) return '—'
  return formatRateDisplay(props.resolvedRate.twdPerForeign)
})

const isSellSide = computed(() => props.resolvedRate?.appliedSide !== 'buy')
const isReferenceSource = computed(() => props.resolvedRate?.source === 'reference')
</script>

<template>
  <div
    class="mx-3 mt-2 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50/90 to-slate-50/70 px-3 py-1.5"
  >
    <div class="flex items-center justify-between gap-2">
      <!-- 主貨幣台幣固定於左側：TWD ➔ 外幣顯示「1 TWD = ? 外幣」；交換為 外幣 ➔ TWD 顯示「1 外幣 = ? TWD」 -->
      <div
        v-if="isBuyingForeign"
        class="flex min-w-0 items-baseline gap-1 text-[15px] font-semibold text-[#1e3a8a] tabular-nums"
      >
        <span class="text-[14px]" aria-hidden="true">🇹🇼</span>
        <span>1 TWD =</span>
        <span class="text-[17px] font-bold text-[#1d4ed8]">
          {{ loading && !resolvedRate ? '...' : formattedForeignPerTwd }}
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
          {{ loading && !resolvedRate ? '...' : formattedTwdPerForeign }}
        </span>
        <span class="text-[14px] font-semibold text-[#1e40af]">
          TWD
        </span>
        <span class="text-[14px]" aria-hidden="true">🇹🇼</span>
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
        {{ resolvedRate.label }}
      </span>
    </div>

    <!-- 輔助行：顯示另一側對照比例與備援提醒 -->
    <div class="mt-0.5 flex items-center justify-between gap-2 text-[11.5px] text-[#64748b] tabular-nums">
      <span v-if="isBuyingForeign">
        {{ isReferenceSource ? '國際參考' : '台銀牌告' }}：1 {{ foreignName }} = {{ formattedTwdPerForeign }} TWD
      </span>
      <span v-else>
        {{ isReferenceSource ? '國際參考' : '台銀牌告' }}：1 TWD = {{ formattedForeignPerTwd }} {{ foreignCode }}
      </span>
      <span
        v-if="resolvedRate?.usedFallback"
        class="shrink-0 rounded bg-slate-200/80 px-1.5 py-0.5 text-[10.5px] text-slate-700"
        title="台灣銀行此幣別未提供所選模式報價，已自動改用可用報價"
      >
        僅提供{{ resolvedRate.appliedMode === 'cash' ? '現金' : '即期' }}
      </span>
    </div>
  </div>
</template>
