// Video #43 — CHRISTMAS DINNER: four realistic Christmas dinner dishes slide off the table and smash
// Secret words climb from the main course to the legend dessert: GRAVY -> HONEY -> SPICE -> MAGIC
//  1 ROAST TURKEY — glossy golden-brown bird on a silver platter, drumsticks with paper frills, rosemary, orange slices,
//    cranberries, steam -> drumsticks fly, body splits, white-meat chunks, platter shards, gravy puddle + drops        word GRAVY
//  2 HONEY-GLAZED HAM — diamond scoring + cloves, pineapple rings with cherries, pink cut face, bone with frill, glaze drips
//    -> half ham, bone, pink slices, pineapple rings, cloves, platter shards, amber glaze puddle                        word HONEY
//  3 PUMPKIN PIE — crimped golden crust, pastry leaves, whipped-cream swirl with cinnamon -> pie wedges, crust bits,
//    cream blobs, orange filling splat, plate shards                                                                   word SPICE
//  4 LEGEND: YULE LOG CAKE — chocolate bark log, cream-spiral cut end + branch stub, powdered-sugar snow, meringue mushrooms,
//    holly + berries, gold plate, golden glow + sparkles -> log chunks, spiral slices, mushrooms, gold shards, sparkle shower word MAGIC
// Same UI/room/music timing as v39 (#41 Christmas treats, the best of the week): "ONLY 1% CAN DO IT" pill, catch card "DINNER SAVED!",
// green wall with Christmas lights on the beat, snow window; table now has a red tablecloth, 2 candles, gravy boat, cranberry bowl.
// Helpers copied from v39. Loop-seamless (240 frames, timeline = v39 timing).
// make sure the canvas fonts are loaded before the engine paints the static background (brand text)
await Promise.all(['400 80px Anton','800 27px Inter','700 30px Mono'].map(f=>document.fonts.load(f).catch(()=>{})));
const TL=await (await fetch('/timeline.json')).json();
// ---- UI overlay (DOM only, inside #ui so hideUI() still hides it) ----
{const ui=document.getElementById('ui'),tag=document.getElementById('tag');tag.style.top='34px';
 const pill=document.createElement('div');pill.id='onepct';pill.innerHTML='ONLY <b>1%</b> CAN DO IT';
 Object.assign(pill.style,{position:'absolute',top:'82px',left:'50%',transform:'translateX(-50%) rotate(-2deg)',padding:'8px 30px 6px',borderRadius:'99px',
  background:'#ffd23f',color:'#111',fontFamily:'Inter',fontWeight:'800',fontSize:'40px',letterSpacing:'2px',whiteSpace:'nowrap',boxShadow:'0 6px 0 rgba(0,0,0,.35),0 0 40px rgba(255,210,63,.45)',border:'4px solid #111'});
 ui.appendChild(pill);const st=document.createElement('style');st.textContent='#onepct b{color:#d6141f}.title{top:172px!important}';document.head.appendChild(st);
 const lbl=document.querySelector('.hud .lbl');if(lbl){lbl.innerHTML='<span style="color:var(--r)">&#9664; EARLY</span><span style="color:var(--g)">PERFECT</span><span style="color:var(--o)">LATE &#9654;</span>';
  Object.assign(lbl.style,{display:'flex',justifyContent:'space-between',fontSize:'24px',letterSpacing:'3px'});}
 const bar=document.querySelector('.hud .bar');if(bar){const t=document.createElement('div');Object.assign(t.style,{position:'absolute',left:'50%',top:'-6px',width:'4px',height:'26px',marginLeft:'-2px',background:'#0b0f0c',borderRadius:'2px',opacity:'.55'});bar.insertBefore(t,bar.firstChild);}}
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1408';const F=H.FLOOR_Y;const PI=Math.PI;
let FR=0,BEAT=0;   // timeline frame + quarter-note index of the music (set in onTable)
const hr=(a,b=0)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s);};
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function star(x,y,R,r,n=5){c.beginPath();for(let i=0;i<2*n;i++){const a=-PI/2+i*PI/n,rr=i%2?r:R;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();}
function blob(r,i,n=9,j=.35){c.beginPath();for(let k=0;k<n;k++){const a=k/n*PI*2,rr=r*(1-j/2+j*hr(i,k));c.lineTo(Math.cos(a)*rr*1.15,Math.sin(a)*rr*.85);}c.closePath();}
const ICE='#fffdf8';
const GB=(x0,x1)=>lin(x0,0,x1,0,[[0,'#7f3f12'],[.28,'#c97a3a'],[.55,'#b9692c'],[1,'#723510']]);
const GUMS=[['#ff6b6b','#b01818'],['#69db7c','#1f7a34'],['#ffd43b','#c27c00'],['#b197fc','#5f3dc4'],['#ffa94d','#c2410c'],['#4dabf7','#1864ab'],['#f783ac','#a61e4d']];
const WAF=['#ffc9de','#b2f2bb','#fff3bf','#e5dbff','#c5f6fa'];
function grain(x,y,w,h,n,s){for(let k=0;k<n;k++){ell(x+hr(k,s)*w,y+hr(k,s+.37)*h,1.8,1.3);c.fillStyle='rgba(80,35,8,.35)';c.fill();}}
function pipe(path,w=6){path();c.lineCap='round';c.lineJoin='round';c.lineWidth=w+4;c.strokeStyle=O;c.stroke();c.lineWidth=w;c.strokeStyle=ICE;c.stroke();}
// icing edge with drips hanging down from the segment (x0,y0)-(x1,y1)
function drips(x0,y0,x1,y1,n,s,th=8){c.beginPath();c.moveTo(x0,y0-3);c.lineTo(x1,y1-3);const P=t=>[x0+(x1-x0)*t,y0+(y1-y0)*t];
  for(let k=n;k>0;k--){const [xa,ya]=P(k/n),[xb,yb]=P((k-1)/n),[xm,ym]=P((k-.5)/n);const L=th+(hr(k,s)>.4?5+hr(k,s+1)*15:2);
    c.lineTo(xa,ya+th);c.bezierCurveTo(xm+(xa-xm)*.45,ym+th,xm+(xa-xm)*.5,ym+L,xm,ym+L);c.bezierCurveTo(xm-(xa-xm)*.5,ym+L,xm-(xa-xm)*.45,ym+th,xb,yb+th);}
  c.closePath();shape(ICE,3,O);}
function gum(r,k){const [a,b]=GUMS[k%GUMS.length];c.beginPath();c.moveTo(-r,0);c.bezierCurveTo(-r,-r*1.3,r,-r*1.3,r,0);c.quadraticCurveTo(0,r*.28,-r,0);c.closePath();
  shape(rad(-r*.3,-r*.6,r*.1,r*1.3,[[0,'#ffffff'],[.22,a],[1,b]]),Math.max(2,r*.17),O);
  for(let i=0;i<6;i++){ell((hr(i,k)-.5)*r*1.3,-r*(.15+hr(i,k+3)*.7),Math.max(.8,r*.07),Math.max(.8,r*.07));c.fillStyle='rgba(255,255,255,.75)';c.fill();}}
function mint(r){ell(0,0,r,r);shape('#ffffff',Math.max(2,r*.14),O);c.save();ell(0,0,r,r);c.clip();for(let k=0;k<8;k+=2){const a=k/8*PI*2;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a+.5)*r*.5,Math.sin(a+.5)*r*.5,Math.cos(a)*r,Math.sin(a)*r);c.arc(0,0,r,a,a+PI/4);c.quadraticCurveTo(Math.cos(a+1)*r*.5,Math.sin(a+1)*r*.5,0,0);c.fillStyle='#e03131';c.fill();}
  ell(0,0,r,r);c.fillStyle=rad(-r*.3,-r*.3,r*.1,r*1.1,[[0,'rgba(255,255,255,0)'],[1,'rgba(90,0,0,.25)']]);c.fill();c.restore();ell(0,0,r,r);c.lineWidth=Math.max(2,r*.14);c.strokeStyle=O;c.stroke();gloss(-r*.35,-r*.4,r*.25,r*.12,-.6,.7);}
// candy cane: stick from (0,L) up to (0,0), hook curling right
function cane(L,w=9,hook=true){const R=w*1.6;c.beginPath();c.moveTo(0,L);c.lineTo(0,0);if(hook){c.arc(R,0,R,PI,0,false);c.lineTo(2*R,R*.7);}
  c.lineCap='round';c.lineJoin='round';c.lineWidth=w+5;c.strokeStyle=O;c.stroke();c.lineWidth=w;c.strokeStyle='#ffffff';c.stroke();
  c.setLineDash([w*.75,w*.85]);c.lineCap='butt';c.lineWidth=w;c.strokeStyle='#e03131';c.stroke();c.setLineDash([]);c.lineCap='round';
  c.lineWidth=w*.25;c.strokeStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(-w*.22,L-3);c.lineTo(-w*.22,2);c.stroke();}
