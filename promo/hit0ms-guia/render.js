// node render.js test f1 f2 ...  |  node render.js video  (precisa de playwright; usa o Chrome do sistema)
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const {chromium}=require('playwright');const dir=__dirname,mode=process.argv[2];const port=8800+Math.floor(Math.random()*90);
const mime={'.html':'text/html','.jpg':'image/jpeg','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const p=path.join(dir,decodeURIComponent(q.url.split('?')[0]));fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(port);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://localhost:${port}/promo.html`);await p.waitForFunction('window.ready===true',null,{timeout:60000});
 const T=await p.evaluate('window.TOTAL');
 if(mode==='test'){fs.mkdirSync(dir+'/test',{recursive:true});for(const f of process.argv.slice(3).map(Number)){await p.evaluate(f=>renderAt(f),f);await p.screenshot({path:`${dir}/test/f${f}.jpg`,type:'jpeg',quality:85})}}
 else if(mode==='cover'){await p.evaluate('renderCover()');await p.screenshot({path:dir+'/cover.jpg',type:'jpeg',quality:92})}
 else{const tmp=dir+'/video_tmp.part.mp4';const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-f','mp4',tmp],{stdio:['pipe','inherit','inherit']});
  for(let f=0;f<T;f++){await p.evaluate(f=>renderAt(f),f);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code===0)fs.renameSync(tmp,dir+'/video_tmp.mp4');console.log('ffmpeg',code)}
 await b.close();srv.close()})();
