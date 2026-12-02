<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ kind: 'practice' | 'work' | 'beyond'; index: number }>()
const pattern = computed(() => (props.index + { practice: 0, work: 3, beyond: 6 }[props.kind]) % 9)
const palettes = [
  ['#e6e5db', '#25464a', '#b45217'],
  ['#183f41', '#f2ecd6', '#e99b66'],
  ['#b95724', '#fff2d7', '#233a38'],
  ['#224b49', '#dce8d7', '#e09669'],
  ['#ddddd0', '#1b4846', '#b45217'],
  ['#26343c', '#e5dbbf', '#df8d5a'],
  ['#e7d7ba', '#334c4c', '#b45217'],
  ['#0e5956', '#ede5ce', '#e4a271'],
  ['#c17148', '#242f33', '#f2e9d3'],
]
const palette = computed(() => palettes[pattern.value])
const variants = computed(() => ({ '--paper': palette.value[0], '--ink': palette.value[1], '--spot': palette.value[2] }))

// Project the two edges of a twisted band. Painting the strips from back to front
// preserves the crossovers without a canvas loop or a 3D runtime.
function ribbonPoint(t: number, side: number) {
  const radius = 77 + side * 22 * Math.cos(1.5 * t)
  const x = radius * Math.cos(t), y = radius * Math.sin(t)
  const z = side * 30 * Math.sin(1.5 * t)
  return { x: 126 + x + .17 * y, y: 127 + .79 * y - .72 * z, z: .62 * y + .79 * z }
}
const ribbon = Array.from({ length: 80 }, (_, i) => {
  const t = i * Math.PI / 40, next = (i + 1) * Math.PI / 40
  const points = [ribbonPoint(t, -1), ribbonPoint(t, 1), ribbonPoint(next, 1), ribbonPoint(next, -1)]
  return {
    points: points.map(p => p.x.toFixed(2) + ',' + p.y.toFixed(2)).join(' '),
    depth: points.reduce((sum, p) => sum + p.z, 0),
    light: .22 + .77 * Math.abs(Math.cos(1.5 * t - .5)),
  }
}).sort((a, b) => a.depth - b.depth)

const folds = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24
  return `M${30 + 64 * t} ${178 + 32 * t} Q${63 + 68 * t} ${147 + 24 * t}, ${79 + 48 * t} ${91 - 38 * t} T${177 + 50 * t} ${62 - 26 * t}`
})
</script>

<template>
  <span class="print" :style="variants" aria-hidden="true">
    <svg viewBox="0 0 252 252" preserveAspectRatio="xMidYMid meet" fill="none" focusable="false">
      <g stroke="var(--ink)" stroke-width="0.8" opacity=".48">
        <path d="M12 14h8m-4-4v8m216 220h8m-4-4v8" />
      </g>
      <g v-if="pattern === 0">
        <path d="M36 187h166M67 211V48" class="guide" />
        <g v-for="n in 11" :key="n" :transform="`translate(0 ${(11 - n) * 7})`">
          <path d="M43 102l80-51 86 43-79 51Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6" />
          <path d="M43 102l87 43 79-51" stroke="var(--ink)" stroke-width="2.1" />
        </g>
        <path d="M87 102l36-23 40 20-36 23Z" fill="var(--spot)" />
      </g>
      <g v-else-if="pattern === 1">
        <g transform="rotate(-26 126 126)" stroke="var(--ink)" stroke-width="1.6">
          <ellipse v-for="n in 15" :key="n" cx="126" cy="126" :rx="14 + n * 4.95" ry="83" :transform="`rotate(${n * 5} 126 126)`" />
        </g>
        <path d="M36 198L215 51" class="guide" />
        <circle cx="188" cy="74" r="7.8" fill="var(--spot)" />
      </g>
      <g v-else-if="pattern === 2">
        <path d="M39 190h177M213 47v150" class="guide" />
        <path v-for="n in 16" :key="n" :d="`M${31+n*4.7} ${171+n*1.9} L${92+n*3.8} ${54+n*1.3} L${150+n*4.6} ${167+n*1.9}`" stroke="var(--ink)" stroke-width="2.6" />
        <circle cx="73" cy="177" r="10" fill="var(--spot)" />
      </g>
      <g v-else-if="pattern === 3">
        <circle cx="126" cy="127" r="110" class="guide" stroke-dasharray="1 5" />
        <g v-for="(strip, n) in ribbon" :key="n">
          <polygon :points="strip.points" fill="var(--paper)" />
          <polygon :points="strip.points" fill="var(--ink)" :fill-opacity="strip.light" stroke="var(--paper)" stroke-width=".55" />
        </g>
        <circle cx="211" cy="57" r="5" fill="var(--spot)" />
      </g>
      <g v-else-if="pattern === 4">
        <path v-for="(d, n) in folds" :key="n" :d="d" stroke="var(--ink)" stroke-width="2" />
        <path d="M34 213l181-176" class="guide" stroke-dasharray="3 4"/>
        <circle cx="76" cy="173" r="8" fill="var(--spot)" />
      </g>
      <g v-else-if="pattern === 5">
        <path v-for="n in 15" :key="n" :d="`M40 ${201-n*3.6} L${79+n*3} ${171-n*6} L${120+n*2} ${176-n*8} L${163+n*1.4} ${138-n*5.7} L219 ${130-n*6}`" stroke="var(--ink)" stroke-width="2" />
        <circle cx="66" cy="67" r="20" fill="var(--spot)" />
      </g>
      <g v-else-if="pattern === 6">
        <path v-for="n in 22" :key="n" :d="`M30 ${184-n*3} Q126 ${96-n*5},222 ${184-n*3} Q126 ${68-n*3.5},30 ${184-n*3}Z`" stroke="var(--ink)" stroke-width="1.2" />
        <path d="M44 188h166" class="guide" /><circle cx="126" cy="101" r="19" fill="var(--spot)" />
      </g>
      <g v-else-if="pattern === 7" transform="rotate(-18 126 126)">
        <path v-for="n in 15" :key="n" :d="`M48 ${178-n*5.4} Q126 ${171-n*5.8},126 ${107-n*4.2} Q126 ${155-n*4.5},205 ${163-n*5.4}`" stroke="var(--ink)" stroke-width="2.5" />
        <circle cx="145" cy="75" r="8" fill="var(--spot)" />
      </g>
      <g v-else>
        <g transform="rotate(-32 126 126)">
          <ellipse v-for="n in 17" :key="n" :cx="77+n*5.3" cy="126" rx="40" ry="67" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8" />
          <ellipse cx="167" cy="126" rx="23" ry="40" fill="var(--spot)" />
        </g>
      </g>
    </svg>
  </span>
</template>

<style scoped>
.print { display: block; width: 100%; height: 100%; overflow: hidden; background: var(--paper); }
svg { display: block; width: 100%; height: 100%; }
.guide { stroke: var(--ink); stroke-width: 1; opacity: .45; }
</style>
