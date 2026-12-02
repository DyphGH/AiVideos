// Video #47 — BURGER CRIMES: four cursed burgers slide off the table and SQUISH on the floor (original illustrations, no brands)
//  1 GUMMY BURGER — sesame bun, patty, cheese, a slab of lime jelly full of gummy bears, bears on top      word CHEWY
//  2 DONUT BURGER — glazed pink donut buns with sprinkles, patty, cheese, bacon, donut-hole pick         word GLAZED
//  3 CEREAL & MILK BURGER — patty drowned in milk, a pile of rainbow cereal rings, spoon stuck in the bun word CRUNCH
//  4 LEGEND: BIRTHDAY CHOCO BURGER — chocolate-dipped bun, sprinkles, whipped cream, cherry, 2 candles   word CANDLE
// Helpers (gloss/blob/pool/squashed/bottle) adapted from v41 (ice cream crimes). Room: teal diner, red/cream checker floor.
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1a10';
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function blob(col,i,r=12,st=O){ell(0,0,r+(i%3)*4,r*.8+(i%2)*3,i);shape(col,2,st);ell(-r*.3,-r*.3,r*.3,r*.18,i);c.fillStyle='rgba(255,255,255,.45)';c.fill();}
function pool(x,g,R,col,n=24,seedK=2.7,yo=2){c.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=(R+Math.sin(i*seedK)*R*.2)*g;c.lineTo(x+Math.cos(a)*r*1.45,H.FLOOR_Y+yo+Math.sin(a)*r*0.27);}c.closePath();c.fillStyle=col;c.fill();}
function drips(list,cA,cB,st,y0){for(const [x,w,l] of list){c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w*.7,y0+l);c.arc(x,y0+l,w*.7,Math.PI,0,true);c.lineTo(x+w,y0);c.closePath();shape(lin(0,y0,0,y0+l,[[0,cA],[1,cB]]),3,st);gloss(x-w*.3,y0+l*.6,2.5,5,0,.6);}}
function squashed(x,g,R,cols,yo=0){const y=H.FLOOR_Y-4+yo;c.save();c.translate(x,y);c.scale(g*1.35,g*1.35);c.beginPath();
  for(let i=0;i<=28;i++){const a=Math.PI+i/28*Math.PI;const r=R*(1+Math.sin(i*2.1)*.08);c.lineTo(Math.cos(a)*r*1.5,Math.sin(a)*r*.38);}
  for(let i=0;i<=16;i++){const xx=R*1.5-i/16*R*3;c.lineTo(xx,6+(i%3===1?10:0)+Math.sin(i*1.7)*3);}c.closePath();
  shape(rad(-R*.4,-R*.25,2,R*1.6,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]),4,O);gloss(-R*.5,-R*.2,R*.35,R*.06,-.05,.75);c.restore();}
// ---------- burger building blocks (burger bottom at y=165) ----------
const HW=110,BUN=['#ffd59a','#e9a24c','#9a5418'],PAT=['#8a4a22','#5a2c10','#2a1204'];
function domePt(t,y0,hw){const u=1-t;return [-hw*u*u*u+(-hw-6)*3*t*u*u+(hw+6)*3*t*t*u+hw*t*t*t,y0-354*t*u];}
function domePath(y0,hw,k=1){c.beginPath();c.moveTo(-hw,y0);c.bezierCurveTo(-hw-6,y0-118*k,hw+6,y0-118*k,hw,y0);c.quadraticCurveTo(0,y0+18,-hw,y0);c.closePath();}
function topBun(y0,hw=HW,seeds=true){domePath(y0,hw);shape(rad(-hw*.35,y0-70,4,hw*1.6,[[0,BUN[0]],[.5,BUN[1]],[1,BUN[2]]]),5,O);
  if(seeds)for(let i=0;i<18;i++){const t=.12+((i*0.383)%1)*.76,[x,y]=domePt(t,y0,hw);const d=10+((i*17)%44);ell(x,y+d,6,3.2,(i%5-2)*.35);shape('#fff6dc',1.5,'#b98a4a');}
  gloss(-hw*.42,y0-58,hw*.26,11,-.45,.55);}
