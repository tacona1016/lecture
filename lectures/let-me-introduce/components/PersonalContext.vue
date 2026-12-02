<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  birthPlace: string
  currentResidence: string
  familySummary: string
}>()

const cards = computed(() => [
  { key:'birth', label:'Birthplace', caption:'태어난 곳', value:props.birthPlace },
  { key:'home', label:'Current Home', caption:'지금 사는 곳', value:props.currentResidence },
  { key:'family', label:'Family', caption:'가족 소개', value:props.familySummary },
])
</script>

<template>
  <div class="personal-context" data-personal-context>
    <svg class="context-link" viewBox="0 0 890 350" preserveAspectRatio="none" aria-hidden="true">
      <path d="M143 100H445V87H747" pathLength="1" />
    </svg>
    <section v-for="(card, index) in cards" :key="card.key" class="context-card"
      :class="'context-card--'+card.key" :style="{ '--order':index }">
      <div class="context-art">
        <svg v-if="card.key === 'birth'" viewBox="0 0 245 166" fill="none" aria-hidden="true">
          <path v-for="n in 10" :key="n" :d="'M'+(-35+n*8)+' 170C'+(35+n*7)+' '+(103-n*6)+','+(98+n*4)+' '+(194-n*11)+',280 '+(-60+n*19)"
            :stroke="n===5?'#086f69':'#aeb9aa'" :stroke-width="n===5?2.3:1"/>
          <circle cx="122" cy="80" r="31" fill="#f7f5ef" stroke="#26343c"/>
          <circle cx="122" cy="80" r="6" fill="#b45217"/>
          <path d="M122 28v13m0 78v13M70 80h13m78 0h13" stroke="#26343c"/>
          <path d="M10 16h16m-8-8v16M218 143h16m-8-8v16" stroke="#718076"/>
        </svg>
        <svg v-else-if="card.key === 'home'" viewBox="0 0 245 166" fill="none" aria-hidden="true">
          <g stroke="#b2bcae" stroke-width=".8">
            <path v-for="n in 7" :key="'h'+n" :d="'M12 '+(n*21)+'h221'"/>
            <path v-for="n in 10" :key="'v'+n" :d="'M'+(n*22)+' 8v150'"/>
          </g>
          <path d="M58 129V52l64-30 65 30v77z" fill="#f7f5ef" stroke="#26343c" stroke-width="1.7"/>
          <path d="M58 52l64 31 65-31M122 83v46" stroke="#086f69" stroke-width="1.7"/>
          <path d="M75 71v39l30 14V85z" fill="#086f69"/>
          <path d="M136 90l32-14v36l-32 14z" fill="#dedbcf"/>
          <circle cx="122" cy="52" r="5" fill="#b45217"/>
          <path d="M44 143h157M44 139v8m157-8v8" stroke="#718076"/>
        </svg>
        <svg v-else viewBox="0 0 245 166" fill="none" aria-hidden="true">
          <path d="M56 111C48 53 95 15 145 36s66 76 28 103" stroke="#a7b7a6" stroke-width="1.3"/>
          <ellipse cx="122" cy="87" rx="80" ry="48" transform="rotate(-25 122 87)" stroke="#26343c"/>
          <ellipse cx="122" cy="87" rx="80" ry="48" transform="rotate(25 122 87)" stroke="#086f69" stroke-width="1.8"/>
          <circle cx="122" cy="87" r="28" fill="#f7f5ef" stroke="#26343c"/>
          <path d="M113 87h18m-9-9v18" stroke="#b45217" stroke-width="2.5"/>
          <circle cx="56" cy="60" r="4" fill="#086f69"/>
          <circle cx="187" cy="113" r="4" fill="#b45217"/>
          <path d="M14 16h16m-8-8v16M216 144h16m-8-8v16" stroke="#718076"/>
        </svg>
      </div>
      <div class="context-copy">
        <p class="context-label">{{ card.label }}</p>
        <h2>{{ card.caption }}</h2>
        <p class="context-value" :class="{ unfilled:!card.value }">{{ card.value || '정보 입력' }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.personal-context { height:100%; min-height:0; position:relative; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:22px; }
.context-card { min-width:0; position:relative; display:grid; grid-template-rows:minmax(0,1fr) auto; gap:18px; padding:7px 16px 17px; border:1px solid #b9bdaf; background:#f7f5ef; }
.context-link { position:absolute; inset:0; width:100%; height:100%; z-index:0; overflow:visible; }
.context-link path { fill:none; stroke:#b45217; stroke-width:1.5; stroke-dasharray:4 7; }
.context-art { min-height:0; position:relative; }
.context-art svg { display:block; width:100%; height:100%; min-height:0; }
.context-copy { border-top:1px solid #b9bdaf; padding-top:11px; min-height:100px; overflow-wrap:anywhere; }
.context-copy .context-label { margin:0; color:#536068; font-size:13px; font-weight:500; line-height:1.4; }
.context-copy h2 { margin:6px 0 0; font-size:24px; font-weight:650; line-height:1.3; color:#26343c; letter-spacing:-.04em; }
.context-copy .context-value { margin:8px 0 0; max-height:53px; overflow:auto; font-size:17px; line-height:1.5; color:#086f69; }
.context-copy .unfilled { color:#536068; }
[data-live="true"] .context-card { animation:card-register 850ms cubic-bezier(.16,.8,.22,1) backwards; animation-delay:calc(var(--order) * 110ms); }
[data-live="true"] .context-art { animation:art-register 920ms cubic-bezier(.16,.8,.22,1) backwards; animation-delay:calc(90ms + var(--order) * 110ms); }
[data-live="true"] .context-link path { animation:connect-cards 1000ms 230ms cubic-bezier(.16,.8,.22,1) backwards; }
@keyframes card-register { from { opacity:.4; transform:translateX(calc((1 - var(--order)) * 30px)) translateY(17px) rotate(calc((var(--order) - 1) * 3deg)); } }
@keyframes art-register { from { transform:scale(.88); opacity:.2; } }
@keyframes connect-cards { from { stroke-dasharray:0 1; opacity:0; } }
@media (prefers-reduced-motion:reduce) { .personal-context *, .personal-context *::before, .personal-context *::after { animation:none!important; transition:none!important; } }
</style>

