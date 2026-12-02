<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ closing: boolean }>()

// Each sheet is a superellipse with a central opening. Project a rotated
// stack onto the page, back to front, so the silhouette needs no 3D runtime.
function ringPath(layer: number, radius: number, reverse = false) {
  const level = layer / 47
  const twist = level * 1.62 + (props.closing ? 0.76 : 0.08)
  const height = (level - 0.5) * (props.closing ? 102 : 185)
  const points: string[] = []
  for (let index = 0; index < 64; index++) {
    const angle = (reverse ? -1 : 1) * index * Math.PI / 32
    const u = Math.cos(angle)
    const v = Math.sin(angle)
    const rx = Math.sign(u) * Math.pow(Math.abs(u), 0.66) * radius
    const ry = Math.sign(v) * Math.pow(Math.abs(v), 0.66) * radius * 0.86
    const x = rx * Math.cos(twist) - ry * Math.sin(twist)
    const y = (rx * Math.sin(twist) + ry * Math.cos(twist)) * 0.53 - height
    const px = 230 + x * 0.96 + y * 0.28
    const py = 221 - x * 0.28 + y * 0.96
    points.push((index ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1))
  }
  return points.join('') + 'Z'
}

const sheets = computed(() => Array.from({ length: 48 }, (_, i) => {
  const t = i / 47
  const radius = 117 + 23 * Math.cos(t * 2 * Math.PI) + 13 * t
  const shade = Math.round(34 + 45 * t)
  const highlight = i === 36 || i === 37
  return {
    path: ringPath(i, radius) + ringPath(i, radius * 0.52, true),
    fill: highlight ? '#f2ab6c' : 'hsl(' + (165 + t * 2) + ' 25% ' + shade + '%)',
    edge: highlight ? '#a65d38' : '#274640',
  }
}))
</script>

<template>
  <svg viewBox="0 0 460 438" aria-hidden="true" class="folio-object">
    <g class="construction" fill="none" stroke="currentColor">
      <circle cx="230" cy="220" r="183" stroke-dasharray="1 6" />
      <path d="M28 220h28m347 0h29M230 18v13m0 380v13" />
      <path v-for="tick in 24" :key="tick" d="M230 30v5" :transform="'rotate(' + tick * 15 + ' 230 220)'" />
    </g>
    <g class="sheets">
      <path v-for="(sheet, i) in sheets" :key="i" :d="sheet.path" :fill="sheet.fill"
        fill-rule="evenodd" :stroke="sheet.edge" stroke-width=".9" stroke-linejoin="round" />
    </g>
  </svg>
</template>

<style scoped>
.folio-object { display:block; width:100%; height:100%; overflow:visible }
.construction { opacity:.42; stroke-width:1 }
.sheets { transform-origin:50% 50% }
[data-live="true"] .sheets { animation:unfold-stack 1100ms cubic-bezier(.16,.8,.22,1) both }
[data-scene="closing"][data-live="true"] .sheets { animation-name:close-stack }
@keyframes unfold-stack { from { transform: translateY(19px) rotate(-21deg) scale(.81,.70) } }
@keyframes close-stack { from { transform: rotate(18deg) scale(1.13,1.27) } }
</style>
