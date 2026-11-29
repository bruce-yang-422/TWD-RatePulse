<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import type { CbcDailyRecord, TrendPoint, TrendRangeDays } from '../types/exchange'
import { buildTrendSeries } from '../services/cbcTrendService'
import { formatRateDisplay } from '../services/botRateService'

const props = defineProps<{
  expanded: boolean
  history: CbcDailyRecord[]
  fromCode: string
  toCode: string
  loading: boolean
  lastUpdated: string
  showTrend2Y: boolean
  showTrend5Y: boolean
  currencyTabs: Array<{ code: string; name: string }>
  activeSlotIndex: number
}>()

const emit = defineEmits<{
  (e: 'toggle'): void
  (e: 'selectSlot', index: number): void
}>()

const rangeOptions = computed<Array<{ label: string; title: string; days: TrendRangeDays }>>(() => {
  const list: Array<{ label: string; title: string; days: TrendRangeDays }> = [
    { label: '30日', title: '近 30 個營業日', days: 30 },
    { label: '90日', title: '近 90 個營業日', days: 90 },
    { label: '180日', title: '近 180 個營業日', days: 180 },
    { label: '1年', title: '近 1 年（約 260 個營業日）', days: 260 },
  ]
  if (props.showTrend2Y) {
    list.push({ label: '2年', title: '近 2 年（約 520 個營業日）', days: 520 })
  }
  if (props.showTrend5Y) {
    list.push({ label: '5年', title: '近 5 年（約 1,300 個營業日）', days: 1300 })
  }
  return list
})

const rangeDays = ref<TrendRangeDays>(30)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const hoveredIndex = ref<number | null>(null)

watch(
  [() => props.showTrend2Y, () => props.showTrend5Y],
  ([allow2Y, allow5Y]) => {
    if (rangeDays.value === 520 && !allow2Y) rangeDays.value = 260
    if (rangeDays.value === 1300 && !allow5Y) rangeDays.value = allow2Y ? 520 : 260
  }
)

const activePoints = computed<TrendPoint[]>(() =>
  buildTrendSeries(props.history, props.fromCode, props.toCode, rangeDays.value)
)

const stats = computed(() => {
  const pts = activePoints.value
  if (pts.length === 0) {
    return {
      min: 0,
      max: 0,
      first: 0,
      last: 0,
      changePct: 0,
      positionPct: 50,
      positionLabel: '持平',
      isUp: true,
    }
  }

  let min = Infinity
  let max = -Infinity
  for (const p of pts) {
    if (p.rate < min) min = p.rate
    if (p.rate > max) max = p.rate
  }

  const first = pts[0].rate
  const last = pts[pts.length - 1].rate
  const changePct = first > 0 ? ((last - first) / first) * 100 : 0
  const positionPct =
    max > min ? Math.max(0, Math.min(100, Math.round(((last - min) / (max - min)) * 100))) : 50

  let positionLabel = '區間中段'
  if (positionPct <= 25) positionLabel = '相對低點'
  else if (positionPct >= 75) positionLabel = '相對高點'

  return {
    min,
    max,
    first,
    last,
    changePct,
    positionPct,
    positionLabel,
    isUp: last >= first,
  }
})

/** 台灣金融習慣：紅漲 (#ef4444) 綠跌 (#10b981) */
const trendColor = computed(() => (stats.value.isUp ? '#ef4444' : '#10b981'))
const trendRgbaTop = computed(() =>
  stats.value.isUp ? 'rgba(239, 68, 68, 0.22)' : 'rgba(16, 185, 129, 0.22)'
)
const trendRgbaBottom = computed(() =>
  stats.value.isUp ? 'rgba(239, 68, 68, 0.0)' : 'rgba(16, 185, 129, 0.0)'
)

const hoveredPoint = computed<TrendPoint | null>(() => {
  if (hoveredIndex.value === null) return null
  return activePoints.value[hoveredIndex.value] ?? null
})

// 360px 寬度視窗內之 Canvas 邏輯尺寸（確保 1~2 種貨幣展開後總高 < 600px 無卷軸）
const CANVAS_WIDTH = 332
const CANVAS_HEIGHT = 104
const PAD_LEFT = 54
const PAD_RIGHT = 10
const PAD_TOP = 8
const PAD_BOTTOM = 20

function formatAxisRate(val: number): string {
  if (!Number.isFinite(val)) return ''
  if (val >= 1000) return Math.round(val).toLocaleString('en-US')
  if (val >= 100) return val.toFixed(1)
  if (val >= 10) return val.toFixed(2)
  if (val >= 1) return val.toFixed(3)
  return val.toFixed(4)
}

