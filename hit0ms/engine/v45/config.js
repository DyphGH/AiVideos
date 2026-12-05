// Video #53 — JELLY SQUISH: four giant wobbly desserts slide off the table and SQUISH on the floor (original illustrations, no brands)
//  1 RAINBOW LAYERED JELLY — six translucent stripes, cream swirl + cherry on top          word WOBBLE
//  2 GIANT PINK MOCHI — powdered pink dome with a strawberry poking out of the top           word SQUISH
//  3 CARAMEL FLAN — wobbly custard with dark caramel dripping down into a caramel pool       word CARAMEL
//  4 LEGEND: GALAXY JELLY — deep blue/purple dome, stars + gummy bears inside, gold star     word LEGEND
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1030';
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function blob(col,i,r=12,st=O){ell(0,0,r+(i%3)*4,r*.8+(i%2)*3,i);shape(col,2.5,st);ell(-r*.3,-r*.3,r*.3,r*.18,i);c.fillStyle='rgba(255,255,255,.5)';c.fill();}
function pool(x,g,R,col,n=24,seedK=2.7,yo=2){c.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=(R+Math.sin(i*seedK)*R*.2)*g;c.lineTo(x+Math.cos(a)*r*1.45,H.FLOOR_Y+yo+Math.sin(a)*r*0.27);}c.closePath();c.fillStyle=col;c.fill();}
const half=(f,side,k=.6,ty=0)=>()=>{c.save();c.scale(k,k);c.translate(-side*60,ty);c.beginPath();c.rect(side<0?-220:0,-300,220,600);c.clip();f();c.restore();};
const hr=i=>{const s=Math.sin(i*12.9898+4.1)*43758.5453;return s-Math.floor(s);};
function plate(rx=150){ell(0,156,rx,18);shape(lin(0,140,0,175,[[0,'#ffffff'],[1,'#c9d3de']]),4,'#3a4a5a');ell(0,152,rx*.8,10);c.fillStyle='rgba(120,140,160,.25)';c.fill();}
function shards(o){o.push({dx:-95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
  {dx:95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}});return o;}
// flattened squished mound on the floor; inner(R) draws extra detail clipped inside
function mound(R){c.beginPath();for(let i=0;i<=28;i++){const a=Math.PI+i/28*Math.PI;const r=R*(1+Math.sin(i*2.1)*.09);c.lineTo(Math.cos(a)*r*1.55,Math.sin(a)*r*.62);}
  for(let i=0;i<=16;i++){const xx=R*1.55-i/16*R*3.1;c.lineTo(xx,8+(i%3===1?5:0)+Math.sin(i*1.7)*3);}c.closePath();}
function squashed(x,g,R,fill,st,inner,yo=0){c.save();c.translate(x,H.FLOOR_Y-4+yo);c.scale(g*1.35,g*1.35);mound(R);shape(fill,4,st);
  if(inner){c.save();mound(R);c.clip();inner(R);c.restore();mound(R);c.lineWidth=4;c.strokeStyle=st;c.stroke();}
  gloss(-R*.6,-R*.24,R*.32,R*.06,-.05,.8);gloss(R*.5,-R*.12,R*.12,R*.04,-.05,.6);c.restore();}
function cherry(x,y,r=15){c.lineCap='round';c.lineWidth=4;c.strokeStyle='#2b6b1a';c.beginPath();c.moveTo(x+2,y-r+2);c.quadraticCurveTo(x+6,y-r-18,x+18,y-r-24);c.stroke();
  ell(x,y,r,r*.92);shape(rad(x-r*.35,y-r*.35,1,r*1.2,[[0,'#ff7a8a'],[.5,'#e0001e'],[1,'#7a0010']]),3,'#4a0008');gloss(x-r*.35,y-r*.35,r*.3,r*.2,-.4,.85);}
