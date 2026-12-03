import assert from 'node:assert/strict'
import { test } from 'node:test'
import { randomBytes, createHash } from 'node:crypto'
import { createAccessConfig } from '../scripts/set-password.mjs'
import { SESSION_KEY, passwordHash, verifyPassword, readSession, saveSession, clearSession } from '../lib/intro-access.mjs'

function memoryStorage() {
  const data = new Map()
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), removeItem: key => data.delete(key) }
}
test('Web Crypto SHA-256 matches Node; empty and incorrect passwords fail', async () => {
  const password = randomBytes(24).toString('base64url')
  const config = await createAccessConfig(password)
  assert.deepEqual(Object.keys(config), ['salt', 'hash'])
  assert.equal(await passwordHash(password, config.salt), createHash('sha256').update(`${config.salt}:${password}`).digest('hex'))
  assert.equal(await verifyPassword(password, config), true)
  assert.equal(await verifyPassword('', config), false)
  assert.equal(await verifyPassword(randomBytes(24).toString('hex'), config), false)
  const rotated = await createAccessConfig(randomBytes(24).toString('base64url'))
  assert.equal(await verifyPassword(password, rotated), false)
  await assert.rejects(() => verifyPassword(password, { salt: '', hash: '' }))
})
test('tab state survives reads, expires on rotation and can be locked', async () => {
  const config = await createAccessConfig(randomBytes(24).toString('hex'))
  const storage = memoryStorage()
  assert.equal(readSession(storage, config), false)
  assert.equal(saveSession(storage, config), true)
  assert.equal(readSession(storage, config), true)
  assert.equal(readSession(memoryStorage(), config), false)
  const changed = await createAccessConfig(randomBytes(24).toString('hex'))
  assert.equal(readSession(storage, changed), false)
  assert.equal(storage.getItem(SESSION_KEY), null)
  saveSession(storage, config)
  clearSession(storage)
  assert.equal(readSession(storage, config), false)
  for (const value of ['{', 'null', '{}', '{"unlocked":true,"version":"old"}']) {
    storage.setItem(SESSION_KEY, value)
    assert.equal(readSession(storage, config), false)
  }
  assert.equal(readSession(undefined, config), false)
  assert.equal(saveSession(undefined, config), false)
  clearSession(undefined)
})
