// Video #49 — CAKE CRIMES: four cursed cakes slide off the table and SQUISH on the floor (original illustrations, no brands)
//  1 PICKLE CAKE — vanilla sponge, pickle-slice filling, lime frosting, three whole pickles standing on top      word SOUR
//  2 KETCHUP STRAWBERRY CAKE — pink/white sponge, ketchup filling + glaze + squiggle, strawberries, sauce packet word SAUCE
//  3 SPAGHETTI CAKE — chocolate cake topped with spaghetti, tomato sauce, meatballs, parmesan and a fork         word NOODLE
//  4 LEGEND: RAINBOW SPRINKLE PARTY CAKE — rainbow layers, white drip frosting, sprinkles, 3 candles, cherries  word PARTY
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1a10';
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function blob(col,i,r=12,st=O){ell(0,0,r+(i%3)*4,r*.8+(i%2)*3,i);shape(col,2,st);ell(-r*.3,-r*.3,r*.3,r*.18,i);c.fillStyle='rgba(255,255,255,.45)';c.fill();}
function pool(x,g,R,col,n=24,seedK=2.7,yo=2){c.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=(R+Math.sin(i*seedK)*R*.2)*g;c.lineTo(x+Math.cos(a)*r*1.45,H.FLOOR_Y+yo+Math.sin(a)*r*0.27);}c.closePath();c.fillStyle=col;c.fill();}
function drips(list,cA,cB,st,y0){for(const [x,w,l] of list){c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w*.7,y0+l);c.arc(x,y0+l,w*.7,Math.PI,0,true);c.lineTo(x+w,y0);c.closePath();shape(lin(0,y0,0,y0+l,[[0,cA],[1,cB]]),3,st);gloss(x-w*.3,y0+l*.6,2.5,5,0,.6);}}
function squashed(x,g,R,cols,yo=0){const y=H.FLOOR_Y-4+yo;c.save();c.translate(x,y);c.scale(g*1.35,g*1.35);c.beginPath();
  for(let i=0;i<=28;i++){const a=Math.PI+i/28*Math.PI;const r=R*(1+Math.sin(i*2.1)*.08);c.lineTo(Math.cos(a)*r*1.5,Math.sin(a)*r*.38);}
  for(let i=0;i<=16;i++){const xx=R*1.5-i/16*R*3;c.lineTo(xx,6+(i%3===1?10:0)+Math.sin(i*1.7)*3);}c.closePath();
  shape(rad(-R*.4,-R*.25,2,R*1.6,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]),4,O);gloss(-R*.5,-R*.2,R*.35,R*.06,-.05,.75);c.restore();}
function sprinkles(cx,cy,rx,ry,n,k=0){const C=['#ff2d55','#ffd60a','#34c759','#0a84ff','#ffffff','#ff8c1a','#bf5af2'];
  for(let i=0;i<n;i++){const a=i*2.399+k,rr=Math.sqrt((i+.5)/n);c.save();c.translate(cx+Math.cos(a)*rx*rr,cy+Math.sin(a)*ry*rr);c.rotate(i*1.7+k);c.beginPath();c.roundRect(-7,-2.5,14,5,2.5);c.fillStyle=C[i%7];c.fill();c.lineWidth=1.2;c.strokeStyle='rgba(0,0,0,.35)';c.stroke();c.restore();}}
