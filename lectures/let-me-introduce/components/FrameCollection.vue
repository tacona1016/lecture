<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import FramePrint from './FramePrint.vue'

interface FrameItem {
  title?: string
  detail?: string
  image?: string
  alt?: string
}

const props = defineProps<{
  kind: 'practice' | 'work' | 'beyond'
  items: readonly FrameItem[]
}>()

const page = ref(0)
const selected = ref<number | null>(null)
const canvas = ref<HTMLElement>()
const closeButton = ref<HTMLButtonElement>()
const origin = ref<Record<string, string>>({})
const pageSize = computed(() => props.kind === 'beyond' ? 6 : 3)
const entries = computed<readonly FrameItem[]>(() => props.items.length
  ? props.items
  : Array.from({ length: pageSize.value }, () => ({})))
const pages = computed(() => Math.ceil(entries.value.length / pageSize.value))
const visible = computed(() => {
  const base = page.value * pageSize.value
  return entries.value.slice(base, base + pageSize.value).map((item, i) => ({ item, index: base + i }))
})
const current = computed(() => selected.value === null ? null : entries.value[selected.value])
const groupLabel = computed(() => ({ practice: '활동 카드', work: '프로젝트 갤러리', beyond: '모자이크' })[props.kind])
const failedImages = ref(new Set<string>())

