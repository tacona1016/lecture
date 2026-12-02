<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ step: number; goals: { title: string; detail: string }[] }>()
const stage = computed(() => Math.min(2, Math.max(0, props.step)))
const page = ref(0)
const pageCount = computed(() => Math.max(1, Math.ceil(props.goals.length / 3)))
const index = computed(() => Math.min(page.value * 3 + stage.value, props.goals.length - 1))
const goal = computed(() => props.goals[index.value])
watch(() => props.goals.length, () => { page.value = Math.min(page.value, pageCount.value - 1) })

// Each frame is a cross section of the same opening. A geometric progression
// makes the distance between projected frames shrink toward the vanishing point.
const frames = Array.from({ length: 14 }, (_, i) => {
  const scale = .875 ** i
  const x = 448 + (317 - 448) * scale
  const y = 122 + (146 - 122) * scale
  const halfWidth = 298 * scale
  const halfHeight = 120 * scale
  return { x:x-halfWidth, y:y-halfHeight, width:halfWidth*2, height:halfHeight*2, index:i }
})
</script>

<template>
  <div class="horizon" :data-stage="stage">
    <svg viewBox="0 0 880 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="880" height="280" fill="#214443"/>
      <g stroke="#759992" stroke-width="1" fill="none">
        <path d="M448 122L-46 297M448 122L238 302M448 122L698 295M448 122L929 246M448 122L860 -24M448 122L16 -24"/>
      </g>
      <g class="passage">
        <g v-for="frame in frames" :key="frame.index" class="frame" :style="{
          '--splay': (frame.index-7)*3+'px',
          '--turn': (frame.index-7)*.65+'deg',
          '--delay': frame.index*32+'ms'
        }">
          <rect class="frame-edge" :x="frame.x" :y="frame.y" :width="frame.width" :height="frame.height"
            fill="none" :stroke="frame.index % 4 === 0 ? '#f3e4c5' : '#a9c8af'" :stroke-width="frame.index % 4 === 0 ? 2.2 : 1"/>
        </g>
      </g>
      <g class="target">
        <path d="M449 97v13m0 25v13m-26-26h13m26 0h13" stroke="#f7f5ef" stroke-width="1.6"/>
        <rect x="444" y="117" width="10" height="10" fill="#ed945a"/>
      </g>
      <path d="M841 40v201m-5-201h10m-10 201h10" stroke="#a9c8af"/>
      <g stroke="#a9c8af">
        <path v-for="n in 19" :key="n" :d="`M841 ${40+n*10} h${n%5===0 ? -9 : -3}`"/>
      </g>
    </svg>
    <div v-if="goals.length" class="goals">
      <div class="goal" :key="index" aria-live="polite">
        <b v-if="goal?.title">{{ goal.title }}</b>
        <span v-if="goal?.detail">{{ goal.detail }}</span>
      </div>
      <div v-if="pageCount > 1" class="paging">
        <button aria-label="이전 목표 그룹" type="button" :disabled="page === 0" @click.stop="page--" @keydown.space.stop @keyup.space.stop @keydown.enter.stop @keyup.enter.stop>‹</button>
        <span>{{ page+1 }} / {{ pageCount }}</span>
        <button aria-label="다음 목표 그룹" type="button" :disabled="page+1 >= pageCount" @click.stop="page++" @keydown.space.stop @keyup.space.stop @keydown.enter.stop @keyup.enter.stop>›</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.horizon { display:flex; flex-direction:column; height:100%; min-height:0; }
.horizon svg { width:100%; flex:1; min-height:0; display:block; border:1px solid #214443; background:#214443; }
.passage { transform-origin:448px 122px; transition:transform 650ms var(--atlas-ease); }
.frame { transform-origin:448px 122px; transform:translateX(var(--splay)) rotate(var(--turn)); transition:transform 650ms var(--atlas-ease); }
.frame-edge { transform-box: fill-box; transform-origin:center; animation: sight-in 680ms var(--atlas-ease) var(--delay) backwards; }
.target { transform-origin:449px 122px; transition:transform 650ms var(--atlas-ease); }
.horizon[data-stage="1"] .frame { transform:translateX(0) rotate(0); }
.horizon[data-stage="1"] .passage { transform:scale(1.12); }
.horizon[data-stage="2"] .frame { transform:translateX(0) rotate(0); }
.horizon[data-stage="2"] .passage { transform:scale(1.48); }
.horizon[data-stage="2"] .target { transform:scale(1.45); }
.goals { display:flex; align-items:center; justify-content:space-between; gap:18px; padding-top:10px; max-height:30%; }
.goal { display:flex; gap:14px; align-items:baseline; max-height:100%; overflow:auto; overflow-wrap:anywhere; animation: settle 300ms var(--atlas-ease) backwards; }
.goal b { flex:none; max-width:42%; font-size:20px; color:var(--teal); }
.goal span { font-size:17px; }
.paging { display:flex; align-items:center; flex:none; gap:6px; font:13px/1 Consolas,monospace; }
.paging button { width:28px; height:28px; border:1px solid var(--ink); }
.paging button:focus-visible { outline:3px solid var(--orange); outline-offset:2px; }
.paging button:disabled { opacity:.4; }
@keyframes sight-in { from { opacity:0; transform:scale(1.14); } }
@keyframes settle { from { opacity:0; transform:translateX(-9px); } }
@media (prefers-reduced-motion:reduce) {
  .frame-edge,.goal { animation:none; }
  .frame,.passage,.target { transition:none; }
}
</style>
