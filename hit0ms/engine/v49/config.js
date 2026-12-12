// Video #63 — SANDWICH CRIMES: four cursed sandwiches slide off the table and SQUISH/SPLAT on the floor (original illustrations, no brands)
//  1 ICE CREAM SANDWICH WITH KETCHUP — choc wafers + vanilla, drowned in ketchup                      word CHILLY
//  2 PICKLES WITH CHOCOLATE SPREAD — white bread, choc spread, pickle slices + whole pickles             word DILL
//  3 BANANA TOAST WITH MUSTARD — grilled toast, banana slices, mustard zigzag, banana on top             word TOASTY
//  4 LEGEND: GUMMY + MAYO DOUBLE DECKER — gummy bears + sour worms in mayo, 3 slices of bread             word WIGGLE
// Helpers copied from v48 (pasta crimes). Room: deli navy→warm yellow wall, blue/cream checker floor.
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
function spr(x,y,col,r){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.roundRect(-8,-3,16,6,3);shape(col,1.5,'rgba(40,10,0,.7)');c.restore();}
function bear(x,y,col,rot=0,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);const st='rgba(60,0,10,.85)';c.globalAlpha=.95;
  for(const [ax,ay] of [[-14,4],[14,4],[-10,22],[10,22]]){ell(ax,ay,7,8);shape(col,2.5,st);}
  ell(-9,-26,6,6);shape(col,2.5,st);ell(9,-26,6,6);shape(col,2.5,st);
  ell(0,10,14,17);shape(col,2.5,st);ell(0,-16,13,12);shape(col,2.5,st);
  c.globalAlpha=1;ell(0,10,8,10);c.fillStyle='rgba(255,255,255,.18)';c.fill();gloss(-5,-20,4,3,-.4,.85);gloss(-6,4,3,6,.2,.6);
  ell(-4,-17,1.8,1.8);c.fillStyle='rgba(60,0,10,.6)';c.fill();ell(4,-17,1.8,1.8);c.fill();c.restore();}
function mallow(x,y,col,rot=0,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.beginPath();c.moveTo(-16,-8);c.lineTo(-16,10);c.ellipse(0,10,16,7,0,Math.PI,0,true);c.lineTo(16,-8);c.closePath();shape(col==='p'?'#ffb3cf':'#f6f2ea',3,'#7a5a6a');
  ell(0,-8,16,7);shape(col==='p'?'#ffd6e6':'#ffffff',3,'#7a5a6a');gloss(-6,-9,5,2,0,.9);c.restore();}
function slice(x,y,r=17,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.8);ell(0,0,r,r);shape(rad(-3,-3,1,r,[[0,'#fffbe0'],[.7,'#fff0b0'],[1,'#f0d070']]),3,'#8a6a10');
  ell(0,0,r*.45,r*.45);c.lineWidth=1.5;c.strokeStyle='rgba(180,140,40,.6)';c.stroke();for(let k=0;k<5;k++){const a=k*1.256;ell(Math.cos(a)*r*.25,Math.sin(a)*r*.25,1.6,1.6);c.fillStyle='#6a4a10';c.fill();}c.restore();}
