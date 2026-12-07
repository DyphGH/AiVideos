// Video #57 — BREAKFAST CRIMES: four cursed breakfasts slide off the table and SQUISH/SPLASH on the floor (original illustrations, no brands)
//  1 CEREAL WITH ORANGE JUICE — blue bowl full of OJ instead of milk, rainbow cereal rings, orange slice on the rim   word PULP
//  2 KETCHUP PANCAKES — golden pancake stack, butter pat, KETCHUP instead of syrup dripping down the sides            word TOMATO
//  3 MAYO + SUGAR TOAST — toast slice standing on a plate, thick mayo spread, sugar crystals + sugar cubes             word SUGAR
//  4 LEGEND: COFFEE WITH A RAW EGG — big red "GOOD MORNING" mug, raw egg (yolk + white) floating, cracked shells      word YOLK
// Helpers (gloss/blob/pool/half/squashed/bottle) adapted from v44 (donut crimes). Room: sunrise purple→coral wall, blue/cream checker floor.
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1a10';
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function blob(col,i,r=12,st=O){ell(0,0,r+(i%3)*4,r*.8+(i%2)*3,i);shape(col,2.5,st);ell(-r*.3,-r*.3,r*.3,r*.18,i);c.fillStyle='rgba(255,255,255,.45)';c.fill();}
function pool(x,g,R,col,n=24,seedK=2.7,yo=2){c.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=(R+Math.sin(i*seedK)*R*.2)*g;c.lineTo(x+Math.cos(a)*r*1.45,H.FLOOR_Y+yo+Math.sin(a)*r*0.27);}c.closePath();c.fillStyle=col;c.fill();}
const half=(f,side,k=.62,ty=0)=>()=>{c.save();c.scale(k,k);c.translate(-side*55,ty);c.beginPath();c.rect(side<0?-220:0,-300,220,600);c.clip();f();c.restore();};
const hr=i=>{const s=Math.sin(i*12.9898+4.1)*43758.5453;return s-Math.floor(s);};
function plate(){ell(0,156,150,18);shape(lin(0,140,0,175,[[0,'#ffffff'],[1,'#c9d3de']]),4,'#3a4a5a');ell(0,152,120,10);c.fillStyle='rgba(120,140,160,.25)';c.fill();}
function squashed(x,g,R,cols,yo=0){const y=H.FLOOR_Y-4+yo;c.save();c.translate(x,y);c.scale(g*1.35,g*1.35);c.beginPath();
  for(let i=0;i<=28;i++){const a=Math.PI+i/28*Math.PI;const r=R*(1+Math.sin(i*2.1)*.08);c.lineTo(Math.cos(a)*r*1.5,Math.sin(a)*r*.38);}
  for(let i=0;i<=16;i++){const xx=R*1.5-i/16*R*3;c.lineTo(xx,6+(i%3===1?10:0)+Math.sin(i*1.7)*3);}c.closePath();
  shape(rad(-R*.4,-R*.25,2,R*1.6,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]),4,O);gloss(-R*.6,-R*.22,R*.3,R*.05,-.05,.75);c.restore();}