function botBun(y0,hw=HW,h=50){c.beginPath();c.roundRect(-hw+4,y0,2*hw-8,h,[8,8,26,26]);shape(lin(0,y0,0,y0+h,[[0,'#f7c27a'],[.35,'#e09a48'],[1,'#a85d1c']]),5,O);
  c.fillStyle='rgba(255,238,205,.55)';c.fillRect(-hw+14,y0+5,2*hw-28,6);}
function patty(y0,hw=HW,h=42){c.beginPath();c.roundRect(-hw-6,y0,2*hw+12,h,h/2);shape(lin(0,y0,0,y0+h,PAT.map((v,i)=>[i/2,v])),5,'#1a0a02');
  for(let i=0;i<22;i++){ell(-hw+((i*37)%(2*hw)),y0+8+((i*13)%(h-14)),3.4,2.2,i);c.fillStyle=i%2?'rgba(170,100,55,.7)':'rgba(20,8,2,.55)';c.fill();}
  ell(-hw*.4,y0+9,hw*.35,4);c.fillStyle='rgba(255,200,150,.25)';c.fill();}
function cheese(y0,hw=HW,col='#ffc21a',dk='#b37a00'){c.beginPath();c.moveTo(-hw-12,y0);c.lineTo(hw+12,y0);c.lineTo(hw+16,y0+12);c.lineTo(hw+2,y0+40);c.lineTo(hw-16,y0+12);
  c.lineTo(22,y0+12);c.quadraticCurveTo(20,y0+34,8,y0+34);c.quadraticCurveTo(-2,y0+34,-4,y0+12);c.lineTo(-hw+18,y0+12);c.lineTo(-hw-4,y0+44);c.lineTo(-hw-18,y0+12);c.closePath();
  shape(lin(0,y0,0,y0+40,[[0,'#ffe066'],[.5,col],[1,'#f59f00']]),4,dk);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(-hw+4,y0+3,2*hw-30,3);}
function lettuce(y0,hw=HW){const L=2*hw+30,n=14;c.beginPath();c.moveTo(-hw-15,y0-12);c.lineTo(hw+15,y0-12);c.lineTo(hw+15,y0);
  for(let i=1;i<=n;i++){const x=hw+15-i*L/n;c.quadraticCurveTo(x+L/n/2,y0+(i%2?22:2),x,y0+4);}c.closePath();shape(lin(0,y0-12,0,y0+20,[[0,'#c6f76a'],[1,'#3f9a1a']]),4,'#1b4a08');}
function liner(){ell(0,158,132,14);shape('#fffaf0',3,'#8a1a1a');c.save();ell(0,158,132,14);c.clip();c.fillStyle='#e03131';for(let x=-140;x<140;x+=28)c.fillRect(x,140,14,40);c.restore();}
function sprinkles(cx,cy,rx,ry,n,k=0){const C=['#ff2d55','#ffd60a','#34c759','#0a84ff','#ffffff','#ff8c1a','#bf5af2'];
  for(let i=0;i<n;i++){const a=i*2.399+k,rr=Math.sqrt((i+.5)/n);c.save();c.translate(cx+Math.cos(a)*rx*rr,cy+Math.sin(a)*ry*rr);c.rotate(i*1.7+k);c.beginPath();c.roundRect(-7,-2.5,14,5,2.5);c.fillStyle=C[i%7];c.fill();c.lineWidth=1.2;c.strokeStyle='rgba(0,0,0,.35)';c.stroke();c.restore();}}
