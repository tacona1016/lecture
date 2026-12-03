import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import { validateConfig } from './lib/intro-access.mjs'

// E2E fixtures use a different hash and output directory. Normal builds always
// read config/access-config.json; never copy the test bundle into the Pages dist.
export default defineConfig(() => {
  const fixture = process.env.INTRO_ACCESS_TEST_CONFIG
  if (!fixture) return {}
  validateConfig(JSON.parse(readFileSync(fixture, 'utf8')))
  return {
    resolve: { alias: [{
      find: fileURLToPath(new URL('./config/access-config.json', import.meta.url)),
      replacement: resolve(fixture),
    }, {
      find: '../config/access-config.json', replacement: resolve(fixture),
    }] },
  }
})