function banana(x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.beginPath();c.moveTo(-110,-20);c.quadraticCurveTo(0,62,110,-20);c.quadraticCurveTo(116,-30,112,-36);c.quadraticCurveTo(0,26,-104,-34);c.closePath();
  shape(lin(0,-30,0,30,[[0,'#fff27a'],[.5,'#ffd400'],[1,'#d8a000']]),4,'#5a3a00');
  c.beginPath();c.moveTo(-96,-24);c.quadraticCurveTo(0,30,96,-24);c.lineWidth=2.5;c.strokeStyle='rgba(150,100,0,.5)';c.stroke();
  c.beginPath();c.moveTo(108,-34);c.lineTo(124,-44);c.lineTo(128,-38);c.lineTo(114,-26);c.closePath();shape('#6a8a20',3,'#2a3a00');
  ell(-108,-28,7,6);shape('#3a2400',2,'#1a1000');for(const [bx,by] of [[-40,10],[10,18],[50,6]]){ell(bx,by,3,2);c.fillStyle='rgba(90,60,0,.55)';c.fill();}
  gloss(-20,6,30,4,.08,.55);c.restore();}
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
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-174-o.top)/2;o.h=(174-o.top)*k;o.w=o.w*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
// ---------- table: ketchup bottle, chocolate syrup bottle, banana bunch ----------
function bottle(x,y,body,dark,label,txt,tc,cap='#ffffff'){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-6,-196);c.lineTo(6,-196);c.lineTo(10,-168);c.lineTo(-10,-168);c.closePath();shape(cap,4,O);
  c.beginPath();c.moveTo(-26,-150);c.lineTo(-14,-170);c.lineTo(14,-170);c.lineTo(26,-150);c.closePath();shape(cap,4,O);
  c.beginPath();c.roundRect(-36,-152,72,152,[20,20,12,12]);shape(lin(-36,0,36,0,[[0,dark],[.3,body],[.6,body],[1,dark]]),5,O);
  c.beginPath();c.roundRect(-30,-100,60,46,6);shape(label,3,O);c.fillStyle=tc;c.font='400 15px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-77);
  c.beginPath();c.roundRect(-24,-142,8,128,4);c.fillStyle='rgba(255,255,255,.4)';c.fill();c.restore();}
// ---------- sandwich helpers ----------
const BR={c0:'#fffaf0',c1:'#f6dfae',crust:'#c0702a',dk:'#5a2c08'},TB={c0:'#ffe2a0',c1:'#e8a850',crust:'#8a4210',dk:'#3e1a02'};
const KC=['#ff4b3e','#d00000','#4a0000'],MU=['#fff27a','#ffd000','#8a6a00'],NU=['#8a4a22','#5a2a0c','#2a0e02'],MY=['#ffffff','#fff0b8','#9a8440'];
const PK=['#c8e86a','#6aa020','#1e3a05'];
function slab(y,h,w,P,topBun=false,grill=false){c.beginPath();c.roundRect(-w,y,w*2,h,topBun?[h*.7,h*.7,10,10]:[10,10,14,14]);
  shape(lin(0,y,0,y+h,[[0,P.c0],[1,P.c1]]),0);c.save();c.clip();
  for(let i=0;i<26;i++){ell(-w+8+hr(i+y)*(w*2-16),y+6+hr(i*3+y)*(h-12),2+hr(i+5)*3,1.5+hr(i+9)*2,0);c.fillStyle='rgba(150,90,30,.28)';c.fill();}
  if(grill)for(let i=0;i<6;i++){c.beginPath();c.moveTo(-w+i*50-20,y+h);c.lineTo(-w+i*50+30,y);c.lineWidth=9;c.strokeStyle='rgba(90,40,5,.55)';c.stroke();}
  c.restore();c.beginPath();c.roundRect(-w,y,w*2,h,topBun?[h*.7,h*.7,10,10]:[10,10,14,14]);c.lineWidth=12;c.strokeStyle=P.crust;c.stroke();
  c.lineWidth=4;c.strokeStyle=P.dk;c.stroke();gloss(-w*.45,y+h*.3,w*.28,h*.12,-.05,.35);}
function layer(y,ry,w,col,k=0,a=.06){wob(0,y,w,ry,k,34,a);shape(rad(-w*.3,y-ry*.5,4,w,[[0,col[0]],[.55,col[1]],[1,col[1]]]),4,col[2]);gloss(-w*.4,y-ry*.35,w*.22,ry*.22,-.05,.55);}
function zig(y,x0,x1,amp,col,lw=14){c.beginPath();c.moveTo(x0,y);const n=7,dx=(x1-x0)/n;for(let i=1;i<=n;i++)c.quadraticCurveTo(x0+(i-.5)*dx,y+(i%2?-amp:amp),x0+i*dx,y);
  c.lineCap='round';c.lineJoin='round';c.lineWidth=lw+6;c.strokeStyle=col[2];c.stroke();c.lineWidth=lw;c.strokeStyle=col[1];c.stroke();c.lineWidth=lw*.3;c.strokeStyle=col[0];c.stroke();}