const half=(f,side,k=.62,ty=0)=>()=>{c.save();c.scale(k,k);c.translate(-side*55,ty);c.beginPath();c.rect(side<0?-200:0,-300,200,600);c.clip();f();c.restore();};
function cream(x,y,rx,ry){c.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,r=1+Math.sin(i*3)*.07;c.lineTo(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r);}c.closePath();shape(rad(x-rx*.3,y-ry*.5,2,rx*1.3,[[0,'#ffffff'],[.7,'#fff6e6'],[1,'#e8d6b8']]),3.5,'#a8906a');}
function candle(x,y,rot,col){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.roundRect(-9,-128,18,128,5);shape('#ffffff',3,'#5a3a5a');
  c.save();c.beginPath();c.roundRect(-9,-128,18,128,5);c.clip();c.fillStyle=col;for(let k=-140;k<20;k+=26){c.beginPath();c.moveTo(-12,k);c.lineTo(12,k-14);c.lineTo(12,k-4);c.lineTo(-12,k+10);c.closePath();c.fill();}c.restore();
  c.beginPath();c.moveTo(0,-128);c.lineTo(0,-138);c.lineWidth=3;c.strokeStyle='#222';c.stroke();
  ell(0,-152,22,30);c.fillStyle='rgba(255,210,80,.25)';c.fill();c.beginPath();c.moveTo(0,-176);c.bezierCurveTo(14,-156,12,-140,0,-138);c.bezierCurveTo(-12,-140,-14,-156,0,-176);shape(lin(0,-176,0,-138,[[0,'#fff3a0'],[.5,'#ffb000'],[1,'#ff5a00']]),2,'#c04000');
  ell(0,-146,4,7);c.fillStyle='#fffde0';c.fill();c.restore();}
function cherry(x,y){c.beginPath();c.moveTo(x+2,y-12);c.quadraticCurveTo(x+6,y-36,x+22,y-44);c.lineWidth=4;c.strokeStyle='#3a5a12';c.stroke();ell(x,y,17,16);shape(rad(x-5,y-6,2,20,[[0,'#ff6b6b'],[.6,'#d00000'],[1,'#6a0000']]),4,'#3a0000');gloss(x-6,y-6,5,3,-.4,.8);}
function bottle(x,y,body,dark,label,txt,tc){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-6,-196);c.lineTo(6,-196);c.lineTo(10,-168);c.lineTo(-10,-168);c.closePath();shape(body,4,O);
  c.beginPath();c.moveTo(-26,-150);c.lineTo(-14,-170);c.lineTo(14,-170);c.lineTo(26,-150);c.closePath();shape(lin(-26,0,26,0,[[0,'#ffffff'],[1,'#b0b6be']]),4,O);
  c.beginPath();c.roundRect(-36,-152,72,152,[20,20,12,12]);shape(lin(-36,0,36,0,[[0,dark],[.3,body],[.6,body],[1,dark]]),5,O);
  c.beginPath();c.roundRect(-30,-100,60,46,6);shape(label,3,O);c.fillStyle=tc;c.font='400 16px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-77);
  c.beginPath();c.roundRect(-24,-142,8,128,4);c.fillStyle='rgba(255,255,255,.4)';c.fill();c.restore();}