// Authoring paths are relative to this course's public directory. Using Vite's
// base keeps the same entries usable in dev, standalone builds and the portal.
function imageUrl(path?: string) {
  if (!path || failedImages.value.has(path)) return undefined
  const parts = path.split('/')
  if (parts.some(part => !part || part === '.' || part === '..' || /[\\:#?%\x00-\x1f]/.test(part))) return undefined
  return import.meta.env.BASE_URL + parts.map(encodeURIComponent).join('/')
}
function onImageError(path?: string) {
  if (path) failedImages.value.add(path)
}
function frameButton(index: number) {
  return canvas.value?.querySelector<HTMLButtonElement>(`button[data-frame="${index + 1}"]`)
}
function label(index: number) {
  return `${groupLabel.value} ${index + 1}`
}
function selectFrame(index: number) {
  const card = frameButton(index)?.getBoundingClientRect()
  const area = canvas.value?.getBoundingClientRect()
  if (card && area && area.width && area.height && canvas.value) {
    origin.value = {
      '--dx': ((card.x + card.width / 2 - area.x - area.width / 2) * canvas.value.offsetWidth / area.width) + 'px',
      '--dy': ((card.y + card.height / 2 - area.y - area.height / 2) * canvas.value.offsetHeight / area.height) + 'px',
      '--sx': String(card.width / area.width),
      '--sy': String(card.height / area.height),
    }
  }
  selected.value = index
  nextTick(() => closeButton.value?.focus({ preventScroll: true }))
}
function closeFrame() {
  const index = selected.value
  if (index === null) return
  selected.value = null
  nextTick(() => frameButton(index)?.focus({ preventScroll: true }))
}
function adjacent(index: number, direction: number) {
  return (index + direction + entries.value.length) % entries.value.length
}
function stepDetail(direction: number) {
  if (selected.value === null) return
  selected.value = adjacent(selected.value, direction)
  page.value = Math.floor(selected.value / pageSize.value)
}
function movePage(direction: number) {
  page.value = (page.value + direction + pages.value) % pages.value
  nextTick(() => frameButton(page.value * pageSize.value)?.focus({ preventScroll: true }))
}
function onKey(event: KeyboardEvent) {
  if (!(event.target instanceof HTMLElement) || !event.target.closest('button, [tabindex]')) return
  if (event.key === 'Enter' || event.key === ' ') {
    // Preserve the native button activation, including Space on keyup.
    event.stopPropagation()
    return
  }
  if (event.key === 'Tab' && selected.value !== null) {
    const controls = [...(canvas.value?.querySelectorAll<HTMLElement>('[data-frame-detail] [tabindex="0"], [data-frame-detail] button:not([disabled])') || [])]
    const boundary = event.shiftKey ? controls[0] : controls.at(-1)
    if (event.target === boundary) {
      event.preventDefault()
      ;(event.shiftKey ? controls.at(-1) : controls[0])?.focus()
    }
    return
  }
  if (event.key === 'Escape' && selected.value !== null) {
    event.preventDefault()
    event.stopPropagation()
    closeFrame()
    return
  }
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  const button = event.target.closest<HTMLButtonElement>('[data-frame]')
  if (!button && selected.value === null) return
  event.preventDefault()
  event.stopPropagation()
  const direction = event.key === 'ArrowRight' ? 1 : -1
  if (selected.value !== null) stepDetail(direction)
  else if (button) {
    const next = adjacent(Number(button.dataset.frame) - 1, direction)
    page.value = Math.floor(next / pageSize.value)
    nextTick(() => frameButton(next)?.focus({ preventScroll: true }))
  }
}
watch(() => [props.kind, props.items] as const, () => {
  selected.value = null
  page.value = 0
  failedImages.value.clear()
})
</script>

<template>
  <div ref="canvas" class="frame-stage" :class="'frame-stage--' + kind" :aria-label="groupLabel" role="group"
    @keydown="onKey" @keyup.space.stop @keyup.enter.stop>
    <div class="frame-grid" :class="{ single: visible.length === 1 }" :data-count="visible.length" :key="page"
      :inert="selected !== null" :aria-hidden="selected !== null || undefined">
      <button v-for="({ item, index }, slot) in visible" :key="index" type="button"
        class="plate" :data-frame="index + 1" :style="{ '--order': slot }"
        :aria-label="(item.title || label(index)) + ' 확대'" :aria-expanded="selected === index"
        @click.stop="selectFrame(index)">
        <span class="plate-art">
          <img v-if="imageUrl(item.image)" :src="imageUrl(item.image)" :alt="item.alt || ''" @error="onImageError(item.image)" />
          <FramePrint v-else :kind="kind" :index="index" />
        </span>
        <span class="plate-caption">
          <span class="plate-number">{{ String(index + 1).padStart(2, '0') }}</span>
          <span v-if="item.title" class="plate-title">{{ item.title }}</span>
          <svg class="open-glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6m-10 0h10v10"/></svg>
        </span>
      </button>
    </div>
    <nav v-if="pages > 1 && selected === null" class="collection-pager" aria-label="프레임 목록 이동">
      <button type="button" aria-label="이전 페이지" @click.stop="movePage(-1)">←</button>
      <span>{{ page + 1 }} / {{ pages }}</span>
      <button type="button" aria-label="다음 페이지" data-next-page @click.stop="movePage(1)">→</button>
    </nav>
    <Transition name="grow-frame">
      <section v-if="current && selected !== null" class="frame-detail" :class="{ 'with-copy': current.title || current.detail }"
        :style="origin" data-frame-detail :aria-label="current.title || label(selected)" role="dialog">
        <div class="detail-image" :key="selected">
          <img v-if="imageUrl(current.image)" :src="imageUrl(current.image)" :alt="current.alt || ''" @error="onImageError(current.image)" />
          <FramePrint v-else :kind="kind" :index="selected" />
        </div>
        <div v-if="current.title || current.detail" class="detail-copy" tabindex="0" aria-live="polite">
          <h2 v-if="current.title">{{ current.title }}</h2>
          <p v-if="current.detail">{{ current.detail }}</p>
        </div>
        <button ref="closeButton" type="button" class="close-frame" data-close-frame aria-label="닫고 목록으로 돌아가기" @click.stop="closeFrame">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
        <nav class="detail-pager" aria-label="확대 프레임 이동">
          <button type="button" :disabled="entries.length < 2" aria-label="이전 프레임" @click.stop="stepDetail(-1)">←</button>
          <span aria-live="polite">{{ selected + 1 }} / {{ entries.length }}</span>
          <button type="button" :disabled="entries.length < 2" aria-label="다음 프레임" @click.stop="stepDetail(1)">→</button>
        </nav>
      </section>
    </Transition>
  </div>
</template>

<style scoped>
.frame-stage { position: relative; height: 100%; width: 100%; min-height: 0; --paper: #f7f5ef; --ink: #26343c; --rule: #bcbdb1; --ease: cubic-bezier(.2,.82,.24,1); }
.frame-grid { height: 100%; width: 100%; display: grid; gap: 12px; min-height: 0; }
.frame-stage:has(.collection-pager) .frame-grid { height: calc(100% - 38px); }
.frame-stage--practice .frame-grid { grid-auto-columns: minmax(0,1fr); grid-auto-flow: column; padding-block: 8px 3px; }
.plate { min-height: 0; min-width: 0; padding: 0; touch-action: manipulation; border: 1px solid var(--rule); border-radius: 0; background: var(--paper); color: var(--ink); display: flex; flex-direction: column; cursor: pointer; text-align: left; overflow: hidden; animation: plate-enter 750ms var(--ease) backwards; animation-delay: calc(var(--order) * 66ms); }
.plate-art { position: relative; display: block; min-height: 0; min-width: 0; flex: 1; overflow: hidden; }
.plate-art > *, .detail-image > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.plate-art > * { transition: transform 380ms var(--ease); }
.plate-caption { box-sizing: border-box; display: flex; align-items: center; gap: 12px; flex-shrink: 0; height: 39px; padding: 0 12px; border-top: 1px solid var(--rule); background: var(--paper); }
.plate-number { font: 600 15px/1 Consolas, monospace; font-variant-numeric: tabular-nums; color: var(--ink); }
.plate-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 600; }
.open-glyph, .close-frame svg { flex: none; width: 20px; height: 20px; stroke: currentColor; stroke-width: 1.6; fill: none; }
.open-glyph { margin-inline-start: auto; }
.frame-stage--practice .plate:nth-child(2) { margin-top: 13px; }
.frame-stage--practice .plate:nth-child(3) { margin-top: 26px; }
.frame-stage--practice .plate { --enter-x: calc((1 - var(--order)) * 70px); --enter-y: 38px; --enter-angle: calc((1 - var(--order)) * 7deg); }
.frame-stage--work .frame-grid { grid-template-columns: 1.65fr 1fr; grid-template-rows: repeat(2,minmax(0,1fr)); gap: 10px; }
.frame-stage--work .plate:first-child { grid-row: span 2; }
.frame-stage--work .plate { --enter-x: 40px; --enter-y: 0px; }
.frame-stage--work .plate:not(:first-child) { flex-direction: row; }
.frame-stage--work .plate:not(:first-child) .plate-caption { flex-direction: column; border-top: 0; border-left: 1px solid var(--rule); height: 100%; width: 43px; padding: 9px 0; }
.frame-stage--work .plate:not(:first-child) .plate-title { writing-mode: vertical-rl; min-height: 0; }
.frame-stage--work .plate:not(:first-child) .open-glyph { margin: auto 0 0; }
.frame-stage--beyond .frame-grid { grid-template-columns: 2.15fr 1.15fr 1fr; grid-template-rows: repeat(2,minmax(0,1fr)); gap: 7px; }
.frame-stage--beyond .plate { position: relative; border: 0; --enter-y: calc((var(--order) - 2) * 12px); --enter-x: 15px; }
.frame-stage--beyond .plate:first-child { grid-row: span 2; }
.frame-stage--beyond .plate-caption { position: absolute; inset: auto 7px 7px auto; border: 0; padding: 0 6px; gap: 6px; height: 27px; }
.frame-stage--beyond .plate:has(.plate-title) .plate-caption { inset-inline-start: 7px; }
.frame-stage--beyond .plate-number { font-size: 12px; }
.frame-stage--beyond .open-glyph { width: 15px; height: 15px; }
.frame-grid.single { grid-template-columns: 1fr; }
.frame-stage--beyond .frame-grid[data-count="6"] { grid-template-columns:1.1fr 1fr 1.1fr; padding:5px 8px; gap:12px; }
.frame-stage--beyond .frame-grid[data-count="6"] .plate:first-child { grid-row:auto; }
.frame-stage--beyond .frame-grid[data-count="6"] .plate { border:5px solid white; outline:1px solid #c5c1b5; transform:rotate(-1deg); }
.frame-stage--beyond .frame-grid[data-count="6"] .plate:nth-child(even) { transform:rotate(1.2deg); }
.frame-stage--work .frame-grid[data-count="2"] .plate:nth-child(2), .frame-stage--beyond .frame-grid[data-count="2"] .plate:nth-child(2) { grid-row: span 2; }
.frame-stage--beyond .frame-grid:is([data-count="2"],[data-count="3"]) { grid-template-columns: 1.5fr 1fr; }
.frame-stage--beyond .frame-grid[data-count="4"] .plate:nth-child(2) { grid-column: span 2; }
.frame-detail { position: absolute; inset: 0; z-index: 3; display: grid; grid-template-columns: minmax(0,1fr); overflow: hidden; background: var(--paper); border: 1px solid var(--rule); }
.frame-detail.with-copy { grid-template-columns: minmax(0,1.65fr) minmax(0,1fr); }
.detail-image { min-width: 0; min-height: 0; overflow: hidden; animation: change-image .32s var(--ease) both; }
.detail-copy { align-self: center; max-height: calc(100% - 94px); overflow: auto; overflow-wrap: anywhere; padding: 0 25px; }
.detail-copy h2 { margin: 0; line-height: 1.18; color: var(--ink); font-size: 28px; }
.detail-copy p { margin: .8em 0 0; line-height: 1.48; color: var(--ink); font-size: 17px; }
.close-frame, .detail-pager, .collection-pager { display: flex; align-items: center; color: var(--ink); background: var(--paper); border: 1px solid var(--rule); }
.frame-stage button:focus-visible { outline: 3px solid #b45217; outline-offset: 2px; z-index: 2; }
.frame-stage .frame-detail button:focus-visible { outline-offset: -3px; }
.close-frame { position: absolute; top: 10px; right: 10px; width: 36px; height: 36px; justify-content: center; cursor: pointer; }
.detail-pager, .collection-pager { position: absolute; right: 10px; bottom: 10px; height: 31px; font: 600 13px/1 Consolas, monospace; }
.collection-pager { right: 0; bottom: 0; }
.detail-pager button, .collection-pager button { background: transparent; border: 0; color: inherit; min-width: 32px; height: 100%; font-size: 19px; cursor: pointer; }
.detail-pager button:disabled { opacity: .4; cursor: default; }
.detail-pager span, .collection-pager span { min-width: 44px; text-align: center; font-variant-numeric: tabular-nums; }
.grow-frame-enter-active, .grow-frame-leave-active { transition: transform 450ms var(--ease), opacity 220ms ease-out; }
.grow-frame-leave-active { pointer-events: none; }
.grow-frame-enter-from, .grow-frame-leave-to { transform: translate(var(--dx,0px),var(--dy,0px)) scale(var(--sx,.7),var(--sy,.7)); opacity: .2; }
@keyframes plate-enter { from { opacity: 0; transform: translate(var(--enter-x,0px),var(--enter-y,20px)) rotate(var(--enter-angle,0deg)) scale(.94); } }
@keyframes change-image { from { opacity: .4; transform: translateX(8px) scale(.985); } }
@media (hover:hover) and (prefers-reduced-motion:no-preference) { .plate:hover .plate-art > * { transform: scale(1.045); } }
@media (prefers-reduced-motion:reduce) { .frame-stage *, .frame-stage *::before, .frame-stage *::after { animation: none !important; transition: none !important; } }
</style>