function pickle(x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);wob(0,0,64,22,1,30,.05);shape(lin(0,-22,0,22,[[0,PK[0]],[.5,PK[1]],[1,'#3a6a0c']]),4,PK[2]);
  for(let i=0;i<9;i++){ell(-48+i*12,-8+(i%2)*12,3,2.2,0);c.fillStyle='rgba(230,255,170,.7)';c.fill();}gloss(-20,-10,22,4,-.05,.5);c.restore();}
function pslice(x,y,r=20,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.75);ell(0,0,r,r);shape(rad(-3,-3,1,r,[[0,'#f2ffc0'],[.6,PK[0]],[.85,PK[1]],[1,PK[1]]]),3.5,PK[2]);
  for(let k=0;k<6;k++){const a=k*1.047;ell(Math.cos(a)*r*.42,Math.sin(a)*r*.42,2.4,1.6,a);c.fillStyle='rgba(140,170,60,.9)';c.fill();}c.restore();}
function worm(x,y,rot,cA,cB,s=1,L=110){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(-L/2,0);c.bezierCurveTo(-L/6,-34,L/6,34,L/2,0);
  c.lineCap='round';c.lineWidth=24;c.strokeStyle='rgba(60,0,20,.85)';c.stroke();c.lineWidth=18;c.strokeStyle=cA;c.stroke();
  c.save();c.translate(0,-4);c.lineWidth=8;c.strokeStyle=cB;c.stroke();c.restore();c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.55)';c.translate(-2,-6);c.stroke();c.restore();}
function wafer(y,h,w){c.beginPath();c.roundRect(-w,y,w*2,h,10);shape(lin(0,y,0,y+h,[[0,'#6a3414'],[1,'#2e1004']]),4.5,'#1a0600');
  for(let i=0;i<9;i++){ell(-w+18+i*(w*2-36)/8,y+h/2,4,3,0);c.fillStyle='#160500';c.fill();}gloss(-w*.5,y+h*.28,w*.3,3,0,.3);}
const crumbs=(o,n,cols,dy=0)=>{for(let i=0;i<n;i++)o.push({dx:((i*47)%240)-120,dy:dy,h:10,rest:4,drag:.4,draw:()=>blob(cols[i%cols.length],i,10,'#5a3a1a')});};
const breadBits=(o,P,dy)=>{o.push({dx:-60,dy,h:22,rest:9,draw:()=>{c.save();c.scale(.45,.5);slab(-21,42,110,P);c.restore();}},{dx:60,dy:dy-20,h:22,rest:9,draw:()=>{c.save();c.rotate(.3);c.scale(.45,.5);slab(-21,42,110,P,true);c.restore();}});};
// ================= 1 — ICE CREAM SANDWICH WITH KETCHUP =================
const VAN2=['#fffef6','#fff0c0','#c8a860'];
function iceBody(){wafer(112,36,125);layer(84,32,134,VAN2,1,.035);wafer(20,36,125);}
function ketchTop(){wob(0,18,116,14,.5,30,.14);shape(rad(-20,12,4,120,[[0,'#ff8a7a'],[.4,KC[0]],[1,KC[1]]]),4,KC[2]);
  for(const [x,w,l] of [[-96,8,34],[-34,9,58],[38,8,30],[104,8,46]])drip(x,26,w,l,KC[0],KC[1],KC[2]);zig(8,-96,96,10,KC,11);gloss(-50,12,24,5,-.1,.6);}
