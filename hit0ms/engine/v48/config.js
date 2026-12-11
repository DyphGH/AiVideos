// Video #61 — PASTA CRIMES: four cursed pasta dishes slide off the table and SQUISH/SPLAT on the floor (original illustrations, no brands)
//  1 SPAGHETTI WITH CHOCOLATE — spaghetti mound drowned in chocolate sauce + rainbow sprinkles, fork stuck in           word COCOA
//  2 MAC & CHEESE WITH GUMMIES — red bowl of cheesy macaroni topped with gummy bears + pink/white marshmallows          word GUMMY
//  3 PENNE WITH KETCHUP + BANANA — penne pile, ketchup drowned, banana slices + a whole banana on top                 word BANANA
//  4 LEGEND: SPAGHETTI SUNDAE — spaghetti mound with 3 ice-cream scoops, whipped cream swirl and a cherry               word CREAM
// Helpers (gloss/blob/pool/half/squashed/drip/shard/wob/flat) from v47 (breakfast crimes). Room: trattoria green→peach wall, red/cream checker floor.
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
const plateHalves=()=>[{dx:-95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
    {dx:95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}}];
// ---------- pasta helpers ----------
const NO=['#fff4b8','#f5cf5a','#b8861c'];
function domePath(rx,base,h){c.beginPath();c.moveTo(-rx,base);c.bezierCurveTo(-rx*1.04,base-h*1.25,rx*1.04,base-h*1.25,rx,base);c.quadraticCurveTo(0,base+16,-rx,base);c.closePath();}
const domeY=(x,rx,base,h)=>base-0.94*h*Math.max(0,1-(x/rx)**2);
function strokeNoodle(lw){c.lineCap='round';c.lineJoin='round';c.lineWidth=lw+5;c.strokeStyle='#8a6010';c.stroke();c.lineWidth=lw;c.strokeStyle=NO[1];c.stroke();c.lineWidth=lw*.32;c.strokeStyle=NO[0];c.stroke();}
function wavy(x,y,a,L,amp,seg=4){c.beginPath();c.moveTo(x,y);const dx=Math.cos(a)*L/seg,dy=Math.sin(a)*L/seg,px=-Math.sin(a)*amp,py=Math.cos(a)*amp;
  for(let i=0;i<seg;i++){const s=i%2?-1:1;c.quadraticCurveTo(x+dx*(i+.5)+px*s,y+dy*(i+.5)+py*s,x+dx*(i+1),y+dy*(i+1));}}
function noodle(i,s=1){c.save();c.scale(s,s);wavy(-40,0,hr(i)*.6-.3,80,14+hr(i+2)*8,4);strokeNoodle(9);c.restore();}
function mound(rx=135,base=150,h=150,sd=0){domePath(rx,base,h);shape(rad(-20,base-h*.7,10,rx*1.2,[[0,NO[0]],[.55,NO[1]],[1,'#d9a02e']]),5,'#7a5408');
  c.save();domePath(rx,base,h);c.clip();
  for(let i=0;i<44;i++){const x=-rx*1.1+hr(i*3+sd+1)*rx*2.2,y=base-h*1.05+hr(i+sd)*h*1.1;wavy(x,y,hr(i+11+sd)*Math.PI*2,70+hr(i+7)*80,10+hr(i+5)*8,4);strokeNoodle(9);}
  c.restore();domePath(rx,base,h);c.lineWidth=5;c.strokeStyle='#7a5408';c.stroke();
  for(let i=0;i<6;i++){const x=-rx*.9+i*rx*.36;wavy(x,domeY(x,rx,base,h)+4,Math.PI*.5+(i%2?.3:-.3),40,8,2);strokeNoodle(9);}}  // loose strands hanging over the edge