function lolly(r,L){c.beginPath();c.moveTo(0,0);c.lineTo(0,L);c.lineWidth=7;c.strokeStyle=O;c.stroke();c.lineWidth=4;c.strokeStyle='#f8f0e3';c.stroke();
  ell(0,0,r,r);shape('#ffffff',3,O);c.save();ell(0,0,r,r);c.clip();c.beginPath();for(let t=0;t<16;t+=.2)c.lineTo(Math.cos(t)*t*r/16,Math.sin(t)*t*r/16);c.lineWidth=r*.22;c.strokeStyle='#e64980';c.stroke();
  c.beginPath();for(let t=0;t<16;t+=.2)c.lineTo(Math.cos(t+PI)*t*r/16,Math.sin(t+PI)*t*r/16);c.strokeStyle='#37b24d';c.stroke();c.restore();ell(0,0,r,r);c.lineWidth=3;c.strokeStyle=O;c.stroke();gloss(-r*.35,-r*.4,r*.25,r*.12,-.6,.7);}
// lit boiled-sugar window
function win(x,y,w,h,arch=false,cross=true){c.save();ell(x+w/2,y+h/2,w*.95,h*.8);c.fillStyle='rgba(255,200,80,.22)';c.fill();c.restore();
  const p=()=>{c.beginPath();if(arch){c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,PI,0);c.lineTo(x+w,y+h);c.closePath();}else c.rect(x,y,w,h);};
  p();shape(rad(x+w*.4,y+h*.4,2,Math.max(w,h),[[0,'#fffbe0'],[.45,'#ffd43b'],[1,'#f08c00']]),3,O);
  if(cross){pipe(()=>{c.beginPath();c.moveTo(x+w/2,y+(arch?3:0));c.lineTo(x+w/2,y+h);c.moveTo(x,y+h*.55);c.lineTo(x+w,y+h*.55);},3);}
  pipe(()=>p(),4);}
function door(x,y,w,h,col='#6b3410'){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,PI,0);c.lineTo(x+w,y+h);c.closePath();
  shape(lin(x,0,x+w,0,[[0,'#4a2008'],[.4,col],[1,'#3d1a06']]),3.5,O);c.save();c.clip();c.strokeStyle='rgba(30,10,0,.35)';c.lineWidth=2;for(let k=1;k<4;k++){c.beginPath();c.moveTo(x+k*w/4,y);c.lineTo(x+k*w/4,y+h);c.stroke();}c.restore();
  pipe(()=>{c.beginPath();c.moveTo(x+3,y+h);c.lineTo(x+3,y+w/2);c.arc(x+w/2,y+w/2,w/2-3,PI,0);c.lineTo(x+w-3,y+h);},3);
  ell(x+w*.78,y+h*.6,4,4);shape('#ffd43b',2,O);}
// gingerbread man (feet at ~y=38, head top ~y=-46)
function gman(s=1,wave=0){c.save();c.scale(s,s);const S=[[0,-18,0,6],[-4,-12,-21,-22-wave],[4,-12,21,-6],[0,4,-12,27],[0,4,12,27]];
  for(const [col,lw] of [[O,25],['#c97b3c',19]]){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';for(const q of S){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke();}
    const e=(lw-19)/2;ell(0,-32,14+e,14+e);c.fillStyle=col;c.fill();ell(0,-6,13+e,16+e);c.fill();}
  ell(-4,-36,6,4,-.4);c.fillStyle='rgba(255,220,170,.45)';c.fill();
  for(const [ex,ey] of [[-5,-34],[5,-34]]){ell(ex,ey,2.4,2.6);c.fillStyle=ICE;c.fill();}
  c.beginPath();c.arc(0,-29,6,.3,PI-.3);c.lineWidth=2.4;c.strokeStyle=ICE;c.stroke();
  for(const [bx,by,k] of [[0,-12,0],[0,-2,1],[0,8,2]]){c.save();c.translate(bx,by+3);gum(4.5,k);c.restore();}
  c.lineWidth=2.2;c.strokeStyle=ICE;for(const [x,y,a] of [[-17,-19,-.9],[17,-8,-.1],[-10,22,.5],[10,22,-.5]]){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-6,-2);c.lineTo(-3,2);c.lineTo(0,-2);c.lineTo(3,2);c.lineTo(6,-2);c.stroke();c.restore();}
  c.restore();}
// flash + rays on impact
function burst(x,g,c1,c2,yo=40,R=1){if(g>=1)return;c.save();c.globalAlpha=Math.min(1,(1-g)*1.7);c.lineCap='round';for(let i=0;i<16;i++){const a=-PI+i/15*PI,r0=70*g+30,r1=(110+260*g)*R;c.beginPath();c.moveTo(x+Math.cos(a)*r0,F-yo+Math.sin(a)*r0*.9);c.lineTo(x+Math.cos(a)*r1,F-yo+Math.sin(a)*r1*.9);
  c.lineWidth=i%2?8:13;c.strokeStyle=i%2?c1:c2;c.stroke();}ell(x,F-yo,90*g+30,70*g+20);c.fillStyle='rgba(255,252,230,.6)';c.fill();c.restore();}
function puff(i,col='rgba(255,255,255,.85)'){blob(12+(i%3)*5,i,8,.3);c.fillStyle=col;c.fill();}

// ---------- debris pieces ----------
const KCOL={gb:null,log:'#8a4519',stripe:'#ffffff',choc:'#4a230b',snow:'#f4fbff',wafer:'#f6d9a8',pink:'#f783ac'};
function slabPath(i,w,h){const p=[[-w,-h*.8],[-w*.3,-h-hr(i,3)*6],[w*.5,-h*.9],[w,-h*.2],[w*.8,h*.7],[w*.1,h],[-w*.6,h*.8],[-w*1.05,h*.1]];c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y));c.closePath();return p;}
function slab(i,s,kind){const w=(24+hr(i,1)*20)*s,h=(16+hr(i,2)*13)*s;const p=slabPath(i,w,h);
  c.fillStyle=kind==='gb'?GB(-w,w):kind==='choc'?lin(0,-h,0,h,[[0,'#6b3a17'],[1,'#2e1405']]):kind==='snow'?lin(0,-h,0,h,[[0,'#ffffff'],[1,'#c5ddf0']]):kind==='pink'?lin(-w,0,w,0,[[0,'#c2255c'],[.4,'#faa2c1'],[1,'#a61e4d']]):kind==='log'?lin(0,-h,0,h,[[0,'#b5672a'],[1,'#6b3410']]):KCOL[kind];c.fill();
  c.save();c.clip();
  if(kind==='gb')grain(-w,-h,w*2,h*2,14,i);
  if(kind==='stripe'){c.rotate(-.5);c.fillStyle='#e03131';for(let k=-6;k<7;k++)c.fillRect(k*16-4,-80,9,160);}
  if(kind==='log'){c.fillStyle='rgba(255,255,255,.85)';for(let k=0;k<10;k++){ell((hr(k,i)-.5)*w*2,(hr(k,i+2)-.5)*h*2,2.2,1.4,hr(k));c.fill();}c.strokeStyle='rgba(40,15,0,.4)';c.lineWidth=2;for(let y=-h;y<h;y+=12){c.beginPath();c.moveTo(-w*1.2,y);c.lineTo(w*1.2,y);c.stroke();}}
  if(kind==='choc'){c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;for(let y=-h;y<h;y+=13){c.beginPath();c.moveTo(-w*1.2,y);c.lineTo(w*1.2,y);c.stroke();for(let x=-w+((y/13|0)%2)*10;x<w;x+=20){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+13);c.stroke();}}}
  if(kind==='wafer'){for(let k=0;k<12;k++){ell(-w+(k%4)*w*.6+((k>>2)%2)*8,-h+Math.floor(k/4)*h*.75+4,9*s,9*s);shape(WAF[(k+i)%5],1.5,'rgba(60,30,10,.6)');}}
  if(kind==='snow'){c.fillStyle='rgba(120,170,220,.25)';ell(0,h*.6,w,h*.5);c.fill();}
  if(kind==='pink'){c.fillStyle='rgba(255,255,255,.8)';for(let k=0;k<10;k++){ell((hr(k,i)-.5)*w*2,(hr(k,i+5)-.5)*h*2,2,2);c.fill();}}
  c.restore();slabPath(i,w,h);c.lineWidth=3;c.strokeStyle=O;c.lineJoin='round';c.stroke();
  if(kind==='gb'||kind==='log'||kind==='choc')pipe(()=>{c.beginPath();c.moveTo(p[0][0]+3,p[0][1]+3);c.quadraticCurveTo(p[1][0],p[1][1]+8,p[2][0]-2,p[2][1]+4);},4);
  if(kind==='gb'&&i%3===0){c.save();c.translate(w*.2,h*.25);gum(6*s,i);c.restore();}}