// ---------- break helpers ----------
const half=(f,side,k=.62,ty=0)=>()=>{c.save();c.scale(k,k);c.translate(-side*55,ty);c.beginPath();c.rect(side<0?-200:0,-300,200,600);c.clip();f();c.restore();};
function cheeseSq(){c.save();c.scale(1,.4);c.beginPath();c.roundRect(-44,-44,88,88,8);shape('#ffc21a',3,'#b37a00');c.restore();}
function burgerParts(topFn,extra){const o=[
  {dx:-40,dy:125,h:34,rest:15,draw:half(()=>botBun(-25),-1,.7)},{dx:40,dy:125,h:34,rest:15,draw:half(()=>botBun(-25),1,.7)},
  {dx:-50,dy:-60,h:50,rest:20,draw:half(topFn,-1,.62,50)},{dx:50,dy:-60,h:50,rest:20,draw:half(topFn,1,.62,50)},
  {dx:-55,dy:75,h:28,rest:13,draw:half(()=>patty(-21),-1,.7)},{dx:55,dy:75,h:28,rest:13,draw:half(()=>patty(-21),1,.7)},
  {dx:-75,dy:50,h:16,rest:6,draw:cheeseSq}];
  for(let i=0;i<8;i++)o.push({dx:((i*47)%220)-110,dy:90,h:14,rest:5,drag:.5,draw:()=>{c.save();c.rotate(i);c.scale(.35,.5);lettuce(0,60);c.restore();}});
  for(let i=0;i<10;i++)o.push({dx:((i*37)%220)-110,dy:70,h:12,rest:5,drag:.5,draw:()=>blob(PAT[i%2],i,8,'#1a0a02')});
  return o.concat(extra());}
// ================= 1 — GUMMY BURGER =================
const GB=[['#ff2d55','#8a0020'],['#ffd60a','#a07800'],['#34c759','#0e5a22'],['#ff8c1a','#9a4a00'],['#bf5af2','#5a1a8a']];
function bear(x,y,s,ci,rot=0){const [col,dk]=GB[ci%GB.length];c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  for(const [bx,by,r] of [[-12,26,9],[12,26,9],[-18,3,7],[18,3,7]]){ell(bx,by,r,r*1.1);shape(col,2.5,dk);}
  ell(0,12,17,20);shape(col,2.5,dk);for(const ex of [-11,11]){ell(ex,-25,6.5,6.5);shape(col,2.5,dk);}ell(0,-14,15,13);shape(col,2.5,dk);
  ell(0,-9,6,4);c.fillStyle='rgba(255,255,255,.3)';c.fill();ell(-5,-16,1.8,1.8);ell(5,-16,1.8,1.8);c.fillStyle=dk;c.fill();
  gloss(-6,-20,5,3,-.4,.75);gloss(-7,6,4,9,0,.45);c.restore();}
function jellyPath(y0,y1,hw){c.beginPath();c.moveTo(-hw-4,y1);for(let i=0;i<=10;i++){const x=-hw-4+i*(2*hw+8)/10;c.lineTo(x,y0+Math.sin(i*1.9)*5);}c.lineTo(hw+4,y1);c.quadraticCurveTo(0,y1+12,-hw-4,y1);c.closePath();}
function gummyTop(){liner();botBun(100);lettuce(98);patty(56);cheese(46);
  jellyPath(-30,50,HW+6);shape(lin(0,-30,0,50,[[0,'#b6ff5c'],[.5,'#5fe33a'],[1,'#2fae1e']]),5,'#155a0a');
  c.save();jellyPath(-30,50,HW+6);c.clip();[[-80,0,1.05,0,.3],[-30,10,1.1,1,-.2],[22,2,1.05,3,.25],[74,8,1.0,4,-.3],[-56,30,.9,4,2.9],[50,32,.9,0,3.3]].forEach(([x,y,s,ci,r])=>bear(x,y,s,ci,r));
  c.fillStyle='rgba(120,255,90,.35)';c.fillRect(-140,-40,280,100);c.restore();jellyPath(-30,50,HW+6);c.lineWidth=5;c.strokeStyle='#155a0a';c.stroke();
  gloss(-60,-16,40,6,-.05,.6);gloss(70,-14,16,4,0,.5);
  drips([[-84,9,44],[-20,8,30],[40,10,56],[90,7,34]],'#8cf25a','#3fbf2a','#155a0a',44);
  topBun(-26);bear(-34,-128,1.35,0,-.35);bear(36,-120,1.2,1,.3);bear(84,-82,.95,2,.7);bear(-88,-78,.9,3,-.8);}