function spr(x,y,col,r){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.roundRect(-8,-3,16,6,3);shape(col,1.5,'rgba(40,10,0,.7)');c.restore();}
function fork(x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.beginPath();c.roundRect(-8,0,16,120,8);shape(lin(-8,0,8,0,[[0,'#8a97a6'],[.4,'#f2f6fa'],[1,'#7a8796']]),3.5,'#2a3440');
  c.beginPath();c.moveTo(-22,0);c.lineTo(-22,-30);c.quadraticCurveTo(-22,-12,0,-8);c.quadraticCurveTo(22,-12,22,-30);c.lineTo(22,0);c.quadraticCurveTo(0,14,-22,0);c.closePath();shape(lin(-22,0,22,0,[[0,'#8a97a6'],[.45,'#f2f6fa'],[1,'#7a8796']]),3.5,'#2a3440');
  for(const tx of [-18,-6,6,18]){c.beginPath();c.roundRect(tx-4,-74,8,50,4);shape(lin(tx-4,0,tx+4,0,[[0,'#a8b4c2'],[1,'#e8eef4']]),3,'#2a3440');}
  wavy(-30,-40,0.2,64,10,3);strokeNoodle(8);c.restore();}
// ================= 1 — SPAGHETTI WITH CHOCOLATE + SPRINKLES =================
const CH=['#8a4a22','#4a2008','#1e0a02'];const SP=['#ff2d55','#ffd60a','#34c759','#0a84ff','#bf5af2','#ff8a00','#ffffff'];
const cey=x=>150-150*.40+Math.sin(x*.06+1)*12;
function chocoSauce(){const rx=135,b=150,h=150;c.save();domePath(rx,b,h);c.clip();c.beginPath();c.moveTo(-rx-10,cey(-rx-10));for(let x=-rx;x<=rx+10;x+=8)c.lineTo(x,cey(x));c.lineTo(rx+10,b-h-40);c.lineTo(-rx-10,b-h-40);c.closePath();
  shape(rad(-30,b-h*.85,6,rx*1.1,[[0,'#b8764a'],[.35,CH[0]],[1,CH[1]]]),0);c.beginPath();c.moveTo(-rx-10,cey(-rx-10));for(let x=-rx;x<=rx+10;x+=8)c.lineTo(x,cey(x));c.lineWidth=4;c.strokeStyle=CH[2];c.stroke();c.restore();
  for(const [x,w,l] of [[-100,9,30],[-64,10,54],[-24,11,40],[16,10,66],[56,9,44],[92,9,30]])drip(x,cey(x)-6,w,l,CH[0],CH[1],CH[2]);
  gloss(-40,b-h*.78,34,8,-.25,.5);gloss(30,b-h*.62,14,4,-.1,.4);}
function spaBody(){mound(135,150,150,0);chocoSauce();}
function spaTop(){plate();mound(135,150,150,0);fork(-80,30,-.5,1);chocoSauce();
  for(let i=0;i<50;i++){const x=-100+hr(i+31)*200,y0=domeY(x,135,150,150)+12,y=y0+hr(i+51)*Math.max(0,cey(x)-y0-8);spr(x,y,SP[i%7],hr(i+3)*6);}gloss(-60,60,10,26,.4,.3);}
