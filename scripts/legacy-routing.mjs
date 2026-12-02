// Shared by build-time tests and the tiny portal/404 browser module.
// Only actual Logic routes are redirected; future courses and unknown paths stay put.
export function legacyDestination(location,config){
  const {base,logic}=config
  if(!logic||!location.pathname.startsWith(base))return null
  let relative=location.pathname.slice(base.length),query=location.search||''
  if(relative===''&&location.hash?.startsWith('#/')){
    const [path,search='']=location.hash.slice(2).split('?');relative=path;query=search?'?'+search:query
  }else if(relative.startsWith('logic/'))relative=relative.slice('logic/'.length)
  else if(relative==='logic')return null
  relative=relative.replace(/\/$/,'')
  if(!relative)return null
  // No percent-encoded slashes, traversal, remote targets or arbitrary course routes.
  if(!/^[a-zA-Z0-9-]+(?:\/[a-zA-Z0-9-]+)?$/.test(relative))return null
  const valid=token=>logic.aliases.includes(token)||(/^[1-9]\d*$/.test(token)&&Number(token)<=logic.total)
  const parts=relative.split('/')
  const supported=parts.length===1?(valid(parts[0])||['presenter','overview','entry','notes','print'].includes(parts[0])):(parts[0]==='presenter'&&(valid(parts[1])||parts[1]==='print'))
  if(!supported)return null
  // Already-canonical hash URLs are served at logic/ and never reach this branch.
  return `${base}logic/#/${relative}${query}`
}