const gumO={draw:gummyTop,top:-175,rot:Math.PI*0.55,burst:420,up:.95,spin:12,
  parts(){return burgerParts(()=>topBun(-26),()=>{const o=[];for(let i=0;i<12;i++)o.push({dx:((i*41)%220)-110,dy:-40-((i*23)%80),h:40,rest:22,draw:()=>bear(0,0,1.1,i,0)});
    for(let i=0;i<12;i++)o.push({dx:((i*29)%200)-100,dy:0,h:16,rest:6,drag:.4,draw:()=>blob('#6fe83f',i,12,'#155a0a')});return o;});},
  decal(x,g){pool(x,g,142,'rgba(110,230,70,.9)',26,2.6);pool(x+70,g,50,'rgba(255,45,85,.85)',20,3.1,4);pool(x-60,g,44,'rgba(90,44,16,.92)',18,2.2,3);
    squashed(x-10,g,62,BUN);for(let i=0;i<4;i++){c.save();c.translate(x-90*g+i*60*g,H.FLOOR_Y-8*g);c.scale(g*1.1,g*.55);bear(0,0,1,i,0);c.restore();}}};
// ================= 2 — DONUT BURGER =================
const DOUGH=[[0,'#f9c882'],[.5,'#e0974a'],[1,'#a5571c']];
function glazeTop(y0,yb,hw){c.beginPath();c.moveTo(-hw+2,yb);c.bezierCurveTo(-hw-2,y0,hw+2,y0,hw-2,yb);
  for(const [x,l] of [[78,34],[50,16],[18,40],[-14,14],[-44,30],[-76,18]]){c.lineTo(x+9,yb+4);c.lineTo(x+8,yb+l);c.arc(x,yb+l,8,0,Math.PI);c.lineTo(x-9,yb+6);}c.closePath();
  shape(lin(0,y0,0,yb+40,[[0,'#ffc2e2'],[.4,'#ff6fb5'],[1,'#e6307f']]),4,'#7a0a3e');}
function donutBun(y0,h,hw,top){c.beginPath();c.roundRect(-hw,y0,2*hw,h,h/2);shape(lin(0,y0,0,y0+h,DOUGH),5,O);
  c.fillStyle='rgba(255,240,205,.75)';c.beginPath();c.roundRect(-hw+16,y0+h*.48,2*hw-32,7,3);c.fill();
  if(top){glazeTop(y0-14,y0+h*.42,hw);ell(0,y0+10,28,8);shape(lin(0,y0+2,0,y0+18,[[0,'#7a3c12'],[1,'#c98545']]),3,'#5a1a2a');
    sprinkles(0,y0+6,hw*.85,20,34,.5);gloss(-hw*.5,y0+2,22,6,-.1,.7);}}
function bacon(y,hw){for(const [dy,s] of [[0,1],[10,-1]]){c.beginPath();c.moveTo(-hw-22,y+dy);for(let i=1;i<=8;i++)c.quadraticCurveTo(-hw-22+(i-.5)*(2*hw+44)/8,y+dy+(i%2?12:-12)*s,-hw-22+i*(2*hw+44)/8,y+dy);
  c.lineCap='round';c.lineWidth=18;c.strokeStyle='#5a1408';c.stroke();c.lineWidth=12;c.strokeStyle='#d9483b';c.stroke();c.lineWidth=4;c.strokeStyle='#ffc9b0';c.stroke();}}
function pick(){c.save();c.translate(0,52);c.beginPath();c.moveTo(6,-60);c.lineTo(22,-196);c.lineCap='round';c.lineWidth=7;c.strokeStyle='#8a5a1a';c.stroke();c.lineWidth=4;c.strokeStyle='#f2d49a';c.stroke();
  ell(18,-156,24,22);shape(rad(10,-164,2,26,DOUGH),4,O);c.beginPath();c.moveTo(-6,-162);c.bezierCurveTo(0,-190,38,-190,42,-160);c.lineTo(36,-150);c.lineTo(30,-160);c.lineTo(22,-146);c.lineTo(10,-158);c.lineTo(2,-148);c.closePath();shape('#ff6fb5',3,'#7a0a3e');sprinkles(18,-168,18,8,8,1.1);
  c.beginPath();c.moveTo(22,-196);c.lineTo(52,-188);c.lineTo(22,-178);c.closePath();shape('#ffd60a',2.5,'#7a5a00');c.restore();}