const spaO={draw:spaTop,top:-60,rot:Math.PI*0.55,burst:430,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:100,h:50,rest:22,draw:half(spaBody,-1)},{dx:40,dy:100,h:50,rest:22,draw:half(spaBody,1)},...plateHalves(),
    {dx:70,dy:-20,h:30,rest:10,draw:()=>fork(0,-40,1.4,.7)}];
    for(let i=0;i<12;i++)o.push({dx:((i*41)%230)-115,dy:40,h:12,rest:5,drag:.4,draw:()=>noodle(i)});
    for(let i=0;i<18;i++)o.push({dx:((i*31)%230)-115,dy:10,h:12,rest:5,drag:.4,draw:()=>blob(i%3?CH[0]:CH[1],i,12,CH[2])});
    for(let i=0;i<22;i++)o.push({dx:((i*43)%240)-120,dy:-20,h:6,rest:3,drag:.3,draw:()=>spr(0,0,SP[i%7],i)});return o;},
  decal(x,g){pool(x,g,152,'rgba(90,42,12,.96)',26,2.6);pool(x-74,g,48,'rgba(40,14,2,.95)',20,3.1,4);pool(x+80,g,40,'rgba(245,207,90,.93)',18,2.2,3);
    squashed(x-10,g,56,['#fff4b8','#f0c040','#9a6a10']);c.save();c.translate(x-6,H.FLOOR_Y-16*g);c.scale(g*1.2,g*.5);wob(0,0,70,26,.3);shape(CH[0],4,CH[2]);c.restore();
    for(let i=0;i<8;i++){c.save();c.translate(x+(-190+hr(i+3)*380)*g,H.FLOOR_Y+(-4+hr(i+7)*20)*g);c.scale(g,g*.55);noodle(i);c.restore();}
    for(let i=0;i<26;i++)spr(x+(-180+hr(i+13)*360)*g,H.FLOOR_Y+(-10+hr(i+17)*26)*g,SP[i%7],i*.8);}};
// ================= 2 — MAC & CHEESE WITH GUMMY BEARS + MARSHMALLOWS =================
const MC=['#ffd23a','#ff9a00','#a85a00'];const GB=['#ff2a3a','#2ecc40','#ffcc00','#ff7a00','#b44aff'];
const BR=148,BY=40;
function mac(x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.arc(0,0,15,Math.PI*1.05,Math.PI*2.05);c.lineCap='round';
  c.lineWidth=17;c.strokeStyle=MC[2];c.stroke();c.lineWidth=12;c.strokeStyle=MC[0];c.stroke();c.lineWidth=4;c.strokeStyle='#fff3b0';c.stroke();
  ell(15*Math.cos(Math.PI*2.05),15*Math.sin(Math.PI*2.05),5,3.5,.3);c.fillStyle='#b86a00';c.fill();c.restore();}
function cheeseFill(){wob(0,BY+4,BR-14,32,1,30,.03);shape(rad(-40,BY-8,6,BR,[[0,'#fff3a0'],[.4,MC[0]],[1,MC[1]]]),3,MC[2]);
  for(let i=0;i<40;i++){const a=i*2.399,rr=.25+hr(i+2)*.7;mac(Math.cos(a)*(BR-36)*rr,BY-6+Math.sin(a)*24*rr-(1-rr)*44,hr(i)*6,1);}
  for(let i=0;i<14;i++){const x=-70+hr(i+40)*140;mac(x,BY-44-hr(i+60)*30*(1-Math.abs(x)/90),hr(i+9)*6,1);}
  wob(-10,BY-40,60,14,2,24,.15);c.fillStyle='rgba(255,236,120,.75)';c.fill();}
function bowlFull(){ell(0,168,64,10);shape('#8a0a10',4,'#3a0004');
  ell(0,BY,BR,42);shape(lin(0,BY-42,0,BY+42,[[0,'#3a0004'],[1,'#c81020']]),5,'#3a0004');
  cheeseFill();
  c.beginPath();c.moveTo(-BR,BY);c.bezierCurveTo(-BR+4,BY+108,-84,164,-56,164);c.lineTo(56,164);c.bezierCurveTo(84,164,BR-4,BY+108,BR,BY);c.ellipse(0,BY,BR,42,0,0,Math.PI);c.closePath();
  shape(lin(-BR,0,BR,0,[[0,'#9a0a14'],[.3,'#ff3a44'],[.55,'#ff6a70'],[1,'#9a0a14']]),5,'#3a0004');
  for(let i=0;i<7;i++){const x=-104+i*35,y=BY+58;ell(x,y+Math.abs(x)*.12-Math.abs(i-3)*4,9,7);c.fillStyle='#ffffff';c.fill();}
  gloss(-98,BY+48,12,32,.35,.45);
  c.beginPath();c.ellipse(0,BY,BR,42,0,0,Math.PI);c.lineWidth=9;c.strokeStyle='#ff9aa0';c.stroke();c.lineWidth=3;c.strokeStyle='#3a0004';c.stroke();}