function cream(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);for(const [yy,rx,ry] of [[0,64,16],[-14,50,14],[-27,35,11],[-38,17,8]]){ell(0,yy,rx,ry);shape(lin(0,yy-ry,0,yy+ry,[[0,'#ffffff'],[1,'#ead9e6']]),3.5,'#8a6a80');}gloss(-20,-18,14,3,-.1,.9);c.restore();}
function berry(x,y,s,rot=0,leaves=true){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(0,26);c.bezierCurveTo(-30,6,-26,-20,0,-18);c.bezierCurveTo(26,-20,30,6,0,26);
  shape(rad(-6,-6,2,30,[[0,'#ff6b6b'],[.6,'#e3001b'],[1,'#7a0010']]),3,'#4a0008');
  for(let i=0;i<9;i++){ell(((i*11)%30)-15,-8+((i*7)%26),1.8,2.6,.3);c.fillStyle='#ffe066';c.fill();}
  if(leaves)for(let k=0;k<5;k++){c.beginPath();const a=Math.PI+k*Math.PI/4;c.moveTo(0,-18);c.lineTo(Math.cos(a-.25)*6,-18+Math.sin(a-.25)*4);c.lineTo(Math.cos(a)*18,-18+Math.sin(a)*10);c.lineTo(Math.cos(a+.25)*6,-18+Math.sin(a+.25)*4);c.closePath();shape('#3fbf2a',2,'#155a0a');}
  gloss(-9,-4,4,6,-.3,.7);c.restore();}
function bear(x,y,s,col,dk,rot=0,a=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.globalAlpha=a;c.beginPath();
  for(const [ex,ey,rx,ry] of [[0,10,16,20],[0,-16,13,11],[-9,-25,5,5],[9,-25,5,5],[-15,0,6,9],[15,0,6,9],[-9,28,8,6],[9,28,8,6]]){c.moveTo(ex+rx,ey);c.ellipse(ex,ey,rx,ry,0,0,Math.PI*2);}
  c.lineWidth=5;c.strokeStyle=dk;c.stroke();c.fillStyle=rad(-5,-8,1,30,[[0,'rgba(255,255,255,.9)'],[.25,col],[1,dk]]);c.fill();gloss(-5,-20,4,3,-.3,.8);gloss(-6,4,4,7,-.2,.5);c.restore();}
function star4(x,y,r,col='#ffffff'){c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.28:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fillStyle=col;c.fill();}
function star5(x,y,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();shape(rad(x-r*.3,y-r*.3,1,r*1.3,[[0,'#fff6b0'],[.5,'#ffcc00'],[1,'#c07a00']]),3.5,'#6a3a00');gloss(x-r*.25,y-r*.3,r*.2,r*.12,-.4,.9);}
function cube(col,dk,i){c.save();c.rotate(i);c.beginPath();c.roundRect(-16,-14,32,28,9);shape(lin(-16,0,16,0,[[0,dk],[.5,col],[1,dk]]),3,O);gloss(-6,-6,7,3,-.3,.65);c.restore();}

// ================= 1 — RAINBOW LAYERED JELLY =================
const RB=[['#ff3b5c','#a8002a'],['#ff8c1a','#a84400'],['#ffe01a','#b08a00'],['#3ddc5a','#0f7a2a'],['#2f8cff','#0a3a9a'],['#b04dff','#4a0a8a']];
function jellyPath(){c.beginPath();c.moveTo(-130,150);c.bezierCurveTo(-124,70,-112,-10,-96,-40);c.quadraticCurveTo(-84,-62,-50,-64);c.lineTo(50,-64);c.quadraticCurveTo(84,-62,96,-40);c.bezierCurveTo(112,-10,124,70,130,150);c.quadraticCurveTo(0,166,-130,150);c.closePath();}
function stripes(y0,bh,list,w=160,curve=14){list.forEach(([col,dk],i)=>{const y=y0+i*bh;c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+curve,w,y);c.lineTo(w,y+bh+1);c.quadraticCurveTo(0,y+bh+1+curve,-w,y+bh+1);c.closePath();
  c.fillStyle=lin(-w*.85,0,w*.85,0,[[0,dk],[.3,col],[.55,col],[1,dk]]);c.fill();c.lineWidth=2;c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+curve,w,y);c.stroke();});}
