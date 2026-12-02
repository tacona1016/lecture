import {readFile,readdir,access} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,sep} from 'node:path'
import {pagesBase} from './pages-base.mjs'

export const repositoryRoot=fileURLToPath(new URL('../',import.meta.url))
export function validateBase(base){
  if(!/^\/(?:[\w.-]+\/)*$/.test(base)||base.split('/').some(s=>s==='.'||s==='..'))throw Error('Base must start and end with / and contain safe path segments')
  return base
}
export function siteBase(value){return validateBase(value??process.env.BASE_PATH??(process.env.GITHUB_REPOSITORY?pagesBase(process.env.GITHUB_REPOSITORY):'/lecture/'))}
export function lectureDirectory(slug){
  if(!/^[a-z][a-z0-9-]*$/.test(slug))throw Error('Invalid lecture slug')
  const path=resolve(repositoryRoot,'lectures',slug)
  if(!path.startsWith(resolve(repositoryRoot,'lectures')+sep))throw Error('Lecture escaped workspace')
  return path
}
export function assertLectureNamespaces(lectures,legacyAliases=[]){
  const reserved=new Set(['assets','licenses','presenter','overview','entry','notes','print',...legacyAliases])
  for(const course of lectures)if(course.slug!=='logic'&&reserved.has(course.slug))throw Error(`Lecture slug collides with portal/legacy namespace: ${course.slug}`)
}
export async function readCatalog(){
  const lectures=JSON.parse(await readFile(resolve(repositoryRoot,'lectures.json'),'utf8'))
  if(!Array.isArray(lectures)||!lectures.length)throw Error('Register at least one lecture')
  const slugs=new Set(),packages=new Set()
  for(const course of lectures){
    lectureDirectory(course.slug)
    if(['assets','licenses'].includes(course.slug)||slugs.has(course.slug)||packages.has(course.package))throw Error('Conflicting lecture slug/package')
    if(!/^@lecture\/[a-z][a-z0-9-]*$/.test(course.package))throw Error('Use a distinct @lecture package name')
    for(const key of ['title','subtitle','description','metadata'])if(typeof course[key]!=='string'||!course[key].trim())throw Error(`Missing lecture ${key}`)
    const pkg=JSON.parse(await readFile(resolve(lectureDirectory(course.slug),'package.json'),'utf8'))
    if(pkg.name!==course.package||!pkg.private)throw Error('Catalog and private workspace package must agree')
    for(const script of ['dev','build','test','check:content','check:build'])if(!pkg.scripts?.[script])throw Error(`Lecture ${course.slug} needs ${script}`)
    slugs.add(course.slug);packages.add(course.package)
  }
  for(const entry of await readdir(resolve(repositoryRoot,'lectures'),{withFileTypes:true})){
    if(!entry.isDirectory())continue
    try{await access(resolve(repositoryRoot,'lectures',entry.name,'package.json'))}catch{continue}
    if(!slugs.has(entry.name))throw Error(`Unregistered lecture workspace: ${entry.name}`)
  }
  assertLectureNamespaces(lectures)
  return lectures
}
