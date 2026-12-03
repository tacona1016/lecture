<script setup lang="ts">
/* @slidev-injection */
// Standalone Vue root: opt out of Slidev 53.1.0's automatic slide-context
// injection, since this UI intentionally lives outside every slide wrapper.
import { nextTick, ref, watch } from 'vue'
import { introUnlocked, lockIntro, unlockIntro } from '../lib/intro-access-state'

const password = ref('')
const visible = ref(false)
const error = ref('')
const busy = ref(false)
const input = ref<HTMLInputElement>()
const focusInput = () => nextTick(() => input.value?.focus({ preventScroll: true }))
watch(introUnlocked, unlocked => {
  password.value = ''
  visible.value = false
  error.value = ''
  if (!unlocked) focusInput()
}, { immediate: true })

async function submit() {
  if (busy.value) return
  if (!password.value) {
    error.value = '비밀번호를 입력해 주세요.'
    focusInput()
    return
  }
  busy.value = true
  error.value = ''
  try {
    const result = await unlockIntro(password.value)
    if (result.accepted) {
      // Restore native Slidev shortcuts without a focused form/Lock button.
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
      if (!result.remembered) error.value = '브라우저 저장소를 사용할 수 없어 새로고침하면 다시 입력해야 합니다.'
    }
    else {
      error.value = '비밀번호가 올바르지 않습니다.'
      focusInput().then(() => input.value?.select())
    }
  }
  catch {
    error.value = '입력 화면을 준비할 수 없습니다. HTTPS 또는 localhost에서 다시 열어 주세요.'
    focusInput()
  }
  finally { busy.value = false }
}
</script>

<template>
  <main v-if="!introUnlocked" class="intro-gate" aria-labelledby="intro-access-title" data-intro-gate>
    <div class="access-card">
      <div class="access-mark" aria-hidden="true">
        <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><path d="M1 14 9 4h8L9 14zM12 16l8-10h7l-8 10z" fill="currentColor"/></svg>
        <span></span><small>PERSONAL PRESENTATION</small>
      </div>
      <p class="access-eyebrow">LET ME INTRODUCE</p>
      <h1 id="intro-access-title">Password Required</h1>
      <p id="intro-access-description" class="access-description">비밀번호를 입력하면 프레젠테이션을 볼 수 있습니다.</p>
      <form @submit.prevent="submit" :aria-busy="busy" novalidate>
        <label for="intro-password">비밀번호</label>
        <div class="access-input-row">
          <input id="intro-password" ref="input" v-model="password" :type="visible ? 'text' : 'password'"
            autocomplete="current-password" autocapitalize="off" :spellcheck="false"
            :aria-invalid="error ? 'true' : undefined" aria-describedby="intro-access-error"
            @input="error = ''" :readonly="busy" />
          <button type="button" class="access-visibility" :aria-pressed="visible" aria-controls="intro-password"
            :aria-label="visible ? '비밀번호 숨기기' : '비밀번호 표시'" @click="visible = !visible">
            {{ visible ? '숨기기' : '표시' }}
          </button>
        </div>
        <p id="intro-access-error" class="access-error" role="alert">{{ error }}</p>
        <button type="submit" class="access-submit" :disabled="busy">{{ busy ? '확인 중…' : 'Enter Presentation' }}<span aria-hidden="true">↗</span></button>
      </form>
      <p class="access-caption">PRESENTATION PASSWORD GATE <span>01 — 09</span></p>
    </div>
  </main>
  <button v-else type="button" class="intro-lock" aria-label="프레젠테이션 잠금" data-intro-lock
    @click.stop="lockIntro" @keydown.stop @keyup.stop>
    <svg width="13" height="15" viewBox="0 0 16 18" fill="none" aria-hidden="true"><rect x="2" y="8" width="12" height="9" rx="2" stroke="currentColor"/><path d="M5 8V5a3 3 0 0 1 6 0v3" stroke="currentColor"/></svg>Lock
  </button>
  <p v-if="introUnlocked && error" class="access-storage-note" role="status">{{ error }}</p>
</template>

<style scoped>
.intro-gate { position:fixed; inset:0; z-index:2147483647; overflow:auto; display:grid; place-items:center; padding:32px 20px; box-sizing:border-box; min-height:100dvh; background:#f7f5ef; color:#26343c; font-family:var(--font-sans, 'Noto Sans KR Variable', sans-serif); }
.access-card { width:min(100%, 510px); box-sizing:border-box; padding:38px 40px 28px; background:#fff; border:1px solid #d9d5cb; border-radius:4px; box-shadow:0 20px 65px #26343c0b; animation:access-enter 240ms ease-out; }
.access-mark { display:flex; align-items:center; gap:14px; color:#086f69; margin-bottom:46px; }
.access-mark span { flex:1; height:1px; background:#d9d5cb; }
.access-mark small { color:#536068; font:500 9px/1.5 var(--font-sans); letter-spacing:.13em; }
.access-eyebrow { color:#086f69; font-size:12px; font-weight:700; letter-spacing:.12em; margin:0 0 12px; }
.access-card h1 { font-size:30px; line-height:1.2; font-weight:750; letter-spacing:-.04em; margin:0 0 17px; color:#26343c; }
.access-description { color:#536068; font-size:13px; line-height:1.9; margin:0 0 32px; word-break:keep-all; }
form label { display:block; font-size:12px; font-weight:650; margin-bottom:9px; }
.access-input-row { position:relative; display:flex; border:1px solid #536068; border-radius:3px; background:#fff; }
.access-input-row:focus-within { outline:2px solid #086f69; outline-offset:3px; }
.access-input-row input { width:100%; min-width:0; padding:13px 72px 13px 13px; color:#26343c; background:transparent; border:0; outline:none; font:400 16px/1.5 var(--font-sans); }
.access-visibility { position:absolute; right:4px; top:4px; bottom:4px; padding:0 12px; border:0; background:transparent; color:#086f69; font:600 12px var(--font-sans); cursor:pointer; }
.access-error { min-height:36px; margin:9px 0 10px; font-size:12px; line-height:1.5; color:#993d27; }
.access-submit { width:100%; display:flex; align-items:center; justify-content:space-between; padding:15px 18px; border:1px solid #086f69; border-radius:3px; color:#fff; background:#086f69; font:600 14px/1.5 var(--font-sans); cursor:pointer; }
.access-submit:hover { background:#065b56; }
.access-submit:disabled { opacity:.65; cursor:wait; }
.access-caption { display:flex; justify-content:space-between; gap:12px; margin:32px 0 0; padding-top:18px; border-top:1px solid #d9d5cb; color:#536068; font-size:9px; line-height:1.5; letter-spacing:.07em; }
.intro-lock { position:fixed; right:14px; top:10px; z-index:2147483646; display:flex; align-items:center; gap:6px; padding:7px 11px; border:1px solid #d9d5cb; border-radius:3px; background:#f7f5ef; color:#26343c; font:500 11px/1.5 var(--font-sans); cursor:pointer; }
button:focus-visible { outline:2px solid #086f69; outline-offset:3px; }
.access-storage-note { position:fixed; bottom:10px; left:10px; z-index:2147483646; max-width:90vw; background:#fff; color:#26343c; padding:8px; font:12px var(--font-sans); }
@keyframes access-enter { from { opacity:0; transform:translateY(7px); } }
@media(max-width:540px) { .intro-gate { padding:16px; } .access-card { padding:27px 23px 23px; } .access-mark { margin-bottom:36px; } .access-card h1 { font-size:27px; } }
@media(prefers-reduced-motion:reduce) { .access-card { animation:none; } }
@media print { .intro-lock { display:none; } }
</style>
