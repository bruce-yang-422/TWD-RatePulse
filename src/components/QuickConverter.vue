<script setup lang="ts">
import { computed } from 'vue'
import type { SelectGroupOption, SelectOption } from 'naive-ui'
import type { CurrencyOption, ResolvedBankRate } from '../types/exchange'
import { CURRENCY_META_MAP, matchCurrencyKeyword } from '../constants/currencies'
import {
  buildGroupedCurrencyOptions,
  formatInputAmount,
  getCurrencyFractionDigits,
  parseInputAmount,
} from '../services/botRateService'
import { formatI18nText, getMessages, type SupportedLocale } from '../i18n'

export interface ForeignSlotView {
  code: string
  name: string
  amount: number | null
}

const props = defineProps<{
  currencies: CurrencyOption[]
  baseCurrency: string
  isBuyingForeign: boolean
  twdAmount: number | null
  foreignSlots: ForeignSlotView[]
  activeSlotIndex: number
  cardFeeEnabled: boolean
  cardFeePercent: number
  includeCardFee: boolean
  resolvedRate: ResolvedBankRate | null
  canReset: boolean
  locale: SupportedLocale
}>()

const emit = defineEmits<{
  (e: 'update:twdAmount', val: number | null): void
  (e: 'update:slotAmount', payload: { index: number; value: number | null }): void
  (e: 'update:slotCurrency', payload: { index: number; code: string }): void
  (e: 'update:topCurrency', code: string): void
  (e: 'update:bottomTwdCurrency', code: string): void
  (e: 'selectSlot', index: number): void
  (e: 'moveSlot', payload: { index: number; delta: -1 | 1 }): void
  (e: 'update:includeCardFee', val: boolean): void
  (e: 'swap'): void
  (e: 'reset'): void
}>()

const t = computed(() => getMessages(props.locale))

const allSelectOptions = computed<SelectGroupOption[]>(() =>
  buildGroupedCurrencyOptions(props.currencies, {
    includeTwd: true,
    labelStyle: 'space',
    locale: props.locale,
  })
)

/** 多幣別模式下目標列排除基準貨幣，避免重複 */
const targetOnlyOptions = computed<SelectGroupOption[]>(() =>
  buildGroupedCurrencyOptions(props.currencies, {
    includeTwd: true,
    excludeCode: props.baseCurrency,
    labelStyle: 'space',
    locale: props.locale,
  })
)

const baseSymbol = computed(() => CURRENCY_META_MAP.get(props.baseCurrency)?.symbol ?? props.baseCurrency)

const activeSlot = computed<ForeignSlotView>(() => {
  return props.foreignSlots[props.activeSlotIndex] ?? props.foreignSlots[0] ?? {
    code: 'JPY',
    name: 'JPY',
    amount: null,
  }
})

const isMultiCurrency = computed(() => props.foreignSlots.length > 1)

function filterCurrency(pattern: string, option: SelectOption): boolean {
  const code = String(option.value ?? '')
  if (matchCurrencyKeyword(code, pattern, props.locale)) return true
  const keyword = pattern.trim().toLowerCase()
  return String(option.label ?? '').toLowerCase().includes(keyword)
}

function makeFormatter(code: string) {
  return (val: number | null) => formatInputAmount(val, code)
}

const cardFeeLabel = computed(() =>
  formatI18nText(t.value.cardFeeCheckbox, { pct: props.cardFeePercent })
)

/** 若勾選海外刷卡手續費，試算純手續費約多少台幣供參考 */
const estimatedFeeTwd = computed(() => {
  if (
    !props.isBuyingForeign ||
    !props.cardFeeEnabled ||
    !props.includeCardFee ||
    !props.resolvedRate ||
    props.cardFeePercent <= 0
  ) {
    return null
  }
  const activeAmt = activeSlot.value.amount
  if (activeAmt === null || activeAmt <= 0) return null
  const fee = activeAmt * props.resolvedRate.twdPerForeign * (props.cardFeePercent / 100)
  if (!Number.isFinite(fee) || fee <= 0) return null
  return fee >= 10
    ? Math.round(fee).toLocaleString('en-US')
    : fee.toLocaleString('en-US', { maximumFractionDigits: 2 })
})
</script>