function rainbowBody(){jellyPath();c.fillStyle='#fff';c.fill();c.save();jellyPath();c.clip();stripes(-72,37.5,RB);
  ell(-40,-10,90,120);c.fillStyle=rad(-40,-10,4,120,[[0,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]);c.fill();
  c.lineWidth=9;c.strokeStyle='rgba(255,255,255,.2)';for(const x of [-70,-25,25,70]){c.beginPath();c.moveTo(x*.7,-64);c.quadraticCurveTo(x*1.05,40,x*1.3,160);c.stroke();}c.restore();
  jellyPath();c.lineWidth=5;c.strokeStyle=O;c.stroke();gloss(-92,30,9,46,.18,.6);gloss(-58,-50,26,6,0,.55);gloss(100,70,5,22,-.1,.35);}
function rainbowTop(){plate();rainbowBody();cream(0,-66);cherry(6,-120,16);}
const rbO={draw:rainbowTop,top:-150,rot:Math.PI*0.5,burst:430,up:.95,spin:11,w:300,
  parts(){const o=[{dx:-45,dy:80,h:60,rest:28,draw:half(rainbowBody,-1,.55,-40)},{dx:45,dy:80,h:60,rest:28,draw:half(rainbowBody,1,.55,-40)}];
    for(let i=0;i<20;i++){const k=RB[i%6];o.push({dx:((i*41)%240)-120,dy:-10+(i%4)*30,h:26,rest:12,drag:.3,draw:()=>cube(k[0],k[1],i*.7)});}
    for(let i=0;i<6;i++)o.push({dx:((i*37)%160)-80,dy:-70,h:14,rest:6,drag:.4,draw:()=>blob('#ffffff',i,12,'#8a6a80')});
    o.push({dx:20,dy:-120,h:30,rest:14,draw:()=>cherry(0,0,15)});return shards(o);},
  decal(x,g){pool(x,g,182,'rgba(176,77,255,.93)',26,2.6);pool(x-80,g,69,'rgba(255,59,92,.94)',20,3.1,4);pool(x+82,g,64,'rgba(255,224,26,.95)',20,2.2,5);
    pool(x+150,g,41,'rgba(61,220,90,.94)',16,2.9,2);pool(x-150,g,41,'rgba(47,140,255,.94)',16,3.5,3);pool(x+10,g,48,'rgba(255,140,26,.94)',18,2.4,8);
    squashed(x-10,g,80,'#ffffff',O,R=>stripes(-R*.62,R*.12,RB,R*1.7,6),0);
    c.save();c.translate(x+30*g,H.FLOOR_Y-36*g);c.scale(g*.8,g*.55);cream(0,0,1);c.restore();cherry(x+60*g,H.FLOOR_Y-40*g,14*g+3);}};

// ================= 2 — GIANT PINK MOCHI (strawberry daifuku) =================
function mochiPath(){c.beginPath();c.moveTo(-150,150);c.bezierCurveTo(-172,40,-110,-44,0,-46);c.bezierCurveTo(110,-44,172,40,150,150);c.quadraticCurveTo(0,168,-150,150);c.closePath();}
function mochiBody(){mochiPath();shape(rad(-50,0,10,210,[[0,'#fff0f6'],[.4,'#ffb3d1'],[.85,'#ff6fa8'],[1,'#d93d82']]),5,'#7a1040');
  c.save();mochiPath();c.clip();for(let i=0;i<70;i++){ell(-150+hr(i)*300,-40+hr(i+70)*180,1.6+hr(i+5)*2.2,1.6+hr(i+9)*2);c.fillStyle='rgba(255,255,255,.8)';c.fill();}
  ell(-60,-10,70,30,-.35);c.fillStyle='rgba(255,255,255,.45)';c.fill();ell(0,150,150,30);c.fillStyle='rgba(160,20,80,.25)';c.fill();c.restore();
  gloss(-78,0,30,10,-.6,.6);gloss(110,80,6,18,-.3,.3);}
function mochiTop(){plate(160);berry(0,-58,2.3,Math.PI,false);mochiBody();
  c.beginPath();c.moveTo(-50,-42);c.quadraticCurveTo(0,-24,50,-42);c.lineWidth=5;c.strokeStyle='#7a1040';c.stroke();
  c.beginPath();c.moveTo(-48,-44);c.quadraticCurveTo(0,-28,48,-44);c.lineWidth=6;c.strokeStyle='rgba(255,240,246,.9)';c.stroke();}
const moO={draw:mochiTop,top:-130,rot:Math.PI*0.45,burst:400,up:.9,spin:10,w:320,
  parts(){const o=[{dx:-50,dy:80,h:56,rest:26,draw:half(mochiBody,-1,.55,-40)},{dx:50,dy:80,h:56,rest:26,draw:half(mochiBody,1,.55,-40)}];
    for(let i=0;i<14;i++)o.push({dx:((i*43)%240)-120,dy:-10+(i%3)*30,h:24,rest:11,drag:.35,draw:()=>blob(i%2?'#ffb3d1':'#ff8cbc',i,16,'#7a1040')});
    for(let i=0;i<3;i++)o.push({dx:-50+i*50,dy:-90,h:40,rest:18,draw:()=>berry(0,0,1.2,i*2,i!==1)});
    for(let i=0;i<10;i++)o.push({dx:((i*31)%220)-110,dy:-40,h:12,rest:5,drag:1.2,draw:()=>blob('rgba(255,255,255,.85)',i,10,'rgba(220,200,210,.6)')});return shards(o);},
  decal(x,g){pool(x,g,190,'rgba(255,255,255,.6)',26,2.4,6);pool(x,g,161,'rgba(255,140,190,.95)',26,2.6);pool(x+86,g,55,'rgba(214,0,42,.92)',20,3.1,4);pool(x-90,g,46,'rgba(255,90,150,.95)',18,2.2,3);
    squashed(x-8,g,88,rad(-30,-20,4,120,[[0,'#fff0f6'],[.5,'#ffb3d1'],[1,'#e0558f']]),'#7a1040',R=>{for(let i=0;i<40;i++){ell(-R*1.5+hr(i)*R*3,-R*.58+hr(i+40)*R*.6,1.6,1.6);c.fillStyle='rgba(255,255,255,.85)';c.fill();}});
    for(let i=0;i<2;i++){c.save();c.translate(x-60*g+i*120*g,H.FLOOR_Y-16*g);c.scale(g,g*.75);berry(0,0,1.2,1.4+i*1.2,i===1);c.restore();}}};

// ================= 3 — CARAMEL FLAN =================
const FT=-58,FRX=94,FRY=24,FB=136,FBX=130,FBY=28;
function flanSide(){c.beginPath();c.moveTo(-FRX,FT);c.lineTo(-FBX,FB);c.ellipse(0,FB,FBX,FBY,0,Math.PI,0,true);c.lineTo(FRX,FT);c.closePath();}
function topFront(x){return FT+FRY*Math.sqrt(Math.max(0,1-(x/FRX)**2));}
const CAR=['#ffb347','#c4600a','#5a2200'];
function flanBody(){flanSide();shape(lin(-FBX,0,FBX,0,[[0,'#c98a10'],[.28,'#ffd75e'],[.5,'#ffe9a0'],[.75,'#f5c040'],[1,'#b07008']]),5,'#6a3a00');
  c.save();flanSide();c.clip();for(let i=0;i<30;i++){ell(-120+hr(i+3)*240,FT+30+hr(i+11)*150,1.5+hr(i)*2,1.5+hr(i)*2);c.fillStyle='rgba(200,130,10,.45)';c.fill();}
  ell(-50,40,26,80,.18);c.fillStyle='rgba(255,255,255,.28)';c.fill();c.restore();
  for(const [x,w,l] of [[-84,9,70],[-50,11,120],[-14,9,52],[22,12,150],[58,9,84],[86,8,46]]){const y0=topFront(x)-4;c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w*.75,y0+l);c.arc(x,y0+l,w*.75,Math.PI,0,true);c.lineTo(x+w,y0);c.closePath();
    shape(lin(0,y0,0,y0+l,[[0,CAR[1]],[1,'#8a3a00']]),3,CAR[2]);gloss(x-w*.3,y0+l*.5,2.5,6,0,.6);}
  ell(0,FT,FRX+3,FRY+3);shape(rad(-30,FT-10,2,FRX*1.1,[[0,'#ffc870'],[.35,CAR[0]],[.7,CAR[1]],[1,'#7a3000']]),5,CAR[2]);gloss(-40,FT-6,24,5,-.1,.75);gloss(36,FT+8,10,3,-.1,.45);}