function donutTop(){liner();donutBun(96,58,HW,false);lettuce(96);patty(54);cheese(46);bacon(34,HW-10);pick();donutBun(-58,84,HW+4,true);}
const donO={draw:donutTop,top:-155,rot:Math.PI*0.6,burst:420,up:.95,spin:13,
  parts(){return burgerParts(()=>donutBun(-58,84,HW+4,true),()=>{const o=[{dx:20,dy:-160,h:44,rest:22,draw:()=>{ell(0,0,22,20);shape(rad(-6,-6,2,24,DOUGH),4,O);ell(0,-8,20,10);shape('#ff6fb5',3,'#7a0a3e');}},
      {dx:-60,dy:30,h:20,rest:8,draw:()=>{c.save();c.rotate(.2);c.scale(.5,.6);bacon(0,60);c.restore();}},{dx:70,dy:40,h:20,rest:8,draw:()=>{c.save();c.rotate(-.3);c.scale(.5,.6);bacon(0,60);c.restore();}}];
    for(let i=0;i<14;i++)o.push({dx:((i*31)%220)-110,dy:-80,h:14,rest:5,drag:.4,draw:()=>blob(i%3?'#ff6fb5':'#fff',i,10,'#7a0a3e')});
    for(let i=0;i<20;i++)o.push({dx:((i*43)%240)-120,dy:-90,h:6,rest:3,drag:.3,draw:()=>sprinkles(0,0,1,1,1,i*.9+i)});return o;});},
  decal(x,g){pool(x,g,140,'rgba(255,111,181,.93)',26,2.4);pool(x+66,g,48,'rgba(255,194,26,.92)',20,3.1,4);pool(x-80,g,40,'rgba(90,44,16,.92)',18,2.2,3);
    squashed(x-10,g,62,['#ffc2e2','#ff6fb5','#c2185b']);c.save();c.translate(x,H.FLOOR_Y-14*g);c.scale(g,g*.5);sprinkles(0,0,150,30,40,.3);c.restore();}};
// ================= 3 — CEREAL & MILK BURGER =================
const RINGS=[['#ff3b30','#7a0a06'],['#ff9500','#7a3a00'],['#ffd60a','#7a5a00'],['#34c759','#0e5a22'],['#0a84ff','#06306a'],['#bf5af2','#4a1070']];
function ring(x,y,r,ci,rot=0){const [col,dk]=RINGS[ci%RINGS.length];c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.8);c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.moveTo(r*.38,0);c.arc(0,0,r*.38,0,Math.PI*2);
  c.fillStyle=rad(-r*.3,-r*.3,1,r*1.2,[[0,'#fff'],[.25,col],[1,dk]]);c.fill('evenodd');c.lineWidth=2.5;c.strokeStyle=dk;c.stroke();
  for(let k=0;k<6;k++){ell(Math.cos(k*1.1)*r*.7,Math.sin(k*1.1)*r*.7,1.6,1.2);c.fillStyle='rgba(0,0,0,.25)';c.fill();}c.restore();}
function milk(y0,hw){c.beginPath();c.moveTo(-hw-10,y0);for(let i=0;i<=10;i++){const x=-hw-10+i*(2*hw+20)/10;c.quadraticCurveTo(x-(2*hw+20)/20,y0-10,x,y0);}c.lineTo(hw+10,y0+12);c.lineTo(-hw-10,y0+12);c.closePath();shape('#ffffff',4,'#7f97ad');
  drips([[-92,10,60],[-48,8,38],[6,11,70],[52,8,30],[94,9,52]],'#ffffff','#e6f0fa','#7f97ad',y0+8);}