function crumb(i){c.save();c.rotate(i);blob(4+(i%3)*2.2,i,6,.5);shape(i%4?'#b5672a':'#7a3a12',1.5,'rgba(40,15,0,.6)');c.restore();}
function sugar(i){star(0,0,8+(i%3)*2,3.2);shape(i%3?'#ffffff':'#fff3bf',1.4,'rgba(120,80,20,.5)');}
function shard(i,col='#ffd43b'){c.save();c.rotate(hr(i)*6);c.beginPath();c.moveTo(-10,-6);c.lineTo(9,-9);c.lineTo(4,9);c.closePath();c.fillStyle=col;c.globalAlpha=.85;c.fill();c.globalAlpha=1;c.lineWidth=2;c.strokeStyle='rgba(120,60,0,.8)';c.stroke();c.restore();}
function squiggle(i){c.save();c.rotate(hr(i,2)*6);pipe(()=>{c.beginPath();c.moveTo(-14,0);c.bezierCurveTo(-8,-12,-2,12,4,0);c.bezierCurveTo(8,-8,12,6,15,-2);},5);c.restore();}
function common(o,{crumbs=26,sug=18,puffs=6,squig=6,shards=4,shCol='#ffd43b'}={}){
  for(let i=0;i<crumbs;i++)o.push({dx:((i*37)%220)-110,dy:-40+((i*13)%90),h:8,rest:3,drag:.8,draw:()=>crumb(i)});
  for(let i=0;i<squig;i++)o.push({dx:((i*47)%160)-80,dy:-30,h:10,rest:4,drag:1.2,draw:()=>squiggle(i)});
  for(let i=0;i<shards;i++)o.push({dx:((i*53)%140)-70,dy:-10,h:8,rest:3,drag:1,draw:()=>shard(i,shCol)});
  for(let i=0;i<sug;i++)o.push({dx:((i*41)%240)-120,dy:-60+((i*17)%80),h:10,rest:3,drag:2.2,vmax:220,flut:100,g:.6,draw:()=>sugar(i)});
  for(let i=0;i<puffs;i++)o.push({dx:(i-puffs/2)*32,dy:40,h:20,rest:8,drag:2.6,vmax:120,flut:50,g:.3,draw:()=>puff(i)});
  return o;}
// collapsed house on the floor
function wreck(x,g,kinds,board,R=1){burst(x,g,'#ffffff','#ffd43b',40,R);const u=Math.min(1,g*1.3);
  ell(x,F+10,(150*u+30)*R,22);c.fillStyle='rgba(0,0,0,.24)';c.fill();
  ell(x,F+6,(110+90*u)*R,18+10*u);c.fillStyle=rad(x,F+6,10,200*R,[[0,'rgba(255,255,255,.85)'],[.6,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,0)']]);c.fill();
  c.save();c.translate(x,F+6);c.scale(1,.3);c.beginPath();c.roundRect(-118*R,-40,236*R,60,18);shape(board,6,O);c.restore();
  for(let i=0;i<16;i++){c.save();c.translate(x+(hr(i,4)-.5)*190*R*(.5+.5*u),F-4-hr(i,5)*18*u);c.rotate((hr(i,6)-.5)*1.4);slab(i+40,.8,kinds[i%kinds.length]);c.restore();}
  for(let i=0;i<34;i++){c.save();c.translate(x+((hr(i,1)-.5)*360*R)*(.4+.6*g),F+hr(i,2)*30-6);crumb(i);c.restore();}
  for(let i=0;i<6;i++){c.save();c.translate(x+(hr(i,8)-.5)*260*R*u,F+4+hr(i,9)*14);gum(9,i);c.restore();}}

// ---------- extra helpers (v32 mug / v33 shards) ----------
function txt(s,x,y,font,fill,stroke,lw=4,al='center'){c.save();c.textAlign=al;c.textBaseline='middle';c.font=font;if(stroke){c.lineJoin='round';c.lineWidth=lw;c.strokeStyle=stroke;c.strokeText(s,x,y);}c.fillStyle=fill;c.fillText(s,x,y);c.restore();}
function puddle(x,y,rx,ry,i,fill,lw=4){c.beginPath();for(let k=0;k<=28;k++){const a=k/28*PI*2,j=1+.22*Math.sin(a*5+i)+.12*Math.sin(a*9+i*2);c.lineTo(x+Math.cos(a)*rx*j,y+Math.sin(a)*ry*j);}c.closePath();shape(fill,lw,O);}
function cshard(i,cols,inner,R=40,sy=.75){c.save();c.rotate(hr(i)*6);c.beginPath();const n=4+(i%3);for(let k=0;k<n;k++){const a=k/n*PI*2+hr(i,k)*.4,rr=R*(.5+.5*hr(i,k+2));c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*sy);}c.closePath();
  c.fillStyle=lin(-R,0,R,0,cols);c.fill();c.save();c.clip();c.fillStyle=inner;c.fillRect(-R,R*sy*.3,R*2,R);c.restore();c.lineWidth=3.5;c.strokeStyle=O;c.lineJoin='round';c.stroke();c.restore();}
// a broken-off fragment of a whole drawing: clip the drawing to a jagged polygon (object coords), re-centred on (cx,cy)
function frag(draw,poly,cx,cy,edge='#e8b27a'){return ()=>{c.save();c.translate(-cx,-cy);c.beginPath();poly.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.save();c.clip();draw();c.restore();c.restore();};}   // (no outline: the clip edge would show over empty space)
// jagged break line from (x0,y0) to (x1,y1)
function jag(x0,y0,x1,y1,n,s,amp=9){const p=[];for(let k=0;k<=n;k++){const t=k/n;p.push([x0+(x1-x0)*t+(k%2?amp*.4:0),y0+(y1-y0)*t+(k&&k<n?(hr(k,s)-.5)*2*amp:0)]);}return p;}
function snowflake(x,y,r,col,lw=3){c.save();c.translate(x,y);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';for(let k=0;k<6;k++){c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-r);
  c.moveTo(0,-r*.55);c.lineTo(-r*.25,-r*.78);c.moveTo(0,-r*.55);c.lineTo(r*.25,-r*.78);c.stroke();}c.restore();}
function holly(s,rot){c.save();c.rotate(rot);c.scale(s,s);c.beginPath();const L=34,W=13;c.moveTo(-L,0);
  for(let k=1;k<=6;k++){const x=-L+k*2*L/6,xm=x-L/6;c.quadraticCurveTo(xm,-W*Math.sin(PI*(k-.5)/6)*.55,x,-W*Math.sin(PI*k/6)-(k<6?5:0));}
  for(let k=5;k>=0;k--){const x=-L+k*2*L/6,xm=x+L/6;c.quadraticCurveTo(xm,W*Math.sin(PI*(k+.5)/6)*.55,x,W*Math.sin(PI*k/6)+(k>0?5:0));}
  c.closePath();shape(lin(0,-W,0,W,[[0,'#51cf66'],[.5,'#2b8a3e'],[1,'#1b5e2a']]),3,O);c.beginPath();c.moveTo(-L+4,0);c.lineTo(L-4,0);c.lineWidth=2;c.strokeStyle='rgba(220,255,220,.6)';c.stroke();c.restore();}
function berry(r=9){ell(0,0,r,r);shape(rad(-r*.35,-r*.35,1,r*1.2,[[0,'#ff8787'],[.5,'#e03131'],[1,'#8a0f0f']]),2.5,O);gloss(-r*.35,-r*.35,r*.3,r*.18,-.6,.85);}
function sparkleStar(i,x,y,s){const tw=.5+.5*Math.sin(FR*.55+i*1.9);star(x,y,s*(.5+.6*tw),s*.22,4);c.fillStyle=`rgba(255,250,215,${.45+.55*tw})`;c.fill();}

// ---------- dinner helpers ----------
const PLT=[[0,'#adb5bd'],[.35,'#ffffff'],[.6,'#f1f3f5'],[1,'#868e96']];
function platter(y,rx,ry,rim='#c92a2a'){ell(0,y,rx,ry);shape(lin(-rx,0,rx,0,PLT),4,O);ell(0,y-2,rx*.9,ry*.78);c.lineWidth=4;c.strokeStyle=rim;c.stroke();
  ell(0,y-3,rx*.74,ry*.6);c.fillStyle=lin(-rx,0,rx,0,[[0,'#dee2e6'],[.5,'#ffffff'],[1,'#ced4da']]);c.fill();}
function steamUp(y0,n=3,sp=40){c.save();c.lineCap='round';for(let k=0;k<n;k++){const x0=-sp*(n-1)/2+k*sp;c.beginPath();for(let y=0;y<70;y+=4){const x=x0+Math.sin(y*.12+FR*.35+k*2)*9;y?c.lineTo(x,y0-y):c.moveTo(x,y0-y);}c.lineWidth=8;c.strokeStyle=`rgba(255,255,255,${.5-k*.08})`;c.stroke();}c.restore();}
function frill(){c.beginPath();c.moveTo(-13,-6);for(let k=0;k<=8;k++){c.lineTo(-13+k*26/8,k%2?-28:-19);}c.lineTo(13,-6);c.closePath();shape('#ffffff',3,O);
  c.beginPath();c.roundRect(-10,-8,20,14,3);shape('#fbf6ec',3,O);c.beginPath();c.moveTo(-9,-1);c.lineTo(9,-1);c.lineWidth=3;c.strokeStyle='#e03131';c.stroke();}
function orangeSlice(r){ell(0,0,r,r);shape('#ff922b',2.5,O);ell(0,0,r*.84,r*.84);c.fillStyle='#ffe8cc';c.fill();
  for(let k=0;k<8;k++){const a=k/8*PI*2;c.beginPath();c.moveTo(0,0);c.arc(0,0,r*.76,a+.09,a+PI/4-.09);c.closePath();c.fillStyle='#ffa94d';c.fill();}}
function sprig(L=44){c.save();c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(L,0);c.lineWidth=3;c.strokeStyle='#5c3d1e';c.stroke();
  for(let k=1;k<11;k++){const x=k*L/11;for(const s of [-1,1]){c.beginPath();c.moveTo(x,0);c.lineTo(x+6,s*10);c.lineWidth=4;c.strokeStyle=k%2?'#2b8a3e':'#37b24d';c.stroke();}}c.restore();}