function mint(x,y,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(14,-16,0,-36);c.quadraticCurveTo(-14,-16,0,0);shape(lin(-10,0,10,0,[[0,'#1f9a2a'],[.5,'#6fe060'],[1,'#178a20']]),2.5,'#0b4a10');
  c.beginPath();c.moveTo(0,-2);c.lineTo(0,-30);c.lineWidth=1.5;c.strokeStyle='rgba(255,255,255,.6)';c.stroke();c.restore();}
function flanTop(){plate(160);ell(0,150,150,20);shape(rad(-30,145,4,150,[[0,'#e07a1a'],[.6,CAR[1]],[1,'#7a3000']]),3,CAR[2]);gloss(-70,146,30,4,0,.55);flanBody();
  mint(-10,FT-4,-.5);mint(6,FT-2,.35);mint(-2,FT,0);}
const flO={draw:flanTop,top:-100,rot:Math.PI*0.5,burst:420,up:.95,spin:12,w:310,
  parts(){const o=[{dx:-45,dy:60,h:60,rest:28,draw:half(flanBody,-1,.55,-30)},{dx:45,dy:60,h:60,rest:28,draw:half(flanBody,1,.55,-30)}];
    for(let i=0;i<16;i++)o.push({dx:((i*41)%240)-120,dy:-10+(i%3)*30,h:22,rest:10,drag:.35,draw:()=>blob(i%2?'#ffd75e':'#ffe9a0',i,14,'#8a5a00')});
    for(let i=0;i<12;i++)o.push({dx:((i*29)%220)-110,dy:-60,h:14,rest:5,drag:.4,draw:()=>blob(CAR[1],i,11,CAR[2])});
    for(let i=0;i<3;i++)o.push({dx:-30+i*30,dy:-90,h:20,rest:6,drag:.8,draw:()=>mint(0,15,i)});return shards(o);},
  decal(x,g){pool(x,g,186,'rgba(196,96,10,.95)',26,2.6);pool(x-70,g,69,'rgba(120,48,0,.93)',20,3.1,4);pool(x+80,g,57,'rgba(255,179,71,.95)',20,2.2,5);
    squashed(x-8,g,80,lin(0,-50,0,10,[[0,'#ffe9a0'],[1,'#e0a020']]),'#6a3a00',R=>{c.beginPath();c.ellipse(0,-R*.52,R*1.25,R*.14,0,0,Math.PI*2);c.fillStyle=CAR[1];c.fill();
      for(const xx of [-.9,-.4,.2,.7])  {c.beginPath();c.ellipse(xx*R,-R*.34,R*.08,R*.2,0,0,Math.PI*2);c.fillStyle=CAR[1];c.fill();}});
    for(let i=0;i<2;i++)mint(x-40*g+i*90*g,H.FLOOR_Y-12*g,1.2+i);}};

