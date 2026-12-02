<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'

interface LifeEntry {
  age: number
  title: string
  detail: string
}
interface CareerEntry {
  title: string
  period: string
  role: string
  focus: string[]
  detail: string
}

const props = withDefaults(defineProps<{
  kind: 'life' | 'career'
  items: readonly (LifeEntry | CareerEntry)[]
  currentAge?: number
}>(), { currentAge: 36 })

const host = ref<HTMLElement>()
const page = ref(0)
const capacity = computed(() => props.kind === 'life' ? 6 : 3)
const pageCount = computed(() => Math.max(1, Math.ceil(props.items.length / capacity.value)))
const first = computed(() => page.value * capacity.value)
const visible = computed(() => props.items.slice(first.value, first.value + capacity.value))
const selected = ref(initialIndex())
const current = computed(() => props.items[selected.value])
const life = computed(() => visible.value as LifeEntry[])
const career = computed(() => visible.value as CareerEntry[])
const currentLife = computed(() => current.value as LifeEntry | undefined)
const currentCareer = computed(() => current.value as CareerEntry | undefined)

function initialIndex() {
  if (props.kind !== 'life') return 0
  const currentIndex = props.items.findIndex(item => 'age' in item && item.age === props.currentAge)
  return Math.max(0, currentIndex)
}
function reset() {
  selected.value = initialIndex()
  page.value = Math.floor(selected.value / capacity.value)
}
reset()

// The curve gives every chapter its own place while retaining a readable route.
const points = computed(() => visible.value.map((_, index) => {
  const count = visible.value.length
  const x = count === 1 ? 440 : 65 + index * 750 / (count - 1)
  const y = [144, 92, 133, 69, 119, 62][index]
  return { x, y }
}))
const path = computed(() => {
  if (!points.value.length) return ''
  const [start, ...rest] = points.value
  let result = `M${start.x},${start.y}`
  for (const [i, point] of rest.entries()) {
    const previous = points.value[i]
    const middle = (previous.x + point.x) / 2
    result += ` C${middle},${previous.y} ${middle},${point.y} ${point.x},${point.y}`
  }
  return result
})
const progress = computed(() => {
  const local = selected.value - first.value
  return visible.value.length < 2 ? 0 : Math.max(0, local) / (visible.value.length - 1)
})

function select(index: number) {
  selected.value = first.value + index
}
function focusSelection() {
  nextTick(() => host.value?.querySelector<HTMLButtonElement>(`[data-timeline-node="${selected.value}"]`)?.focus({ preventScroll: true }))
}
function moveSelection(direction: number) {
  if (!props.items.length) return
  selected.value = (selected.value + direction + props.items.length) % props.items.length
  page.value = Math.floor(selected.value / capacity.value)
  focusSelection()
}
function movePage(direction: number) {
  page.value = Math.min(pageCount.value - 1, Math.max(0, page.value + direction))
  selected.value = first.value
  focusSelection()
}
function onKey(event: KeyboardEvent) {
  if (!(event.target instanceof HTMLElement) || !event.target.closest('button')) return
  if (['Enter', ' '].includes(event.key)) {
    event.stopPropagation()
    return
  }
  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    reset()
    focusSelection()
    return
  }
  if (!event.target.closest('[data-timeline-node]')) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  event.stopPropagation()
  moveSelection(event.key === 'ArrowRight' ? 1 : -1)
}
watch(() => [props.kind, props.items, props.currentAge], reset)

const lifeLabel = (item: LifeEntry) => `${item.age}세 ${item.title}`
const careerLabel = (item: CareerEntry, index: number) => item.title || `Career Milestone ${String(first.value + index + 1).padStart(2, '0')}`
</script>

