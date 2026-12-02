import {cp,mkdir,readFile,writeFile,rm,readdir} from 'node:fs/promises'
import {resolve,sep,basename} from 'node:path'
import {spawn} from 'node:child_process'
import {parseArgs} from 'node:util'
import {repositoryRoot,readCatalog,lectureDirectory,siteBase,assertLectureNamespaces} from './site-config.mjs'

const {values}=parseArgs({options:{base:{type:'string'}}})
const base=siteBase(values.base),catalog=await readCatalog(),out=resolve(repositoryRoot,'dist')
// Delete only the verified, disposable integrated artifact directory.
if(!out.startsWith(resolve(repositoryRoot)+sep)||basename(out)!=='dist')throw Error('Unsafe output directory')
const npmCli=process.env.npm_execpath
if(!npmCli)throw Error('Run with npm run build so workspace npm is available')
async function workspace(course,script,args=[]){
  await new Promise((ok,fail)=>{const p=spawn(process.execPath,[npmCli,'run',script,'--workspace',course.package,...(args.length?['--',...args]:[])],{cwd:repositoryRoot,stdio:'inherit'});p.on('error',fail);p.on('exit',code=>code===0?ok():fail(Error(`${course.slug} ${script} failed (${code})`)))})
}
await rm(out,{recursive:true,force:true});await mkdir(resolve(out,'assets'),{recursive:true})
let logic=null;const built=[]
for(const course of catalog){
  const dir=lectureDirectory(course.slug),pkg=JSON.parse(await readFile(resolve(dir,'package.json'),'utf8'))
  if(!pkg.scripts.build.includes('--without-notes'))throw Error(`${course.slug}: public builds must exclude notes`)
  await workspace(course,'check:content')
  await workspace(course,'build',['--base',`${base}${course.slug}/`])
  await workspace(course,'check:build',[`${base}${course.slug}/`])
  const report=JSON.parse(await readFile(resolve(dir,'output/content-report.json'),'utf8'))
  await cp(resolve(dir,'dist'),resolve(out,course.slug),{recursive:true})
  built.push({slug:course.slug,base:`${base}${course.slug}/`,slides:report.total})
  if(course.slug==='logic')logic={total:report.total,aliases:report.aliases}
}
assertLectureNamespaces(catalog,logic?.aliases??[])
await cp(resolve(repositoryRoot,'portal/assets'),resolve(out,'assets'),{recursive:true})
await cp(resolve(repositoryRoot,'scripts/legacy-routing.mjs'),resolve(out,'assets/legacy-routing.js'))
await writeFile(resolve(out,'assets/site-config.js'),`export const config=${JSON.stringify({base,logic})};\n`)
const font=resolve(repositoryRoot,'vendor/fontsource-variable-noto-sans-kr')
await mkdir(resolve(out,'assets/fonts/files'),{recursive:true})
await cp(resolve(font,'index.css'),resolve(out,'assets/fonts/noto-sans-kr.css'))
for(const file of await readdir(resolve(font,'files'))){if(!file.endsWith('.woff2'))throw Error('Unexpected font asset');await cp(resolve(font,'files',file),resolve(out,'assets/fonts/files',file))}
await mkdir(resolve(out,'licenses'),{recursive:true});await cp(resolve(font,'LICENSE'),resolve(out,'licenses/noto-sans-kr-OFL.txt'))
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const cards=catalog.map((c,i)=>`<article class="lecture-card"><p class="course-label">LECTURE ${String(i+1).padStart(2,'0')}</p><h3>${esc(c.title)}</h3><p class="subtitle">${esc(c.subtitle)}</p><p class="description">${esc(c.description)}</p><p class="metadata">${esc(c.metadata)}</p><a class="start-link" href="${base}${c.slug}/" aria-label="${esc(c.title)} 강의 시작">강의 시작 →</a></article>`).join('\n')
for(const page of ['index.html','404.html']){
  const html=(await readFile(resolve(repositoryRoot,'portal',page),'utf8')).replaceAll('{{BASE}}',base).replace('{{LECTURE_CARDS}}',cards)
  await writeFile(resolve(out,page),html)
  if(page==='404.html')for(const c of catalog)await writeFile(resolve(out,c.slug,page),html)
}
await writeFile(resolve(out,'.nojekyll'),'')
await writeFile(resolve(out,'site-manifest.json'),JSON.stringify({base,lectures:built},null,2))
console.log(`Integrated ${built.length} lecture(s) at ${base}: ${built.map(c=>c.slug).join(', ')}`)