// ================= 4 — LEGEND: GALAXY JELLY with stars + gummy bears =================
function galPath(){c.beginPath();c.moveTo(-160,150);c.bezierCurveTo(-170,40,-130,-88,0,-92);c.bezierCurveTo(130,-88,170,40,160,150);c.quadraticCurveTo(0,170,-160,150);c.closePath();}
const BEARS=[[-82,70,1.25,'#ff3b5c','#8a0020',.3],[70,90,1.2,'#3ddc5a','#0a6a20',-.35],[-10,20,1.3,'#ffcc00','#9a6a00',.1],[96,10,1.0,'#ff8c1a','#9a4000',.4],[-110,0,.95,'#ff4fd8','#8a1070',-.2],[20,110,1.05,'#2fd0ff','#0a5a8a',.15]];
function galStars(){for(let i=0;i<40;i++){ell(-150+hr(i+21)*300,-80+hr(i+61)*220,1.2+hr(i)*1.8,1.2+hr(i)*1.8);c.fillStyle='rgba(255,255,255,.9)';c.fill();}
  for(const [x,y,r] of [[-60,-40,14],[50,-50,11],[110,60,12],[-130,90,10],[-30,80,9],[0,-70,8],[60,40,9],[-100,30,8]])star4(x,y,r);}