function drip(x,y0,w,l,cA,cB,st){c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w*.7,y0+l);c.arc(x,y0+l,w*.7,Math.PI,0,true);c.lineTo(x+w,y0);c.closePath();shape(lin(0,y0,0,y0+l,[[0,cA],[1,cB]]),3,st);gloss(x-w*.3,y0+l*.6,2.5,5,0,.6);}
function shard(col,dk,i,s=1){c.save();c.scale(s,s);c.beginPath();c.moveTo(-24,-10);c.lineTo(8+(i%3)*5,-18);c.lineTo(26,6);c.lineTo(-6,16+(i%2)*5);c.closePath();shape(lin(-20,-16,20,14,[[0,col],[1,dk]]),3.5,O);c.restore();}
function wob(x,y,rx,ry,k=0,n=26,a=.09){c.beginPath();for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,r=1+Math.sin(i*3.1+k)*a;c.lineTo(x+Math.cos(t)*rx*r,y+Math.sin(t)*ry*r);}c.closePath();}
function flat(x,g,s,fn){c.save();c.translate(x,H.FLOOR_Y);c.scale(g*s,g*s*.6);fn();c.restore();}
// ================= 1 — CEREAL WITH ORANGE JUICE =================
const OJ=['#ffe45a','#ff9500','#a84a00'];const CER=['#ff2d55','#ffd60a','#34c759','#0a84ff','#bf5af2','#ff6a00','#ffffff'];
function loop(x,y,r,col,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.ellipse(0,0,r,r*.66,0,0,Math.PI*2);c.ellipse(0,0,r*.4,r*.24,0,0,Math.PI*2,true);
  c.fillStyle=col;c.fill('evenodd');c.lineWidth=3;c.strokeStyle='rgba(50,15,0,.8)';c.stroke();ell(-r*.25,-r*.38,r*.32,r*.1,-.2);c.fillStyle='rgba(255,255,255,.5)';c.fill();c.restore();}
function oslice(x,y,R,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.arc(0,0,R,Math.PI,0);c.closePath();shape('#ff8a00',4,'#7a3a00');
  c.beginPath();c.arc(0,0,R*.84,Math.PI,0);c.closePath();shape(rad(0,0,2,R,[[0,'#fff6c0'],[1,'#ffb020']]),2,'#ffd27a');
  c.lineWidth=3;c.strokeStyle='#fff4d0';for(let k=1;k<6;k++){const a=Math.PI+k*Math.PI/6;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*R*.82,Math.sin(a)*R*.82);c.stroke();}c.restore();}
const BR=148,BY=40;
function bowlFull(){ell(0,168,64,10);shape('#0a3ea8',4,'#06204a');
  ell(0,BY,BR,42);shape(lin(0,BY-42,0,BY+42,[[0,'#06204a'],[1,'#1d5fd0']]),5,'#06204a');
  wob(0,BY+4,BR-14,32,1,30,.03);shape(rad(-40,BY-8,6,BR,[[0,'#fff6b0'],[.35,OJ[0]],[1,OJ[1]]]),3,OJ[2]);
  for(let i=0;i<18;i++){ell(-112+hr(i)*224,BY-16+hr(i+5)*36,5,2.6,hr(i)*3);c.fillStyle='rgba(255,140,0,.85)';c.fill();}
  for(let i=0;i<14;i++){const a=i*2.399,rr=.35+hr(i+2)*.6;loop(Math.cos(a)*(BR-40)*rr,BY+Math.sin(a)*24*rr,18,CER[i%7],hr(i)*.8-.4);}
  c.beginPath();c.moveTo(-BR,BY);c.bezierCurveTo(-BR+4,BY+108,-84,164,-56,164);c.lineTo(56,164);c.bezierCurveTo(84,164,BR-4,BY+108,BR,BY);c.ellipse(0,BY,BR,42,0,0,Math.PI);c.closePath();
  shape(lin(-BR,0,BR,0,[[0,'#0a3ea8'],[.3,'#3a86ff'],[.55,'#5aa0ff'],[1,'#0a3ea8']]),5,'#06204a');
  for(let i=0;i<7;i++){const x=-104+i*35,y=BY+58+Math.sin(i*1.1)*4+Math.abs(i-3)*-4;ell(x,y+Math.abs(x)*.12,9,7);c.fillStyle='#ffffff';c.fill();}
  gloss(-98,BY+48,12,32,.35,.45);
  c.beginPath();c.ellipse(0,BY,BR,42,0,0,Math.PI*2);c.lineWidth=9;c.strokeStyle='#9cc6ff';c.stroke();c.lineWidth=3;c.strokeStyle='#06204a';c.stroke();}