function cran(r=7){ell(0,0,r,r);shape(rad(-r*.3,-r*.3,1,r*1.2,[[0,'#ff6b6b'],[.5,'#c92a2a'],[1,'#6b0a0a']]),2,O);gloss(-r*.3,-r*.35,r*.3,r*.16,-.6,.8);}
function parsley(r=14){for(let k=0;k<5;k++){const a=k/5*PI*2;ell(Math.cos(a)*r*.5,Math.sin(a)*r*.35,r*.55,r*.4,a);shape(k%2?'#2f9e44':'#40c057',2,O);}}
function meat(i,s=1,col='#f3dcc0',skin='#c06a22'){c.save();c.rotate(hr(i)*6);blob(18*s+(i%3)*5*s,i,9,.4);shape(lin(0,-20*s,0,20*s,[[0,col],[1,'#d9b48c']]),3,O);
  c.beginPath();c.arc(0,-4*s,16*s,PI*1.1,PI*1.9);c.lineWidth=7*s;c.strokeStyle=skin;c.stroke();
  c.strokeStyle='rgba(150,100,60,.35)';c.lineWidth=1.5;for(let k=0;k<3;k++){c.beginPath();c.moveTo(-12*s,k*6*s);c.lineTo(12*s,k*6*s-4);c.stroke();}c.restore();}
function drop(i,col){blob(6+(i%3)*3,i,7,.4);shape(col,1.5,'rgba(30,10,0,.6)');gloss(-2,-2,2,1,-.5,.6);}

// ================= 1 — ROAST TURKEY =================
// golden glossy roast turkey on a silver platter: drumsticks with paper frills, rosemary, orange slices, cranberries, steam
function tPath(){c.beginPath();c.moveTo(-128,62);c.bezierCurveTo(-142,-28,-82,-84,0,-86);c.bezierCurveTo(82,-84,142,-28,128,62);c.quadraticCurveTo(0,86,-128,62);c.closePath();}
function turkeyBody(){tPath();shape(rad(-44,-50,8,175,[[0,'#ffe1a0'],[.22,'#f0a44f'],[.6,'#c56b20'],[1,'#6e300c']]),4.5,O);
  c.save();tPath();c.clip();
  for(let i=0;i<70;i++){ell((hr(i,1)-.5)*250,-80+hr(i,2)*150,2+hr(i,3)*4,1.5+hr(i,4)*2.5,hr(i,5)*3);c.fillStyle=i%3?'rgba(110,45,8,.32)':'rgba(255,225,160,.35)';c.fill();}
  c.beginPath();c.moveTo(-2,-84);c.quadraticCurveTo(-8,-10,0,72);c.lineWidth=5;c.strokeStyle='rgba(100,40,5,.35)';c.stroke();
  ell(80,40,110,80);c.fillStyle=rad(90,50,10,120,[[0,'rgba(60,20,0,.35)'],[1,'rgba(60,20,0,0)']]);c.fill();
  for(let i=0;i<22;i++){ell((hr(i,7)-.5)*200,-70+hr(i,8)*100,2.2,1.2,hr(i,9)*3);c.fillStyle=i%2?'#2b8a3e':'#5c940d';c.fill();}
  c.restore();tPath();c.lineWidth=4.5;c.strokeStyle=O;c.stroke();
  gloss(-54,-46,44,13,-.5,.5);gloss(-20,-70,16,5,-.2,.6);gloss(40,-56,20,6,.4,.3);}
function drum(side){c.save();c.scale(side,1);
  c.beginPath();c.moveTo(-34,34);c.bezierCurveTo(-52,-8,-12,-42,20,-62);c.lineTo(38,-48);c.bezierCurveTo(30,-18,44,22,22,42);c.quadraticCurveTo(-8,56,-34,34);c.closePath();
  shape(rad(-8,-12,4,72,[[0,'#ffd79a'],[.35,'#e3923e'],[.75,'#b35f1c'],[1,'#7a3510']]),4,O);gloss(-14,-6,6,18,.5,.45);
  for(let i=0;i<8;i++){ell(-10+hr(i,2)*36,-30+hr(i,3)*60,2,1.4);c.fillStyle='rgba(110,45,8,.4)';c.fill();}
  c.save();c.translate(30,-56);c.rotate(.55);c.beginPath();c.roundRect(-7,-14,14,18,5);shape('#f4ead7',3,O);c.translate(0,-10);frill();c.restore();c.restore();}
function turkey(){steamUp(-92,3,46);
  c.save();c.translate(-150,86);c.rotate(-.25);sprig(50);c.restore();c.save();c.translate(98,80);c.rotate(.15);sprig(50);c.restore();
  platter(98,165,26);
  for(const [x,y,a] of [[-138,90,-.3],[120,88,.4]]){c.save();c.translate(x,y);c.rotate(a);sprig(36);c.restore();}
  turkeyBody();for(const s of [-1,1]){c.save();c.translate(s*86,30);drum(s);c.restore();}
  for(const [x,y] of [[-118,104],[120,104]]){c.save();c.translate(x,y);c.scale(1,.5);orangeSlice(24);c.restore();}
  for(let i=0;i<8;i++){c.save();c.translate(-62+i*18,106+(i%2)*5);cran(7);c.restore();}
  c.save();c.translate(-30,-80);c.rotate(-.2);sprig(40);c.restore();}
const turkeyO={h:248,w:330,rot:-PI*0.9,burst:560,up:1.3,spin:12,draw:turkey,
  parts(){const o=[];
    for(const s of [-1,1])o.push({dx:s*90,dy:0,h:70,rest:28,drag:.5,draw:()=>{c.save();c.translate(0,14);drum(s);c.restore();}});
    const J=jag(6,-100,0,92,6,2,10);
    o.push({dx:-40,dy:-10,h:90,rest:40,drag:.5,draw:frag(turkeyBody,[[-150,-100],...J,[-150,92]],-64,-8)});
    o.push({dx:40,dy:-10,h:90,rest:40,drag:.5,draw:frag(turkeyBody,[[150,-100],...J,[150,92]],64,-8)});
    for(let i=0;i<7;i++)o.push({dx:((i*41)%180)-90,dy:-40+((i*29)%80),h:34,rest:14,drag:.6,draw:()=>meat(i,1+(i%2)*.2)});
    for(let i=0;i<6;i++)o.push({dx:((i*53)%220)-110,dy:100,h:30,rest:10,drag:.8,draw:()=>cshard(i,PLT,'#ffffff',36+(i%3)*8,.45)});
    for(let i=0;i<2;i++)o.push({dx:i?110:-110,dy:90,h:20,rest:8,drag:.7,draw:()=>{c.save();c.scale(1,.6);orangeSlice(24);c.restore();}});
    for(let i=0;i<10;i++)o.push({dx:((i*37)%200)-100,dy:80,h:14,rest:7,drag:.6,draw:()=>cran(7)});
    for(let i=0;i<4;i++)o.push({dx:(i-1.5)*50,dy:60,h:10,rest:4,drag:1,draw:()=>{c.save();c.translate(-20,0);sprig(40);c.restore();}});
    for(let i=0;i<16;i++)o.push({dx:((i*37)%200)-100,dy:-40+((i*13)%70),h:8,rest:3,drag:1.6,vmax:300,flut:40,g:.85,draw:()=>drop(i,'#8a4b1f')});
    for(let i=0;i<5;i++)o.push({dx:(i-2)*34,dy:-90,h:20,rest:8,drag:2.6,vmax:120,flut:50,g:.3,draw:()=>puff(i,'rgba(255,255,255,.8)')});
    for(let i=0;i<20;i++)o.push({dx:((i*37)%220)-110,dy:-40+((i*13)%90),h:8,rest:3,drag:.8,draw:()=>crumb(i)});
    return o;},
  decal(x,g){burst(x,g,'#ffffff','#ffc078',40,1.1);const u=Math.min(1,g*1.3);
    ell(x,F+10,150*u+30,20);c.fillStyle='rgba(0,0,0,.22)';c.fill();
    puddle(x+6,F+6,50+130*u,10+16*u,3,rad(x-20,F,5,170,[[0,'#a9622c'],[.6,'#7a3e15'],[1,'#4e240a']]));ell(x-30,F+2,46*u,5*u);c.fillStyle='rgba(255,220,170,.35)';c.fill();
    for(let i=0;i<7;i++){c.save();c.translate(x+(hr(i,4)-.5)*300*(.5+.5*u),F-2);c.rotate((hr(i,6)-.5)*.5);c.scale(1,.6);cshard(i+40,PLT,'#ffffff',28,.4);c.restore();}
    for(let i=0;i<12;i++){c.save();c.translate(x+((hr(i,1)-.5)*360)*(.4+.6*g),F+hr(i,2)*26-4);cran(6);c.restore();}
    for(let i=0;i<14;i++){const px=x+(hr(i,3)-.5)*360*(.4+.6*g),py=F+hr(i,4)*30-6;puddle(px,py,4+hr(i)*7,2+hr(i)*3,i,'#7a3e15',1.5);}}};