<template>
  <section class="px-3 py-2">
    <!-- 模式 A：TWD ➔ 外幣（單外幣或多組關注外幣同時換算） -->
    <template v-if="isBuyingForeign">
      <!-- 上列：來源基準貨幣 -->
      <div
        class="converter-row flex h-[40px] items-center rounded-lg border border-[#dadce0] bg-white transition-all focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/15"
      >
        <div class="w-[146px] shrink-0 pl-1">
          <n-input-number
            :value="twdAmount"
            :show-button="false"
            :min="0"
            :precision="getCurrencyFractionDigits(baseCurrency) === 0 ? 0 : undefined"
            :bordered="false"
            :format="makeFormatter(baseCurrency)"
            :parse="parseInputAmount"
            size="medium"
            :placeholder="t.inputTwdPlaceholder"
            class="converter-input"
            @update:value="(val: number | null) => emit('update:twdAmount', val)"
          />
        </div>
        <div class="h-5 w-px shrink-0 bg-[#e2e8f0]" />
        <div class="min-w-0 flex-1 pr-0.5">
          <n-select
            :value="baseCurrency"
            :options="allSelectOptions"
            :filter="filterCurrency"
            filterable
            :bordered="false"
            size="medium"
            class="converter-select"
            :consistent-menu-width="false"
            @update:value="(val: string) => emit('update:topCurrency', val)"
          />
        </div>
      </div>

      <!-- 中軸交換鈕、回復預設鈕與海外刷卡手續費列 -->
      <div class="my-1.5 flex items-center justify-between gap-2 px-0.5">
        <div class="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            class="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[15px] font-semibold text-[#1d4ed8] shadow-2xs transition-all hover:border-[#2563eb] hover:bg-[#2563eb] hover:text-white active:scale-95"
            :title="t.swapBuyTooltip"
            @click="emit('swap')"
          >
            ⇄
          </button>

          <button
            v-if="canReset"
            type="button"
            class="flex h-7 shrink-0 cursor-pointer items-center gap-0.5 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-2 text-[11.5px] font-medium text-[#475569] transition-colors hover:border-[#94a3b8] hover:bg-[#f1f5f9] hover:text-[#0f172a] active:scale-95"
            :title="t.resetTooltip"
            @click="emit('reset')"
          >
            <span aria-hidden="true">↺</span>
            <span>{{ t.resetBtn }}</span>
          </button>
        </div>

        <div v-if="cardFeeEnabled" class="flex min-w-0 items-center gap-1.5">
          <n-checkbox
            :checked="includeCardFee"
            size="medium"
            @update:checked="(val: boolean) => emit('update:includeCardFee', val)"
          >
            <span class="text-[12px] font-medium text-[#334155]">
              {{ cardFeeLabel }}
            </span>
          </n-checkbox>
          <span
            v-if="estimatedFeeTwd"
            class="shrink-0 rounded bg-blue-50 px-1.5 py-0.5 text-[11px] font-medium text-[#1d4ed8] tabular-nums"
          >
            +{{ baseSymbol }}{{ estimatedFeeTwd }}
          </span>
        </div>

        <span
          v-else-if="isMultiCurrency"
          class="truncate text-[11px] text-[#64748b]"
        >
          {{ t.multiCurrencyHint }}
        </span>
      </div>

      <!-- 下列：1 或多個目標外幣輸入列 -->
      <div class="flex flex-col gap-1.5">
        <div
          v-for="(slot, idx) in foreignSlots"
          :key="`${idx}-${slot.code}`"
          class="converter-row flex h-[40px] items-center rounded-lg border bg-white transition-all focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/15"
          :class="
            isMultiCurrency && idx === activeSlotIndex
              ? 'border-[#93c5fd] border-l-[3px] border-l-[#2563eb] bg-blue-50/20'
              : 'border-[#dadce0]'
          "
          @click="emit('selectSlot', idx)"
        >
          <!-- 多幣別時：左側上下移動微調鈕 -->
          <div
            v-if="isMultiCurrency"
            class="flex h-full w-[22px] shrink-0 flex-col items-center justify-center border-r border-[#f1f5f9]"
            @click.stop
          >
            <button
              type="button"
              class="flex h-[18px] w-full cursor-pointer items-center justify-center text-[9px] leading-none text-[#64748b] transition-colors hover:bg-blue-50 hover:text-[#2563eb] disabled:cursor-default disabled:opacity-25"
              :disabled="idx === 0"
              :title="t.moveUpTooltip"
              @click="emit('moveSlot', { index: idx, delta: -1 })"
            >
              ▲
            </button>
            <button
              type="button"
              class="flex h-[18px] w-full cursor-pointer items-center justify-center text-[9px] leading-none text-[#64748b] transition-colors hover:bg-blue-50 hover:text-[#2563eb] disabled:cursor-default disabled:opacity-25"
              :disabled="idx === foreignSlots.length - 1"
              :title="t.moveDownTooltip"
              @click="emit('moveSlot', { index: idx, delta: 1 })"
            >
              ▼
            </button>
          </div>

          <div :class="isMultiCurrency ? 'w-[128px] shrink-0 pl-0.5' : 'w-[146px] shrink-0 pl-1'">
            <n-input-number
              :value="slot.amount"
              :show-button="false"
              :min="0"
              :precision="getCurrencyFractionDigits(slot.code) === 0 ? 0 : undefined"
              :bordered="false"
              :format="makeFormatter(slot.code)"
              :parse="parseInputAmount"
              size="medium"
              :placeholder="t.resultPlaceholder"
              class="converter-input"
              @focus="emit('selectSlot', idx)"
              @update:value="
                (val: number | null) => emit('update:slotAmount', { index: idx, value: val })
              "
            />
          </div>
          <div class="h-5 w-px shrink-0 bg-[#e2e8f0]" />
          <div class="min-w-0 flex-1 pr-0.5">
            <n-select
              :value="slot.code"
              :options="isMultiCurrency ? targetOnlyOptions : allSelectOptions"
              :filter="filterCurrency"
              filterable
              :bordered="false"
              size="medium"
              :placeholder="t.selectCurrencyPlaceholder"
              class="converter-select"
              :consistent-menu-width="false"
              @focus="emit('selectSlot', idx)"
              @update:value="
                (val: string) => emit('update:slotCurrency', { index: idx, code: val })
              "
            />
          </div>
        </div>
      </div>
    </template>

    <!-- 模式 B：外幣 ➔ TWD（銀行回售，套用買入價） -->
    <template v-else>
      <div v-if="isMultiCurrency" class="mb-1.5 flex flex-wrap items-center gap-1.5">
        <button
          v-for="(slot, idx) in foreignSlots"
          :key="`tab-${idx}-${slot.code}`"
          type="button"
          class="cursor-pointer rounded-full px-2.5 py-0.5 text-[12px] font-medium transition-colors"
          :class="
            idx === activeSlotIndex
              ? 'bg-[#2563eb] text-white'
              : 'bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0]'
          "
          @click="emit('selectSlot', idx)"
        >
          {{ slot.name }} {{ slot.code }}
        </button>
      </div>

      <!-- 上列：來源外幣 -->
      <div
        class="converter-row flex h-[40px] items-center rounded-lg border border-[#dadce0] bg-white transition-all focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/15"
      >
        <div class="w-[146px] shrink-0 pl-1">
          <n-input-number
            :value="activeSlot.amount"
            :show-button="false"
            :min="0"
            :precision="getCurrencyFractionDigits(activeSlot.code) === 0 ? 0 : undefined"
            :bordered="false"
            :format="makeFormatter(activeSlot.code)"
            :parse="parseInputAmount"
            size="medium"
            :placeholder="t.inputForeignPlaceholder"
            class="converter-input"
            @update:value="
              (val: number | null) =>
                emit('update:slotAmount', { index: activeSlotIndex, value: val })
            "
          />
        </div>
        <div class="h-5 w-px shrink-0 bg-[#e2e8f0]" />
        <div class="min-w-0 flex-1 pr-0.5">
          <n-select
            :value="activeSlot.code"
            :options="allSelectOptions"
            :filter="filterCurrency"
            filterable
            :bordered="false"
            size="medium"
            :placeholder="t.selectCurrencyPlaceholder"
            class="converter-select"
            :consistent-menu-width="false"
            @update:value="
              (val: string) => emit('update:slotCurrency', { index: activeSlotIndex, code: val })
            "
          />
        </div>
      </div>

      <!-- 中軸交換鈕、回復預設鈕與銀行回售提示 -->
      <div class="my-1.5 flex items-center justify-between gap-2 px-0.5">
        <div class="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            class="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[15px] font-semibold text-[#1d4ed8] shadow-2xs transition-all hover:border-[#2563eb] hover:bg-[#2563eb] hover:text-white active:scale-95"
            :title="t.swapSellTooltip"
            @click="emit('swap')"
          >
            ⇄
          </button>

          <button
            v-if="canReset"
            type="button"
            class="flex h-7 shrink-0 cursor-pointer items-center gap-0.5 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-2 text-[11.5px] font-medium text-[#475569] transition-colors hover:border-[#94a3b8] hover:bg-[#f1f5f9] hover:text-[#0f172a] active:scale-95"
            :title="t.resetTooltip"
            @click="emit('reset')"
          >
            <span aria-hidden="true">↺</span>
            <span>{{ t.resetBtn }}</span>
          </button>
        </div>

        <div
          class="truncate rounded-md bg-amber-50 px-2 py-0.5 text-[11.5px] text-amber-800"
        >
          <span>{{ t.buybackNotice }}</span>
        </div>
      </div>

      <!-- 下列：換回基準貨幣結果 -->
      <div
        class="converter-row flex h-[40px] items-center rounded-lg border border-[#dadce0] bg-white transition-all focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/15"
      >
        <div class="w-[146px] shrink-0 pl-1">
          <n-input-number
            :value="twdAmount"
            :show-button="false"
            :min="0"
            :precision="getCurrencyFractionDigits(baseCurrency) === 0 ? 0 : undefined"
            :bordered="false"
            :format="makeFormatter(baseCurrency)"
            :parse="parseInputAmount"
            size="medium"
            :placeholder="t.twdResultPlaceholder"
            class="converter-input"
            @update:value="(val: number | null) => emit('update:twdAmount', val)"
          />
        </div>
        <div class="h-5 w-px shrink-0 bg-[#e2e8f0]" />
        <div class="min-w-0 flex-1 pr-0.5">
          <n-select
            :value="baseCurrency"
            :options="allSelectOptions"
            :filter="filterCurrency"
            filterable
            :bordered="false"
            size="medium"
            class="converter-select"
            :consistent-menu-width="false"
            @update:value="(val: string) => emit('update:bottomTwdCurrency', val)"
          />
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.converter-input :deep(.n-input) {
  background-color: transparent !important;
}

.converter-input :deep(.n-input__input-el) {
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
  font-variant-numeric: tabular-nums;
}

.converter-select :deep(.n-base-selection) {
  background-color: transparent !important;
  --n-border: none !important;
  --n-border-active: none !important;
  --n-border-focus: none !important;
  --n-border-hover: none !important;
  --n-box-shadow-active: none !important;
  --n-box-shadow-focus: none !important;
}

.converter-select :deep(.n-base-selection-label) {
  background-color: transparent !important;
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}
</style>