<template>
  <div ref="host" class="personal-timeline" :data-timeline="kind" @keydown="onKey" @keyup.space.stop @keyup.enter.stop>
    <template v-if="kind === 'life'">
      <div class="life-plot" :key="page">
        <div class="age-field" aria-hidden="true">{{ currentAge }}<span>지금</span></div>
        <svg class="life-drawing" viewBox="0 0 880 220" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="#d9d5cb" stroke-width="1">
            <path d="M24 195H856M24 23v172M856 23v172"/>
            <path v-for="i in 35" :key="i" :d="`M${24+i*23.1} 195v${i % 5 === 0 ? -10 : -4}`"/>
          </g>
          <path :d="path" fill="none" stroke="#b7c6be" stroke-width="12"/>
          <path class="life-path" :d="path" fill="none" stroke="#086f69" stroke-width="2.5" pathLength="1"/>
          <g v-for="(point,i) in points" :key="i">
            <path :d="`M${point.x} ${point.y+20}V190`" stroke="#a5b7ae" stroke-width="1" stroke-dasharray="3 5"/>
          </g>
        </svg>
        <button v-for="(item,i) in life" :key="first+i" type="button" class="life-node"
          :class="{ selected:selected === first+i, current:item.age === currentAge }"
          :style="{ left:points[i].x/8.8+'%', top:points[i].y/2.2+'%', '--order':i }"
          :data-timeline-node="first+i" :aria-label="lifeLabel(item)" :aria-pressed="selected === first+i"
          @click.stop="select(i)">
          <span class="age-dot">{{ item.age }}</span>
          <span class="chapter-name">{{ item.title }}</span>
        </button>
      </div>
      <div class="life-readout" data-timeline-readout aria-live="polite">
        <span class="readout-age" v-if="currentLife"><b>{{ currentLife.age }}</b><span>세</span></span>
        <div class="readout-copy" :key="selected">
          <h2>{{ currentLife?.title }}</h2>
          <p>{{ currentLife?.detail || '이 시기의 이야기를 담아 주세요.' }}</p>
        </div>
        <button type="button" class="reset" data-reset-timeline @click.stop="reset">현재로</button>
      </div>
    </template>

    <template v-else>
      <div class="career-track" :key="page" :style="{ '--progress':progress }">
        <div class="track-base" aria-hidden="true"><span/></div>
        <div class="career-cards">
          <button v-for="(item,i) in career" :key="first+i" type="button" class="career-node"
            :class="{ selected:selected === first+i }" :style="{ '--order':i }"
            :data-timeline-node="first+i" :aria-label="careerLabel(item,i)" :aria-pressed="selected === first+i"
            @click.stop="select(i)">
            <span class="career-marker"><span>{{ String(first+i+1).padStart(2,'0') }}</span><i/></span>
            <span class="career-period">{{ item.period || '기간 입력' }}</span>
            <strong>{{ careerLabel(item,i) }}</strong>
            <span class="career-role">{{ item.role || '역할 입력' }}</span>
            <svg class="career-study" viewBox="0 0 240 68" aria-hidden="true">
              <g v-for="n in 8" :key="n" fill="none" stroke="currentColor" stroke-width=".8">
                <path :d="'M'+(8+n*3)+' '+(61-n*2)+'L'+(76+n*3)+' '+(14+n)+'L'+(146+n*3)+' '+(56-n*2)+'L'+(213+n*2)+' '+(8+n*2)" pathLength="1" />
              </g>
              <circle :cx="80+i*66" :cy="i===1 ? 46 : 23" r="4" fill="#dca774" />
            </svg>
            <span class="focus-list"><span v-for="focus in item.focus" :key="focus">{{ focus }}</span><span v-if="!item.focus?.length">Focus keywords</span></span>
            <svg class="career-select" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>
      <div class="career-readout" data-timeline-readout aria-live="polite" :key="selected">
        <span class="readout-line" aria-hidden="true"></span>
        <p>{{ currentCareer?.detail || '이 시기의 역할과 집중했던 주제를 담아 주세요.' }}</p>
        <button type="button" class="reset" data-reset-timeline @click.stop="reset">처음으로</button>
      </div>
    </template>

    <nav v-if="pageCount > 1" class="timeline-pager" aria-label="타임라인 페이지">
      <button type="button" aria-label="이전 타임라인 페이지" :disabled="page === 0" @click.stop="movePage(-1)">←</button>
      <span>{{ page+1 }} / {{ pageCount }}</span>
      <button type="button" aria-label="다음 타임라인 페이지" data-timeline-page-next :disabled="page+1 >= pageCount" @click.stop="movePage(1)">→</button>
    </nav>
  </div>
</template>

