<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  name: string
  photo: string
  closing: boolean
  closingMessage: string
}>()
const failed = ref(false)
const stage = ref<HTMLElement>()
let bounds: DOMRect | undefined
const title = computed(() => props.closing ? (props.closingMessage.trim() || 'THANK YOU') : (props.name.trim() || 'YOUR NAME'))
const lines = computed(() => title.value.includes('\n') ? title.value.split('\n') : title.value.split(/\s+/))
const compact = computed(() => title.value.length > 18)
const image = computed(() => {
  const parts = props.photo.split('/')
  if (!props.photo || failed.value || parts.some(part => !part || part === '.' || part === '..' || /[\\:#?%]/.test(part))) return ''
  return import.meta.env.BASE_URL + parts.map(encodeURIComponent).join('/')
})
watch(() => props.photo, () => { failed.value = false })

function measure() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  bounds = stage.value?.getBoundingClientRect()
}
function track(event: PointerEvent) {
  if (!bounds || event.pointerType !== 'mouse') return
  stage.value?.style.setProperty('--drift-x', (((event.clientX - bounds.left) / bounds.width - .5) * 8).toFixed(1) + 'px')
  stage.value?.style.setProperty('--drift-y', (((event.clientY - bounds.top) / bounds.height - .5) * 5).toFixed(1) + 'px')
}
function reset() {
  bounds = undefined
  stage.value?.style.removeProperty('--drift-x')
  stage.value?.style.removeProperty('--drift-y')
}
</script>

<template>
  <div ref="stage" class="personal-hero" :class="{ closing, compact }"
    @pointerenter="measure" @pointermove="track" @pointerleave="reset">
    <div class="hero-copy">
      <h1 :aria-label="title" class="personal-title">
        <span v-for="(line, i) in lines" :key="i" class="title-mask" aria-hidden="true">
          <span :style="{ '--line': i }">{{ line }}</span>
        </span>
      </h1>
      <div class="signature-line" aria-hidden="true"><span></span><i></i></div>
    </div>
    <div class="photo-area">
      <svg class="orbit-lines" viewBox="0 0 430 430" fill="none" aria-hidden="true">
        <ellipse v-for="i in 7" :key="i" cx="219" cy="220" :rx="168 + i * 6" :ry="94 + i * 9"
          :transform="'rotate(-37 219 220)'" :stroke="i === 4 ? '#c88d60' : '#83998c'" :stroke-opacity="i === 4 ? .8 : .38"/>
        <path d="M27 46h30M42 31v30M377 365h30m-15-15v30" stroke="#c0d1c4"/>
      </svg>
      <div class="portrait-travel">
        <div class="portrait-frame">
          <img v-if="image" data-profile-photo :src="image" alt="프로필 이미지" @error="failed = true" />
          <div v-else class="portrait-fallback" role="img" aria-label="대표 사진을 넣을 프레임">
            <svg viewBox="0 0 300 360" fill="none" aria-hidden="true">
              <path v-for="i in 12" :key="i" :d="'M'+(20+i*13)+' 360L'+(150+i*13)+' 0'" stroke="#90a89a" stroke-opacity=".5"/>
              <circle cx="150" cy="148" r="62" stroke="#e4e7d7" stroke-width="1.5"/>
              <path d="M87 148h126M150 85v126" stroke="#e4e7d7"/>
              <circle cx="150" cy="148" r="5" fill="#d79664"/>
            </svg>
          </div>
          <div class="photo-edge" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.personal-hero { display:grid; grid-template-columns:1.16fr 1fr; gap:15px; width:100%; height:100%; min-height:0; color:#f7f5ef; position:relative; isolation:isolate; }
.hero-copy { align-self:center; position:relative; z-index:2; padding-bottom:10px; }
.personal-title { margin:0; max-width:100%; font-size:79px; font-weight:800; line-height:1.02; letter-spacing:-.07em; text-transform:uppercase; overflow-wrap:anywhere; }
.title-mask { display:block; overflow:hidden; padding:0 .12em .10em 0; margin-bottom:-.10em; }
.title-mask > span { display:block; }
.signature-line { display:flex; align-items:center; gap:12px; width:126px; margin-top:28px; }
.signature-line span { height:1px; flex:1; background:#d7dacb; }
.signature-line i { width:7px; height:7px; background:#d79664; transform:rotate(45deg); }
.photo-area { position:relative; min-height:0; }
.orbit-lines { position:absolute; width:440px; height:100%; max-height:440px; right:-27px; top:0; }
.portrait-travel { position:absolute; inset:34px 15px 32px 37px; transform:translate(var(--drift-x,0),var(--drift-y,0)); transition:transform 260ms ease-out; }
.portrait-frame { width:100%; height:100%; position:relative; padding:7px; border:1px solid #b4c4b6; background:#e8e6d8; transform:rotate(-4deg); }
.portrait-frame > img, .portrait-fallback { display:block; width:100%; height:100%; object-fit:cover; object-position:center; }
.portrait-fallback { background:#284b48; }
.portrait-fallback svg { width:100%; height:100%; }
.photo-edge { position:absolute; right:-12px; top:20px; bottom:20px; width:5px; background:#b97a50; }
.closing { grid-template-columns:1fr 1.03fr; }
.closing .hero-copy { grid-column:2; grid-row:1; padding-left:17px; }
.closing .photo-area { grid-column:1; grid-row:1; }
.closing .portrait-travel { inset:54px 47px 52px 18px; }
.closing .portrait-frame { transform:rotate(4deg); }
.closing .orbit-lines { right:-4px; }
.compact .personal-title { font-size:55px; letter-spacing:-.055em; }
[data-live="true"] .title-mask > span { animation:name-rise 730ms cubic-bezier(.16,.8,.22,1) both; animation-delay:calc(var(--line) * 105ms); }
[data-live="true"] .portrait-frame { animation:portrait-open 1050ms cubic-bezier(.16,.8,.22,1) both; }
[data-live="true"] .orbit-lines { animation:orbit-settle 1200ms cubic-bezier(.16,.8,.22,1) both; transform-origin:50% 50%; }
[data-live="true"] .signature-line { animation:signature-settle 600ms 400ms both; transform-origin:left; }
@keyframes name-rise { from { transform:translateY(108%) rotate(2deg); } }
@keyframes portrait-open { from { opacity:.25; clip-path:inset(0 100% 0 0); translate:25px 0; } to { clip-path:inset(0 -20px 0 0); } }
@keyframes orbit-settle { from { transform:rotate(-16deg) scale(.88); opacity:.1; } }
@keyframes signature-settle { from { transform:scaleX(.1); opacity:0; } }
@media (prefers-reduced-motion:reduce) { .personal-hero *, .personal-hero *::before, .personal-hero *::after { animation:none!important; transition:none!important; } .portrait-travel { transform:none; } }
</style>