function galBody(){galPath();shape(lin(0,-92,0,160,[[0,'#120a4a'],[.4,'#2e1690'],[.75,'#6a24c8'],[1,'#b03ad0']]),5,'#0a0430');
  c.save();galPath();c.clip();ell(-50,-10,130,90,.3);c.fillStyle=rad(-50,-10,4,130,[[0,'rgba(60,200,255,.55)'],[1,'rgba(60,200,255,0)']]);c.fill();
  ell(70,70,120,70,-.3);c.fillStyle=rad(70,70,4,120,[[0,'rgba(255,80,200,.5)'],[1,'rgba(255,80,200,0)']]);c.fill();
  for(const b of BEARS)bear(b[0],b[1],b[2],b[3],b[4],b[5],.92);galPath();c.fillStyle='rgba(50,20,140,.28)';c.fill();galStars();
  c.lineWidth=10;c.strokeStyle='rgba(255,255,255,.12)';for(const x of [-90,-30,30,90]){c.beginPath();c.moveTo(x*.6,-90);c.quadraticCurveTo(x*1.1,40,x*1.5,160);c.stroke();}c.restore();
  galPath();c.lineWidth=5;c.strokeStyle='#0a0430';c.stroke();gloss(-118,40,10,52,.25,.55);gloss(-62,-66,34,8,-.2,.6);gloss(126,70,5,24,-.15,.35);}
function galTop(){plate(175);galBody();star5(0,-112,30);}
const gaO={draw:galTop,top:-150,rot:Math.PI*0.5,burst:470,up:1.0,spin:13,w:350,
  parts(){const o=[{dx:-55,dy:70,h:62,rest:30,draw:half(galBody,-1,.55,-30)},{dx:55,dy:70,h:62,rest:30,draw:half(galBody,1,.55,-30)}];
    for(let i=0;i<14;i++)o.push({dx:((i*43)%260)-130,dy:-10+(i%3)*30,h:24,rest:11,drag:.35,draw:()=>{blob(i%2?'#3a1aa0':'#7a2ad0',i,16,'#0a0430');star4(2,-2,7);}});
    BEARS.forEach((b,i)=>o.push({dx:-110+i*44,dy:-60,h:44,rest:22,draw:()=>bear(0,0,1.1,b[3],b[4],0)}));
    o.push({dx:10,dy:-140,h:50,rest:22,draw:()=>star5(0,0,26)});return shards(o);},
  decal(x,g){pool(x,g,195,'rgba(46,22,144,.95)',26,2.6);pool(x-80,g,74,'rgba(176,58,208,.94)',20,3.1,4);pool(x+90,g,64,'rgba(60,200,255,.85)',20,2.2,5);pool(x+10,g,51,'rgba(255,80,200,.85)',18,2.9,7);
    squashed(x-8,g,88,lin(0,-50,0,10,[[0,'#2e1690'],[1,'#6a24c8']]),'#0a0430',R=>{for(let i=0;i<26;i++){ell(-R*1.5+hr(i+5)*R*3,-R*.58+hr(i+50)*R*.6,1.6,1.6);c.fillStyle='#fff';c.fill();}star4(-R*.6,-R*.22,9);star4(R*.5,-R*.16,8);star4(0,-R*.3,7);});
    for(let i=0;i<4;i++){const b=BEARS[i];c.save();c.translate(x+(-150+i*100)*g,H.FLOOR_Y-6*g);c.scale(g,g*.8);bear(0,0,1.1,b[3],b[4],(i-1.5)*.6);c.restore();}
    for(let i=0;i<6;i++)star4(x+(-180+hr(i+90)*360)*g,H.FLOOR_Y-(10+hr(i+33)*30)*g,8*g+2);}};