// ================= 2 — HONEY-GLAZED CHRISTMAS HAM =================
// glossy honey-glazed ham with diamond scoring, cloves, pineapple rings + cherries, pink cut face, bone with a paper frill
function hamPath(){c.beginPath();c.moveTo(-116,74);c.bezierCurveTo(-140,0,-104,-78,-24,-86);c.bezierCurveTo(46,-92,98,-56,116,-20);c.bezierCurveTo(132,10,122,46,102,68);c.quadraticCurveTo(0,92,-116,74);c.closePath();}
function hamBone(){c.save();c.translate(100,-34);c.rotate(-.6);c.beginPath();c.roundRect(-6,-10,52,20,8);shape(lin(0,-10,0,10,[[0,'#fffaf0'],[1,'#d8c7a8']]),3.5,O);c.translate(46,0);c.rotate(PI/2);frill();c.restore();}
function pine(r=22){ell(0,0,r,r*.9);shape(lin(-r,-r,r,r,[[0,'#fff3bf'],[.4,'#ffd43b'],[1,'#e67700']]),3,O);
  for(let k=0;k<10;k++){const a=k/10*PI*2;c.beginPath();c.moveTo(Math.cos(a)*r*.5,Math.sin(a)*r*.45);c.lineTo(Math.cos(a)*r*.9,Math.sin(a)*r*.81);c.lineWidth=1.5;c.strokeStyle='rgba(200,110,0,.5)';c.stroke();}
  ell(0,0,r*.42,r*.38);shape('#9c2c0c',2.5,O);berry(r*.36);}
function clove(){star(0,0,5,2,4);c.fillStyle='#2b1204';c.fill();ell(0,0,2.2,2.2);c.fillStyle='#5a2a0c';c.fill();}
function ham(){steamUp(-100,3,44);platter(96,152,24,'#2b8a3e');
  c.save();c.translate(-128,88);parsley(16);c.restore();c.save();c.translate(130,86);parsley(16);c.restore();
  hamBone();hamPath();shape(rad(-40,-56,8,190,[[0,'#ffcf7a'],[.22,'#f08a30'],[.6,'#b4441a'],[1,'#5e1a08']]),4.5,O);
  c.save();hamPath();c.clip();
  for(let k=-10;k<10;k++){for(const [col,w,d] of [['rgba(80,20,5,.55)',5,0],['rgba(255,215,150,.35)',2,4]]){c.lineWidth=w;c.strokeStyle=col;
    c.beginPath();c.moveTo(k*38-200+d,-120);c.lineTo(k*38+60+d,140);c.stroke();c.beginPath();c.moveTo(k*38+200+d,-120);c.lineTo(k*38-60+d,140);c.stroke();}}
  for(let a=-8;a<8;a++)for(let b=-8;b<8;b++){const A=a*38-80,B=b*38+80,x=(A+B)/2,y=(B-A)/2;if(y>-90&&y<80&&Math.abs(x)<140){c.save();c.translate(x,y);clove();c.restore();}}
  ell(80,46,120,70);c.fillStyle=rad(90,56,10,130,[[0,'rgba(60,10,0,.4)'],[1,'rgba(60,10,0,0)']]);c.fill();
  c.restore();hamPath();c.lineWidth=4.5;c.strokeStyle=O;c.stroke();
  // pink cut face at the left end
  ell(-110,16,30,58,.12);shape(rad(-116,8,4,60,[[0,'#ffc9c9'],[.6,'#f08c8c'],[1,'#c95a5a']]),4,O);
  c.save();ell(-110,16,30,58,.12);c.clip();c.strokeStyle='rgba(255,240,235,.7)';c.lineWidth=3;for(const s of [.75,.5,.28]){ell(-108,18,30*s,58*s,.12);c.stroke();}c.restore();
  ell(-110,16,30,58,.12);c.lineWidth=7;c.strokeStyle='rgba(255,236,210,.9)';c.stroke();ell(-110,16,34,62,.12);c.lineWidth=3.5;c.strokeStyle=O;c.stroke();
  for(const [x,y,s] of [[-36,-18,1.05],[34,-44,.95],[74,8,.9]]){c.save();c.translate(x,y);c.scale(s,s);pine(24);c.restore();}
  for(let k=0;k<5;k++){const x=-70+k*40;c.beginPath();c.moveTo(x-7,74+k%2*2);c.quadraticCurveTo(x,96+(k%3)*4,x+7,74);c.closePath();shape('#c8561a',2,O);gloss(x-1,82,2,4,0,.6);}
  gloss(-60,-58,40,10,-.45,.55);gloss(10,-78,16,4,-.1,.6);gloss(60,-50,12,5,.5,.4);}
function hamSlice(i){c.save();c.rotate(hr(i)*6);blob(20+(i%3)*5,i,9,.3);shape(rad(-4,-4,2,28,[[0,'#ffc9c9'],[1,'#e07a7a']]),3,O);
  c.beginPath();c.arc(0,0,18+(i%3)*4,PI*1.05,PI*1.95);c.lineWidth=7;c.strokeStyle='#b4441a';c.stroke();ell(-4,3,8,5);c.fillStyle='rgba(255,240,235,.55)';c.fill();c.restore();}
const GRN=[[0,'#1b5e2a'],[.4,'#ffffff'],[1,'#adb5bd']];
const hamO={h:240,w:310,rot:-PI*.85,burst:540,up:1.3,spin:12,draw:ham,
  parts(){const o=[];const J=jag(-20,-100,10,92,6,5,10);
    o.push({dx:-50,dy:-10,h:90,rest:40,drag:.5,draw:frag(()=>{hamPath();shape(rad(-40,-56,8,190,[[0,'#ffcf7a'],[.22,'#f08a30'],[.6,'#b4441a'],[1,'#5e1a08']]),4.5,O);
      ell(-110,16,30,58,.12);shape(rad(-116,8,4,60,[[0,'#ffc9c9'],[.6,'#f08c8c'],[1,'#c95a5a']]),4,O);},[[-150,-100],...J,[-150,92]],-70,-6)});
    o.push({dx:30,dy:20,h:60,rest:26,drag:.5,draw:()=>{c.save();c.translate(-120,30);hamBone();c.restore();}});
    for(let i=0;i<8;i++)o.push({dx:((i*41)%180)-90,dy:-40+((i*29)%80),h:34,rest:12,drag:.6,draw:()=>hamSlice(i)});
    for(let i=0;i<3;i++)o.push({dx:(i-1)*60,dy:-40,h:26,rest:10,drag:.6,draw:()=>pine(24)});
    for(let i=0;i<4;i++)o.push({dx:(i-1.5)*40,dy:-60,h:16,rest:8,drag:.5,draw:()=>berry(8)});
    for(let i=0;i<10;i++)o.push({dx:((i*31)%200)-100,dy:-50,h:8,rest:3,drag:1,draw:clove});
    for(let i=0;i<6;i++)o.push({dx:((i*53)%220)-110,dy:100,h:30,rest:10,drag:.8,draw:()=>cshard(i+5,PLT,'#ffffff',36+(i%3)*8,.45)});
    for(let i=0;i<18;i++)o.push({dx:((i*37)%200)-100,dy:-40+((i*13)%70),h:8,rest:3,drag:1.6,vmax:300,flut:40,g:.85,draw:()=>drop(i,'#d9661f')});
    for(let i=0;i<5;i++)o.push({dx:(i-2)*34,dy:-90,h:20,rest:8,drag:2.6,vmax:120,flut:50,g:.3,draw:()=>puff(i,'rgba(255,255,255,.8)')});
    for(let i=0;i<10;i++)o.push({dx:((i*41)%240)-120,dy:-60+((i*17)%80),h:10,rest:3,drag:2.2,vmax:220,flut:100,g:.6,draw:()=>sugar(i)});
    return o;},
  decal(x,g){burst(x,g,'#ffffff','#ffa94d');const u=Math.min(1,g*1.3);ell(x,F+10,140*u+20,18);c.fillStyle='rgba(0,0,0,.2)';c.fill();
    puddle(x+8,F+8,40+130*u,10+16*u,5,rad(x-20,F,5,160,[[0,'#f4a24a'],[.6,'#c8561a'],[1,'#7a2a08']]));ell(x-30,F+3,44*u,5*u);c.fillStyle='rgba(255,240,200,.45)';c.fill();
    for(let i=0;i<6;i++){c.save();c.translate(x+(hr(i,4)-.5)*300*(.5+.5*u),F-2);c.rotate((hr(i,6)-.5)*.5);c.scale(1,.6);cshard(i+50,PLT,'#ffffff',28,.4);c.restore();}
    for(let i=0;i<14;i++){const px=x+(hr(i,3)-.5)*340*(.4+.6*g),py=F+hr(i,4)*30-6;puddle(px,py,4+hr(i)*7,2+hr(i)*3,i,'#c8561a',1.5);}
    c.save();c.translate(x-70*u,F+4);c.scale(1,.5);pine(22);c.restore();}};

// ================= 3 — PUMPKIN PIE =================
// deep orange pumpkin pie in a golden crimped crust, pastry leaves, a big whipped-cream swirl with cinnamon, on a plate
function swirl(){const tier=(y,w,h)=>{c.beginPath();c.moveTo(-w,y);c.bezierCurveTo(-w,y-h,w,y-h,w,y);c.bezierCurveTo(w*.7,y+h*.45,-w*.7,y+h*.45,-w,y);c.closePath();shape(lin(0,y-h,0,y+h*.4,[[0,'#ffffff'],[1,'#efe4d4']]),3,O);
    c.beginPath();c.moveTo(-w*.6,y-h*.3);c.quadraticCurveTo(0,y-h*.6,w*.6,y-h*.3);c.lineWidth=2;c.strokeStyle='rgba(170,130,90,.45)';c.stroke();};
  tier(0,48,26);tier(-18,36,24);tier(-34,24,20);c.beginPath();c.moveTo(-12,-42);c.quadraticCurveTo(-2,-74,14,-64);c.quadraticCurveTo(4,-56,10,-42);c.closePath();shape('#ffffff',3,O);
  for(let i=0;i<14;i++){ell(-30+hr(i,2)*60,-50+hr(i,3)*44,1.8,1.2,hr(i));c.fillStyle='#8a4b1f';c.fill();}gloss(-16,-22,10,4,-.3,.8);}