function iceTop(){plate();iceBody();ketchTop();}
const iceO={draw:iceTop,top:-30,rot:Math.PI*0.55,burst:430,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:90,h:50,rest:22,draw:half(iceBody,-1)},{dx:40,dy:90,h:50,rest:22,draw:half(iceBody,1)},...plateHalves()];
    for(let i=0;i<8;i++)o.push({dx:((i*53)%220)-110,dy:40,h:14,rest:6,draw:()=>shard('#5a2a10','#1e0802',i,.9)});
    for(let i=0;i<14;i++)o.push({dx:((i*37)%240)-120,dy:60,h:12,rest:5,drag:.4,draw:()=>blob(VAN2[i%2],i,13,VAN2[2])});
    for(let i=0;i<18;i++)o.push({dx:((i*31)%240)-120,dy:0,h:12,rest:5,drag:.4,draw:()=>blob(i%3?KC[0]:KC[1],i,12,KC[2])});return o;},
  decal(x,g){pool(x,g,150,'rgba(255,246,214,.97)',26,2.6);pool(x-70,g,58,'rgba(214,16,10,.96)',20,3.1,4);pool(x+84,g,44,'rgba(255,60,40,.95)',18,2.2,3);
    squashed(x-10,g,56,['#fffef6','#ffe7a8','#c8a860']);c.save();c.translate(x-6,H.FLOOR_Y-16*g);c.scale(g*1.2,g*.5);wob(0,0,70,24,.3);shape(KC[1],4,KC[2]);c.restore();
    for(let i=0;i<7;i++){c.save();c.translate(x+(-180+hr(i+3)*360)*g,H.FLOOR_Y+(-4+hr(i+7)*18)*g);c.scale(g*.8,g*.5);shard('#5a2a10','#1e0802',i);c.restore();}}};
// ================= 2 — PICKLES WITH CHOCOLATE SPREAD =================
function pkBody(){slab(106,42,125,BR);pickle(-128,92,-.25,1);pickle(132,90,.3,1);layer(92,17,128,NU,2,.06);
  for(const [x,y] of [[-70,90],[-10,94],[50,90],[100,94]])pslice(x,y,21,0);slab(44,46,125,BR,true);}
function pkTopping(){c.beginPath();c.moveTo(-90,48);c.bezierCurveTo(-60,20,40,22,96,46);c.lineCap='round';c.lineWidth=22;c.strokeStyle=NU[2];c.stroke();c.lineWidth=16;c.strokeStyle=NU[0];c.stroke();
  for(const [x,l] of [[-80,40],[-20,60],[50,46]])drip(x,58,8,l,NU[0],NU[1],NU[2]);pickle(30,0,-1.05,1.05);pslice(-56,34,19,.1);pslice(-14,28,19,-.2);gloss(-30,34,18,4,-.1,.55);}
function pkTop(){plate();pkBody();pkTopping();}
const pkO={draw:pkTop,top:-70,rot:Math.PI*0.55,burst:440,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:90,h:50,rest:22,draw:half(pkBody,-1)},{dx:40,dy:90,h:50,rest:22,draw:half(pkBody,1)},...plateHalves(),
    {dx:-80,dy:20,h:30,rest:12,draw:()=>pickle(0,0,.2,.7)},{dx:80,dy:0,h:30,rest:12,draw:()=>pickle(0,0,-.3,.7)},{dx:10,dy:-60,h:30,rest:12,draw:()=>pickle(0,0,.9,.75)}];
    breadBits(o,BR,30);for(let i=0;i<8;i++)o.push({dx:((i*53)%220)-110,dy:20,h:12,rest:5,drag:.4,draw:()=>pslice(0,0,16,i)});
    for(let i=0;i<16;i++)o.push({dx:((i*31)%240)-120,dy:10,h:12,rest:5,drag:.4,draw:()=>blob(i%3?NU[0]:NU[1],i,12,NU[2])});return o;},
  decal(x,g){pool(x,g,148,'rgba(110,56,22,.97)',26,2.6);pool(x-80,g,48,'rgba(42,14,2,.95)',20,3.1,4);pool(x+82,g,46,'rgba(170,215,90,.93)',18,2.2,3);
    squashed(x-10,g,56,['#fffaf0','#f6dfae','#c0702a']);c.save();c.translate(x-6,H.FLOOR_Y-16*g);c.scale(g*1.2,g*.5);wob(0,0,70,24,.3);shape(NU[0],4,NU[2]);c.restore();
    c.save();c.translate(x+70*g,H.FLOOR_Y-14*g);c.scale(g*.9,g*.7);pickle(0,0,.1,1);c.restore();
    for(let i=0;i<9;i++)pslice(x+(-180+hr(i+13)*360)*g,H.FLOOR_Y+(-6+hr(i+17)*22)*g,14*g,i);}};
