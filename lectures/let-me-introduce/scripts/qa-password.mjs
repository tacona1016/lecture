// Browser QA uses only disposable configs/builds under ignored output/. It never
// rewrites the deployment hash. Requires the installed Playwright CLI + Chrome.
import { randomBytes } from 'node:crypto'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile, execFileSync } from 'node:child_process'
import { promisify } from 'node:util'
import { createAccessConfig } from './set-password.mjs'
import { createStaticServer } from '../../../scripts/preview.mjs'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const course = resolve(root, 'lectures/let-me-introduce')
const out = resolve(root, 'output/intro-gate')
await mkdir(out, { recursive: true })
const execute = promisify(execFile)
const cliCommand = process.platform === 'win32'
  ? execFileSync('where.exe', ['playwright-cli.cmd'], { encoding: 'utf8' }).trim().split(/\r?\n/)[0]
  : execFileSync('which', ['playwright-cli'], { encoding: 'utf8' }).trim()
const cli = resolve(dirname(cliCommand), 'node_modules/@playwright/cli/playwright-cli.js')
const slidev = resolve(root, 'node_modules/@slidev/cli/bin/slidev.mjs')
const password = process.env.INTRO_E2E_PASSWORD || randomBytes(24).toString('base64url')
const replacement = process.env.INTRO_E2E_REPLACEMENT || randomBytes(24).toString('base64url')
if (password === replacement) throw new Error('Rotation needs two different passwords')
const servers = []
const configs = []
const transient = resolve(out, 'runtime-browser.cjs')
const session = `intro-password-qa`
async function browser(args) {
  return execute(process.execPath, [cli, `-s=${session}`, '--raw', ...args], { cwd: root, maxBuffer: 8e6 })
}
try {
  for (const [index, secret] of [password, replacement].entries()) {
    const config = await createAccessConfig(secret)
    configs.push(config)
    const file = resolve(out, `fixture-${index}.json`)
    await writeFile(file, JSON.stringify(config))
    const result = await execute(process.execPath, [slidev, 'build', '--without-notes', '--base', '/lecture/let-me-introduce/', '--out', resolve(out, `site-${index}`)], {
      cwd: course, env: { ...process.env, INTRO_ACCESS_TEST_CONFIG: file }, maxBuffer: 8e6,
    })
    await writeFile(resolve(out, `fixture-${index}-build.log`), result.stdout + result.stderr)
    const server = await createStaticServer({ root: resolve(out, `site-${index}`), base: '/lecture/let-me-introduce/' })
    await new Promise((ok, fail) => {
      server.once('error', fail)
      server.listen(4201 + index, '127.0.0.1', ok)
    })
    servers.push(server)
  }
  const source = await readFile(resolve(course, 'tests/password-browser.cjs'), 'utf8')
  await writeFile(transient, source.replace('__QA_OPTIONS__', JSON.stringify({ password, replacement, configs, out: 'output/playwright/intro-password', integrated: process.env.INTRO_QA_INTEGRATED === '1' })))
  await mkdir(resolve(root, 'output/playwright/intro-password'), { recursive: true })
  await browser(['open', 'http://127.0.0.1:4201/lecture/let-me-introduce/'])
  const result = await browser(['run-code', `--filename=${transient}`])
  // CLI may echo executed source; keep secrets out of saved logs and stdout.
  let report = result.stdout
  for (const secret of [password, replacement]) report = report.replaceAll(secret, '[runtime password]')
  await writeFile(resolve(out, 'browser-report.txt'), report)
  console.log(report)
  if (JSON.parse(report).passed !== true) throw new Error('Browser QA did not pass; see output/intro-gate/browser-report.txt')
}
finally {
  await rm(transient, { force: true })
  await browser(['close']).catch(() => {})
  for (const server of servers) await new Promise(ok => server.close(ok))
}
