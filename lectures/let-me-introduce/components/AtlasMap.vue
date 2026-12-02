<script setup lang="ts">
import { computed, ref } from 'vue'

interface Entry {
  title: string
  detail: string
  date?: string
}
interface Point {
  x: number
  y: number
}
const props = defineProps<{ kind: 'journey' | 'think'; entries: Entry[] }>()
const selected = ref<number | null>(0)
const page = ref(0)
const isRoute = computed(() => props.kind === 'journey')
const capacity = computed(() => isRoute.value ? 4 : 5)
const pageCount = computed(() => Math.max(1, Math.ceil(props.entries.length / capacity.value)))
const first = computed(() => page.value * capacity.value)
const points = computed<Point[]>(() => {
  const preset = isRoute.value
    ? [{ x: 10, y: 69 }, { x: 35, y: 35 }, { x: 63, y: 59 }, { x: 90, y: 22 }]
    : [{ x: 45, y: 49 }, { x: 13, y: 31 }, { x: 26, y: 80 }, { x: 72, y: 24 }, { x: 86, y: 73 }]
  const count = props.entries.length ? Math.min(capacity.value, props.entries.length - first.value) : capacity.value
  return preset.slice(0, count)
})
const selectedEntry = computed(() => selected.value === null ? undefined : props.entries[first.value + selected.value])
const links = computed(() => {
  if (isRoute.value) return points.value.slice(1).map((_, i) => [i, i + 1])
  return [[0,1], [0,2], [0,3], [0,4], [1,2], [3,4]].filter(([,end]) => end < points.value.length)
})

function line([start, end]: number[]) {
  const a = points.value[start], b = points.value[end]
  const x1 = a.x * 8.8, y1 = a.y * 2.65, x2 = b.x * 8.8, y2 = b.y * 2.65
  const mid = (x1 + x2) / 2
  return isRoute.value
    ? `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`
    : `M${x1} ${y1} L${x2} ${y2}`
}
function contour(index: number) {
  const offset = index * 4.7
  return `M-30 ${210+offset} C95 ${148+offset}, 133 ${169+offset}, 237 ${104+offset*.4} S378 ${201+offset*.43}, 472 ${124+offset*.52} S596 ${63+offset*.73}, 691 ${89+offset*.88} S821 ${48+offset*.73}, 909 ${11+offset*.7}`
}
function nodeLabel(index: number) {
  const entry = props.entries[first.value + index]
  const number = String(first.value + index + 1).padStart(2,'0')
  return `${isRoute.value ? '경로 지점' : '관계 노드'} ${number}${entry?.title ? ', ' + entry.title : ''}`
}
function toggle(index: number) {
  selected.value = selected.value === index ? null : index
}
function paginate(shift: number) {
  page.value += shift
  selected.value = 0
}
</script>