function cerealTop(){bowlFull();
  loop(-30,BY-22,22,CER[0],.3);loop(16,BY-30,22,CER[1],-.2);loop(-6,BY-48,20,CER[3],.1);loop(44,BY-14,20,CER[2],.5);loop(-66,BY-8,20,CER[4],-.4);
  oslice(122,BY-4,54,.55);gloss(-70,BY-10,24,5,-.1,.5);}
const cerO={draw:cerealTop,top:-40,rot:Math.PI*0.55,burst:440,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:110,h:44,rest:20,draw:half(bowlFull,-1)},{dx:40,dy:110,h:44,rest:20,draw:half(bowlFull,1)}];
    for(let i=0;i<6;i++)o.push({dx:((i*47)%220)-110,dy:120,h:22,rest:9,draw:()=>shard('#5aa0ff','#0a3ea8',i)});
    for(let i=0;i<16;i++)o.push({dx:((i*31)%230)-115,dy:20,h:12,rest:5,drag:.4,draw:()=>blob(i%3?OJ[1]:OJ[0],i,12,OJ[2])});
    for(let i=0;i<18;i++)o.push({dx:((i*43)%240)-120,dy:-20,h:14,rest:6,drag:.3,draw:()=>loop(0,0,18,CER[i%7],i)});
    o.push({dx:80,dy:-30,h:30,rest:14,draw:()=>oslice(0,10,50,.2)});return o;},
  decal(x,g){pool(x,g,156,'rgba(255,150,0,.95)',26,2.6);pool(x-70,g,52,'rgba(255,228,90,.95)',20,3.1,4);pool(x+78,g,42,'rgba(200,100,0,.93)',18,2.2,3);
    squashed(x-10,g,52,['#fff0a0','#ffa000','#b05a00']);
    for(let i=0;i<14;i++){c.save();c.translate(x+(-180+hr(i+3)*360)*g,H.FLOOR_Y+(-8+hr(i+7)*22)*g);c.scale(g,g*.8);loop(0,0,17,CER[i%7],i*.7);c.restore();}
    for(let i=0;i<4;i++){c.save();c.translate(x+(-150+i*100)*g,H.FLOOR_Y+4*g);c.scale(g*.9,g*.6);c.rotate(i*1.3);shard('#5aa0ff','#0a3ea8',i);c.restore();}}};
// ================= 2 — KETCHUP PANCAKES =================
const KC=['#ff4b3e','#d00000','#4a0000'];
function cake(y,dx,rx=128,ry=36,th=24){c.save();c.translate(dx,0);c.beginPath();c.ellipse(0,y,rx,ry,0,Math.PI,0);c.lineTo(rx,y+th);c.ellipse(0,y+th,rx,ry,0,0,Math.PI);c.closePath();
  shape(lin(0,y,0,y+ry+th,[[0,'#f0b060'],[.5,'#c8701e'],[1,'#7a3c0a']]),4,'#4a2205');
  ell(0,y,rx,ry);shape(rad(-30,y-10,5,rx,[[0,'#ffe6a8'],[.55,'#f2b45a'],[1,'#c97a24']]),4,'#4a2205');
  for(let i=0;i<7;i++){ell(-80+hr(i+dx)*160,y-16+hr(i+9)*30,4,2.4);c.fillStyle='rgba(160,80,10,.45)';c.fill();}c.restore();}
const CK=[[110,-4],[80,6],[50,-6],[20,4]];
function stack(){for(const [y,dx] of CK)cake(y,dx);}
function ketchupTop(){const y=20,dx=4;
  for(const [x,w,l] of [[-96,10,48],[-52,9,84],[-6,11,62],[40,9,96],[86,10,52]]){const fy=y+36*Math.sqrt(Math.max(0,1-((x-dx)/128)**2))-6;drip(x,fy,w,l,KC[0],KC[1],KC[2]);}
  wob(dx,y,96,26,.5,30,.1);shape(rad(-20,y-10,4,100,[[0,'#ff8a7a'],[.4,KC[0]],[1,KC[1]]]),4,KC[2]);gloss(-30,y-10,30,6,-.1,.55);gloss(40,y+6,14,3,-.1,.4);}
