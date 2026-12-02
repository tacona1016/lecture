import {readFile} from 'node:fs/promises'
import {resolve,dirname,basename} from 'node:path'
import {createRequire} from 'node:module'
import {spawn} from 'node:child_process'
import {parseArgs} from 'node:util'
import {lectureDirectory,siteBase,validateBase} from './site-config.mjs'
const cwd=resolve('.'),slug=basename(cwd)
if(cwd!==lectureDirectory(slug))throw Error('Run this builder inside a lecture workspace')
const {values}=parseArgs({options:{base:{type:'string'},'without-notes':{type:'boolean',default:true}}})
if(!values['without-notes'])throw Error('Public lecture builds must omit notes')
const base=validateBase(values.base??`${siteBase()}${slug}/`)
const require=createRequire(resolve(cwd,'package.json')),packageFile=require.resolve('@slidev/cli/package.json'),pkg=JSON.parse(await readFile(packageFile,'utf8'))
const bin=resolve(dirname(packageFile),typeof pkg.bin==='string'?pkg.bin:pkg.bin.slidev)
const child=spawn(process.execPath,[bin,'build','--without-notes','--base',base],{cwd,stdio:'inherit'})
child.on('error',e=>{console.error(e);process.exitCode=1});child.on('exit',code=>{process.exitCode=code??1})
