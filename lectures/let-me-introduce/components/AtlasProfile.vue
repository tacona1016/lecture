<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ name: string; tagline: string; bio: string }>()
const hasCaption = computed(() => Boolean(props.name || props.tagline || props.bio))
const stage = ref<HTMLElement>()
let bounds: DOMRect | undefined

function measure() {
  bounds = stage.value?.getBoundingClientRect()
}
function tilt(event: PointerEvent) {
  if (!bounds || event.pointerType === 'touch') return
  stage.value?.style.setProperty('--dx', `${((event.clientX - bounds.left) / bounds.width - .5) * 8}px`)
  stage.value?.style.setProperty('--dy', `${((event.clientY - bounds.top) / bounds.height - .5) * 5}px`)
}
function release() {
  bounds = undefined
  stage.value?.style.removeProperty('--dx')
  stage.value?.style.removeProperty('--dy')
}
</script>

<template>
  <div ref="stage" class="profile" :class="{ captioned: hasCaption }"
    @pointerenter="measure" @pointermove="tilt" @pointerleave="release">
    <div class="prints" role="img" aria-label="세 장의 추상 기하 판화가 차례로 정렬되는 구성">
      <div class="print plate-one">
        <svg viewBox="0 0 230 258" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="230" height="258" fill="#e6e1d5" />
          <g stroke="#69766c" stroke-width=".8" fill="none">
            <path v-for="i in 21" :key="i" :d="`M ${-191+i*9} 258 L ${75+i*9} 0`"/>
          </g>
          <circle cx="107" cy="125" r="68" fill="#f7f5ef" stroke="#26343c" stroke-width="1.4"/>
          <path d="M107 57a68 68 0 0 1 0 136z" fill="#086f69"/>
          <path d="M21 238h37m-37-4v8m37-8v8" fill="none" stroke="#26343c"/>
        </svg>
      </div>
      <div class="print plate-two">
        <svg viewBox="0 0 230 258" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="230" height="258" fill="#086f69"/>
          <g stroke="#e4e4d3" fill="none" stroke-width="1.25">
            <path v-for="i in 23" :key="i" :d="`M-10 ${270-i*6} C 94 ${294-i*11}, 36 ${133-i*11}, 237 ${141-i*7}`"/>
          </g>
          <path d="M195 20h15v15" stroke="#f7f5ef" fill="none"/>
        </svg>
      </div>
      <div class="print plate-three">
        <svg viewBox="0 0 230 258" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="230" height="258" fill="#f7f5ef"/>
          <path d="M0 0h230v228H0z" fill="#26343c"/>
          <g stroke="#e9e3d4" fill="none" stroke-width="1.5">
            <ellipse v-for="i in 27" :key="i" :cx="107+i*1.08" :cy="109+i*.62" :rx="11+i*2.65" :ry="8+i*3.3" :transform="`rotate(${-65+i*1.8} ${107+i*1.08} ${109+i*.62})`"/>
          </g>
          <circle cx="114" cy="116" r="7.5" fill="#ed9252"/>
          <path d="M12 242h158m7 0h24" stroke="#aaa99b"/>
          <path d="M207 241h10" stroke="#b45217" stroke-width="3"/>
        </svg>
      </div>
    </div>
    <div v-if="hasCaption" class="bio">
      <strong v-if="name">{{ name }}</strong>
      <p v-if="tagline">{{ tagline }}</p>
      <p v-if="bio" class="body">{{ bio }}</p>
    </div>
  </div>
</template>

<style scoped>
.profile { display: grid; place-items: center; height: 100%; min-height: 0; border-block: 1px solid #c8c9bd; }
.prints { position: relative; width: 82%; height: 94%; transform: translate(var(--dx, 0px), var(--dy, 0px)); transition: transform 200ms ease-out; }
.print { position: absolute; width: 34%; height: 86%; top: 7%; border: 1px solid var(--ink); background: var(--paper); animation: print-in 900ms var(--atlas-ease) backwards; }
.print svg { display:block; width:100%; height:100%; }
.plate-one { left: 3%; --angle: -9deg; --offset: -50px; transform: rotate(var(--angle)); }
.plate-two { left: 33%; --angle: 3deg; --offset: 30px; transform: rotate(var(--angle)); animation-delay: 85ms; }
.plate-three { right: 3%; --angle: -4deg; --offset: 65px; transform: rotate(var(--angle)); animation-delay: 170ms; }
.captioned { grid-template-columns: 56% 1fr; column-gap: 4%; }
.captioned .prints { width: 97%; height: 75%; }
.bio { justify-self: stretch; max-height: 90%; overflow: auto; padding: 8px 14px 8px 0; overflow-wrap: anywhere; }
.bio > * { animation: type-in 550ms var(--atlas-ease) backwards; }
.bio strong { display:block; font-size: 36px; line-height: 1.2; }
.bio p { margin: 10px 0; font-size: 21px; line-height: 1.55; animation-delay: 90ms; }
.bio .body { font-size: 17px; animation-delay: 180ms; }
@keyframes print-in { from { opacity: 0; transform: translate(var(--offset), 32px) rotate(calc(var(--angle) * 2)); } }
@keyframes type-in { from { opacity: 0; transform: translateY(10px); } }
@media (prefers-reduced-motion: reduce) {
  .print, .bio > * { animation: none; }
  .prints { transform: none; transition: none; }
}
</style>