<style scoped>
.personal-timeline { --ease:cubic-bezier(.16,.8,.22,1); height:100%; min-height:0; position:relative; display:flex; flex-direction:column; color:#26343c; }
.life-plot { flex:1; min-height:0; position:relative; isolation:isolate; }
.age-field { position:absolute; right:38px; top:-29px; z-index:-1; color:#26343c; opacity:.065; font-size:175px; font-weight:800; letter-spacing:-.1em; line-height:1; }
.age-field>span { font-size:15px; letter-spacing:0; margin-left:14px; }
.life-drawing { position:absolute; width:100%; height:100%; inset:0; overflow:visible; }
.life-path { stroke-dasharray:1; animation:draw-life 1150ms var(--ease) both; }
.life-node { position:absolute; translate:-50% -18px; display:flex; flex-direction:column; align-items:center; border:0; background:none; padding:0; width:94px; cursor:pointer; color:#26343c; animation:node-settle 600ms var(--ease) both; animation-delay:calc(180ms + var(--order)*92ms); }
.age-dot { display:grid; place-items:center; width:36px; height:36px; border:1.5px solid #086f69; background:#f7f5ef; border-radius:50%; font:600 16px/1 Consolas,monospace; transition:transform 280ms var(--ease),background 280ms,color 280ms; }
.chapter-name { font-size:15px; line-height:1.3; margin-top:9px; font-weight:600; padding:2px 4px; background:#f7f5ef; }
.life-node.selected .age-dot { background:#086f69; color:#fff; transform:scale(1.17); }
.life-node.current .age-dot { border-color:#b45217; box-shadow:0 0 0 5px #f7f5ef,0 0 0 6px #b45217; }
.life-node.current.selected .age-dot { background:#b45217; }
.life-readout { display:flex; align-items:center; min-height:85px; gap:22px; border-top:1px solid #c5c8bd; padding-top:9px; }
.readout-age { display:flex; align-items:baseline; gap:5px; flex:none; color:#086f69; }
.readout-age b { font-size:54px; line-height:1; font-weight:700; letter-spacing:-.05em; }
.readout-age>span { font-size:17px; }
.readout-copy { min-width:0; flex:1; max-height:85px; overflow:auto; overflow-wrap:anywhere; animation:copy-settle 300ms ease-out; }
.readout-copy h2 { font:600 21px/1.25 var(--font-sans); margin:0 0 4px; color:#26343c; }
.readout-copy p { font:400 16px/1.5 var(--font-sans); margin:0; color:#536068; }
.reset { flex:none; appearance:none; border:0; background:none; color:#086f69; font:600 13px/1.2 var(--font-sans); padding:10px 2px 10px 12px; cursor:pointer; }
.career-track { flex:1; min-height:0; position:relative; padding-top:10px; }
.track-base { position:absolute; top:30px; left:8%; right:8%; height:2px; background:#bacbc3; }
.track-base>span { display:block; width:100%; height:100%; transform-origin:left; transform:scaleX(var(--progress)); background:#b45217; transition:transform 450ms var(--ease); }
.career-cards { height:100%; display:flex; gap:15px; }
.career-node { flex:1; min-width:0; position:relative; display:flex; flex-direction:column; text-align:left; padding:0 19px 16px; border:1px solid #c7ccc1; background:#eeeee5; color:#26343c; cursor:pointer; animation:career-arrive 720ms var(--ease) backwards; animation-delay:calc(var(--order)*130ms); transition:transform 350ms var(--ease),background 350ms,border-color 350ms; }
.career-node.selected { transform:translateY(-6px); border-color:#214443; background:#214443; color:#f7f5ef; }
.career-node.selected .career-period, .career-node.selected .career-role { color:#d0d8cf; }
.career-node.selected .career-marker>i { background:#dca774; }
.career-node.selected .career-marker>span { background:#f7f5ef; color:#214443; border-color:#f7f5ef; }
.career-node.selected .career-select { stroke:#e3ae77; }
.career-study { display:block; width:100%; flex:1; min-height:22px; max-height:78px; margin:12px 0 0; opacity:.68; }
.career-study path { stroke-dasharray:1; animation:draw-life 900ms var(--ease) calc(var(--order)*130ms) backwards; }
.career-marker { height:43px; display:flex; align-items:center; gap:10px; width:100%; position:relative; }
.career-marker>span { display:grid; place-items:center; width:27px; height:27px; border-radius:50%; background:#f7f5ef; border:1px solid #a4b7ad; font:600 12px/1 Consolas,monospace; }
.career-marker>i { flex:1; height:1px; background:#b9c6bd; }
.selected .career-marker>span { background:#086f69; color:#fff; border-color:#086f69; }
.selected .career-marker>i { background:#b45217; }
.career-period { font:500 13px/1.4 var(--font-sans); color:#536068; margin-top:5px; }
.career-node strong { font:700 24px/1.15 var(--font-sans); letter-spacing:-.045em; margin-top:10px; overflow-wrap:anywhere; }
.career-role { font:500 16px/1.4 var(--font-sans); color:#536068; margin-top:10px; }
.focus-list { display:flex; flex-wrap:wrap; gap:5px 7px; margin-top:auto; padding-top:14px; padding-right:22px; }
.focus-list>span { font:500 12px/1.3 var(--font-sans); border-bottom:1px solid #a8b8ac; padding-bottom:2px; }
.career-select { position:absolute; width:19px; height:19px; right:14px; bottom:15px; fill:none; stroke:#086f69; stroke-width:1.5; transform:rotate(-42deg); transition:transform 350ms var(--ease); }
.selected .career-select { transform:rotate(0); }
.career-readout { display:flex; gap:14px; align-items:center; min-height:63px; padding-top:11px; animation:copy-settle 300ms ease-out; }
.readout-line { width:32px; height:2px; background:#b45217; flex:none; }
.career-readout p { margin:0; flex:1; min-width:0; max-height:54px; overflow:auto; font:400 16px/1.45 var(--font-sans); overflow-wrap:anywhere; color:#536068; }
.timeline-pager { display:flex; align-items:center; justify-content:flex-end; gap:9px; height:29px; flex:none; font:13px/1 Consolas,monospace; }
.timeline-pager button { border:1px solid #b6bfb3; background:#f7f5ef; color:#26343c; width:28px; height:25px; cursor:pointer; }
.timeline-pager button:disabled { opacity:.35; cursor:default; }
.personal-timeline button:focus-visible { outline:3px solid #b45217; outline-offset:3px; }
@keyframes draw-life { from { stroke-dashoffset:1; } to { stroke-dashoffset:0; } }
@keyframes node-settle { from { opacity:0; transform:translateY(18px) scale(.72); } }
@keyframes career-arrive { from { opacity:0; transform:translateX(30px) rotate(2deg); } }
@keyframes copy-settle { from { opacity:.3; transform:translateX(8px); } }
@media (prefers-reduced-motion:reduce) { .personal-timeline *, .personal-timeline *::before, .personal-timeline *::after { animation:none!important; transition:none!important; } }
</style>