function spoon(){c.save();c.translate(-60,-96);c.rotate(-.3);c.beginPath();c.roundRect(-7,-150,14,140,6);shape(lin(-7,0,7,0,[[0,'#9aa4b2'],[.5,'#ffffff'],[1,'#7d8794']]),3,'#2f3640');
  ell(0,-170,26,36);shape(rad(-8,-180,2,40,[[0,'#ffffff'],[.6,'#c9d3de'],[1,'#7d8794']]),3.5,'#2f3640');ell(0,-176,19,26);c.fillStyle='#fdfdff';c.fill();ring(-4,-180,11,0,.3);ring(7,-166,10,4,-.4);c.restore();}
function cerealTop(){liner();botBun(100);patty(58);milk(50,HW);
  const pile=[];for(let row=0;row<4;row++){const n=8-row,w=(HW+8-row*14);for(let j=0;j<n;j++)pile.push([-w+(j+.5)*(2*w/n)+((row*7+j*3)%9-4),42-row*18,16,row*3+j,(j*1.3+row)%3-1.5]);}
  pile.forEach(p=>ring(...p));spoon();topBun(-26,HW,false);
  c.beginPath();c.moveTo(-50,-96);c.bezierCurveTo(-30,-120,40,-124,62,-92);c.quadraticCurveTo(64,-74,52,-80);c.lineTo(48,-60);c.arc(42,-60,6,0,Math.PI);c.lineTo(34,-78);c.quadraticCurveTo(0,-74,-14,-80);c.lineTo(-16,-66);c.arc(-22,-66,6,0,Math.PI);c.lineTo(-28,-82);c.quadraticCurveTo(-48,-82,-50,-96);c.closePath();
  shape('#ffffff',3.5,'#7f97ad');ring(-24,-106,15,2,.2);ring(10,-112,15,3,-.3);ring(40,-100,14,5,.4);ring(-6,-92,13,1,0);gloss(-58,-62,16,5,-.4,.5);}
const cerO={draw:cerealTop,top:-290,rot:Math.PI*0.55,burst:420,up:.95,spin:12,
  parts(){return burgerParts(()=>topBun(-26,HW,false),()=>{const o=[{dx:-70,dy:-200,h:20,rest:8,draw:()=>{c.save();c.rotate(1.4);c.translate(60,170);spoon();c.restore();}}];
    for(let i=0;i<26;i++)o.push({dx:((i*37)%240)-120,dy:-20-((i*19)%90),h:20,rest:7,draw:()=>ring(0,0,14,i,i)});
    for(let i=0;i<14;i++)o.push({dx:((i*29)%200)-100,dy:-40,h:14,rest:5,drag:.4,draw:()=>blob('#ffffff',i,11,'#7f97ad')});return o;});},
  decal(x,g){pool(x,g,150,'rgba(255,255,255,.95)',26,2.6);pool(x+70,g,46,'rgba(230,240,250,.95)',20,3.1,4);pool(x-70,g,44,'rgba(90,44,16,.9)',18,2.2,3);squashed(x-10,g,60,BUN);
    for(let i=0;i<9;i++){c.save();c.translate(x-140*g+i*35*g,H.FLOOR_Y-6*g+((i*5)%8));c.scale(g,g*.7);ring(0,0,13,i,i);c.restore();}}};
// ================= 4 — LEGEND: BIRTHDAY CHOCO BURGER =================
const CH=['#a0562a','#5a2a10','#2a1006'];
function choco(y0,hw){c.beginPath();c.moveTo(-hw-6,y0-6);c.bezierCurveTo(-hw-12,y0-128,hw+12,y0-128,hw+6,y0-6);
  for(const [x,l] of [[88,34],[58,14],[28,44],[-6,18],[-38,38],[-70,16],[-96,28]]){c.lineTo(x+9,y0-6);c.lineTo(x+8,y0-6+l);c.arc(x,y0-6+l,8,0,Math.PI);c.lineTo(x-9,y0-4);}c.closePath();
  shape(lin(0,y0-100,0,y0+30,[[0,CH[0]],[.5,CH[1]],[1,CH[2]]]),5,'#140600');gloss(-hw*.45,y0-62,hw*.3,10,-.45,.5);gloss(hw*.5,y0-50,10,4,.4,.4);}