function bear(x,y,col,rot=0,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);const st='rgba(60,0,10,.85)';c.globalAlpha=.95;
  for(const [ax,ay] of [[-14,4],[14,4],[-10,22],[10,22]]){ell(ax,ay,7,8);shape(col,2.5,st);}
  ell(-9,-26,6,6);shape(col,2.5,st);ell(9,-26,6,6);shape(col,2.5,st);
  ell(0,10,14,17);shape(col,2.5,st);ell(0,-16,13,12);shape(col,2.5,st);
  c.globalAlpha=1;ell(0,10,8,10);c.fillStyle='rgba(255,255,255,.18)';c.fill();gloss(-5,-20,4,3,-.4,.85);gloss(-6,4,3,6,.2,.6);
  ell(-4,-17,1.8,1.8);c.fillStyle='rgba(60,0,10,.6)';c.fill();ell(4,-17,1.8,1.8);c.fill();c.restore();}
function mallow(x,y,col,rot=0,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.beginPath();c.moveTo(-16,-8);c.lineTo(-16,10);c.ellipse(0,10,16,7,0,Math.PI,0,true);c.lineTo(16,-8);c.closePath();shape(col==='p'?'#ffb3cf':'#f6f2ea',3,'#7a5a6a');
  ell(0,-8,16,7);shape(col==='p'?'#ffd6e6':'#ffffff',3,'#7a5a6a');gloss(-6,-9,5,2,0,.9);c.restore();}
function macTop(){bowlFull();
  bear(-62,BY-62,GB[0],-.35,1.15);bear(8,BY-84,GB[1],.1,1.2);bear(70,BY-58,GB[2],.4,1.1);bear(-20,BY-30,GB[4],-.1,1.05);bear(96,BY-20,GB[3],.6,1);
  mallow(-100,BY-26,'w',.3,1.1);mallow(-34,BY-58,'p',-.2,1);mallow(42,BY-40,'w',.1,1.1);mallow(30,BY-102,'p',.4,1);mallow(-90,BY-74,'p',-.5,.95);}
const macO={draw:macTop,top:-80,rot:Math.PI*0.55,burst:440,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:110,h:44,rest:20,draw:half(bowlFull,-1)},{dx:40,dy:110,h:44,rest:20,draw:half(bowlFull,1)}];
    for(let i=0;i<6;i++)o.push({dx:((i*47)%220)-110,dy:120,h:22,rest:9,draw:()=>shard('#ff3a44','#8a0a10',i)});
    for(let i=0;i<14;i++)o.push({dx:((i*31)%230)-115,dy:20,h:12,rest:5,drag:.4,draw:()=>blob(i%3?MC[0]:MC[1],i,12,MC[2])});
    for(let i=0;i<16;i++)o.push({dx:((i*37)%240)-120,dy:0,h:12,rest:6,drag:.3,draw:()=>mac(0,0,i,1.1)});
    for(let i=0;i<5;i++)o.push({dx:-100+i*50,dy:-60,h:40,rest:20,draw:()=>bear(0,0,GB[i],i*.7,1.1)});
    for(let i=0;i<4;i++)o.push({dx:-75+i*50,dy:-40,h:30,rest:10,draw:()=>mallow(0,0,i%2?'p':'w',i,1.1)});return o;},
  decal(x,g){pool(x,g,154,'rgba(255,170,0,.96)',26,2.6);pool(x-70,g,52,'rgba(255,220,80,.95)',20,3.1,4);pool(x+78,g,42,'rgba(200,110,0,.93)',18,2.2,3);
    squashed(x-10,g,54,['#fff3a0','#ffb000','#a85a00']);
    for(let i=0;i<14;i++){c.save();c.translate(x+(-180+hr(i+3)*360)*g,H.FLOOR_Y+(-8+hr(i+7)*22)*g);c.scale(g,g*.8);mac(0,0,i*.9,1);c.restore();}
    for(let i=0;i<3;i++){c.save();c.translate(x+(-150+i*130)*g,H.FLOOR_Y+4*g);c.scale(g*.9,g*.6);c.rotate(i*1.3);shard('#ff3a44','#8a0a10',i);c.restore();}
    for(let i=0;i<5;i++){c.save();c.translate(x+(-200+i*95)*g,H.FLOOR_Y-14*g);c.scale(g*1.25,g*.55);bear(0,0,GB[i],0,1);c.restore();}}};
