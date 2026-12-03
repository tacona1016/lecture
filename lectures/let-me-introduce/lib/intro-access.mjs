// A public, client-side access prompt. This does not protect static resources.
export const SESSION_KEY = 'lecture:intro:unlocked'

export function validateConfig(config) {
  if (!config || !/^[a-f0-9]{64}$/.test(config.salt) || !/^[a-f0-9]{64}$/.test(config.hash))
    throw new Error('Invalid Intro access configuration. Run npm run password:intro.')
  return config
}

export async function passwordHash(password, salt, cryptoApi = globalThis.crypto) {
  if (!cryptoApi?.subtle) throw new Error('Web Crypto requires HTTPS or localhost.')
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await cryptoApi.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

export async function verifyPassword(password, config, cryptoApi) {
  validateConfig(config)
  if (!password) return false
  return await passwordHash(password, config.salt, cryptoApi) === config.hash
}

// Bind tab state to the full configuration. Changing either field invalidates it.
export function sessionVersion(config) {
  validateConfig(config)
  return `${config.salt}:${config.hash}`
}

export function readSession(storage, config) {
  try {
    const value = JSON.parse(storage.getItem(SESSION_KEY))
    const valid = value?.unlocked === true && value.version === sessionVersion(config)
    if (!valid) storage.removeItem(SESSION_KEY)
    return valid
  }
  catch { return false }
}

export function saveSession(storage, config) {
  try {
    storage.setItem(SESSION_KEY, JSON.stringify({ unlocked: true, version: sessionVersion(config) }))
    return true
  }
  catch { return false }
}

export function clearSession(storage) {
  try { storage.removeItem(SESSION_KEY) }
  catch { /* In-memory access still works when browser storage is unavailable. */ }
}