function cream(x,y,rx,ry){c.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,r=1+Math.sin(i*3)*.07;c.lineTo(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r);}c.closePath();shape(rad(x-rx*.3,y-ry*.5,2,rx*1.3,[[0,'#ffffff'],[.7,'#fff6e6'],[1,'#e8d6b8']]),3.5,'#a8906a');}
function candle(x,y,rot,col){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.roundRect(-9,-128,18,128,5);shape('#ffffff',3,'#5a3a5a');
  c.save();c.beginPath();c.roundRect(-9,-128,18,128,5);c.clip();c.fillStyle=col;for(let k=-140;k<20;k+=26){c.beginPath();c.moveTo(-12,k);c.lineTo(12,k-14);c.lineTo(12,k-4);c.lineTo(-12,k+10);c.closePath();c.fill();}c.restore();
  c.beginPath();c.moveTo(0,-128);c.lineTo(0,-138);c.lineWidth=3;c.strokeStyle='#222';c.stroke();
  ell(0,-152,22,30);c.fillStyle='rgba(255,210,80,.25)';c.fill();c.beginPath();c.moveTo(0,-176);c.bezierCurveTo(14,-156,12,-140,0,-138);c.bezierCurveTo(-12,-140,-14,-156,0,-176);shape(lin(0,-176,0,-138,[[0,'#fff3a0'],[.5,'#ffb000'],[1,'#ff5a00']]),2,'#c04000');
  ell(0,-146,4,7);c.fillStyle='#fffde0';c.fill();c.restore();}
function cherry(x,y){c.beginPath();c.moveTo(x+2,y-12);c.quadraticCurveTo(x+6,y-36,x+22,y-44);c.lineWidth=4;c.strokeStyle='#3a5a12';c.stroke();ell(x,y,17,16);shape(rad(x-5,y-6,2,20,[[0,'#ff6b6b'],[.6,'#d00000'],[1,'#6a0000']]),4,'#3a0000');gloss(x-6,y-6,5,3,-.4,.8);}
function chocoTop(){liner();botBun(100);drips([[-80,8,26],[30,9,34]],CH[1],CH[2],'#140600',100);lettuce(98);patty(56);cheese(46);
  for(let i=0;i<7;i++)cream(-96+i*32,38-((i%2)*6),24,16);
  c.save();c.translate(0,30);candle(-62,-52,-.14,'#ff2d55');candle(62,-48,.14,'#0a84ff');c.restore();topBun(6,HW,false);choco(6,HW);sprinkles(0,-44,96,26,44,.2);
  cream(0,-78,62,20);cream(0,-98,46,17);cream(0,-116,32,14);cream(0,-130,18,10);cherry(6,-150);}
const choO={draw:chocoTop,top:-202,rot:Math.PI*0.6,burst:460,up:1.0,spin:14,
  parts(){return burgerParts(()=>{topBun(6,HW,false);choco(6,HW);sprinkles(0,-44,96,26,30,.2);},()=>{const o=[{dx:10,dy:-180,h:36,rest:17,draw:()=>cherry(0,0)},
      {dx:-60,dy:-150,h:20,rest:9,draw:()=>{c.save();c.rotate(1.57);c.translate(0,60);candle(0,0,0,'#ff2d55');c.restore();}},{dx:60,dy:-150,h:20,rest:9,draw:()=>{c.save();c.rotate(-1.57);c.translate(0,60);candle(0,0,0,'#0a84ff');c.restore();}}];
    for(let i=0;i<10;i++)o.push({dx:((i*41)%220)-110,dy:-110,h:26,rest:10,drag:.4,draw:()=>cream(0,0,22,14)});
    for(let i=0;i<14;i++)o.push({dx:((i*37)%220)-110,dy:-60,h:14,rest:5,drag:.5,draw:()=>blob(CH[i%2],i,10,'#140600')});
    for(let i=0;i<20;i++)o.push({dx:((i*43)%240)-120,dy:-90,h:6,rest:3,drag:.3,draw:()=>sprinkles(0,0,1,1,1,i*1.9)});return o;});},
  decal(x,g){pool(x,g,150,'rgba(74,34,12,.95)',26,2.6);pool(x-40,g,60,'rgba(255,250,240,.96)',20,3.3,3);pool(x+76,g,40,'rgba(208,0,0,.9)',18,2.2,4);squashed(x-10,g,60,CH);
    c.save();c.translate(x,H.FLOOR_Y-14*g);c.scale(g,g*.5);sprinkles(0,0,160,30,44,.7);c.restore();}};
