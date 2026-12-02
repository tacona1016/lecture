<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { usePreferredReducedMotion } from '@vueuse/core'

const props = defineProps<{
  items: { keyword: string; note: string }[]
  step: number
}>()
const { $renderContext } = useSlideContext()
const reduced = usePreferredReducedMotion()
const showAll = computed(() => reduced.value === 'reduce' || !['slide','presenter'].includes($renderContext.value))
const revealed = computed(() => showAll.value || props.step > 0)
const entries = computed(() => props.items.slice(0, 2))
</script>

<template>
  <div class="philosophy" data-philosophy :data-step="step" :class="{ revealed }">
    <div class="principle-bridge" aria-hidden="true"><span></span><i></i><span></span></div>
    <section v-for="(item, i) in entries" :key="i" class="principle" :class="'principle--'+i"
      :aria-hidden="i === 1 && !revealed || undefined" :inert="i === 1 && !revealed">
      <div class="principle-art" aria-hidden="true">
        <svg v-if="i===0" viewBox="0 0 400 300" fill="none">
          <path v-for="n in 18" :key="n" :d="'M'+(18+n*20)+' 0L'+(200+(n-9)*2.2)+' 300'" stroke="#b9c8b6" stroke-opacity=".18"/>
          <path d="M0 159h400M200 0v300" stroke="#c2d1be" stroke-opacity=".22"/>
          <circle cx="200" cy="159" r="70" stroke="#cad7c3" stroke-opacity=".25"/>
          <path d="M200 38v242" stroke="#e7b87d" stroke-width="2"/>
          <circle cx="200" cy="159" r="5" fill="#f7f5ef"/>
        </svg>
        <svg v-else viewBox="0 0 400 300" fill="none">
          <path v-for="n in 14" :key="n" :d="'M'+(-20+n*31)+' 0v300'" stroke="#26343c" stroke-opacity=".08"/>
          <path d="M64 92h272M64 208h272M200 25v250" stroke="#26343c" stroke-opacity=".17"/>
          <path d="M100 61v178M300 61v178" stroke="#086f69" stroke-width="1.5"/>
          <circle cx="100" cy="150" r="33" fill="#086f69"/>
          <circle cx="300" cy="150" r="33" stroke="#086f69" stroke-width="2"/>
          <path d="M133 150h134" stroke="#b45217" stroke-width="2"/>
        </svg>
      </div>
      <div class="principle-copy">
        <h2>{{ item.keyword }}</h2>
        <p v-if="item.note">{{ item.note }}</p>
      </div>
    </section>
    <div v-if="!revealed" class="next-phrase" aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </div>
  </div>
</template>

<style scoped>
.philosophy { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px; position:relative; width:100%; height:100%; min-height:0; }
.principle { min-width:0; position:relative; display:flex; align-items:center; justify-content:center; padding:24px; box-sizing:border-box; overflow:hidden; transition:transform 650ms cubic-bezier(.16,.8,.22,1), opacity 350ms ease-out; }
.principle--0 { color:#f7f5ef; background:#214443; }
.principle--1 { color:#26343c; background:#eeece5; border:1px solid #bdc3b5; }
.principle-art { position:absolute; inset:0; pointer-events:none; }
.principle-art svg { width:100%; height:100%; }
.principle--1 .principle-art { opacity:.26; }
.principle-copy { position:relative; text-align:center; width:100%; }
.principle-copy h2 { font-size:64px; font-weight:750; margin:0; line-height:1.3; letter-spacing:-.065em; color:inherit; overflow-wrap:anywhere; }
.principle-copy p { font-size:17px; line-height:1.55; margin:21px auto 0; max-width:90%; max-height:88px; overflow:auto; color:inherit; }
.principle-bridge { position:absolute; left:50%; top:50%; translate:-50% -50%; width:48px; display:flex; align-items:center; gap:5px; z-index:2; }
.principle-bridge span { width:13px; height:1px; background:#b45217; }
.principle-bridge i { height:8px; width:8px; flex:none; background:#b45217; transform:rotate(45deg); }
.philosophy:not(.revealed) .principle--1 { opacity:0; transform:translateX(26px) scale(.97); visibility:hidden; }
.next-phrase { position:absolute; top:50%; left:calc(50% + 62px); right:42px; height:92px; translate:0 -50%; display:flex; justify-content:center; gap:12px; pointer-events:none; }
.next-phrase span { width:52px; border-top:1px solid #b6beb0; border-bottom:1px solid #b6beb0; }
[data-live="true"] .principle--0 .principle-copy { animation:principle-settle 650ms cubic-bezier(.16,.8,.22,1) both; }
[data-live="true"] .principle--0 .principle-art { animation:principle-thread 1000ms cubic-bezier(.16,.8,.22,1) both; }
[data-live="true"] .principle--1 .principle-copy { animation:principle-settle 650ms cubic-bezier(.16,.8,.22,1) both; }
@keyframes principle-settle { from { opacity:0; transform:translateY(26px); } }
@keyframes principle-thread { from { transform:scale(.75,1); opacity:.2; } }
@media (prefers-reduced-motion:reduce) { .philosophy *, .philosophy *::before, .philosophy *::after { animation:none!important; transition:none!important; } }
</style>