// ================= 3 — BANANA TOAST WITH MUSTARD =================
function toBody(){slab(108,40,125,TB,false,true);for(let i=0;i<6;i++)slice(-100+i*40,98+(i%2)*4,20,i*.7);slab(52,46,125,TB,true,true);}
function muTop(){c.save();c.translate(-6,40);c.rotate(-.12);banana(0,0,0,.95);c.restore();zig(54,-104,104,14,MU,15);
  for(const [x,l] of [[-96,46],[-40,70],[24,40],[90,62]])drip(x,62,8,l,MU[1],'#e0a800',MU[2]);for(const [x,y] of [[-60,12],[70,10]])slice(x,y,16,x);}
function toTop(){plate();toBody();muTop();}
const toO={draw:toTop,top:-20,rot:Math.PI*0.55,burst:420,up:.95,spin:12,w:300,
  parts(){const o=[{dx:-40,dy:95,h:50,rest:22,draw:half(toBody,-1)},{dx:40,dy:95,h:50,rest:22,draw:half(toBody,1)},...plateHalves(),
    {dx:0,dy:-30,h:30,rest:12,draw:()=>banana(0,0,.3,.6)}];breadBits(o,TB,30);
    for(let i=0;i<9;i++)o.push({dx:((i*53)%220)-110,dy:10,h:12,rest:5,drag:.5,draw:()=>slice(0,0,16,i)});
    for(let i=0;i<16;i++)o.push({dx:((i*31)%240)-120,dy:-10,h:12,rest:5,drag:.4,draw:()=>blob(i%3?MU[1]:'#e0a800',i,12,MU[2])});return o;},
  decal(x,g){pool(x,g,150,'rgba(255,208,0,.97)',26,2.6);pool(x-78,g,50,'rgba(200,140,0,.95)',20,3.1,4);pool(x+80,g,46,'rgba(255,246,200,.95)',18,2.2,3);
    squashed(x-10,g,56,['#ffe2a0','#e8a850','#8a4210']);c.save();c.translate(x+60*g,H.FLOOR_Y-12*g);c.scale(g*.7,g*.5);banana(0,0,.05,1);c.restore();
    for(let i=0;i<9;i++)slice(x+(-180+hr(i+13)*360)*g,H.FLOOR_Y+(-6+hr(i+17)*22)*g,14*g,i);}};
// ================= 4 — LEGEND: GUMMY + MAYO DOUBLE DECKER =================
const GB=['#ff2a3a','#2ecc40','#ffcc00','#ff7a00','#b44aff'];
function guBody(){slab(112,38,125,BR);layer(104,12,126,MY,3,.1);for(let i=0;i<5;i++)bear(-96+i*48,80,GB[i],(i-2)*.15,1.15);
  worm(-150,92,.25,'#ff2a6a','#ffd60a',.9);worm(150,84,-.3,'#2ecc40','#ff7a00',.9);layer(62,11,124,MY,5,.1);slab(18,40,125,BR);layer(12,12,126,MY,7,.1);
  for(let i=0;i<4;i++)bear(-78+i*52,-10,GB[(i+2)%5],(i-1.5)*.2,1.1);worm(146,-2,-.2,'#b44aff','#ffffff',.85);slab(-70,46,125,BR,true);}
function guTopping(){wob(-10,-74,70,18,1,30,.12);shape(rad(-20,-80,4,70,[[0,'#ffffff'],[.6,MY[1]],[1,'#efe4b8']]),4,MY[2]);
  for(const [x,l] of [[-60,40],[-10,64],[40,34]])drip(x,-66,9,l,'#ffffff',MY[1],MY[2]);worm(10,-104,-.15,'#ff2a6a','#ffd60a',1.05,130);bear(-40,-104,GB[4],-.4,1.1);gloss(-30,-80,18,4,-.1,.7);}