function butter(x,y){c.save();c.translate(x,y);c.beginPath();c.moveTo(-34,0);c.lineTo(0,-16);c.lineTo(34,0);c.lineTo(0,16);c.closePath();c.lineTo(0,30);c.lineTo(-34,14);c.closePath();
  c.moveTo(0,16);c.lineTo(34,0);c.lineTo(34,14);c.lineTo(0,30);c.closePath();shape('#ffe680',3.5,'#8a6a00');
  c.beginPath();c.moveTo(-34,0);c.lineTo(0,-16);c.lineTo(34,0);c.lineTo(0,16);c.closePath();shape('#fff6c0',3.5,'#8a6a00');gloss(-6,-4,10,3,-.4,.8);c.restore();}
function zz(y){c.beginPath();c.moveTo(-80,y);for(let i=1;i<=8;i++)c.quadraticCurveTo(-80+(i-.5)*20,y+(i%2?-14:14),-80+i*20,y);c.lineCap='round';c.lineWidth=12;c.strokeStyle=KC[2];c.stroke();c.lineWidth=8;c.strokeStyle=KC[0];c.stroke();c.lineWidth=2.5;c.strokeStyle='rgba(255,255,255,.55)';c.stroke();}
function pkBody(){stack();ketchupTop();}
function pancakeTop(){plate();stack();ketchupTop();butter(6,4);zz(-8);}
const pkO={draw:pancakeTop,top:-40,rot:Math.PI*0.55,burst:420,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:110,h:44,rest:20,draw:half(pkBody,-1)},{dx:40,dy:110,h:44,rest:20,draw:half(pkBody,1)},
    {dx:-95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
    {dx:95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}}];
    for(let i=0;i<3;i++)o.push({dx:-70+i*70,dy:40+i*20,h:30,rest:14,draw:()=>{c.save();c.scale(.55,.55);cake(-20,0);c.restore();}});
    o.push({dx:0,dy:-20,h:26,rest:12,draw:()=>butter(0,0)});
    for(let i=0;i<18;i++)o.push({dx:((i*37)%230)-115,dy:0,h:12,rest:5,drag:.4,draw:()=>blob(i%2?KC[0]:KC[1],i,12,KC[2])});
    for(let i=0;i<8;i++)o.push({dx:((i*53)%220)-110,dy:60,h:12,rest:5,drag:.5,draw:()=>blob('#f2b45a',i,10,'#4a2205')});return o;},
  decal(x,g){pool(x,g,150,'rgba(230,20,10,.95)',26,2.6);pool(x+72,g,48,'rgba(242,180,90,.95)',20,3.1,4);pool(x-70,g,44,'rgba(140,0,0,.93)',18,2.2,3);
    squashed(x-10,g,60,['#ffe0a0','#e8962e','#8a4a10']);c.save();c.translate(x-6,H.FLOOR_Y-16*g);c.scale(g*1.2,g*.5);wob(0,0,70,26,.3);shape(KC[0],4,KC[2]);c.restore();
    for(let i=0;i<2;i++)flat(x-110*g+i*230*g,g,.6,()=>cake(-30,0));}};