// ---------- cake building blocks (plate at y=158, cake bottom at y=150) ----------
const hr=i=>{const s=Math.sin(i*12.9898+4.1)*43758.5453;return s-Math.floor(s);};
function plate(){ell(0,156,140,18);shape(lin(0,140,0,175,[[0,'#ffffff'],[1,'#c9d3de']]),4,'#3a4a5a');ell(0,152,112,10);c.fillStyle='rgba(120,140,160,.25)';c.fill();}
function bodyPath(yT,hw,yB=150){c.beginPath();c.moveTo(-hw,yT);c.lineTo(-hw,yB);c.quadraticCurveTo(0,yB+22,hw,yB);c.lineTo(hw,yT);c.quadraticCurveTo(0,yT+22,-hw,yT);c.closePath();}
// layers: [[color, height]] bottom-up; fills: [[color,thick]] between layers
function cakeBody(yT,hw,layers,fill,st=O){bodyPath(yT,hw);c.fillStyle=layers[0][0];c.fill();c.save();bodyPath(yT,hw);c.clip();
  let y=150;layers.forEach(([col,h],i)=>{c.beginPath();c.moveTo(-hw-5,y+20);c.lineTo(-hw-5,y-h);c.quadraticCurveTo(0,y-h+22,hw+5,y-h);c.lineTo(hw+5,y+20);c.closePath();c.fillStyle=col;c.fill();
    if(fill&&i<layers.length-1){c.beginPath();c.moveTo(-hw-5,y-h);c.quadraticCurveTo(0,y-h+22,hw+5,y-h);c.lineWidth=fill[1];c.strokeStyle=fill[0];c.stroke();}y-=h;});
  c.fillStyle=lin(-hw,0,hw,0,[[0,'rgba(0,0,0,.28)'],[.25,'rgba(255,255,255,.12)'],[.7,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.32)']]);c.fillRect(-hw-5,yT-10,2*hw+10,200);c.restore();
  bodyPath(yT,hw);c.lineWidth=5;c.strokeStyle=st;c.stroke();}
function topCap(yT,hw,col,dk,st,dr){ell(0,yT,hw+4,22);shape(rad(-hw*.3,yT-8,4,hw*1.2,[[0,'#ffffff'],[.25,col],[1,dk]]),5,st);if(dr)drips(dr,col,dk,st,yT+8);gloss(-hw*.45,yT-6,hw*.25,5,-.05,.6);}
// ================= 1 — PICKLE CAKE =================
function pickle(x,y,len,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.roundRect(-17,-len/2,34,len,17);shape(lin(-17,0,17,0,[[0,'#2f6b12'],[.4,'#7cc23a'],[1,'#25560c']]),4,'#13360a');
  for(let i=0;i<8;i++){ell(((i*7)%20)-10,-len/2+12+i*(len-24)/7,3,2.4);c.fillStyle=i%2?'rgba(200,255,140,.6)':'rgba(10,50,0,.5)';c.fill();}gloss(-7,-len/4,3.5,len/5,0,.4);c.restore();}
function slice(x,y,r,rot=0,sq=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,sq);ell(0,0,r,r);shape('#3f8a1a',3,'#13360a');ell(0,0,r*.78,r*.78);c.fillStyle=rad(0,0,1,r,[[0,'#f0ffb0'],[1,'#a7d84a']]);c.fill();
  for(let k=0;k<6;k++){ell(Math.cos(k*1.05)*r*.42,Math.sin(k*1.05)*r*.42,r*.12,r*.07,k*1.05);c.fillStyle='#e8f7c0';c.fill();}c.restore();}
const SP=[['#fff2c8',30],['#f6d07a',40],['#fff2c8',40],['#f6d07a',40]];
function pickleBody(){cakeBody(4,112,SP,['#7cc23a',10],'#4a2a0a');[[-112,104],[112,62],[-112,62],[112,104]].forEach(([x,y],i)=>slice(x,y,15,0,.9));}
function pickleTop(){plate();pickleBody();topCap(4,112,'#a6e34a','#4f9a1a','#13360a',[[-86,8,40],[-36,9,26],[20,8,52],[72,10,34]]);
  pickle(-58,-56,104,-.18);pickle(4,-74,124,.04);pickle(62,-54,100,.22);
  slice(-86,-4,17,0,.45);slice(-30,8,17,0,.45);slice(34,8,17,0,.45);slice(88,-2,17,0,.45);
  for(let i=0;i<7;i++){ell(-80+i*27,-2+(i%2)*10,9,4);shape('#ffffff',2,'#9aa');}}
function cakeParts(bodyFn,crumb,frost,fst,extra){const o=[
  {dx:-40,dy:110,h:44,rest:20,draw:half(bodyFn,-1,.62,-40)},{dx:40,dy:110,h:44,rest:20,draw:half(bodyFn,1,.62,-40)},
  {dx:-90,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
  {dx:90,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}}];
  for(let i=0;i<12;i++)o.push({dx:((i*41)%230)-115,dy:60,h:14,rest:5,drag:.5,draw:()=>blob(crumb[i%crumb.length],i,9,'#4a2a0a')});
  for(let i=0;i<12;i++)o.push({dx:((i*29)%210)-105,dy:0,h:14,rest:5,drag:.4,draw:()=>blob(frost,i,11,fst)});
  return o.concat(extra());}
const picO={draw:pickleTop,top:-140,rot:Math.PI*0.55,burst:420,up:.95,spin:12,
  parts(){return cakeParts(pickleBody,['#fff2c8','#f6d07a'],'#a6e34a','#13360a',()=>{const o=[];
    for(let i=0;i<3;i++)o.push({dx:-60+i*60,dy:-80,h:34,rest:17,draw:()=>pickle(0,0,100,Math.PI/2)});
    for(let i=0;i<10;i++)o.push({dx:((i*37)%220)-110,dy:-30,h:10,rest:4,drag:.4,draw:()=>slice(0,0,16,0,.5)});return o;});},
  decal(x,g){pool(x,g,146,'rgba(140,215,60,.93)',26,2.6);pool(x+70,g,48,'rgba(255,242,200,.95)',20,3.1,4);pool(x-66,g,42,'rgba(246,208,122,.95)',18,2.2,3);
    squashed(x-10,g,62,['#fff6d8','#f6d07a','#b98a2a']);for(let i=0;i<3;i++){c.save();c.translate(x-80*g+i*80*g,H.FLOOR_Y-10*g);c.scale(g,g*.6);pickle(0,0,96,Math.PI/2+(i-1)*.15);c.restore();}
    for(let i=0;i<5;i++){c.save();c.translate(x-150*g+i*75*g,H.FLOOR_Y+4);c.scale(g,g);slice(0,0,15,0,.4);c.restore();}}};
// ================= 2 — KETCHUP STRAWBERRY CAKE =================
function berry(x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(0,26);c.bezierCurveTo(-30,6,-26,-20,0,-18);c.bezierCurveTo(26,-20,30,6,0,26);
  shape(rad(-6,-6,2,30,[[0,'#ff6b6b'],[.6,'#e3001b'],[1,'#7a0010']]),3.5,'#4a0008');
  for(let i=0;i<9;i++){ell(((i*11)%30)-15,-8+((i*7)%26),1.8,2.6,.3);c.fillStyle='#ffe066';c.fill();}
  for(let k=0;k<5;k++){c.beginPath();const a=Math.PI+k*Math.PI/4;c.moveTo(0,-18);c.lineTo(Math.cos(a-.25)*6,-18+Math.sin(a-.25)*4);c.lineTo(Math.cos(a)*18,-18+Math.sin(a)*10);c.lineTo(Math.cos(a+.25)*6,-18+Math.sin(a+.25)*4);c.closePath();shape('#3fbf2a',2,'#155a0a');}
  gloss(-9,-4,4,6,-.3,.7);c.restore();}
const KS=[['#fffaf2',34],['#ffd1de',40],['#fffaf2',40],['#ffd1de',40]];
function ketBody(){cakeBody(4,112,KS,['#e3001b',13],'#7a0010');}
function squiggle(y,hw){c.beginPath();c.moveTo(-hw,y);for(let i=1;i<=10;i++)c.quadraticCurveTo(-hw+(i-.5)*hw*.2,y+(i%2?-14:14),-hw+i*hw*.2,y);c.lineCap='round';c.lineWidth=13;c.strokeStyle='#7a0010';c.stroke();c.lineWidth=8;c.strokeStyle='#ff2a2a';c.stroke();c.lineWidth=2.5;c.strokeStyle='rgba(255,200,200,.8)';c.stroke();}
function packet(x,y,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.roundRect(-22,-34,44,68,5);shape('#ffffff',3,'#7a0010');c.fillStyle='#e3001b';c.fillRect(-18,-14,36,28);c.fillStyle='#fff';c.font='400 13px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText('KETCHUP',0,0);c.restore();}
function ketTop(){plate();ketBody();topCap(4,112,'#ff2a2a','#a3000f','#4a0008',[[-90,9,54],[-44,8,30],[6,10,64],[50,8,36],[92,9,48]]);
  squiggle(-2,92);packet(70,-38,.35);berry(-62,-26,1.25,-.3);berry(-8,-40,1.4,.05);berry(32,-14,1.05,.4);berry(-96,-6,.9,-.6);}
const ketO={draw:ketTop,top:-95,rot:Math.PI*0.6,burst:420,up:.95,spin:13,
  parts(){return cakeParts(ketBody,['#fffaf2','#ffd1de'],'#ff2a2a','#4a0008',()=>{const o=[{dx:60,dy:-50,h:30,rest:12,draw:()=>packet(0,0,1.4)}];
    for(let i=0;i<6;i++)o.push({dx:((i*53)%220)-110,dy:-60,h:40,rest:20,draw:()=>berry(0,0,1.2,i)});
    for(let i=0;i<14;i++)o.push({dx:((i*31)%230)-115,dy:-30,h:12,rest:4,drag:.4,draw:()=>blob('#e3001b',i,10,'#4a0008')});return o;});},
  decal(x,g){pool(x,g,150,'rgba(214,0,20,.94)',26,2.4);pool(x+70,g,50,'rgba(255,209,222,.95)',20,3.1,4);pool(x-74,g,44,'rgba(255,250,242,.96)',18,2.2,3);
    squashed(x-10,g,60,['#fffaf2','#ffd1de','#e88aa0']);for(let i=0;i<4;i++){c.save();c.translate(x-110*g+i*72*g,H.FLOOR_Y-6*g);c.scale(g*1.1,g*.6);berry(0,0,1.1,i-1.5);c.restore();}}};
// ================= 3 — SPAGHETTI CAKE =================
const CHS=[['#8a4a22',34],['#5a2a10',40],['#8a4a22',40],['#5a2a10',40]];
function chocBody(){cakeBody(4,112,CHS,['#fff6e6',11],'#1a0802');}
function noodles(yB,rx,ry,n,k=0){for(let i=0;i<n;i++){const a=Math.PI+hr(i+k)*Math.PI,r=Math.sqrt(hr(i*3+7+k));const x=Math.cos(a)*rx*r,y=yB+Math.sin(a)*ry*r;
  c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+30*(hr(i+1)-.5)*2,y-20,x+50*(hr(i+2)-.5),y+26,x+60*(hr(i+3)-.5),y+(hr(i+4)-.5)*20);c.lineCap='round';c.lineWidth=8;c.strokeStyle='#b07a00';c.stroke();c.lineWidth=5;c.strokeStyle='#ffd75a';c.stroke();}}
function meatball(x,y,r){ell(x,y,r,r*.92);shape(rad(x-r*.3,y-r*.3,2,r*1.2,[[0,'#b0663a'],[.6,'#6a3214'],[1,'#3a1606']]),3.5,'#1a0802');for(let k=0;k<6;k++){ell(x+Math.cos(k*2.3)*r*.5,y+Math.sin(k*2.3)*r*.45,2.4,1.6);c.fillStyle='rgba(30,10,0,.6)';c.fill();}gloss(x-r*.35,y-r*.4,r*.25,r*.12,-.4,.6);}
function sauce(x,y,rx,ry){c.beginPath();for(let i=0;i<=20;i++){const a=i/20*Math.PI*2,r=1+Math.sin(i*2.7)*.12;c.lineTo(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r);}c.closePath();shape(rad(x,y-4,2,rx,[[0,'#ff5a3a'],[1,'#b81a00']]),3.5,'#5a0a00');gloss(x-rx*.3,y-ry*.3,rx*.25,ry*.15,-.2,.6);}
function fork(){c.save();c.translate(52,-56);c.rotate(.32);for(const x of [-15,-5,5,15]){c.beginPath();c.roundRect(x-3,-48,6,48,3);shape('#d0d8e2',2.5,'#2f3640');}
  c.beginPath();c.moveTo(-20,-46);c.lineTo(20,-46);c.lineTo(8,-70);c.lineTo(-8,-70);c.closePath();shape('#d0d8e2',3,'#2f3640');c.beginPath();c.roundRect(-8,-180,16,114,7);shape(lin(-8,0,8,0,[[0,'#8d97a5'],[.5,'#ffffff'],[1,'#7d8794']]),3,'#2f3640');c.restore();}
function spagTop(){plate();chocBody();topCap(4,112,'#fff6e6','#d9c4a0','#6a5030',[[-80,8,30],[30,9,40]]);
  ell(0,-4,108,24);c.fillStyle='#e0b030';c.fill();noodles(0,112,80,46);sauce(-6,-62,54,22);meatball(-40,-74,22);meatball(14,-84,24);meatball(46,-60,20);fork();
  for(let i=0;i<14;i++){ell(-50+((i*23)%100),-90+((i*13)%40),3,2);c.fillStyle='#fffbe0';c.fill();}
  for(let i=0;i<4;i++){c.save();c.translate(-60+i*36,-100);c.rotate(i);ell(0,0,7,3);shape('#3fae2a',1.5,'#155a0a');c.restore();}}
const spaO={draw:spagTop,top:-240,rot:Math.PI*0.55,burst:420,up:.95,spin:12,
  parts(){return cakeParts(chocBody,['#8a4a22','#5a2a10'],'#fff6e6','#6a5030',()=>{const o=[{dx:-70,dy:-200,h:20,rest:8,draw:()=>{c.save();c.rotate(1.3);c.translate(-50,120);fork();c.restore();}}];
    for(let i=0;i<4;i++)o.push({dx:-90+i*60,dy:-90,h:44,rest:21,draw:()=>meatball(0,0,22)});
    for(let i=0;i<10;i++)o.push({dx:((i*37)%220)-110,dy:-60,h:14,rest:6,drag:.45,draw:()=>{c.save();c.scale(.45,.45);noodles(30,80,60,6,i*5);c.restore();}});
    for(let i=0;i<10;i++)o.push({dx:((i*43)%220)-110,dy:-50,h:12,rest:5,drag:.4,draw:()=>blob('#d8250a',i,10,'#5a0a00')});return o;});},
  decal(x,g){pool(x,g,150,'rgba(200,30,0,.93)',26,2.6);pool(x+72,g,48,'rgba(255,246,230,.95)',20,3.1,4);pool(x-70,g,46,'rgba(90,42,16,.94)',18,2.2,3);squashed(x-10,g,60,['#a0562a','#5a2a10','#2a1006']);
    c.save();c.translate(x,H.FLOOR_Y-6*g);c.scale(g*1.5,g*.45);noodles(30,110,60,26,3);c.restore();for(let i=0;i<3;i++)meatball(x-90*g+i*90*g,H.FLOOR_Y-12*g,18*g);}};
// ================= 4 — LEGEND: RAINBOW SPRINKLE PARTY CAKE =================
const RB=[['#7b2ff7',28],['#0a84ff',28],['#34c759',28],['#ffd60a',28],['#ff8c1a',28],['#ff2d55',30]];
function rbBody(){cakeBody(-20,116,RB,['#ffffff',7],'#2a1030');c.save();bodyPath(-20,116);c.clip();sprinkles(0,90,110,70,26,1.3);c.restore();}
function partyTop(){plate();rbBody();topCap(-20,116,'#ffffff','#e8dcf0','#5a3a6a',[[-94,9,50],[-52,8,30],[-8,10,66],[36,8,38],[80,10,58],[104,7,30]]);
  sprinkles(0,-24,96,14,30,.2);for(let i=0;i<8;i++)cream(-98+i*28,-26-((i%2)*6),15,11);
  candle(-48,-26,-.12,'#ff2d55');candle(0,-34,0,'#34c759');candle(48,-26,.12,'#0a84ff');cherry(-84,-44);cherry(88,-40);}
const parO={draw:partyTop,top:-215,rot:Math.PI*0.6,burst:460,up:1.0,spin:14,
  parts(){return cakeParts(rbBody,RB.map(r=>r[0]),'#ffffff','#5a3a6a',()=>{const o=[{dx:10,dy:-120,h:36,rest:17,draw:()=>cherry(0,0)},{dx:-40,dy:-130,h:36,rest:17,draw:()=>cherry(0,0)}];
    ['#ff2d55','#34c759','#0a84ff'].forEach((col,i)=>o.push({dx:-60+i*60,dy:-150,h:20,rest:9,draw:()=>{c.save();c.rotate(1.57);c.translate(0,64);candle(0,0,0,col);c.restore();}}));
    for(let i=0;i<10;i++)o.push({dx:((i*41)%220)-110,dy:-60,h:24,rest:10,drag:.4,draw:()=>cream(0,0,20,13)});
    for(let i=0;i<24;i++)o.push({dx:((i*43)%240)-120,dy:-90,h:6,rest:3,drag:.3,draw:()=>sprinkles(0,0,1,1,1,i*1.9)});return o;});},
  decal(x,g){pool(x,g,152,'rgba(255,255,255,.96)',26,2.6);pool(x-70,g,50,'rgba(123,47,247,.92)',20,3.3,3);pool(x+74,g,46,'rgba(255,45,85,.92)',18,2.2,4);pool(x+10,g,40,'rgba(255,214,10,.92)',18,2.9,5);
    squashed(x-10,g,60,['#ffd60a','#34c759','#0a84ff']);c.save();c.translate(x,H.FLOOR_Y-12*g);c.scale(g,g*.5);sprinkles(0,0,170,34,50,.7);c.restore();}};
// ---------- size + centring: drawing spans [top..175]; engine wants it centred with bottom at +h/2 ----------
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-174-o.top)/2;o.h=(174-o.top)*k;o.w=280*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
S(picO,1.12);S(ketO,1.12);S(spaO,1.02);S(parO,1.02);
// ---------- table: ketchup bottle, pickle jar, party hat ----------
function jar(x,y){c.save();c.translate(x,y);c.beginPath();c.roundRect(-42,-130,84,130,16);shape('rgba(200,240,210,.55)',5,O);
  c.save();c.beginPath();c.roundRect(-38,-120,76,116,14);c.clip();c.fillStyle='rgba(170,210,60,.55)';c.fillRect(-40,-100,80,100);pickle(-18,-50,90,.15,.8);pickle(16,-52,94,-.12,.8);c.restore();
  c.beginPath();c.roundRect(-38,-154,76,26,6);shape(lin(0,-154,0,-128,[[0,'#ff4d4d'],[1,'#a3000f']]),4,O);c.beginPath();c.roundRect(-30,-120,10,100,5);c.fillStyle='rgba(255,255,255,.45)';c.fill();c.restore();}