function pLeaf(s=1){c.save();c.scale(s,s);c.beginPath();c.moveTo(-22,0);c.bezierCurveTo(-12,-16,10,-16,22,0);c.bezierCurveTo(10,14,-12,14,-22,0);c.closePath();shape(lin(0,-12,0,12,[[0,'#f8d08a'],[1,'#c98a3a']]),2.5,O);
  c.beginPath();c.moveTo(-18,0);c.lineTo(18,0);for(const x of [-8,2,12]){c.moveTo(x,0);c.lineTo(x-6,-7);c.moveTo(x,0);c.lineTo(x-6,7);}c.lineWidth=1.8;c.strokeStyle='rgba(120,70,20,.6)';c.stroke();c.restore();}
const CRUST=[[0,'#fbd98f'],[.5,'#e7a44c'],[1,'#ad6a22']];
function crimp(a){ell(Math.cos(a)*132,8+Math.sin(a)*45,15,10,a+PI/2);shape(rad(Math.cos(a)*128,4+Math.sin(a)*44,1,18,[[0,'#ffe2a6'],[.6,'#e7a44c'],[1,'#b8762c']]),2.5,O);}
function pieTop(){ell(0,8,142,50);shape(lin(0,-42,0,58,CRUST),4,O);
  const A=[...Array(32).keys()].map(k=>k/32*PI*2);for(const a of A.filter(a=>Math.sin(a)<0))crimp(a);
  ell(0,6,116,36);shape(rad(-24,-6,4,124,[[0,'#ffb35e'],[.5,'#ec7a20'],[1,'#a8480c']]),3,'rgba(90,40,5,.8)');
  ell(-34,-6,52,10,-.05);c.fillStyle='rgba(255,255,255,.18)';c.fill();
  for(let i=0;i<30;i++){ell((hr(i,4)-.5)*190,6+(hr(i,5)-.5)*52,1.6,1,0);c.fillStyle='rgba(110,45,5,.45)';c.fill();}
  for(const a of A.filter(a=>Math.sin(a)>=0))crimp(a);
  for(const [x,y,r] of [[-74,-4,-.4],[70,-8,.5],[-50,22,.2],[56,22,-.3]]){c.save();c.translate(x,y);c.rotate(r);pLeaf(.85);c.restore();}}
function pie(){platter(86,152,18,'#e67700');
  c.beginPath();c.moveTo(-140,8);c.lineTo(-118,60);c.quadraticCurveTo(0,90,118,60);c.lineTo(140,8);c.closePath();shape(lin(0,8,0,84,[[0,'#d9913a'],[1,'#8a4e16']]),4,O);
  c.save();c.beginPath();c.moveTo(-140,8);c.lineTo(-118,60);c.quadraticCurveTo(0,90,118,60);c.lineTo(140,8);c.closePath();c.clip();c.strokeStyle='rgba(100,50,10,.4)';c.lineWidth=3;
  for(let k=-9;k<=9;k++){c.beginPath();c.moveTo(k*15,20);c.lineTo(k*13,90);c.stroke();}c.restore();
  pieTop();c.save();c.translate(0,0);swirl();c.restore();}
function wedge(i){c.save();c.rotate((hr(i)-.5)*1.2);c.beginPath();c.moveTo(-36,-8);c.lineTo(34,-16);c.lineTo(6,24);c.closePath();shape(lin(-30,0,30,0,[[0,'#ffb35e'],[1,'#c85a10']]),3,O);
  c.beginPath();c.moveTo(-38,-6);c.lineTo(36,-14);c.lineWidth=12;c.strokeStyle=O;c.lineCap='round';c.stroke();c.lineWidth=8;c.strokeStyle='#e7a44c';c.stroke();
  for(let k=0;k<4;k++){ell(-28+k*20,-8-k*2,7,5);shape('#f4c06a',2,O);}c.restore();}
function crustBit(i){c.save();c.rotate(hr(i)*6);blob(8+(i%3)*4,i,7,.45);shape(lin(0,-10,0,10,CRUST),2,O);c.restore();}
const pieO={h:204,w:300,rot:-PI*1.1,burst:600,up:1.35,spin:13,draw:pie,
  parts(){const o=[];
    for(let i=0;i<6;i++)o.push({dx:((i*53)%200)-100,dy:-20+((i*29)%40),h:36,rest:14,drag:.6,draw:()=>wedge(i)});
    o.push({dx:10,dy:-60,h:60,rest:26,drag:.6,draw:()=>{c.save();c.translate(0,20);swirl();c.restore();}});
    for(let i=0;i<4;i++)o.push({dx:(i-1.5)*60,dy:-40,h:16,rest:6,drag:.8,draw:()=>pLeaf(.85)});
    for(let i=0;i<12;i++)o.push({dx:((i*41)%220)-110,dy:-20+((i*17)%60),h:16,rest:6,drag:.7,draw:()=>crustBit(i)});
    for(let i=0;i<8;i++)o.push({dx:((i*31)%200)-100,dy:-70,h:14,rest:5,drag:1.2,draw:()=>{blob(9+(i%3)*3,i+20,8,.4);shape('#ffffff',2.5,O);}});
    for(let i=0;i<16;i++)o.push({dx:((i*37)%200)-100,dy:-40+((i*13)%70),h:8,rest:3,drag:1.6,vmax:300,flut:40,g:.85,draw:()=>drop(i,'#ec7a20')});
    for(let i=0;i<6;i++)o.push({dx:((i*53)%220)-110,dy:80,h:30,rest:10,drag:.8,draw:()=>cshard(i+9,PLT,'#ffffff',34+(i%3)*8,.45)});
    for(let i=0;i<20;i++)o.push({dx:((i*41)%260)-130,dy:-80+((i*17)%120),h:10,rest:3,drag:2.2,vmax:220,flut:100,g:.6,draw:()=>sugar(i)});
    for(let i=0;i<6;i++)o.push({dx:(i-3)*32,dy:40,h:20,rest:8,drag:2.6,vmax:120,flut:50,g:.3,draw:()=>puff(i,'rgba(255,245,230,.85)')});
    return o;},
  decal(x,g){burst(x,g,'#ffffff','#ffa94d',40,1.1);const u=Math.min(1,g*1.3);
    ell(x,F+10,130*u+30,20);c.fillStyle='rgba(0,0,0,.2)';c.fill();
    puddle(x,F+4,50+120*u,12+14*u,4,rad(x-20,F,5,160,[[0,'#ffb35e'],[.6,'#e8701c'],[1,'#a8480c']]));
    puddle(x-14,F-2,20+34*u,6+6*u,6,lin(0,F-10,0,F+6,[[0,'#ffffff'],[1,'#efe4d4']]),2.5);
    for(let i=0;i<10;i++){c.save();c.translate(x+(hr(i,4)-.5)*300*(.5+.5*u),F-2-hr(i,5)*6*u);crustBit(i+30);c.restore();}
    for(let i=0;i<6;i++){c.save();c.translate(x+(hr(i,7)-.5)*320*(.5+.5*u),F-2);c.scale(1,.6);cshard(i+60,PLT,'#ffffff',26,.4);c.restore();}
    for(let i=0;i<14;i++){const px=x+(hr(i,3)-.5)*360*(.4+.6*g),py=F+hr(i,4)*30-6;puddle(px,py,4+hr(i)*7,2+hr(i)*3,i,'#e8701c',1.5);}}};

// ================= 4 — LEGEND: YULE LOG CAKE =================
// chocolate bark log with a cream-spiral cut end + a branch stub, powdered-sugar snow, meringue mushrooms, holly + berries,
// on a gold plate with a golden glow + twinkling sparkles -> heavy SPLAT: log chunks, spiral slices, mushrooms, gold shards
function spiralFace(x,y,rx,ry){ell(x,y,rx,ry);shape(rad(x-rx*.3,y-ry*.3,2,ry*1.2,[[0,'#dca066'],[1,'#a8642c']]),3.5,O);
  c.save();ell(x,y,rx,ry);c.clip();c.beginPath();for(let t=0;t<=5.4*PI;t+=.12){const r=t/(5.4*PI);c.lineTo(x+Math.cos(t)*rx*.86*r,y+Math.sin(t)*ry*.86*r);}
  c.lineWidth=Math.max(2,ry*.14);c.strokeStyle='#fff6e6';c.lineCap='round';c.stroke();c.restore();
  ell(x,y,rx-ry*.05,ry*.95);c.lineWidth=Math.max(3,ry*.12);c.strokeStyle='#3a1a06';c.stroke();ell(x,y,rx,ry);c.lineWidth=3;c.strokeStyle=O;c.stroke();}