// ================= 3 — MAYO + SUGAR TOAST =================
function slicePath(){c.beginPath();c.moveTo(-104,150);c.lineTo(-108,-14);c.bezierCurveTo(-150,-34,-142,-122,-62,-116);c.bezierCurveTo(-34,-146,34,-146,62,-116);c.bezierCurveTo(142,-122,150,-34,108,-14);c.lineTo(104,150);c.closePath();}
function inset(k,fn){c.save();c.translate(0,22);c.scale(k,k);c.translate(0,-22);fn();c.restore();}
function sugar(x,y,s,r){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.rect(-s,-s,s*2,s*2);shape('rgba(255,255,255,.95)',1.6,'#7aa0c8');c.restore();}
function cube(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';
  c.beginPath();c.moveTo(-18,-6);c.lineTo(0,3);c.lineTo(0,24);c.lineTo(-18,14);c.closePath();shape('#e4ecf6',2.5,'#4a5a74');
  c.beginPath();c.moveTo(18,-6);c.lineTo(0,3);c.lineTo(0,24);c.lineTo(18,14);c.closePath();shape('#c6d4e6',2.5,'#4a5a74');
  c.beginPath();c.moveTo(0,-15);c.lineTo(18,-6);c.lineTo(0,3);c.lineTo(-18,-6);c.closePath();shape('#ffffff',2.5,'#4a5a74');
  for(let i=0;i<5;i++){ell(-10+hr(i)*20,-8+hr(i+4)*24,1.6,1.6);c.fillStyle='rgba(120,150,190,.6)';c.fill();}c.restore();}
function mayoSpread(){wob(0,14,78,92,.7,30,.07);shape(rad(-24,-20,4,110,[[0,'#ffffff'],[.6,'#fff8dc'],[1,'#eadca0']]),4,'#8a7a40');
  c.lineWidth=5;c.strokeStyle='rgba(220,200,140,.7)';for(const [y,w] of [[-30,40],[10,52],[50,36]]){c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y-18,w,y+4);c.stroke();}gloss(-34,-34,20,8,-.4,.85);}
function toastBody(){c.save();c.translate(14,-10);slicePath();shape('#7a3a08',5,'#3a1a04');c.restore();
  slicePath();shape(lin(-120,0,120,0,[[0,'#8a4a10'],[.4,'#d8892e'],[1,'#7a3a08']]),5,'#3a1a04');
  inset(.85,()=>{slicePath();shape(rad(-20,0,10,170,[[0,'#ffd98a'],[.6,'#eba84a'],[1,'#c8782a']]),0);});
  for(let i=0;i<22;i++){ell(-80+hr(i)*160,-90+hr(i+3)*220,3,2);c.fillStyle='rgba(170,100,30,.45)';c.fill();}
  mayoSpread();}
function squeeze(y0){c.beginPath();c.moveTo(-58,y0);for(let i=1;i<=6;i++)c.quadraticCurveTo(-58+(i-.5)*19.3,y0+(i%2?-22:22),-58+i*19.3,y0);c.lineCap='round';c.lineJoin='round';
  c.lineWidth=20;c.strokeStyle='#8a7a40';c.stroke();c.lineWidth=15;c.strokeStyle='#fff6d6';c.stroke();c.lineWidth=4;c.strokeStyle='rgba(255,255,255,.95)';c.stroke();}
function heap(x,y){c.beginPath();c.moveTo(x-48,y);c.quadraticCurveTo(x-30,y-30,x,y-40);c.quadraticCurveTo(x+30,y-30,x+48,y);c.quadraticCurveTo(x,y+10,x-48,y);c.closePath();
  shape(rad(x-12,y-26,2,56,[[0,'#ffffff'],[.7,'#f2f6fb'],[1,'#c6d4e6']]),3.5,'#5a6a80');for(let i=0;i<26;i++){ell(x-38+hr(i+40)*76,y-30+hr(i+60)*34,1.8,1.8);c.fillStyle=i%3?'rgba(120,150,190,.7)':'#ffffff';c.fill();}}
function toastTop(){plate();toastBody();squeeze(-40);squeeze(20);
  for(let i=0;i<40;i++)sugar(-66+hr(i+11)*132,-70+hr(i+21)*150,2.5+hr(i)*2,hr(i+1)*3);
  heap(-4,-62);cube(-58,74,.95);cube(56,90,.95);
  for(const [x,y] of [[-60,-20],[52,10],[22,-96],[-40,50]]){c.save();c.translate(x,y);c.fillStyle='#ffffff';c.beginPath();c.moveTo(0,-10);c.lineTo(2.5,-2.5);c.lineTo(10,0);c.lineTo(2.5,2.5);c.lineTo(0,10);c.lineTo(-2.5,2.5);c.lineTo(-10,0);c.lineTo(-2.5,-2.5);c.closePath();c.fill();c.restore();}}
