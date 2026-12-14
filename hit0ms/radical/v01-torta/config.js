// Hit0Ms RADICAL #01 (CHALLENGE #68, 14/12/2026) — TORTA NA CARA. Pause before the pie hits!
// 4 clipes gerados no Higgsfield (grok_video_v15_lite, 9:16, 720p, pessoas inventadas), frames extraídos para clips/<id>/NNN.jpg
// (1080x1920, 24 fps, NNN a começar em 000). Por nível: a0 = 1.º frame usado, k = frame do toque (último frame antes de a torta
// deformar/esguichar, escolhido vendo os frames), x/y = onde pôr o autocolante da palavra, s/dy = zoom e deslocação vertical.
// approach: u 0→1 percorre a0..k (frames fracionários com mistura), contact: frame k + autocolante, after: continua o clipe
// em câmara lenta, rewind: volta atrás, next: flash e entra o clipe seguinte.
export default (K)=>{const {c,W,H}=K;
const attempts=[
  {word:'GOTCHA',clip:'c1',a0:0,k:18,n:97,x:540,y:1060,s:1.0,dy:0},
  {word:'CREAM', clip:'c6',a0:0,k:21,n:97,x:540,y:1060,s:1.0,dy:0},
  {word:'MESSY', clip:'c3',a0:4,k:21,n:97,x:520,y:760,s:1.0,dy:0},
  {word:'BOSS',  clip:'c4',a0:0,k:12,n:97,x:540,y:1060,s:1.0,dy:0}];
const cache={};
function img(clip,i){const key=clip+'/'+i;if(!cache[key])cache[key]=new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=`/clips/${clip}/${String(i).padStart(3,'0')}.jpg`;});return cache[key];}
async function frame(A,f,alpha=1){f=Math.max(0,Math.min(A.n-1,f));const i0=Math.floor(f),fr=f-i0;const a=await img(A.clip,i0);const b=fr>0.02?await img(A.clip,Math.min(A.n-1,i0+1)):null;
  c.save();c.translate(W/2,H/2+A.dy);c.scale(A.s,A.s);c.translate(-W/2,-H/2);c.globalAlpha=alpha;if(a)c.drawImage(a,0,0,W,H);if(b){c.globalAlpha=alpha*fr;c.drawImage(b,0,0,W,H);}c.restore();}
function vignette(){const g=c.createRadialGradient(W/2,H*0.5,H*0.3,W/2,H*0.5,H*0.8);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.fillStyle=g;c.fillRect(0,0,W,H);
  const t=c.createLinearGradient(0,0,0,440);t.addColorStop(0,'rgba(0,0,0,0.6)');t.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=t;c.fillRect(0,0,W,440);
  const bt=c.createLinearGradient(0,1250,0,H);bt.addColorStop(0,'rgba(0,0,0,0)');bt.addColorStop(1,'rgba(0,0,0,0.7)');c.fillStyle=bt;c.fillRect(0,1250,W,H-1250);}
function sticker(A){c.save();c.translate(A.x,A.y);c.rotate(-0.06);c.font='400 130px Anton';const w=Math.max(380,c.measureText(A.word).width+90);
  c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=24;c.fillStyle='#ffd43b';c.beginPath();c.roundRect(-w/2,-110,w,220,26);c.fill();c.shadowBlur=0;
  c.lineWidth=8;c.strokeStyle='#111';c.stroke();c.fillStyle='#111';c.textAlign='center';c.textBaseline='middle';c.fillText(A.word,0,-18);
  c.font='700 40px Mono';c.fillStyle='#d6141f';c.fillText('★ 0 ms ★',0,70);c.restore();}
let handleOn=true;
async function draw(st){if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;};}
  const A=attempts[st.i];const fps=24;
  c.fillStyle='#000';c.fillRect(0,0,W,H);
  if(st.phase==='approach')await frame(A,A.a0+st.u*(A.k-A.a0));
  else if(st.phase==='contact')await frame(A,A.k);
  else if(st.phase==='after')await frame(A,A.k+1+st.t*fps*0.75);
  else if(st.phase==='rewind'){const end=A.k+1+0.9*fps*0.75;await frame(A,A.a0+st.u*(end-A.a0));}
  else{await frame(A,A.a0);c.fillStyle=`rgba(255,255,255,${(1-st.w)*0.7})`;c.fillRect(0,0,W,H);}
  vignette();
  if(st.phase==='contact'&&handleOn)sticker(A);
  if(st.phase==='after'&&st.k<=2){c.fillStyle=`rgba(255,255,255,${0.25*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #68',series:'RADICAL · PIE DAY 🥧',tension:true,h2:'BEFORE THE PIE HITS 🥧',ask:'WHO DESERVED THE PIE? 1–4 🥧<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