const BARK=[[0,'#8a5230'],[.3,'#5e2f12'],[.75,'#3d1a07'],[1,'#220c02']];
function barkLines(x0,x1,y0,y1,s){c.lineCap='round';for(let y=y0;y<y1;y+=11){for(const [col,w,d] of [['rgba(20,6,0,.6)',3,0],['rgba(170,110,70,.35)',2,3]]){c.beginPath();for(let x=x0;x<=x1;x+=8){const yy=y+d+Math.sin(x*.05+y*.3+s)*3+Math.sin(x*.13+y)*1.5;x===x0?c.moveTo(x,yy):c.lineTo(x,yy);}c.lineWidth=w;c.strokeStyle=col;c.stroke();}}}
function mush(s=1){c.save();c.scale(s,s);c.beginPath();c.roundRect(-7,-4,14,24,6);shape(lin(-7,0,7,0,[[0,'#f8f0e0'],[1,'#e0d2b8']]),2.5,O);
  c.beginPath();c.moveTo(-22,0);c.bezierCurveTo(-22,-28,22,-28,22,0);c.quadraticCurveTo(0,6,-22,0);c.closePath();shape(lin(0,-24,0,4,[[0,'#ffffff'],[1,'#efe2cc']]),2.5,O);
  for(let i=0;i<8;i++){ell(-14+hr(i,3)*28,-16+hr(i,4)*12,1.6,1.1);c.fillStyle='rgba(110,55,20,.6)';c.fill();}gloss(-8,-14,5,2.5,-.4,.8);c.restore();}
function logBody(){c.beginPath();c.roundRect(-150,-46,252,120,[46,0,0,46]);}
function yuleLog(){logBody();shape(lin(0,-46,0,74,BARK),4.5,O);c.save();logBody();c.clip();barkLines(-150,104,-40,72,1);
  ell(-20,60,170,30);c.fillStyle='rgba(0,0,0,.25)';c.fill();c.restore();logBody();c.lineWidth=4.5;c.strokeStyle=O;c.stroke();
  drips(-120,-44,96,-44,9,3,9);
  c.beginPath();c.moveTo(-74,-38);c.lineTo(-70,-90);c.lineTo(-30,-90);c.lineTo(-26,-38);c.closePath();shape(lin(-74,0,-26,0,[[0,'#3d1a07'],[.4,'#7a4422'],[1,'#2a1004']]),4,O);
  c.save();c.beginPath();c.moveTo(-74,-38);c.lineTo(-70,-90);c.lineTo(-30,-90);c.lineTo(-26,-38);c.closePath();c.clip();c.strokeStyle='rgba(20,6,0,.55)';c.lineWidth=2.5;for(let x=-66;x<-30;x+=9){c.beginPath();c.moveTo(x,-88);c.quadraticCurveTo(x+4,-64,x,-40);c.stroke();}c.restore();
  ell(-50,-36,30,7);c.fillStyle=ICE;c.fill();
  spiralFace(-50,-90,21,9);spiralFace(102,14,32,60);
  for(let i=0;i<60;i++){ell(-130+hr(i,1)*230,-46+hr(i,2)*30*hr(i,3),1.6,1.6);c.fillStyle='rgba(255,255,255,.85)';c.fill();}
  c.save();c.translate(-112,-50);holly(1,-.5+PI);holly(1,.3);c.translate(-2,-6);for(const [x,y] of [[-8,0],[8,-2],[0,-12]]){c.save();c.translate(x,y);berry(9);c.restore();}c.restore();
  c.save();c.translate(36,-46);mush(1);c.restore();c.save();c.translate(64,-40);mush(.7);c.restore();}
function yule(){ell(0,10,200,200);c.fillStyle=rad(0,10,20,200,[[0,'rgba(255,214,90,.45)'],[1,'rgba(255,214,90,0)']]);c.fill();
  ell(0,94,168,24);shape(lin(-168,0,168,0,GOLDS),4,O);ell(0,90,138,15);shape(lin(-138,0,138,0,[[0,'#e9ecef'],[.5,'#ffffff'],[1,'#ced4da']]),2.5,'rgba(120,90,20,.6)');
  yuleLog();c.save();c.translate(-138,96);mush(.8);c.restore();c.save();c.translate(142,94);mush(.75);c.restore();
  for(let i=0;i<12;i++)sparkleStar(i,(hr(i,9)-.5)*330,-150+hr(i,10)*250,8+hr(i,11)*8);}
function logChunk(i,s=1){c.save();c.rotate((hr(i)-.5)*1.4);c.scale(s,s);c.beginPath();c.roundRect(-34,-24,56,48,[14,4,4,14]);shape(lin(0,-24,0,24,BARK),3,O);
  c.save();c.beginPath();c.roundRect(-34,-24,56,48,[14,4,4,14]);c.clip();barkLines(-34,22,-20,24,i);c.restore();
  c.beginPath();c.moveTo(-30,-24);c.lineTo(20,-24);c.lineWidth=5;c.strokeStyle=ICE;c.stroke();spiralFace(22,0,10,24);c.restore();}
const CHOC=[[0,'#2a1004'],[.4,'#6b3a17'],[1,'#2a1004']];
const yuleO={h:236,w:340,rot:-PI*0.95,burst:600,up:1.4,spin:11,draw:yule,
  parts(){const o=[];
    for(let i=0;i<7;i++)o.push({dx:((i*41)%200)-100,dy:-30+((i*29)%90),h:48,rest:22,drag:.6,draw:()=>logChunk(i,1+(i%3)*.15)});
    for(let i=0;i<4;i++)o.push({dx:(i-1.5)*56,dy:-20,h:40,rest:6,drag:.6,draw:()=>spiralFace(0,0,12+(i%2)*4,26+(i%2)*6)});
    for(let i=0;i<3;i++)o.push({dx:(i-1)*70,dy:-80,h:30,rest:14,drag:.6,draw:()=>mush(1)});
    for(let i=0;i<3;i++)o.push({dx:(i-1)*50,dy:-110,h:30,rest:8,drag:.8,draw:()=>holly(1,hr(i,3)*6)});
    for(let i=0;i<5;i++)o.push({dx:(i-2)*36,dy:-120,h:20,rest:9,drag:.5,draw:()=>berry(9)});
    for(let i=0;i<8;i++)o.push({dx:((i*53)%220)-110,dy:-20,h:24,rest:8,drag:.8,draw:()=>cshard(i+11,CHOC,'#fff6e6',24+(i%3)*6)});
    for(let i=0;i<6;i++)o.push({dx:((i*53)%220)-110,dy:110,h:30,rest:10,drag:.8,draw:()=>cshard(i+3,GOLDS,'#ffffff',36+(i%3)*8,.45)});
    for(let i=0;i<8;i++)o.push({dx:((i*31)%200)-100,dy:-90,h:14,rest:5,drag:1.2,draw:()=>{blob(9+(i%3)*3,i+20,8,.4);shape('#fff6e6',2.5,O);}});
    for(let i=0;i<20;i++)o.push({dx:((i*37)%240)-120,dy:-40+((i*13)%90),h:8,rest:3,drag:.8,draw:()=>{blob(5+(i%3)*2,i,6,.5);shape(i%3?'#4a230b':'#7a4422',1.2,'rgba(0,0,0,.6)');}});
    for(let i=0;i<34;i++)o.push({dx:((i*41)%300)-150,dy:-120+((i*17)%140),h:10,rest:3,drag:2.2,vmax:220,flut:100,g:.6,draw:()=>{const tw=.6+.4*Math.sin(FR*.7+i);star(0,0,(8+(i%3)*3)*tw,3,4);shape(i%3?'#ffe066':'#ffffff',1.2,'rgba(140,90,0,.6)');}});
    for(let i=0;i<7;i++)o.push({dx:(i-3.5)*34,dy:40,h:20,rest:8,drag:2.6,vmax:120,flut:50,g:.3,draw:()=>puff(i,'rgba(255,255,255,.88)')});
    return o;},
  decal(x,g){burst(x,g,'#fff3bf','#ffd43b',50,1.4);const u=Math.min(1,g*1.3);
    ell(x,F+12,(180*u+40),24);c.fillStyle='rgba(0,0,0,.26)';c.fill();
    ell(x,F+6,(150+110*u),22+10*u);c.fillStyle=rad(x,F+6,10,260,[[0,'rgba(255,224,102,.55)'],[1,'rgba(255,224,102,0)']]);c.fill();
    puddle(x,F-4,70+60*u,22+10*u,7,rad(x-30,F-20,5,140,[[0,'#7a4422'],[.6,'#4a230b'],[1,'#2a1004']]));
    puddle(x-6,F-14,36+40*u,9+6*u,2,lin(0,F-24,0,F,[[0,'#ffffff'],[1,'#f1e6d6']]),3);
    for(let i=0;i<8;i++){c.save();c.translate(x+(hr(i,4)-.5)*300*(.5+.5*u),F-4);c.rotate((hr(i,6)-.5)*.5);c.scale(1,.6);cshard(i+40,GOLDS,'#ffffff',30,.4);c.restore();}
    for(let i=0;i<30;i++){c.save();c.translate(x+((hr(i,1)-.5)*440)*(.4+.6*g),F+hr(i,2)*30-6);ell(0,0,4+(i%3),3);shape(i%4?'#3d1a07':'#fff6e6',1,'rgba(0,0,0,.5)');c.restore();}
    c.save();c.translate(x+34,F-26-6*u);holly(1,-.2);c.translate(-12,-6);berry(9);c.restore();
    for(let i=0;i<16;i++)sparkleStar(i,x+(hr(i,7)-.5)*360*u,F-20-hr(i,8)*90,12);}};
