import assert from 'node:assert/strict'
import {access,readFile,readdir} from 'node:fs/promises'
import {resolve,sep,basename} from 'node:path'
import {siteBase,validateBase} from './site-config.mjs'

// Reusable independent artifact check; run in the selected lecture workspace.
const base=validateBase(process.argv[2]??`${siteBase()}${basename(process.cwd())}/`)
const root=resolve('dist'),html=await readFile(resolve(root,'index.html'),'utf8')
const references=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1])
assert(references.length>0,'Expected generated asset references')
for(const url of references){
  assert(!/^(?:https?:)?\/\//.test(url),`Unexpected external asset: ${url}`)
  if(url.startsWith('data:')||url.startsWith('#'))continue
  assert(url.startsWith(base),`Asset outside course base ${base}: ${url}`)
  const file=resolve(root,decodeURIComponent(url.slice(base.length).split(/[?#]/)[0]))
  assert(file.startsWith(root+sep),`Asset escaped course output: ${url}`)
  await access(file)
}
await access(resolve(root,'404.html'))
const assets=await readdir(resolve(root,'assets'))
assert(assets.some(file=>file.endsWith('.woff2')),'Expected locally bundled font files')
await access(resolve(root,'licenses/noto-sans-kr-OFL.txt'))
console.log(`PASS: independent lecture artifact · ${references.length} references · local fonts/license · ${base}`)