const toO={draw:toastTop,top:-150,rot:Math.PI*0.5,burst:430,up:.95,spin:12,w:290,
  parts(){const o=[{dx:-40,dy:80,h:60,rest:24,draw:half(toastBody,-1)},{dx:40,dy:80,h:60,rest:24,draw:half(toastBody,1)},
    {dx:-95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
    {dx:95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}}];
    for(let i=0;i<10;i++)o.push({dx:((i*41)%230)-115,dy:20,h:14,rest:6,drag:.4,draw:()=>blob(i%2?'#c8701e':'#f5c46a',i,10,'#3a1a04')});
    for(let i=0;i<14;i++)o.push({dx:((i*29)%210)-105,dy:-20,h:14,rest:5,drag:.4,draw:()=>blob('#fffbe8',i,12,'#8a7a40')});
    for(let i=0;i<4;i++)o.push({dx:-75+i*50,dy:-60,h:26,rest:12,draw:()=>cube(0,0,1.2)});
    for(let i=0;i<20;i++)o.push({dx:((i*43)%240)-120,dy:-70,h:6,rest:3,drag:.3,draw:()=>sugar(0,0,4,i)});return o;},
  decal(x,g){pool(x,g,150,'rgba(255,250,226,.97)',26,2.4);pool(x+70,g,50,'rgba(245,196,106,.95)',20,3.1,4);pool(x-74,g,44,'rgba(200,120,40,.95)',18,2.2,3);
    squashed(x-10,g,58,['#fff2c8','#e8a040','#8a4a10']);c.save();c.translate(x-10,H.FLOOR_Y-14*g);c.scale(g*1.3,g*.5);wob(0,0,60,26,.2);shape('#fffbe8',4,'#8a7a40');c.restore();
    for(let i=0;i<4;i++){c.save();c.translate(x+(-150+i*100)*g,H.FLOOR_Y-6*g);c.scale(g,g);cube(0,0,1.1);c.restore();}
    for(let i=0;i<16;i++)sugar(x+(-170+hr(i+3)*340)*g,H.FLOOR_Y+(-6+hr(i+7)*20)*g,3*g+1,i);}};
// ================= 4 — LEGEND: COFFEE WITH A RAW EGG =================
const RD=['#ff5a4e','#e0201a','#7a0805'];
function shell(x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(-34,0);
  for(let i=0;i<=8;i++)c.lineTo(-34+i*8.5,i%2?-10:0);c.ellipse(0,0,34,44,0,0,Math.PI);c.closePath();
  shape(rad(-10,14,2,46,[[0,'#ffffff'],[.6,'#f6ead6'],[1,'#d8c4a2']]),3.5,'#6a5434');gloss(-14,18,6,12,.3,.6);c.restore();}
function egg(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();for(let i=0;i<=60;i++){const t=i/60*Math.PI*2,r=1+.12*Math.sin(t*3+.6)+.06*Math.sin(t*5+1);c.lineTo(Math.cos(t)*58*r,4+Math.sin(t)*17*r);}c.closePath();shape('rgba(255,252,236,.92)',3,'#b8a880');
  ell(-2,-2,30,18);shape(rad(-10,-10,2,34,[[0,'#fff6b0'],[.45,'#ffc400'],[1,'#e07000']]),3.5,'#7a3a00');gloss(-11,-9,9,5,-.4,.9);c.restore();}
