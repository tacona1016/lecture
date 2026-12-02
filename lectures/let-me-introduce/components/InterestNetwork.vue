<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ items: { title: string; detail: string }[] }>()
const selected = ref<number | null>(null)
const tiles = ref<HTMLButtonElement[]>([])

function handleKey(event: KeyboardEvent, index: number) {
  if (event.key === ' ' || event.key === 'Enter') {
    event.stopPropagation()
    return
  }
  if (event.key === 'Escape') {
    selected.value = null
    event.stopPropagation()
    return
  }
  const shift = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[event.key]
  if (shift === undefined) return
  event.preventDefault()
  event.stopPropagation()
  const next = (index + shift + props.items.length) % props.items.length
  tiles.value[next]?.focus()
}
</script>

<template>
  <div class="interest-network" @keyup.space.stop @keyup.enter.stop>
    <svg class="wiring" viewBox="0 0 880 340" preserveAspectRatio="none" aria-hidden="true">
      <g class="network-grid">
        <path v-for="i in 19" :key="i" :d="'M'+i*44+' 0v340'" />
        <path v-for="i in 8" :key="i" :d="'M0 '+i*42+'h880'" />
      </g>
      <g v-for="i in items.length" :key="'line'+i" class="signal" :class="{ focused: selected === i - 1 }" :style="{ '--delay': (i - 1) * 130 + 'ms' }">
        <path :d="'M440 170H'+(i%2 ? 340 : 540)+'V'+(i<3 ? 82 : 258)+'H'+(i%2 ? 300 : 580)" pathLength="1" />
        <circle :cx="i%2 ? 300 : 580" :cy="i<3 ? 82 : 258" r="4" />
      </g>
      <g class="core" transform="translate(440 170)">
        <circle r="52" fill="#eeeae0" stroke="#086f69" stroke-width="1" />
        <circle r="43" fill="#26343c" />
        <g fill="none" stroke="#a7c6b9" stroke-width=".8">
          <path v-for="i in 7" :key="i" :d="'M'+(-22+i*6)+' -24v48M-24 '+(-22+i*6)+'h48'" />
        </g>
        <path d="M-11 0h22M0-11v22" stroke="#e6ae72" stroke-width="2" />
      </g>
    </svg>
    <div class="interest-cards">
      <button v-for="(item, i) in items" :key="item.title" :ref="el => { if (el) tiles[i] = el as HTMLButtonElement }"
        type="button" class="interest-card" :class="{ selected: selected === i }"
        :style="{ '--order': i }" :data-interest="i" :aria-pressed="selected === i"
        @click.stop="selected = selected === i ? null : i" @keydown="handleKey($event, i)">
        <svg v-if="i === 0" viewBox="0 0 90 38" aria-hidden="true"><g fill="none" stroke="currentColor"><rect v-for="j in 4" :key="j" :x="8+(j-1)*17" y="7" width="12" height="23"/><path d="M2 3h78v31H2"/></g></svg>
        <svg v-else-if="i === 1" viewBox="0 0 90 38" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="m10 14 25-11 25 11-25 11zM10 20l25 11 25-11M10 26l25 11 25-11"/><path d="m65 4 17 10-17 10"/></g></svg>
        <svg v-else-if="i === 2" viewBox="0 0 90 38" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M10 10 42 19 10 29M42 19 73 6M42 19l31 13"/><circle v-for="p in [[10,10],[10,29],[42,19],[73,6],[73,32]]" :key="p.join()" :cx="p[0]" :cy="p[1]" r="4" fill="var(--paper)"/></g></svg>
        <svg v-else viewBox="0 0 90 38" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M8 19h60m-6-5 6 5-6 5M35 7h36v24H35"/><rect x="2" y="11" width="13" height="16"/><path d="M45 13v12m10-12v12"/></g></svg>
        <strong>{{ item.title }}</strong>
        <p v-if="item.detail">{{ item.detail }}</p>
        <span class="interest-status" aria-hidden="true">{{ selected === i ? '−' : '+' }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.interest-network { position:relative; height:100%; min-height:0; }
.wiring { position:absolute; inset:0; height:100%; width:100%; }
.network-grid { stroke:#d9d5cb; stroke-width:.7; opacity:.52; }
.signal { fill:none; stroke:#81968b; stroke-width:1.5; }
.signal path { stroke-dasharray:1; animation:trace-network 950ms var(--cut-ease) var(--delay) backwards; }
.signal circle { fill:var(--paper); }
.signal.focused { stroke:var(--amber); stroke-width:2.5; }
.interest-cards { height:100%; display:grid; grid-template-columns:1fr 1fr; column-gap:28%; row-gap:34px; padding:13px 0; }
.interest-card { position:relative; text-align:left; display:grid; align-content:center; padding:18px 25px; min-width:0; min-height:0; border:1px solid #a9b6aa; background:var(--paper); color:var(--teal); cursor:pointer; transition:transform 330ms var(--cut-ease),background-color 200ms; animation:node-seat 650ms var(--cut-ease) calc(var(--order)*80ms) backwards; }
.interest-card svg { width:80px; height:32px; margin-bottom:5px; }
.interest-card strong { font:700 35px/1.25 var(--font-sans); letter-spacing:-.045em; }
.interest-card p { margin:6px 0 0; max-height:42px; overflow:auto; font-size:15px; line-height:1.4; color:var(--ink); }
.interest-card.selected { background:#eeeae0; transform:translateY(-3px); border-color:var(--amber); }
.interest-status { position:absolute; right:16px; top:13px; font:22px/1 Consolas,monospace; color:var(--ink); }
.interest-card:focus-visible { outline:3px solid var(--teal); outline-offset:3px; }
@keyframes trace-network { from { stroke-dashoffset:1; } }
@keyframes node-seat { from { opacity:0; transform:scale(.91); } }
@media(prefers-reduced-motion:reduce) { .interest-network * { animation:none!important; transition:none!important; } }
</style>