<template>
  <div class="map" :class="{ network: !isRoute }">
    <div class="plot">
      <svg class="drawing" viewBox="0 0 880 265" preserveAspectRatio="none" aria-hidden="true">
        <g v-if="isRoute">
          <path v-for="n in 31" :key="n" :d="contour(n-9)" fill="none"
            :stroke="n % 6 === 0 ? '#819990' : '#c2cbbd'" :stroke-width="n % 6 === 0 ? 1.2 : .8"/>
          <path d="M6 12h12m-6-6v12M862 253h12m-6-6v12" stroke="#58655e" fill="none"/>
        </g>
        <g v-else>
          <circle cx="396" cy="130" r="101" stroke="#b0bdb0" fill="none" stroke-dasharray="2 6"/>
          <circle cx="396" cy="130" r="77" stroke="#b0bdb0" fill="none"/>
          <path d="M84 130h624M396 16v229" stroke="#b0bdb0" stroke-dasharray="8 4 1 4" fill="none"/>
          <g stroke="#6c847b" stroke-width="1">
            <path v-for="n in 24" :key="n" d="M396 24v6" :transform="`rotate(${n*15} 396 130)`"/>
          </g>
          <path d="M14 21v-9h9M857 12h9v9M14 244v9h9M857 253h9v-9" stroke="#697d73" fill="none"/>
        </g>
        <g v-for="(link,i) in links" :key="link.join('-')" class="connection"
          :class="{ lit: selected !== null && link.includes(selected) }" :style="{ '--delay': (100+i*100)+'ms' }">
          <path v-if="isRoute" class="route-under" :d="line(link)" fill="none" stroke="#f7f5ef" stroke-width="9"/>
          <path class="trace" :d="line(link)" fill="none" :stroke-width="isRoute ? 3.4 : 2" pathLength="1"/>
        </g>
      </svg>
      <button v-for="(point,i) in points" :key="first+i" type="button" class="atlas-node"
        :class="{ active: selected === i }" :style="{ left: point.x+'%', top: point.y+'%', '--delay': (140+i*85)+'ms' }"
        :aria-label="nodeLabel(i)" :aria-pressed="selected === i"
        @click.stop="toggle(i)" @keydown.enter.stop @keyup.enter.stop @keydown.space.stop @keyup.space.stop
        @keydown.esc.prevent.stop="selected = null">
        <span>{{ String(first+i+1).padStart(2,'0') }}</span>
      </button>
    </div>
    <div v-if="entries.length || pageCount > 1" class="readout">
      <div aria-live="polite" class="entry" :key="first + ':' + selected">
        <small v-if="selectedEntry?.date">{{ selectedEntry.date }}</small>
        <b v-if="selectedEntry?.title">{{ selectedEntry.title }}</b>
        <span v-if="selectedEntry?.detail">{{ selectedEntry.detail }}</span>
      </div>
      <div v-if="pageCount > 1" class="pager">
        <button type="button" aria-label="이전 그룹" :disabled="page === 0" @click.stop="paginate(-1)" @keydown.space.stop @keyup.space.stop @keydown.enter.stop @keyup.enter.stop>‹</button>
        <span>{{ page + 1 }} / {{ pageCount }}</span>
        <button type="button" aria-label="다음 그룹" :disabled="page + 1 >= pageCount" @click.stop="paginate(1)" @keydown.space.stop @keyup.space.stop @keydown.enter.stop @keyup.enter.stop>›</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.map { height: 100%; display: flex; flex-flow: column; gap: 8px; min-height: 0; }
.plot { min-height: 0; flex: 1; position: relative; isolation: isolate; overflow: hidden; background: #eeeee3; border-block: 1px solid #889b8f; }
.network .plot { background: #eceee4; }
.drawing { position: absolute; inset:0; width:100%; height:100%; }
.connection { stroke: #465b54; transition: stroke 250ms; }
.network .connection { stroke: #83968c; }
.connection.lit { stroke: var(--orange); }
.trace { stroke-dasharray: 1; animation: trace-line 860ms var(--atlas-ease) var(--delay) backwards; }
.atlas-node { position:absolute; translate:-50% -50%; width:40px; height:40px; padding:3px;
  background:var(--paper); color:var(--ink); border:1.5px solid var(--ink); border-radius:50%;
  display:grid; place-items:center; font:600 13px/1 Consolas,monospace; cursor:pointer;
  animation: chart-node 520ms var(--atlas-ease) var(--delay) backwards; transition: background 250ms, color 250ms; }
.atlas-node > span { display:grid; place-items:center; width:100%; height:100%; border:1px solid transparent; border-radius:inherit; }
.atlas-node.active { color:var(--paper); background:var(--ink); }
.atlas-node.active > span { border-color:#e3a778; }
.network .atlas-node { width:53px; height:53px; color:var(--teal); border:1.5px solid var(--teal); font-size:16px; }
.network .atlas-node.active { background:var(--teal); color:white; }
.network .atlas-node.active > span { border-color:#f1d2ab; }
.atlas-node:focus-visible, .pager button:focus-visible { outline:3px solid var(--orange); outline-offset:3px; }
.readout { display:flex; align-items:center; justify-content:space-between; gap:16px; min-height:42px; max-height:30%; }
.entry { display:flex; gap:12px; align-items:baseline; max-height:100%; overflow:auto; overflow-wrap:anywhere; }
.entry b { flex:none; max-width:45%; color:var(--teal); font-size:19px; }
.entry span, .entry small { font-size:16px; }
.pager { display:flex; align-items:center; gap:8px; flex:none; font:13px/1 Consolas,monospace; }
.pager button { width:28px; height:28px; border:1px solid var(--ink); background:var(--paper); color:var(--ink); cursor:pointer; }
.pager button:disabled { opacity:.4; }
@keyframes trace-line { from { stroke-dashoffset:1; } to { stroke-dashoffset:0; } }
@keyframes chart-node { from { opacity:0; scale:.5; } }
@media (prefers-reduced-motion: reduce) {
  .trace, .atlas-node { animation:none; }
  .connection, .atlas-node { transition:none; }
}
</style>
