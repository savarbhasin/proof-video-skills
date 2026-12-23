import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {resolve,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const [id='1',frames='1',width='540']=process.argv.slice(2).map(Number)
if(![id,frames,width].every(n=>Number.isInteger(+n)&&n>0)||width%18)throw Error('shot frameCount width (multiple of 18)')
const out='shot-'+id+'-'+width
await mkdir(out,{recursive:true})
const server=createServer(async(req,res)=>{
 try{
 const file=resolve('.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname))
 if(!file.startsWith(process.cwd()+sep)||!/(\.js|\.html)$/.test(file))throw Error()
 const data=await readFile(file)
 res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':'text/html');res.end(data)
 }catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
let browser
try{
 browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',args:['--enable-gpu']})
 const p=await browser.newPage()
 let error
 p.on('pageerror',e=>{error=e;console.error(e)})
 p.on('console',m=>{if(m.type()==='error'){console.error(m.text());error=Error(m.text())}})
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html?'+id+'&width='+width)
 await p.waitForFunction(()=>window.ready)
 for(let i=0;i<frames;i++){
 const data=await p.evaluate(t=>window.capture(t),i/30)
 if(error)throw error
 await writeFile(out+'/'+String(i).padStart(6,'0')+'.jpg',Buffer.from(data,'base64'))
 }
}finally{await browser?.close();server.close()}