function mugBody(){c.lineCap='round';c.beginPath();c.ellipse(128,62,46,56,0,-Math.PI/2,Math.PI/2);c.lineWidth=36;c.strokeStyle=RD[2];c.stroke();c.lineWidth=26;c.strokeStyle=RD[1];c.stroke();
  c.beginPath();c.moveTo(-115,-10);c.lineTo(-105,146);c.ellipse(0,146,105,26,0,Math.PI,0,true);c.lineTo(115,-10);c.ellipse(0,-10,115,32,0,0,Math.PI);c.closePath();
  shape(lin(-115,0,115,0,[[0,'#9a0e08'],[.3,RD[0]],[.55,'#ff7a6e'],[1,'#8a0a05']]),5,RD[2]);
  c.save();c.font='400 38px Anton';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff';c.strokeStyle=RD[2];c.lineWidth=6;c.strokeText('GOOD',0,52);c.fillText('GOOD',0,52);c.strokeText('MORNING',0,92);c.fillText('MORNING',0,92);c.restore();
  gloss(-84,60,10,50,.05,.4);
  ell(0,-10,115,32);shape(RD[2],5,RD[2]);ell(0,-4,104,25);shape(rad(-30,-12,4,110,[[0,'#d8a060'],[.3,'#8a4a1a'],[1,'#2a1206']]),3,'#1a0a02');
  c.beginPath();c.ellipse(0,-4,92,20,0,0,Math.PI*2);c.lineWidth=4;c.strokeStyle='rgba(230,180,120,.55)';c.stroke();
  c.beginPath();c.ellipse(0,-10,115,32,0,0,Math.PI*2);c.lineWidth=7;c.strokeStyle='#ff9a90';c.stroke();c.lineWidth=3;c.strokeStyle=RD[2];c.stroke();}
function steam(){c.save();c.lineCap='round';c.lineWidth=10;c.strokeStyle='rgba(255,255,255,.45)';for(const x of [-50,34]){c.beginPath();c.moveTo(x,-40);c.bezierCurveTo(x-20,-60,x+20,-75,x,-96);c.stroke();}c.restore();}
function coffeeTop(){plate();mugBody();egg(-6,-8,1.05);shell(-104,-36,-.6,.9);shell(100,-40,.5,.9);steam();}
const cfO={draw:coffeeTop,top:-100,rot:Math.PI*0.6,burst:460,up:1.0,spin:14,w:300,
  parts(){const o=[{dx:-40,dy:90,h:60,rest:26,draw:half(mugBody,-1)},{dx:40,dy:90,h:60,rest:26,draw:half(mugBody,1)},
    {dx:-95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
    {dx:95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}}];
    for(let i=0;i<7;i++)o.push({dx:((i*47)%220)-110,dy:100,h:22,rest:9,draw:()=>shard(RD[0],RD[2],i)});
    for(let i=0;i<2;i++)o.push({dx:-80+i*160,dy:-40,h:40,rest:16,draw:()=>shell(0,0,i?2.6:.4,.8)});
    o.push({dx:0,dy:-50,h:24,rest:10,draw:()=>{ell(0,0,26,16);shape(rad(-8,-6,2,28,[[0,'#fff6b0'],[.45,'#ffc400'],[1,'#e07000']]),3.5,'#7a3a00');gloss(-8,-6,7,4,-.4,.9);}});
    for(let i=0;i<20;i++)o.push({dx:((i*31)%240)-120,dy:-10,h:12,rest:5,drag:.4,draw:()=>blob(i%3?'#5a2e0e':'#8a4a1a',i,12,'#1a0a02')});
    for(let i=0;i<6;i++)o.push({dx:((i*53)%200)-100,dy:-20,h:10,rest:4,drag:.5,draw:()=>blob('rgba(255,252,236,.95)',i,12,'#b8a880')});return o;},
  decal(x,g){pool(x,g,160,'rgba(90,46,14,.96)',26,2.6);pool(x-76,g,52,'rgba(40,18,6,.95)',20,3.3,3);pool(x+70,g,60,'rgba(255,252,236,.95)',20,2.2,4);
    c.save();c.translate(x+70*g,H.FLOOR_Y-6*g);c.scale(g*1.2,g*.6);ell(0,0,34,22);shape(rad(-10,-8,2,36,[[0,'#fff6b0'],[.45,'#ffc400'],[1,'#e07000']]),4,'#7a3a00');gloss(-12,-8,10,5,-.3,.9);c.restore();
    for(let i=0;i<5;i++){c.save();c.translate(x+(-170+i*80)*g,H.FLOOR_Y+(i%2?6:-4)*g);c.scale(g,g*.6);c.rotate(i*1.2);shard(RD[0],RD[2],i,1.2);c.restore();}
    for(let i=0;i<2;i++){c.save();c.translate(x+(-90+i*190)*g,H.FLOOR_Y-14*g);c.scale(g*.8,g*.8);shell(0,0,i?2.8:.3);c.restore();}}};