// ================= 3 — PENNE WITH KETCHUP + BANANA =================
const KC=['#ff4b3e','#d00000','#4a0000'];
function penne(x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);   // farfalle (bow-tie pasta)
  c.beginPath();c.moveTo(0,-7);c.quadraticCurveTo(-16,-22,-32,-22);for(let k=0;k<=6;k++)c.lineTo(-32+(k%2?-5:0),-22+k*44/6);c.quadraticCurveTo(-16,22,0,7);c.quadraticCurveTo(16,22,32,22);
  for(let k=0;k<=6;k++)c.lineTo(32+(k%2?5:0),22-k*44/6);c.quadraticCurveTo(16,-22,0,-7);c.closePath();shape(lin(-32,-22,32,22,[[0,'#fff0a0'],[.5,'#f5c84a'],[1,'#d09a24']]),3.5,'#6a4808');
  c.lineWidth=1.8;c.strokeStyle='rgba(130,90,10,.5)';for(const sg of [-1,1])for(const dy of [-12,0,12]){c.beginPath();c.moveTo(sg*8,dy*.3);c.lineTo(sg*26,dy*1.3);c.stroke();}
  c.beginPath();c.roundRect(-7,-10,14,20,5);shape('#e8b232',3,'#6a4808');gloss(-14,-8,6,3,-.4,.7);c.restore();}
function penneHeap(){c.save();c.beginPath();c.rect(-170,-120,340,272);c.clip();
  for(let r=0;r<5;r++){const n=5-Math.floor(r*.8),yy=132-r*28,w=110-r*20;for(let i=0;i<n;i++){const x=-w+(n>1?i*2*w/(n-1):0)+(hr(r*9+i)-.5)*12;penne(x,yy+(hr(r*5+i+3)-.5)*8,(hr(r*7+i)-.5)*.9,1.4);}}c.restore();}
function slice(x,y,r=17,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.8);ell(0,0,r,r);shape(rad(-3,-3,1,r,[[0,'#fffbe0'],[.7,'#fff0b0'],[1,'#f0d070']]),3,'#8a6a10');
  ell(0,0,r*.45,r*.45);c.lineWidth=1.5;c.strokeStyle='rgba(180,140,40,.6)';c.stroke();for(let k=0;k<5;k++){const a=k*1.256;ell(Math.cos(a)*r*.25,Math.sin(a)*r*.25,1.6,1.6);c.fillStyle='#6a4a10';c.fill();}c.restore();}
function banana(x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.beginPath();c.moveTo(-110,-20);c.quadraticCurveTo(0,62,110,-20);c.quadraticCurveTo(116,-30,112,-36);c.quadraticCurveTo(0,26,-104,-34);c.closePath();
  shape(lin(0,-30,0,30,[[0,'#fff27a'],[.5,'#ffd400'],[1,'#d8a000']]),4,'#5a3a00');
  c.beginPath();c.moveTo(-96,-24);c.quadraticCurveTo(0,30,96,-24);c.lineWidth=2.5;c.strokeStyle='rgba(150,100,0,.5)';c.stroke();
  c.beginPath();c.moveTo(108,-34);c.lineTo(124,-44);c.lineTo(128,-38);c.lineTo(114,-26);c.closePath();shape('#6a8a20',3,'#2a3a00');
  ell(-108,-28,7,6);shape('#3a2400',2,'#1a1000');for(const [bx,by] of [[-40,10],[10,18],[50,6]]){ell(bx,by,3,2);c.fillStyle='rgba(90,60,0,.55)';c.fill();}
  gloss(-20,6,30,4,.08,.55);c.restore();}