function guTop(){plate();guBody();guTopping();}
const guO={draw:guTop,top:-140,rot:Math.PI*0.5,burst:460,up:1.0,spin:14,w:300,
  parts(){const o=[{dx:-40,dy:110,h:50,rest:22,draw:half(guBody,-1)},{dx:40,dy:110,h:50,rest:22,draw:half(guBody,1)},...plateHalves()];breadBits(o,BR,0);breadBits(o,BR,-80);
    for(let i=0;i<10;i++)o.push({dx:((i*41)%230)-115,dy:-30,h:16,rest:7,drag:.4,draw:()=>bear(0,0,GB[i%5],i,1)});
    for(let i=0;i<4;i++)o.push({dx:-90+i*60,dy:-60,h:20,rest:8,drag:.4,draw:()=>worm(0,0,i,['#ff2a6a','#2ecc40','#b44aff','#ff7a00'][i],'#ffd60a',.6)});
    for(let i=0;i<18;i++)o.push({dx:((i*31)%240)-120,dy:-20,h:12,rest:5,drag:.4,draw:()=>blob(i%3?'#ffffff':MY[1],i,13,MY[2])});return o;},
  decal(x,g){pool(x,g,158,'rgba(255,252,236,.97)',26,2.6);pool(x-80,g,50,'rgba(255,42,106,.9)',20,3.3,3);pool(x+76,g,50,'rgba(46,204,64,.85)',20,2.2,4);
    squashed(x-10,g,58,['#fffaf0','#f6dfae','#c0702a']);c.save();c.translate(x-6,H.FLOOR_Y-18*g);c.scale(g*1.4,g*.5);wob(0,0,64,28,.4);shape('#ffffff',4,'#8a7a6a');c.restore();
    for(let i=0;i<10;i++){c.save();c.translate(x+(-190+hr(i+3)*380)*g,H.FLOOR_Y+(-6+hr(i+7)*22)*g);c.scale(g*.8,g*.55);bear(0,0,GB[i%5],i*.7,1);c.restore();}
    for(let i=0;i<3;i++){c.save();c.translate(x+(-120+i*120)*g,H.FLOOR_Y+(6+i*4)*g);c.scale(g*.8,g*.5);worm(0,0,i*.4,['#ff2a6a','#2ecc40','#b44aff'][i],'#ffd60a',.8);c.restore();}}};
S(iceO,1.25);S(pkO,1.25);S(toO,1.25);S(guO,1.1);
// ---------- table: ketchup + mustard bottles, chocolate spread jar, pickle jar ----------
function jar(x,y,body,lid,label,txt,tc,fill){c.save();c.translate(x,y);c.beginPath();c.roundRect(-40,-110,80,110,14);shape(lin(-40,0,40,0,[[0,fill[1]],[.4,fill[0]],[1,fill[1]]]),5,O);
  if(fill[2])for(let i=0;i<4;i++)pickle(-6+(i%2)*10,-90+i*24,1.4+(i%2)*.3,.42);
  c.beginPath();c.roundRect(-44,-130,88,24,6);shape(lid,4,O);c.beginPath();c.roundRect(-34,-76,68,36,6);shape(label,3,O);
  c.fillStyle=tc;c.font='400 15px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-58);c.beginPath();c.roundRect(-30,-100,8,88,4);c.fillStyle='rgba(255,255,255,.35)';c.fill();c.restore();}
function onTable(){const y=880;bottle(52,y,'#ff2a1a','#9a0a05','#ffffff','KETCHUP','#d00000','#ff2a1a');bottle(134,y,'#ffd000','#c08a00','#d00000','MUSTARD','#ffffff','#ffd000');
  jar(222,y,'#5a2a0c','#ffffff','#ffd60a','CHOCO','#4a2008',['#6a3414','#3a1404']);jar(312,y,'#9ad040','#d00000','#ffffff','PICKLES','#2a6a0a',['#e8f6c8','#a8c878',1]);}
return {tag:'CHALLENGE #63',ask:'WORST SANDWICH CRIME? &darr;',askStyle:{background:'#ffffff',color:'#d0141e',border:'6px solid #f2b400'},
 palette:{wallTop:'#123a6b',wallBot:'#ffc870',sky1:'#ffb36b',sky2:'#ffe9b8',night:false,floorA:'#fff6e0',floorB:'#1f5fbf'},
 objects:{icecream:iceO,pickles:pkO,toast:toO,gummy:guO},onTable};};