// ---------- size + centring: drawing spans [top..175]; engine wants it centred with bottom at +h/2 ----------
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-174-o.top)/2;o.h=(174-o.top)*k;o.w=o.w*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
S(cerO,1.3);S(pkO,1.3);S(toO,1.06);S(cfO,1.4);
// ---------- table: ketchup bottle, mayo bottle, orange juice carton ----------
function bottle(x,y,body,dark,label,txt,tc,cap='#ffffff'){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-6,-196);c.lineTo(6,-196);c.lineTo(10,-168);c.lineTo(-10,-168);c.closePath();shape(cap,4,O);
  c.beginPath();c.moveTo(-26,-150);c.lineTo(-14,-170);c.lineTo(14,-170);c.lineTo(26,-150);c.closePath();shape(cap,4,O);
  c.beginPath();c.roundRect(-36,-152,72,152,[20,20,12,12]);shape(lin(-36,0,36,0,[[0,dark],[.3,body],[.6,body],[1,dark]]),5,O);
  c.beginPath();c.roundRect(-30,-100,60,46,6);shape(label,3,O);c.fillStyle=tc;c.font='400 15px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-77);
  c.beginPath();c.roundRect(-24,-142,8,128,4);c.fillStyle='rgba(255,255,255,.4)';c.fill();c.restore();}
function carton(x,y){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-38,-150);c.lineTo(0,-186);c.lineTo(38,-150);c.closePath();shape('#ffb020',5,O);c.beginPath();c.rect(-8,-200,16,16);shape('#ffffff',4,O);
  c.beginPath();c.rect(-38,-150,76,150);shape(lin(-38,0,38,0,[[0,'#e06a00'],[.35,'#ff9a1a'],[1,'#c85a00']]),5,O);
  ell(0,-82,24,24);shape(rad(-6,-88,2,26,[[0,'#ffd27a'],[1,'#ff8a00']]),4,'#7a3a00');c.beginPath();c.moveTo(0,-106);c.quadraticCurveTo(12,-118,22,-112);c.lineWidth=5;c.strokeStyle='#2e9a1a';c.stroke();
  c.fillStyle='#ffffff';c.font='400 22px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText('JUICE',0,-30);
  c.beginPath();c.rect(-30,-140,8,130);c.fillStyle='rgba(255,255,255,.3)';c.fill();c.restore();}
function onTable(){const y=880;bottle(56,y,'#ff2a1a','#9a0a05','#ffffff','KETCHUP','#d00000','#ff2a1a');bottle(142,y,'#fffbe8','#d9cfa8','#0a84ff','MAYO','#ffffff','#0a84ff');carton(228,y);}
return {tag:'CHALLENGE #57',ask:'WORST BREAKFAST CRIME? &darr;',askStyle:{background:'#ffd60a',color:'#c1121f',border:'5px solid #c1121f'},
 palette:{wallTop:'#2a0a5a',wallBot:'#ff7a59',sky1:'#ffb36b',sky2:'#ffe9b8',night:false,floorA:'#fff6e0',floorB:'#1e6bff'},
 objects:{cereal:cerO,pancake:pkO,toast:toO,coffee:cfO},onTable};};