function formatAxisDate(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  if (rangeDays.value >= 520) {
    return `${parts[0]}/${parts[1]}`
  }
  if (rangeDays.value >= 180) {
    return `${parts[0].slice(2)}/${parts[1]}`
  }
  return `${Number(parts[1])}/${Number(parts[2])}`
}

function drawChart() {
  const canvas = canvasRef.value
  if (!canvas || !props.expanded) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = window.devicePixelRatio || 1
  if (canvas.width !== CANVAS_WIDTH * dpr || canvas.height !== CANVAS_HEIGHT * dpr) {
    canvas.width = CANVAS_WIDTH * dpr
    canvas.height = CANVAS_HEIGHT * dpr
  }

  ctx.save()
  ctx.scale(dpr, dpr)
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

  const pts = activePoints.value
  if (pts.length === 0) {
    ctx.restore()
    return
  }

  const plotW = CANVAS_WIDTH - PAD_LEFT - PAD_RIGHT
  const plotH = CANVAS_HEIGHT - PAD_TOP - PAD_BOTTOM

  let min = stats.value.min
  let max = stats.value.max
  if (min === max) {
    const delta = min === 0 ? 1 : min * 0.01
    min -= delta
    max += delta
  } else {
    const pad = (max - min) * 0.1
    min -= pad
    max += pad
  }

  const coords = pts.map((p, idx) => {
    const xRatio = pts.length <= 1 ? 0.5 : idx / (pts.length - 1)
    const yRatio = (p.rate - min) / (max - min)
    return {
      x: PAD_LEFT + xRatio * plotW,
      y: PAD_TOP + (1 - yRatio) * plotH,
      point: p,
    }
  })

  // 1. 水平格線與左側 Y 軸標籤
  ctx.font = '11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  ctx.fillStyle = '#64748b'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'

  const yTicks = 3
  for (let i = 0; i < yTicks; i++) {
    const ratio = i / (yTicks - 1)
    const y = PAD_TOP + ratio * plotH
    const val = max - ratio * (max - min)

    ctx.beginPath()
    ctx.strokeStyle = '#f1f5f9'
    ctx.lineWidth = 1
    ctx.moveTo(PAD_LEFT, y)
    ctx.lineTo(PAD_LEFT + plotW, y)
    ctx.stroke()

    ctx.fillText(formatAxisRate(val), PAD_LEFT - 6, y)
  }

  // 2. 底部 X 軸日期刻度
  ctx.textBaseline = 'top'
  ctx.fillStyle = '#64748b'
  const bottomY = PAD_TOP + plotH + 6
  const indices =
    coords.length >= 3
      ? [0, Math.floor((coords.length - 1) / 2), coords.length - 1]
      : [0, coords.length - 1]

  const seen = new Set<number>()
  for (const idx of indices) {
    if (seen.has(idx) || !coords[idx]) continue
    seen.add(idx)
    let drawX = coords[idx].x
    if (idx === 0) {
      ctx.textAlign = 'left'
      drawX = PAD_LEFT
    } else if (idx === coords.length - 1) {
      ctx.textAlign = 'right'
      drawX = PAD_LEFT + plotW
    } else {
      ctx.textAlign = 'center'
    }
    ctx.fillText(formatAxisDate(coords[idx].point.date), drawX, bottomY)
  }

  // 3. 漸層面積填充
  if (coords.length > 1) {
    const grad = ctx.createLinearGradient(0, PAD_TOP, 0, PAD_TOP + plotH)
    grad.addColorStop(0, trendRgbaTop.value)
    grad.addColorStop(1, trendRgbaBottom.value)

    ctx.beginPath()
    ctx.moveTo(coords[0].x, PAD_TOP + plotH)
    for (const c of coords) ctx.lineTo(c.x, c.y)
    ctx.lineTo(coords[coords.length - 1].x, PAD_TOP + plotH)
    ctx.closePath()
    ctx.fillStyle = grad
    ctx.fill()
  }

  // 4. 折線主體
  ctx.beginPath()
  coords.forEach((c, idx) => {
    if (idx === 0) ctx.moveTo(c.x, c.y)
    else ctx.lineTo(c.x, c.y)
  })
  ctx.strokeStyle = trendColor.value
  ctx.lineWidth = rangeDays.value >= 520 ? 1.35 : 1.7
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.stroke()

  // 5. 最新日圓點
  if (hoveredIndex.value === null && coords.length > 0) {
    const last = coords[coords.length - 1]
    ctx.beginPath()
    ctx.arc(last.x, last.y, 3, 0, Math.PI * 2)
    ctx.fillStyle = trendColor.value
    ctx.fill()
  }

  // 6. Hover 垂直虛線與高亮資料點
  if (hoveredIndex.value !== null && coords[hoveredIndex.value]) {
    const target = coords[hoveredIndex.value]
    ctx.save()
    ctx.beginPath()
    ctx.setLineDash([3, 3])
    ctx.strokeStyle = '#94a3b8'
    ctx.lineWidth = 1
    ctx.moveTo(target.x, PAD_TOP)
    ctx.lineTo(target.x, PAD_TOP + plotH)
    ctx.stroke()
    ctx.restore()

    ctx.beginPath()
    ctx.arc(target.x, target.y, 4.5, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = trendColor.value
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(target.x, target.y, 2, 0, Math.PI * 2)
    ctx.fillStyle = trendColor.value
    ctx.fill()
  }

  ctx.restore()
}

function handleMouseMove(event: MouseEvent) {
  const canvas = canvasRef.value
  const pts = activePoints.value
  if (!canvas || pts.length === 0) return

  const rect = canvas.getBoundingClientRect()
  const mouseX = ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH
  const plotW = CANVAS_WIDTH - PAD_LEFT - PAD_RIGHT
  const clampedX = Math.max(PAD_LEFT, Math.min(PAD_LEFT + plotW, mouseX))
  const ratio = pts.length <= 1 ? 0 : (clampedX - PAD_LEFT) / plotW
  const idx = Math.round(ratio * (pts.length - 1))

  if (hoveredIndex.value !== idx) {
    hoveredIndex.value = idx
    drawChart()
  }
}

function handleMouseLeave() {
  if (hoveredIndex.value !== null) {
    hoveredIndex.value = null
    drawChart()
  }
}

watch(
  [() => props.expanded, activePoints, rangeDays],
  async () => {
    hoveredIndex.value = null
    if (props.expanded) {
      await nextTick()
      drawChart()
    }
  },
  { deep: false }
)

onMounted(() => {
  if (props.expanded) drawChart()
})
</script>

<template>
  <section class="border-t border-[#e2e8f0] bg-[#f8fafc]">
    <!-- 折疊觸發列 -->
    <button
      type="button"
      class="flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-[13.5px] font-medium text-[#334155] transition-colors hover:bg-[#f1f5f9]"
      @click="emit('toggle')"
    >
      <span class="flex items-center gap-1.5">
        <span aria-hidden="true">📈</span>
        <span>{{ expanded ? '收合匯率走勢' : '展開匯率走勢' }}</span>
        <span class="text-[12.5px] font-normal text-[#64748b]">
          (1 {{ fromCode }} 兌 {{ toCode }})
        </span>
      </span>
      <svg
        class="h-4 w-4 text-[#64748b] transition-transform duration-200"
        :class="{ 'rotate-180': expanded }"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>

    <!-- 展開面板（直接條件渲染，避免 Chrome 彈窗高度動畫期間產生假性垂直卷軸） -->
    <div
      v-if="expanded"
      class="border-t border-[#e2e8f0] bg-white px-3.5 pt-2 pb-2"
    >
      <!-- 多幣別時：直接於走勢圖頂部提供外幣切換膠囊，一目了然目前檢視哪個貨幣 -->
      <div
        v-if="currencyTabs.length > 1"
        class="mb-1.5 flex flex-wrap items-center gap-1.5"
      >
        <span class="text-[11px] text-[#64748b]">檢視走勢：</span>
        <button
          v-for="(tab, idx) in currencyTabs"
          :key="`trend-tab-${idx}-${tab.code}`"
          type="button"
          class="cursor-pointer rounded-full px-2 py-0.5 text-[11.5px] font-medium transition-colors"
          :class="
            idx === activeSlotIndex
              ? 'bg-[#2563eb] text-white'
              : 'bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0]'
          "
          @click="emit('selectSlot', idx)"
        >
          {{ tab.name }} {{ tab.code }}
        </button>
      </div>

      <!-- 第 1 列：Hover 單日精確讀數 或 漲跌幅 + 市場中間價說明 -->
      <div class="mb-1.5 flex items-center justify-between gap-2 text-[12.5px] tabular-nums">
        <div class="min-w-0 font-medium">
          <template v-if="hoveredPoint">
            <span class="text-[#0f172a]">
              {{ hoveredPoint.date }}：{{ formatRateDisplay(hoveredPoint.rate) }}
            </span>
          </template>
          <template v-else-if="activePoints.length > 0">
            <span :style="{ color: trendColor }">
              {{ stats.changePct >= 0 ? '+' : '' }}{{ stats.changePct.toFixed(2) }}%
            </span>
            <span class="ml-1 text-[11.5px] font-normal text-[#64748b]">
              央行日匯率（中間價走勢）
            </span>
          </template>
          <template v-else>
            <span class="text-[#64748b]">央行日匯率（中間價走勢）</span>
          </template>
        </div>
        <span v-if="lastUpdated" class="shrink-0 text-[11px] text-[#94a3b8]">
          {{ lastUpdated }}
        </span>
      </div>

      <!-- 第 2 列：區間切換膠囊（30日 / 90日 / 180日 / 1年 / 可選 2年 / 5年） -->
      <div class="mb-1.5 flex items-center justify-between rounded-md bg-[#f1f5f9] p-0.5 text-[11.5px]">
        <button
          v-for="opt in rangeOptions"
          :key="opt.days"
          type="button"
          :title="opt.title"
          class="flex-1 cursor-pointer rounded py-0.5 text-center font-medium transition-colors"
          :class="
            rangeDays === opt.days
              ? 'bg-white text-[#1d4ed8] shadow-2xs'
              : 'text-[#64748b] hover:text-[#0f172a]'
          "
          @click="rangeDays = opt.days"
        >
          {{ opt.label }}
        </button>
      </div>

      <!-- 載入中 / 央行無此幣別提示 -->
      <div
        v-if="loading && activePoints.length === 0"
        class="flex h-[120px] items-center justify-center text-[12.5px] text-[#64748b]"
      >
        正在載入中央銀行歷史走勢...
      </div>

      <div
        v-else-if="activePoints.length === 0"
        class="flex h-[108px] flex-col items-center justify-center rounded-md bg-slate-50 px-3 text-center text-[12.5px] text-[#64748b]"
      >
        <p>中央銀行統計資料庫暫無 {{ fromCode }}/{{ toCode }} 日歷史資料</p>
        <p class="mt-1 text-[11.5px] text-[#94a3b8]">
          （支援 USD、JPY、EUR、KRW、CNY、GBP、AUD、VND 等 16 種主要貿易通貨）
        </p>
      </div>

      <!-- 走勢內容：區間高低點 + 相對位置條 + Canvas -->
      <template v-else>
        <div class="mb-1 flex items-center justify-between gap-2 text-[11.5px] text-[#64748b] tabular-nums">
          <div class="flex items-center gap-2.5">
            <span>高：<strong class="font-semibold text-[#334155]">{{ formatRateDisplay(stats.max) }}</strong></span>
            <span>低：<strong class="font-semibold text-[#334155]">{{ formatRateDisplay(stats.min) }}</strong></span>
          </div>
          <span class="font-medium text-[#475569]">
            區間 {{ stats.positionPct }}%（{{ stats.positionLabel }}）
          </span>
        </div>

        <!-- 目前匯率在區間中的相對位置進度條 -->
        <div class="mb-1 flex items-center gap-1.5">
          <span class="text-[11px] text-[#94a3b8]">低</span>
          <div class="relative h-1.5 flex-1 rounded-full bg-slate-100">
            <div
              class="h-full rounded-full transition-all duration-300"
              :style="{
                width: `${stats.positionPct}%`,
                backgroundColor: trendColor,
                opacity: 0.45,
              }"
            />
            <div
              class="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-xs transition-all duration-300"
              :style="{
                left: `${stats.positionPct}%`,
                backgroundColor: trendColor,
              }"
            />
          </div>
          <span class="text-[11px] text-[#94a3b8]">高</span>
        </div>

        <div class="relative w-full">
          <canvas
            ref="canvasRef"
            :style="{ width: `${CANVAS_WIDTH}px`, height: `${CANVAS_HEIGHT}px` }"
            class="block cursor-crosshair select-none"
            @mousemove="handleMouseMove"
            @mouseleave="handleMouseLeave"
          />
        </div>

        <p class="mt-0.5 truncate text-[10.5px] leading-tight text-[#94a3b8]">
          資料來源：中央銀行 BP01D01（銀行間中間價走勢，{{ activePoints.length }} 營業日）
        </p>
      </template>
    </div>
  </section>
</template>