// ---------- size + centring: drawing spans [top..174]; engine wants it centred with bottom at +h/2 ----------
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-174-o.top)/2;o.h=(174-o.top)*k;o.w=o.w*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
S(rbO,1.08);S(moO,1.12);S(flO,1.18);S(gaO,1.1);
// ---------- table: bowl of gummy bears + jelly cup with a big spoon ----------
function bowl(x,y){c.save();c.translate(x,y);ell(0,-70,72,15);shape('#5a1a6a',4,O);
  const G=[['#ff3b5c','#8a0020'],['#3ddc5a','#0a6a20'],['#ffcc00','#9a6a00'],['#ff8c1a','#9a4000'],['#2fd0ff','#0a5a8a'],['#ff4fd8','#8a1070']];
  [[-44,-84,-.4],[44,-86,.4],[0,-94,0],[-22,-112,-.2],[24,-110,.3],[0,-128,.1],[-50,-76,-.6],[52,-76,.6]].forEach(([bx,by,r],i)=>bear(bx,by,.85,G[i%6][0],G[i%6][1],r));
  c.beginPath();c.moveTo(-74,-72);c.ellipse(0,-72,74,64,0,Math.PI,0,true);c.closePath();shape(lin(-74,0,74,0,[[0,'#c9d6ff'],[.35,'#ffffff'],[1,'#9aa8e0']]),5,O);
  c.beginPath();c.moveTo(-72,-50);c.quadraticCurveTo(0,-30,72,-50);c.lineWidth=10;c.strokeStyle='#ff3d7f';c.stroke();
  ell(0,-4,32,7);shape('#e0e6ff',4,O);gloss(-48,-50,8,16,.3,.7);c.restore();}
function jcup(x,y){c.save();c.translate(x,y);
  c.lineCap='round';c.lineWidth=22;c.strokeStyle=O;c.beginPath();c.moveTo(-4,-70);c.lineTo(-60,-218);c.stroke();c.lineWidth=14;c.strokeStyle=lin(0,-70,-60,-218,[[0,'#aab4c0'],[.5,'#ffffff'],[1,'#9aa4b0']]);c.stroke();
  ell(-66,-236,24,34,-.35);shape(lin(-90,0,-42,0,[[0,'#aab4c0'],[.45,'#ffffff'],[1,'#8a96a4']]),5,O);gloss(-74,-246,6,12,-.35,.8);
  c.beginPath();c.moveTo(-40,-110);c.lineTo(40,-110);c.lineTo(30,0);c.lineTo(-30,0);c.closePath();shape('rgba(220,240,255,.5)',5,O);
  c.beginPath();c.moveTo(-36,-80);c.lineTo(36,-80);c.lineTo(30,-6);c.lineTo(-30,-6);c.closePath();shape(lin(-36,0,36,0,[[0,'#0f7a2a'],[.4,'#3ddc5a'],[1,'#0f7a2a']]),3,O);
  ell(0,-82,36,9);shape('#7af08a',3,O);cream(0,-92,.5);cherry(4,-112,9);gloss(-26,-60,5,22,.1,.6);c.restore();}
function onTable(){const y=880;bowl(100,y);jcup(240,y);}
return {tag:'CHALLENGE #53',ask:'MOST SATISFYING SQUISH? &darr;',askStyle:{background:'#2bd9ff',color:'#3a0a6a',border:'5px solid #3a0a6a'},
 palette:{wallTop:'#5a1a00',wallBot:'#ffa62b',sky1:'#6ec6ff',sky2:'#d8f1ff',night:false,floorA:'#fffaf0',floorB:'#14b8a6'},
 objects:{rainbow:rbO,mochi:moO,flan:flO,galaxy:gaO},onTable};};
