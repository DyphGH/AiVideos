// node render.js <saída-dir> — gera os fundos 3D da milozero (PNG 1080x1920)
const http=require('http'),fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const T=path.join(__dirname,'../../hit0ms/aprox/node_modules');
const out=path.resolve(process.argv[2]||'.');const port=8800+Math.floor(Math.random()*90);
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const p=u.startsWith('/three/')?path.join(T,u):path.join(__dirname,u);
 fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':p.endsWith('.js')?'text/javascript':'text/html'});r.end(d);});}).listen(port);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto(`http://localhost:${port}/scenes.html`);await p.waitForFunction('window.ready===true');
 for(const [n,a,f] of [['street',true,'street-night'],['street',false,'street-day'],['hallway',0,'hallway'],['cafe',0,'cafe']]){
  await p.evaluate(([n,a])=>renderScene(n,a),[n,a]);await p.screenshot({path:path.join(out,f+'.png')});
  if(n==='cafe')fs.writeFileSync(path.join(out,'cafe-rect.json'),JSON.stringify(await p.evaluate(()=>doorRect())));console.log(f);}
 await b.close();srv.close();})();