function kzz(y,x0,x1,amp){c.beginPath();c.moveTo(x0,y);const n=8,dx=(x1-x0)/n;for(let i=1;i<=n;i++)c.quadraticCurveTo(x0+(i-.5)*dx,y+(i%2?-amp:amp),x0+i*dx,y);c.lineCap='round';c.lineJoin='round';c.lineWidth=15;c.strokeStyle=KC[2];c.stroke();c.lineWidth=10;c.strokeStyle=KC[0];c.stroke();c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.55)';c.stroke();}
function ketchupOn(){wob(-6,44,76,26,.5,30,.16);shape(rad(-20,36,4,80,[[0,'#ff8a7a'],[.4,KC[0]],[1,KC[1]]]),4,KC[2]);
  for(const [x,w,l] of [[-50,8,34],[-10,9,46],[34,8,30]])drip(x,62,w,l,KC[0],KC[1],KC[2]);gloss(-30,36,22,5,-.1,.55);
  kzz(4,-90,90,18);kzz(90,-110,110,16);}
function peBody(){penneHeap();ketchupOn();}
function penneTop(){plate();penneHeap();ketchupOn();
  for(const [x,y,r] of [[-70,40,.2],[-30,14,-.3],[20,50,.5],[66,24,0],[-8,62,.1],[96,52,.3],[-92,64,-.2]])slice(x,y,17,r);
  banana(4,-14,-.12,1.05);slice(-40,-24,17,.4);slice(58,-34,16,-.2);}
const peO={draw:penneTop,top:-60,rot:Math.PI*0.55,burst:420,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:100,h:50,rest:22,draw:half(peBody,-1)},{dx:40,dy:100,h:50,rest:22,draw:half(peBody,1)},...plateHalves(),
    {dx:0,dy:-30,h:30,rest:10,draw:()=>banana(0,0,.2,.8)}];
    for(let i=0;i<12;i++)o.push({dx:((i*41)%230)-115,dy:40,h:14,rest:6,drag:.4,draw:()=>penne(0,0,i,1)});
    for(let i=0;i<18;i++)o.push({dx:((i*37)%230)-115,dy:0,h:12,rest:5,drag:.4,draw:()=>blob(i%2?KC[0]:KC[1],i,12,KC[2])});
    for(let i=0;i<8;i++)o.push({dx:((i*53)%220)-110,dy:-10,h:12,rest:5,drag:.5,draw:()=>slice(0,0,16,i)});return o;},
  decal(x,g){pool(x,g,150,'rgba(225,20,10,.95)',26,2.6);pool(x+72,g,48,'rgba(255,230,120,.95)',20,3.1,4);pool(x-70,g,44,'rgba(140,0,0,.93)',18,2.2,3);
    squashed(x-10,g,56,['#ffe58a','#e8a830','#8a5a10']);c.save();c.translate(x-6,H.FLOOR_Y-16*g);c.scale(g*1.2,g*.5);wob(0,0,70,26,.3);shape(KC[0],4,KC[2]);c.restore();
    c.save();c.translate(x+20*g,H.FLOOR_Y-10*g);c.scale(g*.9,g*.45);banana(0,0,0,1);c.restore();
    for(let i=0;i<9;i++){c.save();c.translate(x+(-190+hr(i+3)*380)*g,H.FLOOR_Y+(-4+hr(i+7)*20)*g);c.scale(g,g*.7);penne(0,0,i*.7,1);c.restore();}
    for(let i=0;i<7;i++)slice(x+(-170+hr(i+23)*340)*g,H.FLOOR_Y+(-4+hr(i+27)*18)*g,15*g+2,i);}};
