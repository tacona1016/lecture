import { randomBytes } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { passwordHash } from '../lib/intro-access.mjs'

const defaultFile = fileURLToPath(new URL('../config/access-config.json', import.meta.url))
export async function createAccessConfig(password) {
  if (!password) throw new Error('비밀번호는 비어 있을 수 없습니다.')
  const salt = randomBytes(32).toString('hex')
  return { salt, hash: await passwordHash(password, salt) }
}

// Raw TTY input keeps the password out of terminal echo and shell history.
async function hiddenInput(prompt) {
  if (!process.stdin.isTTY || !process.stdout.isTTY)
    throw new Error('대화형 터미널에서 실행하거나 --generate를 사용해 주세요.')
  process.stdout.write(prompt)
  process.stdin.setRawMode(true)
  process.stdin.resume()
  process.stdin.setEncoding('utf8')
  return new Promise((accept, reject) => {
    let value = ''
    function done(error) {
      process.stdin.off('data', onData)
      process.stdin.setRawMode(false)
      process.stdin.pause()
      process.stdout.write('\n')
      if (error) reject(error)
      else accept(value)
    }
    function onData(chunk) {
      for (const char of chunk) {
        if (char === '\u0003') return done(new Error('취소했습니다. 설정을 변경하지 않았습니다.'))
        if (char === '\r' || char === '\n') return done()
        if (char === '\u007f' || char === '\b') value = Array.from(value).slice(0, -1).join('')
        else if (char >= ' ') value += char
      }
    }
    process.stdin.on('data', onData)
  })
}

export async function main() {
  const { values } = parseArgs({ options: { generate: { type: 'boolean' }, output: { type: 'string' } } })
  let password
  if (values.generate) password = randomBytes(24).toString('base64url')
  else {
    password = await hiddenInput('새 비밀번호 (빈 입력: 안전한 임의 생성): ')
    if (!password) password = randomBytes(24).toString('base64url')
    else {
      if (Array.from(password).length < 12) {
        console.warn('경고: 12자 미만입니다. 더 긴 비밀번호를 사용해 주세요. 설정은 변경하지 않았습니다.')
        process.exitCode = 1
        return
      }
      if (password !== await hiddenInput('비밀번호 확인: ')) throw new Error('비밀번호가 일치하지 않습니다. 설정은 변경하지 않았습니다.')
      await save(password, values.output)
      return
    }
  }
  console.log(`임의 비밀번호 (이 터미널에서 한 번만 표시): ${password}`)
  await save(password, values.output)
}
async function save(password, output) {
  const file = output ? resolve(output) : defaultFile
  const config = await createAccessConfig(password)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, JSON.stringify(config, null, 2) + '\n', { mode: 0o600 })
  console.log(`Salt와 SHA-256 해시만 저장했습니다: ${file}`)
  console.log('변경 후 npm run build로 재빌드해야 합니다. 새 설정에서는 이전 탭 상태가 무효화됩니다.')
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  main().catch(error => { console.error(error.message); process.exitCode = 1 })