const GOLDS=[[0,'#a87400'],[.35,'#ffe066'],[.6,'#ffd43b'],[1,'#8a5a00']];

// ---------- room: Christmas lights on the beat, snow in the window, red tablecloth, candles, gravy boat, cranberry bowl ----------
function cloth(){const y=880-2,n=20,w=(656-14)/n;c.beginPath();c.moveTo(14,y);c.lineTo(656,y);c.lineTo(656,y+60);for(let k=0;k<n;k++){const x=656-k*w;c.quadraticCurveTo(x-w/2,y+84,x-w,y+60);}c.closePath();
  shape(lin(0,y,0,y+84,[[0,'#e03131'],[1,'#8a1414']]),4,O);
  c.beginPath();c.moveTo(656,y+50);for(let k=0;k<n;k++){const x=656-k*w;c.quadraticCurveTo(x-w/2,y+72,x-w,y+50);}c.lineWidth=4;c.strokeStyle='#ffd43b';c.stroke();
  c.fillStyle='rgba(255,255,255,.22)';c.fillRect(18,y+3,634,5);}
function candle(x,y,hgt,ph){const fl=1+.12*Math.sin(FR*1.3+ph)+.06*Math.sin(FR*3.1+ph);
  ell(x,y-hgt-20,46,46);c.fillStyle=rad(x,y-hgt-20,2,48,[[0,'rgba(255,214,120,.55)'],[1,'rgba(255,214,120,0)']]);c.fill();
  c.beginPath();c.roundRect(x-11,y-hgt,22,hgt-8,4);shape(lin(x-11,0,x+11,0,[[0,'#8a1414'],[.4,'#f03e3e'],[1,'#7a0a10']]),3,O);
  c.beginPath();c.moveTo(x-11,y-hgt+2);c.quadraticCurveTo(x-6,y-hgt+18,x-2,y-hgt+4);c.lineWidth=5;c.strokeStyle='#ff8787';c.stroke();
  c.beginPath();c.moveTo(x,y-hgt);c.lineTo(x,y-hgt-6);c.lineWidth=2;c.strokeStyle='#222';c.stroke();
  c.save();c.translate(x,y-hgt-6);c.scale(fl,fl);c.beginPath();c.moveTo(0,-26);c.bezierCurveTo(9,-12,9,0,0,2);c.bezierCurveTo(-9,0,-9,-12,0,-26);c.closePath();
  c.fillStyle=rad(0,-6,1,18,[[0,'#ffffff'],[.35,'#fff3bf'],[.7,'#ffd43b'],[1,'#ff922b']]);c.fill();c.restore();
  ell(x,y-6,26,7);shape(lin(x-26,0,x+26,0,GOLDS),3,O);c.beginPath();c.roundRect(x-6,y-14,12,10,2);shape('#ffd43b',2,O);}
function gravyBoat(x,y){c.save();c.translate(x,y);ell(0,-4,40,7);shape('#e9ecef',3,O);
  c.beginPath();c.moveTo(-40,-38);c.quadraticCurveTo(-36,-6,0,-8);c.quadraticCurveTo(34,-6,38,-36);c.lineTo(62,-48);c.lineTo(40,-30);c.closePath();
  c.beginPath();c.moveTo(-44,-38);c.lineTo(36,-38);c.lineTo(64,-50);c.quadraticCurveTo(50,-34,40,-28);c.quadraticCurveTo(30,-4,0,-6);c.quadraticCurveTo(-40,-6,-44,-38);c.closePath();
  shape(lin(-44,0,64,0,[[0,'#adb5bd'],[.4,'#ffffff'],[1,'#ced4da']]),3.5,O);
  ell(-4,-38,40,7);shape(rad(-14,-40,1,40,[[0,'#a9622c'],[1,'#5e2c0e']]),2.5,O);
  c.beginPath();c.moveTo(-44,-32);c.bezierCurveTo(-70,-36,-66,-10,-40,-14);c.lineWidth=7;c.strokeStyle=O;c.stroke();c.lineWidth=4;c.strokeStyle='#f1f3f5';c.stroke();
  c.beginPath();c.moveTo(-36,-24);c.lineTo(30,-24);c.lineWidth=3;c.strokeStyle='#c92a2a';c.stroke();c.restore();}
function cranBowl(x,y){c.save();c.translate(x,y);c.beginPath();c.moveTo(-44,-34);c.quadraticCurveTo(-40,0,0,0);c.quadraticCurveTo(40,0,44,-34);c.closePath();shape(lin(-44,0,44,0,[[0,'#adb5bd'],[.4,'#ffffff'],[1,'#ced4da']]),3.5,O);
  c.beginPath();c.moveTo(-38,-18);c.quadraticCurveTo(0,-8,38,-18);c.lineWidth=3;c.strokeStyle='#2b8a3e';c.stroke();
  ell(0,-34,44,9);shape('#ffffff',3,O);ell(0,-35,38,7);c.fillStyle=rad(-10,-38,1,40,[[0,'#ff6b6b'],[1,'#8a0f0f']]);c.fill();
  for(let i=0;i<7;i++){c.save();c.translate(-26+i*9,-38+(i%2)*4);cran(5);c.restore();}c.save();c.translate(16,-42);c.rotate(.4);c.scale(.6,.6);holly(1,0);c.restore();c.restore();}
function lights(){const x0=-20,x1=700,y0=594,sag=42;c.beginPath();for(let t=0;t<=1;t+=.05)c.lineTo(x0+(x1-x0)*t,y0+Math.sin(t*PI)*sag);c.lineWidth=3;c.strokeStyle='#123d1f';c.stroke();
  const C=['#ff4d4d','#ffd43b','#51cf66','#4dabf7','#f783ac'];for(let k=0;k<15;k++){const t=(k+.5)/15,x=x0+(x1-x0)*t,y=y0+Math.sin(t*PI)*sag+4;const col=C[k%5];const on=(k+BEAT)%2===0;
    if(on){ell(x,y+16,34,34);c.fillStyle=rad(x,y+16,2,36,[[0,col],[.35,col+'88'],[1,'rgba(0,0,0,0)']]);c.globalAlpha=.55;c.fill();c.globalAlpha=1;}
    c.beginPath();c.roundRect(x-6,y-4,12,10,2);shape('#2b5a2b',2,O);ell(x,y+17,8,12);shape(on?rad(x-2,y+12,1,14,[[0,'#ffffff'],[.4,col],[1,col]]):'#4a3b3b',2.5,O);if(on)gloss(x-3,y+12,2,4,0,.8);}}
function windowSnow(f){const wx=730,wy=430,ww=260,wh=330;c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();
  c.fillStyle='#ffffff';c.beginPath();c.moveTo(wx,wy+wh);for(let x=wx;x<=wx+ww;x+=10)c.lineTo(x,wy+wh-22-Math.sin(x*.05)*10);c.lineTo(wx+ww,wy+wh);c.closePath();c.fill();
  for(let i=0;i<46;i++){const sp=1+(i%3),y=wy+((hr(i,2)*wh+f/240*wh*sp)%wh),x=wx+hr(i)*ww+Math.sin(f/240*PI*2*sp+i)*8;ell(x,y,1.6+hr(i,4)*2.2,1.6+hr(i,4)*2.2);c.fillStyle='rgba(255,255,255,.9)';c.fill();}
  c.restore();c.fillStyle='#e9dcc6';c.fillRect(wx+ww/2-7,wy,14,wh);c.fillRect(wx,wy+wh/2-7,ww,14);
  c.beginPath();c.moveTo(wx-30,wy+wh+18);for(let x=wx-30;x<=wx+ww+30;x+=12)c.quadraticCurveTo(x+6,wy+wh+6-hr(x)*6,x+12,wy+wh+18);c.closePath();c.fillStyle='#ffffff';c.fill();
  c.beginPath();c.moveTo(wx-16,wy-14);for(let x=wx-16;x<=wx+ww+16;x+=12)c.quadraticCurveTo(x+6,wy-26-hr(x,3)*6,x+12,wy-14);c.closePath();c.fillStyle='#ffffff';c.fill();}
function onTable(f){FR=f;const f0=((f-TL.offset)%TL.total+TL.total)%TL.total;BEAT=Math.floor((f0-12+240)/7.5);
  const y=880;windowSnow(f);lights();cloth();candle(62,y,120,0);candle(120,y,96,2);gravyBoat(236,y);cranBowl(370,y);}
return {tag:'CHALLENGE #43',ask:'WHICH CHRISTMAS DISH WOULD YOU SAVE? &darr;',askStyle:{background:'#fff5f5',color:'#c92a2a',border:'5px solid #c92a2a',fontSize:'36px',left:'60px',right:'60px',boxShadow:'0 0 0 4px #fff5f5, 0 10px 40px rgba(0,0,0,.6)'},
 secret:{title:'DINNER SAVED!'},
 palette:{wallTop:'#0b3a24',wallBot:'#1f7a4d',sky1:'#0a1633',sky2:'#3b5b94',night:true,floorA:'#fff4e6',floorB:'#c92a2a'},
 objects:{turkey:turkeyO,ham:hamO,pie:pieO,yule:yuleO},onTable};};
