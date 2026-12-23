// usage: node shot11.js listNN.json OUTDIR   (fb9.html: diff / budget / onego / math / shadow; fontes ao lado, ver .gitignore)
// No modo diff confirma por píxeis que as zonas diferentes entre as 2 cenas = nº de diferenças.
const {chromium}=require('playwright');const path=require('path');const L=require(path.resolve(process.argv[2]));const OUT=process.argv[3]||'.';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});p.on('pageerror',e=>console.log('ERRO',e.message));
for(const it of L)for(const answer of ['budget','onego','pick','vs','stroop','prompt','rate'].includes(it.mode)?[false]:[false,true]){await p.goto('about:blank');await p.goto('file://'+__dirname+'/fb10.html#'+encodeURIComponent(JSON.stringify({...it,answer})));await p.waitForFunction('window.done');
 const ck=await p.evaluate(()=>window.check);
 if(it.mode==='diff'&&!answer)ck.zones=await p.evaluate(k=>{const x=document.getElementById('cv').getContext('2d'),A=x.getImageData(60,k.Y[0],k.w,k.h).data,B=x.getImageData(60,k.Y[1],k.w,k.h).data,G=12,W=Math.ceil(k.w/G),H=Math.ceil(k.h/G),m=new Uint16Array(W*H);
  for(let y=0;y<k.h;y++)for(let i=0;i<k.w;i++){const q=(y*k.w+i)*4;const e=26;if((i<e||i>=k.w-e)&&(y<e||y>=k.h-e))continue;if(Math.abs(A[q]-B[q])+Math.abs(A[q+1]-B[q+1])+Math.abs(A[q+2]-B[q+2])>40)m[(y/G|0)*W+(i/G|0)]++;}
  for(let i=0;i<m.length;i++)m[i]=m[i]>=8?1:0; // ignora ruído de contorno
  const z=[];for(let s=0;s<W*H;s++)if(m[s]){const st=[s];m[s]=0;let n=0,sx=0,sy=0;while(st.length){const u=st.pop();n++;const cx=u%W,cy=u/W|0;sx+=cx;sy+=cy;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const X=cx+dx,Y=cy+dy;if(X>=0&&Y>=0&&X<W&&Y<H&&m[Y*W+X]){m[Y*W+X]=0;st.push(Y*W+X);}}}z.push([Math.round(sx/n*G),Math.round(sy/n*G),n]);}return z;},ck);
 console.log(it.n,answer?'resposta':'',JSON.stringify(ck),ck.zones?'zonas='+ck.zones.length:'');
 await p.screenshot({path:`${OUT}/fb-hit0ms-${it.n}${answer?'-resposta':''}.jpg`,type:'jpeg',quality:92});}
await b.close();})();
