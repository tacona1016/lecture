import { readonly, ref } from 'vue'
import config from '../config/access-config.json'
import { clearSession, readSession, saveSession, verifyPassword } from './intro-access.mjs'

const unlocked = ref(false)
export const introUnlocked = readonly(unlocked)
function storage() {
  try { return window.sessionStorage }
  catch { return undefined }
}
export function restoreIntroAccess() {
  unlocked.value = readSession(storage(), config)
}
export async function unlockIntro(password: string) {
  if (!await verifyPassword(password, config)) return { accepted: false, remembered: false }
  const remembered = saveSession(storage(), config)
  unlocked.value = true
  return { accepted: true, remembered }
}
export function lockIntro() {
  clearSession(storage())
  unlocked.value = false
}
