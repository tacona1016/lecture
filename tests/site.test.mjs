import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,writeFile,mkdir,rm} from 'node:fs/promises'
import {resolve,sep} from 'node:path'
import {legacyDestination} from '../scripts/legacy-routing.mjs'
import {siteBase,validateBase,readCatalog,assertLectureNamespaces} from '../scripts/site-config.mjs'
import {createStaticServer} from '../scripts/preview.mjs'

const config={base:'/lecture/',logic:{total:93,aliases:['toc','ch05','lab-timing','quiz-ch09','op-sram-read']}}
const target=(path,configOverride=config)=>{const url=new URL(path,'https://example.test');return legacyDestination(url,configOverride)}
test('legacy slide numbers/aliases preserve reveal state and enter hash routing once',()=>{
  for(const name of ['1','25','93',...config.logic.aliases]){
    const expected=`/lecture/logic/#/${name}?clicks=2`
    assert.equal(target(`/lecture/${name}?clicks=2`),expected)
    assert.equal(target(`/lecture/logic/${name}?clicks=2`),expected)
    assert.equal(target(`/lecture/#/${name}?clicks=2`),expected)
    assert.equal(target(expected),null,'No redirect loop on canonical destination')
  }
  assert.equal(target('/lecture/presenter/ch05?clicks=3'),'/lecture/logic/#/presenter/ch05?clicks=3')
  for(const mode of ['presenter','overview','entry','notes','print','presenter/print'])assert.equal(target('/lecture/'+mode),'/lecture/logic/#/'+mode)
})
test('portal, future courses, unknown routes and unsafe paths never redirect to Logic',()=>{
  for(const p of ['/lecture/','/lecture/#lectures','/lecture/logic/','/lecture/logic/#/ch05','/lecture/sram/','/lecture/device/ch05','/lecture/94','/lecture/0','/lecture/ch13','/lecture/unknown','/lecture/ch05/extra','/other/ch05','/lecture/%2Fch05','/lecture/https://evil.test','/lecture/%2e%2e/secrets','/lecture/assets/app.js'])assert.equal(target(p),null,p)
})
test('site prefixes support project, user-site and nested hosting',()=>{
  assert.equal(siteBase('/'),'/');assert.equal(siteBase('/lecture/'),'/lecture/')
  assert.equal(target('/ch05',{...config,base:'/'}),'/logic/#/ch05')
  assert.equal(target('/teaching/site/ch05',{...config,base:'/teaching/site/'}),'/teaching/site/logic/#/ch05')
  for(const base of ['lecture/','/lecture','/../','//','/x y/'])assert.throws(()=>validateBase(base))
})
test('registered lectures have independent private workspace scripts',async()=>{
  const catalog=await readCatalog();assert(catalog.length>0);assert(catalog.some(c=>c.slug==='logic'&&c.package==='@lecture/logic'))
})
test('new lecture namespaces cannot occupy old Logic aliases or portal assets',()=>{
  assert.doesNotThrow(()=>assertLectureNamespaces([{slug:'logic'},{slug:'sram'},{slug:'device'},{slug:'architecture'}],config.logic.aliases))
  for(const slug of ['toc','ch05','lab-timing','presenter','assets','licenses'])assert.throws(()=>assertLectureNamespaces([{slug:'logic'},{slug}],config.logic.aliases),/collides/)
})
test('preview serves strict static paths and actual 404 status instead of SPA rewrites',async()=>{
  const parent=resolve('output');await mkdir(parent,{recursive:true});const root=await mkdtemp(resolve(parent,'site-test-'))
  assert(root.startsWith(parent+sep))
  const server=await createFixture(root)
  try{
    await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const base=`http://127.0.0.1:${server.address().port}`
    assert.equal(await(await fetch(base+'/lecture/')).text(),'portal')
    assert.equal(await(await fetch(base+'/lecture/logic/')).text(),'lecture')
    const missing=await fetch(base+'/lecture/ch05');assert.equal(missing.status,404);assert.equal(await missing.text(),'fallback')
    assert.equal((await fetch(base+'/lecture/assets/missing.js')).status,404)
    assert.equal((await fetch(base+'/lecture',{redirect:'manual'})).status,308)
    assert.equal((await fetch(base+'/elsewhere/')).status,404)
    assert.equal((await fetch(base+'/lecture/',{method:'POST'})).status,405)
    assert.equal((await fetch(base+'/lecture/',{method:'HEAD'})).status,200)
    assert.notEqual((await fetch(base+'/lecture/%2e%2e%2fpackage.json')).status,200)
  }finally{
    await new Promise(ok=>server.close(ok));server.closeAllConnections()
    if(!root.startsWith(parent+sep))throw Error('Unsafe test cleanup');await rm(root,{recursive:true,force:true})
  }
})
async function createFixture(root){await mkdir(resolve(root,'logic'));await writeFile(resolve(root,'index.html'),'portal');await writeFile(resolve(root,'404.html'),'fallback');await writeFile(resolve(root,'logic/index.html'),'lecture');return createStaticServer({root,base:'/lecture/'})}