function hat(x,y){c.save();c.translate(x,y);c.beginPath();c.moveTo(-44,0);c.lineTo(0,-150);c.lineTo(44,0);c.quadraticCurveTo(0,14,-44,0);c.closePath();shape('#bf5af2',5,O);
  c.save();c.clip();c.fillStyle='#ffd60a';for(let k=-150;k<20;k+=38){c.beginPath();c.moveTo(-60,k);c.lineTo(60,k-30);c.lineTo(60,k-16);c.lineTo(-60,k+14);c.closePath();c.fill();}c.restore();
  c.beginPath();c.moveTo(-44,0);c.lineTo(0,-150);c.lineTo(44,0);c.quadraticCurveTo(0,14,-44,0);c.lineWidth=5;c.strokeStyle=O;c.stroke();ell(0,-152,15,15);shape('#ff2d55',4,O);c.restore();}
function onTable(){const y=880;bottle(78,y,'#e03131','#8a0a0a','#fff6e0','KETCHUP','#c1121f');jar(180,y);hat(285,y);}
return {tag:'CHALLENGE #49',ask:'WHICH CAKE WOULD YOU SAVE? &darr;',askStyle:{background:'#ffd60a',color:'#7b2ff7',border:'5px solid #7b2ff7'},
 palette:{wallTop:'#3a0a4a',wallBot:'#ff6fb5',sky1:'#6ec6ff',sky2:'#d8f1ff',night:false,floorA:'#fff6e0',floorB:'#1f6fe0'},
 objects:{pickle:picO,ketchup:ketO,spag:spaO,party:parO},onTable};};