// ================= 4 — LEGEND: SPAGHETTI SUNDAE =================
function scoop(x,y,r,cols,k=0){wob(x,y,r,r*.86,k,28,.06);shape(rad(x-r*.35,y-r*.35,2,r*1.2,[[0,cols[0]],[.6,cols[1]],[1,cols[2]]]),4,cols[3]);
  for(let i=0;i<5;i++){const a=Math.PI*(.15+i*.17);drip(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.72-6,6,4+hr(i+k*7)*9,cols[1],cols[2],cols[3]);}
  gloss(x-r*.35,y-r*.38,r*.28,r*.14,-.5,.65);}
const STR=['#ffe0ec','#ff9ec4','#e0608e','#7a1a3a'],VAN=['#fffdf0','#fff1c4','#e8d08a','#7a6a3a'],CHO=['#c08050','#7a4220','#4a2008','#2a0e02'];
function cream(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);
  for(const [yy,rx,ry] of [[0,56,20],[-22,46,18],[-42,34,15],[-58,22,12]]){wob(0,yy,rx,ry,yy,26,.08);shape(rad(-10,yy-8,2,rx,[[0,'#ffffff'],[.7,'#fbf8f2'],[1,'#ded6c8']]),3.5,'#8a7a6a');}
  c.beginPath();c.moveTo(-12,-66);c.quadraticCurveTo(0,-96,6,-84);c.quadraticCurveTo(14,-74,12,-64);c.closePath();shape('#ffffff',3.5,'#8a7a6a');
  gloss(-18,-4,12,4,-.2,.7);c.restore();}
function cherry(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(2,-14);c.quadraticCurveTo(10,-44,30,-54);c.lineCap='round';c.lineWidth=6;c.strokeStyle='#2a3a00';c.stroke();c.lineWidth=3.5;c.strokeStyle='#6a8a20';c.stroke();
  ell(0,0,17,16);shape(rad(-6,-6,2,18,[[0,'#ff6a6a'],[.5,'#e0101a'],[1,'#7a0005']]),3.5,'#3a0002');gloss(-6,-6,5,3,-.5,.9);c.restore();}
function sundaeBody(){mound(140,150,130,7);}
function sundaeTop(){plate();mound(140,150,130,7);
  scoop(-66,40,56,STR,1);scoop(66,42,56,CHO,2);scoop(0,-4,62,VAN,3);
  for(let i=0;i<30;i++){const x=-110+hr(i+71)*220,y=20+hr(i+81)*60;spr(x,y,SP[i%7],hr(i+5)*6);}
  cream(0,-50,1.1);cherry(6,-150,1.1);}