// ---------- size + centring: drawing spans [top..165]; engine wants it centred with bottom at +h/2 ----------
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-165-o.top)/2;o.h=(165-o.top)*k;o.w=250*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
S(gumO,1.1);S(donO,1.08);S(cerO,1.04);S(choO,1.0);
// ---------- table: ketchup, mustard, soda cup ----------
function bottle(x,y,body,dark,label,txt,tc){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-6,-196);c.lineTo(6,-196);c.lineTo(10,-168);c.lineTo(-10,-168);c.closePath();shape(body,4,O);
  c.beginPath();c.moveTo(-26,-150);c.lineTo(-14,-170);c.lineTo(14,-170);c.lineTo(26,-150);c.closePath();shape(lin(-26,0,26,0,[[0,'#ffffff'],[1,'#b0b6be']]),4,O);
  c.beginPath();c.roundRect(-36,-152,72,152,[20,20,12,12]);shape(lin(-36,0,36,0,[[0,dark],[.3,body],[.6,body],[1,dark]]),5,O);
  c.beginPath();c.roundRect(-30,-100,60,46,6);shape(label,3,O);c.fillStyle=tc;c.font='400 16px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-77);
  c.beginPath();c.roundRect(-24,-142,8,128,4);c.fillStyle='rgba(255,255,255,.4)';c.fill();c.restore();}
function soda(x,y){c.save();c.translate(x,y);c.beginPath();c.moveTo(14,-150);c.lineTo(30,-226);c.lineCap='round';c.lineWidth=14;c.strokeStyle='#2a1a10';c.stroke();c.lineWidth=9;c.strokeStyle='#ff2d55';c.stroke();
  c.beginPath();c.moveTo(-46,-150);c.lineTo(46,-150);c.lineTo(36,0);c.lineTo(-36,0);c.closePath();shape(lin(-46,0,46,0,[[0,'#ffffff'],[.6,'#f4f4f4'],[1,'#c8ccd2']]),5,O);
  c.save();c.beginPath();c.moveTo(-46,-150);c.lineTo(46,-150);c.lineTo(36,0);c.lineTo(-36,0);c.closePath();c.clip();c.fillStyle='#e03131';c.fillRect(-60,-110,120,22);c.fillRect(-60,-60,120,10);c.restore();
  c.beginPath();c.moveTo(-46,-150);c.lineTo(46,-150);c.lineTo(36,0);c.lineTo(-36,0);c.closePath();c.lineWidth=5;c.strokeStyle=O;c.stroke();
  c.beginPath();c.roundRect(-52,-162,104,16,7);shape(lin(0,-162,0,-146,[[0,'#ffffff'],[1,'#c8ccd2']]),4,O);c.fillStyle='#ffd60a';c.font='400 20px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText('SODA',0,-99);c.restore();}
function onTable(){const y=880;bottle(80,y,'#e03131','#8a0a0a','#fff6e0','KETCHUP','#c1121f');bottle(172,y,'#ffd21a','#b88a00','#c1121f','MUSTARD','#fff6e0');soda(272,y);}
return {tag:'CHALLENGE #47',ask:'WORST BURGER CRIME? &darr;',askStyle:{background:'#ffd60a',color:'#c1121f',border:'5px solid #c1121f'},
 palette:{wallTop:'#06414d',wallBot:'#2bb5b8',sky1:'#6ec6ff',sky2:'#d8f1ff',night:false,floorA:'#fff6e0',floorB:'#e03131'},
 objects:{gummy:gumO,donut:donO,cereal:cerO,choco:choO},onTable};};
