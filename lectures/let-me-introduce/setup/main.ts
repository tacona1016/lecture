import { createApp, isReadonly, isRef, watch } from 'vue'
import { lockShortcuts, magicKeys } from '@slidev/client/state/index.ts'
import IntroPasswordGate from '../components/IntroPasswordGate.vue'
import { introUnlocked, restoreIntroAccess } from '../lib/intro-access-state'

// GlobalTop is repeated by PrintSlideClick and absent on some route views in
// Slidev 53.1.0. A single sibling Vue root covers slides/presenter/overview/print.
export default function setupIntroAccess() {
  if (document.querySelector('[data-intro-access-host]')) return
  const host = document.createElement('div')
  host.id = 'intro-access-root'
  host.dataset.introAccessHost = ''
  document.body.append(host)

  const previous = new Map<HTMLElement, { inert: boolean, hidden: string | null }>()
  let releaseShortcuts: (() => void) | undefined
  function resetPressedKeys() {
    // A key held before clicking Lock must not keep Slidev's repeat timer alive
    // or remain pressed when its keyup is isolated by the access prompt.
    for (const key of Object.keys(magicKeys)) {
      const value = magicKeys[key]
      if (isRef(value) && !isReadonly(value)) value.value = false
    }
    magicKeys.current.clear()
  }
  function syncSurface() {
    if (!introUnlocked.value && !releaseShortcuts) {
      releaseShortcuts = lockShortcuts()
      resetPressedKeys()
    }
    else if (introUnlocked.value && releaseShortcuts) {
      resetPressedKeys()
      releaseShortcuts()
      releaseShortcuts = undefined
    }
    document.documentElement.dataset.introAccess = introUnlocked.value ? 'unlocked' : 'locked'
    for (const child of Array.from(document.body.children)) {
      if (!(child instanceof HTMLElement) || child === host) continue
      if (!introUnlocked.value) {
        if (!previous.has(child)) previous.set(child, { inert: child.inert, hidden: child.getAttribute('aria-hidden') })
        child.inert = true
        child.setAttribute('aria-hidden', 'true')
      }
      else if (previous.has(child)) {
        const original = previous.get(child)!
        child.inert = original.inert
        if (original.hidden === null) child.removeAttribute('aria-hidden')
        else child.setAttribute('aria-hidden', original.hidden)
        previous.delete(child)
      }
    }
  }
  // Observe body children only; Slidev can teleport menus outside #app.
  const observer = new MutationObserver(syncSurface)
  observer.observe(document.body, { childList: true })
  const stop = watch(introUnlocked, syncSurface, { immediate: true, flush: 'sync' })
  const held = new Set<string>()
  function isolateKeys(event: KeyboardEvent) {
    const suppressedRelease = event.type === 'keyup' && held.has(event.code)
    if (introUnlocked.value && !suppressedRelease) return
    if (event.type === 'keydown') held.add(event.code)
    if (event.type === 'keyup') held.delete(event.code)
    // Keep native typing, Enter submission and Space button activation; Slidev
    // never receives these events (including the keyup after async unlock).
    event.stopImmediatePropagation()
    if (event.type === 'keydown' && !introUnlocked.value && event.key === 'Tab') {
      const controls = Array.from(host.querySelectorAll<HTMLElement>('input:not(:disabled), button:not(:disabled)'))
      const index = controls.indexOf(document.activeElement as HTMLElement)
      if (controls.length) {
        event.preventDefault()
        controls[(index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length].focus()
      }
    }
    if (!introUnlocked.value && event.key === 'Escape') event.preventDefault()
  }
  const keyEvents = ['keydown', 'keyup', 'keypress'] as const
  keyEvents.forEach(type => window.addEventListener(type, isolateKeys, true))
  const clearHeld = () => held.clear()
  window.addEventListener('blur', clearHeld)
  window.addEventListener('pageshow', restoreIntroAccess)
  restoreIntroAccess()
  const gate = createApp(IntroPasswordGate)
  gate.mount(host)
  if (import.meta.hot) import.meta.hot.dispose(() => {
    gate.unmount()
    stop()
    observer.disconnect()
    releaseShortcuts?.()
    for (const [child, original] of previous) {
      child.inert = original.inert
      if (original.hidden === null) child.removeAttribute('aria-hidden')
      else child.setAttribute('aria-hidden', original.hidden)
    }
    keyEvents.forEach(type => window.removeEventListener(type, isolateKeys, true))
    window.removeEventListener('blur', clearHeld)
    window.removeEventListener('pageshow', restoreIntroAccess)
    host.remove()
  })
}
