import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
import {parseArgs} from 'node:util'
import {pathToFileURL} from 'node:url'
import {siteBase,validateBase} from './site-config.mjs'

const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.woff':'font/woff','.woff2':'font/woff2','.json':'application/json','.ico':'image/x-icon','.txt':'text/plain; charset=utf-8'}
// Strict files + root 404 body/status, rather than a development SPA rewrite.
// This reproduces the relevant GitHub Pages fallback behavior locally.
export async function createStaticServer({root:directory,base}){
  const root=resolve(directory);validateBase(base);await stat(resolve(root,'index.html'))
  return createServer(async(req,res)=>{
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405).end();return}
    try{
      const raw=new URL(req.url,'http://localhost'),pathname=decodeURIComponent(raw.pathname)
      if(base!=='/'&&pathname===base.slice(0,-1)){res.writeHead(308,{Location:base+raw.search+raw.hash}).end();return}
      if(!pathname.startsWith(base)){res.writeHead(404).end('Outside base path');return}
      let target=resolve(root,pathname.slice(base.length)||'index.html')
      if(!target.startsWith(root+sep)&&target!==root){res.writeHead(403).end();return}
      let status=200
      try{
        const s=await stat(target)
        if(s.isDirectory()){
          if(!pathname.endsWith('/')){res.writeHead(308,{Location:raw.pathname+'/'+raw.search}).end();return}
          target=resolve(target,'index.html');await stat(target)
        }
      }catch{target=resolve(root,'404.html');status=404}
      const body=await readFile(target);res.writeHead(status,{'Content-Type':types[extname(target)]||'application/octet-stream','Cache-Control':'no-store'})
      res.end(req.method==='HEAD'?undefined:body)
    }catch{res.writeHead(400).end('Bad request')}
  })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const {values}=parseArgs({options:{base:{type:'string'},port:{type:'string',default:'4173'},root:{type:'string',default:'dist'}}})
  const base=siteBase(values.base),server=await createStaticServer({root:values.root,base})
  server.listen(Number(values.port),'127.0.0.1',()=>console.log(`Static preview: http://127.0.0.1:${values.port}${base} (missing paths return root 404)`))
}
