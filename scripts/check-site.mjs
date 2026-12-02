import assert from 'node:assert/strict'
import {access,readFile,readdir,stat} from 'node:fs/promises'
import {resolve,dirname,sep,relative} from 'node:path'
import {parseArgs} from 'node:util'
import {repositoryRoot,readCatalog,siteBase} from './site-config.mjs'
const {values,positionals}=parseArgs({allowPositionals:true,options:{base:{type:'string'}}})
const base=siteBase(values.base??positionals[0]),root=resolve(repositoryRoot,'dist'),catalog=await readCatalog()
const manifest=JSON.parse(await readFile(resolve(root,'site-manifest.json'),'utf8'))
assert.equal(manifest.base,base);assert.deepEqual(manifest.lectures.map(c=>c.slug),catalog.map(c=>c.slug))
await access(resolve(root,'.nojekyll'));await access(resolve(root,'404.html'))
let references=0
async function checkUrl(url,from,scope=base){
  if(url.startsWith('data:')||url.startsWith('#'))return
  const resolved=new URL(url,'https://static.invalid'+base+relative(root,from).replaceAll('\\','/'))
  assert.equal(resolved.origin,'https://static.invalid',`Unexpected external runtime asset ${url}`)
  const path=resolved.pathname
  assert(path.startsWith(scope),`Asset escaped scope ${scope}: ${url}`)
  const target=resolve(root,decodeURIComponent(path.slice(base.length)))
  assert(target===root||target.startsWith(root+sep),`Asset escaped artifact: ${url}`)
  const info=await stat(target).catch(()=>assert.fail(`Missing asset: ${url}`));if(info.isDirectory())await access(resolve(target,'index.html'))
  references++
}
for(const [page,scope] of [['index.html',base],...catalog.map(c=>[`${c.slug}/index.html`,`${base}${c.slug}/`])]){
  const html=await readFile(resolve(root,page),'utf8');assert(!html.includes('{{BASE}}'));assert(!html.includes('{{LECTURE_CARDS}}'))
  for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g))await checkUrl(m[1],resolve(root,page),scope)
}
const files=[]
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=resolve(dir,e.name);if(e.isDirectory())await walk(p);else files.push(p)}}await walk(root)
assert(!files.some(p=>/\.(?:md|vue|ts|py)$|[\\/]\.env|SESSION_HANDOFF|implementation-status/.test(p)),'Private source/documentation in artifact')
for(const f of files){
  if(f.endsWith('.css'))for(const m of (await readFile(f,'utf8')).matchAll(/url\((?:"|')?([^)'"\s]+)(?:"|')?\)/g))await checkUrl(m[1],f,relative(root,f).startsWith('assets')?base:base+relative(root,f).split(sep)[0]+'/')
  if(/\.(?:html|js)$/.test(f))assert(!(await readFile(f,'utf8')).includes('PRESENTER_LOCAL_ONLY'),'Internal notes in public build')
}
for(const f of ['compatibility.js','legacy-routing.js','site-config.js'])await access(resolve(root,'assets',f))
for(const c of catalog){await access(resolve(root,c.slug,'404.html'));assert(files.some(f=>f.startsWith(resolve(root,c.slug,'assets')+sep)&&f.endsWith('.woff2')),`${c.slug}: bundled fonts missing`)}
console.log(`PASS: portal + ${catalog.length} lecture(s), ${references} HTML/CSS references, scoped assets, fonts, root/lecture 404 and .nojekyll at ${base}`)