const suO={draw:sundaeTop,top:-210,rot:Math.PI*0.5,burst:460,up:1.0,spin:14,w:300,
  parts(){const o=[{dx:-40,dy:110,h:50,rest:22,draw:half(sundaeBody,-1)},{dx:40,dy:110,h:50,rest:22,draw:half(sundaeBody,1)},...plateHalves(),
    {dx:-70,dy:20,h:50,rest:18,draw:()=>scoop(0,0,34,STR,1)},{dx:70,dy:20,h:50,rest:18,draw:()=>scoop(0,0,34,CHO,2)},{dx:0,dy:-20,h:50,rest:18,draw:()=>scoop(0,0,36,VAN,3)},
    {dx:20,dy:-140,h:34,rest:16,draw:()=>cherry(0,0,1)}];
    for(let i=0;i<12;i++)o.push({dx:((i*41)%230)-115,dy:60,h:12,rest:5,drag:.4,draw:()=>noodle(i)});
    for(let i=0;i<18;i++)o.push({dx:((i*31)%240)-120,dy:-60,h:12,rest:5,drag:.4,draw:()=>blob(i%3?'#ffffff':(i%2?STR[1]:CHO[1]),i,13,'#8a7a6a')});
    for(let i=0;i<18;i++)o.push({dx:((i*43)%240)-120,dy:-20,h:6,rest:3,drag:.3,draw:()=>spr(0,0,SP[i%7],i)});return o;},
  decal(x,g){pool(x,g,158,'rgba(255,250,236,.97)',26,2.6);pool(x-80,g,52,'rgba(255,158,196,.96)',20,3.3,3);pool(x+76,g,54,'rgba(122,66,32,.96)',20,2.2,4);
    squashed(x-10,g,58,['#fff4b8','#f0c040','#9a6a10']);c.save();c.translate(x-6,H.FLOOR_Y-18*g);c.scale(g*1.4,g*.5);wob(0,0,64,28,.4);shape('#ffffff',4,'#8a7a6a');c.restore();
    c.save();c.translate(x+60*g,H.FLOOR_Y-16*g);c.scale(g,g*.8);cherry(0,0,1);c.restore();
    for(let i=0;i<8;i++){c.save();c.translate(x+(-190+hr(i+3)*380)*g,H.FLOOR_Y+(-4+hr(i+7)*20)*g);c.scale(g,g*.55);noodle(i);c.restore();}
    for(let i=0;i<22;i++)spr(x+(-180+hr(i+13)*360)*g,H.FLOOR_Y+(-10+hr(i+17)*26)*g,SP[i%7],i*.8);}};
// ---------- size + centring: drawing spans [top..175]; engine wants it centred with bottom at +h/2 ----------
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-174-o.top)/2;o.h=(174-o.top)*k;o.w=o.w*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
S(spaO,1.25);S(macO,1.25);S(peO,1.25);S(suO,1.1);
// ---------- table: ketchup bottle, chocolate syrup bottle, banana bunch ----------
function bottle(x,y,body,dark,label,txt,tc,cap='#ffffff'){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-6,-196);c.lineTo(6,-196);c.lineTo(10,-168);c.lineTo(-10,-168);c.closePath();shape(cap,4,O);
  c.beginPath();c.moveTo(-26,-150);c.lineTo(-14,-170);c.lineTo(14,-170);c.lineTo(26,-150);c.closePath();shape(cap,4,O);
  c.beginPath();c.roundRect(-36,-152,72,152,[20,20,12,12]);shape(lin(-36,0,36,0,[[0,dark],[.3,body],[.6,body],[1,dark]]),5,O);
  c.beginPath();c.roundRect(-30,-100,60,46,6);shape(label,3,O);c.fillStyle=tc;c.font='400 15px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-77);
  c.beginPath();c.roundRect(-24,-142,8,128,4);c.fillStyle='rgba(255,255,255,.4)';c.fill();c.restore();}
function onTable(){const y=880;bottle(56,y,'#ff2a1a','#9a0a05','#ffffff','KETCHUP','#d00000','#ff2a1a');bottle(142,y,'#6a3010','#2a0e02','#ffd60a','CHOCO','#4a2008','#4a2008');
  banana(250,y-60,-1.25,.55);banana(266,y-58,-1.05,.55);banana(286,y-52,-.85,.55);}
return {tag:'CHALLENGE #61',ask:'WHICH ONE IS A CRIME? &darr;',askStyle:{background:'#ffffff',color:'#d0141e',border:'6px solid #12a150'},
 palette:{wallTop:'#0c3a26',wallBot:'#f2a46a',sky1:'#ffb36b',sky2:'#ffe9b8',night:false,floorA:'#fff6e0',floorB:'#e0262b'},
 objects:{spaghetti:spaO,mac:macO,penne:peO,sundae:suO},onTable};};
