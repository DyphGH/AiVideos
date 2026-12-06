// Video #55 — DESSERT SQUISH: four giant soft desserts slide off the table and SQUISH on the floor (original illustrations, no brands)
//  1 GIANT MARSHMALLOW — puffy white cylinder, powdered sugar + pastel mini marshmallows on top   word FLUFFY
//  2 STRAWBERRY MOCHI — powdered pink dome with a strawberry poking out of the top                word STICKY
//  3 CARAMEL FLAN — jiggly custard, caramel drips, whipped cream + cherry (wobbles while it slides) word JIGGLE
//  4 LEGEND: BERRY CHEESECAKE — creamy cake, biscuit crust, glossy red berry sauce + berries       word BERRY
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1030';let FR=0;
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function blob(col,i,r=12,st=O){ell(0,0,r+(i%3)*4,r*.8+(i%2)*3,i);shape(col,2.5,st);ell(-r*.3,-r*.3,r*.3,r*.18,i);c.fillStyle='rgba(255,255,255,.5)';c.fill();}
function pool(x,g,R,col,n=24,seedK=2.7,yo=2,st=null){c.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=(R+Math.sin(i*seedK)*R*.2)*g;c.lineTo(x+Math.cos(a)*r*1.45,H.FLOOR_Y+yo+Math.sin(a)*r*0.27);}c.closePath();c.fillStyle=col;c.fill();if(st){c.lineWidth=3;c.strokeStyle=st;c.stroke();}}
const half=(f,side,k=.6,ty=0)=>()=>{c.save();c.scale(k,k);c.translate(-side*60,ty);c.beginPath();c.rect(side<0?-220:0,-300,220,600);c.clip();f();c.restore();};
const hr=i=>{const s=Math.sin(i*12.9898+4.1)*43758.5453;return s-Math.floor(s);};
// jiggle around the base (only for the whole object, before impact)
const wob=(fn,amp,sp=1.7,base=150)=>()=>{const s=Math.sin(FR*sp)*amp;c.save();c.translate(0,base);c.scale(1+s,1-s);c.translate(0,-base);fn();c.restore();};
function plate(rx=150){ell(0,156,rx,18);shape(lin(0,140,0,175,[[0,'#ffffff'],[1,'#c9d3de']]),4,'#3a4a5a');ell(0,152,rx*.8,10);c.fillStyle='rgba(120,140,160,.25)';c.fill();}
function shards(o){o.push({dx:-95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
  {dx:95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}});return o;}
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
function mint(x,y,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(14,-16,0,-36);c.quadraticCurveTo(-14,-16,0,0);shape(lin(-10,0,10,0,[[0,'#1f9a2a'],[.5,'#6fe060'],[1,'#178a20']]),2.5,'#0b4a10');
  c.beginPath();c.moveTo(0,-2);c.lineTo(0,-30);c.lineWidth=1.5;c.strokeStyle='rgba(255,255,255,.6)';c.stroke();c.restore();}

// ================= 1 — GIANT MARSHMALLOW =================
const MT=-40,MRX=126,MRY=30,MB=132;
const MINI=[['#ff9ec7','#c2407a'],['#9ee8d0','#2a9a7a'],['#ffe27a','#b8902a'],['#b9b2ff','#5a4ac0']];
function mini(x,y,s,i,rot=0){const [col,dk]=MINI[i%4];c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.roundRect(-16,-14,32,28,10);shape(lin(-16,0,16,0,[[0,dk],[.35,col],[.6,'#ffffff'],[1,dk]]),3,O);
  ell(0,-12,15,5);shape(col,2.5,O);gloss(-6,-2,4,7,0,.6);c.restore();}
function mallowSide(){c.beginPath();c.moveTo(-MRX,MT);c.bezierCurveTo(-MRX-8,MT+60,-MRX-8,MB-60,-MRX,MB);c.ellipse(0,MB,MRX,MRY,0,Math.PI,0,true);c.bezierCurveTo(MRX+8,MB-60,MRX+8,MT+60,MRX,MT);c.ellipse(0,MT,MRX,MRY,0,0,Math.PI,true);c.closePath();}
function mallowBody(){mallowSide();shape(lin(-MRX,0,MRX,0,[[0,'#e6c3d3'],[.22,'#fff6fa'],[.45,'#ffffff'],[.8,'#fbe8f1'],[1,'#d4a9bd']]),5,'#6a3450');
  c.save();mallowSide();c.clip();for(let i=0;i<60;i++){ell(-120+hr(i+7)*240,MT+20+hr(i+31)*150,1.4+hr(i)*1.8,1.4+hr(i)*1.6);c.fillStyle='rgba(255,255,255,.95)';c.fill();}
  ell(0,MB-6,MRX,22);c.fillStyle='rgba(200,110,150,.2)';c.fill();c.restore();
  ell(0,MT,MRX,MRY);shape(rad(-30,MT-8,4,MRX*1.1,[[0,'#ffffff'],[.7,'#fff4f8'],[1,'#f0d2e0']]),5,'#6a3450');
  c.save();ell(0,MT,MRX,MRY);c.clip();for(let i=0;i<40;i++){ell(-110+hr(i+90)*220,MT-26+hr(i+44)*52,1.6,1.6);c.fillStyle='rgba(255,255,255,1)';c.fill();}c.restore();
  gloss(-92,40,10,50,.05,.75);gloss(-40,MT-6,30,6,-.05,.7);gloss(104,60,5,24,-.05,.35);}
function mallowTop(){plate(160);mallowBody();mini(-50,MT-10,1.0,0,-.3);mini(40,MT-6,1.0,1,.25);mini(-4,MT-28,1.05,2,.1);mini(62,MT-30,.9,3,-.2);}
const maO={draw:wob(mallowTop,.025,1.5),top:-100,rot:Math.PI*0.5,burst:430,up:.95,spin:10,w:300,
  parts(){const o=[{dx:-48,dy:80,h:60,rest:28,draw:half(mallowBody,-1,.55,-40)},{dx:48,dy:80,h:60,rest:28,draw:half(mallowBody,1,.55,-40)}];
    for(let i=0;i<14;i++)o.push({dx:((i*41)%240)-120,dy:-10+(i%3)*30,h:24,rest:11,drag:.35,draw:()=>blob(i%2?'#ffffff':'#fff0f6',i,16,'#6a3450')});
    for(let i=0;i<8;i++)o.push({dx:((i*53)%260)-130,dy:-70,h:28,rest:12,draw:()=>mini(0,0,1,i,i*.8)});
    for(let i=0;i<10;i++)o.push({dx:((i*31)%220)-110,dy:-40,h:12,rest:5,drag:1.2,draw:()=>blob('rgba(255,255,255,.9)',i,9,'rgba(220,170,195,.7)')});return shards(o);},
  decal(x,g){pool(x,g,188,'rgba(255,255,255,.95)',26,2.4,4,'rgba(106,52,80,.55)');pool(x-90,g,52,'rgba(255,158,199,.9)',18,3.1,6);pool(x+92,g,48,'rgba(158,232,208,.9)',18,2.2,5);
    squashed(x-8,g,86,lin(0,-60,0,10,[[0,'#ffffff'],[1,'#f3d3e2']]),'#6a3450',R=>{for(let i=0;i<40;i++){ell(-R*1.5+hr(i)*R*3,-R*.58+hr(i+40)*R*.6,1.6,1.6);c.fillStyle='rgba(210,150,180,.6)';c.fill();}
      c.lineWidth=5;c.strokeStyle='rgba(255,255,255,.9)';for(const xx of [-.9,-.3,.4,1]){c.beginPath();c.moveTo(xx*R,-R*.5);c.quadraticCurveTo(xx*R+12,-R*.75,xx*R+4,-R*.9);c.stroke();}});
    for(let i=0;i<4;i++){c.save();c.translate(x+(-150+i*100)*g,H.FLOOR_Y-8*g);c.scale(g,g*.85);mini(0,0,1.1,i,(i-1.5)*.7);c.restore();}}};

// ================= 2 — STRAWBERRY MOCHI (daifuku) =================
function mochiPath(){c.beginPath();c.moveTo(-150,150);c.bezierCurveTo(-172,40,-110,-44,0,-46);c.bezierCurveTo(110,-44,172,40,150,150);c.quadraticCurveTo(0,168,-150,150);c.closePath();}
function mochiBody(){mochiPath();shape(rad(-50,0,10,210,[[0,'#fff0f6'],[.4,'#ffb3d1'],[.85,'#ff6fa8'],[1,'#d93d82']]),5,'#7a1040');
  c.save();mochiPath();c.clip();for(let i=0;i<70;i++){ell(-150+hr(i)*300,-40+hr(i+70)*180,1.6+hr(i+5)*2.2,1.6+hr(i+9)*2);c.fillStyle='rgba(255,255,255,.8)';c.fill();}
  ell(-60,-10,70,30,-.35);c.fillStyle='rgba(255,255,255,.45)';c.fill();ell(0,150,150,30);c.fillStyle='rgba(160,20,80,.25)';c.fill();c.restore();
  gloss(-78,0,30,10,-.6,.6);gloss(110,80,6,18,-.3,.3);}
function mochiTop(){plate(160);berry(0,-58,2.3,Math.PI,false);mochiBody();
  c.beginPath();c.moveTo(-50,-42);c.quadraticCurveTo(0,-24,50,-42);c.lineWidth=5;c.strokeStyle='#7a1040';c.stroke();
  c.beginPath();c.moveTo(-48,-44);c.quadraticCurveTo(0,-28,48,-44);c.lineWidth=6;c.strokeStyle='rgba(255,240,246,.9)';c.stroke();}
const moO={draw:wob(mochiTop,.035,1.9),top:-130,rot:Math.PI*0.45,burst:400,up:.9,spin:10,w:320,
  parts(){const o=[{dx:-50,dy:80,h:56,rest:26,draw:half(mochiBody,-1,.55,-40)},{dx:50,dy:80,h:56,rest:26,draw:half(mochiBody,1,.55,-40)}];
    for(let i=0;i<14;i++)o.push({dx:((i*43)%240)-120,dy:-10+(i%3)*30,h:24,rest:11,drag:.35,draw:()=>blob(i%2?'#ffb3d1':'#ff8cbc',i,16,'#7a1040')});
    for(let i=0;i<3;i++)o.push({dx:-50+i*50,dy:-90,h:40,rest:18,draw:()=>berry(0,0,1.2,i*2,i!==1)});
    for(let i=0;i<10;i++)o.push({dx:((i*31)%220)-110,dy:-40,h:12,rest:5,drag:1.2,draw:()=>blob('rgba(255,255,255,.85)',i,10,'rgba(220,200,210,.6)')});return shards(o);},
  decal(x,g){pool(x,g,190,'rgba(255,255,255,.6)',26,2.4,6);pool(x,g,161,'rgba(255,140,190,.95)',26,2.6);pool(x+86,g,55,'rgba(214,0,42,.92)',20,3.1,4);pool(x-90,g,46,'rgba(255,90,150,.95)',18,2.2,3);
    squashed(x-8,g,88,rad(-30,-20,4,120,[[0,'#fff0f6'],[.5,'#ffb3d1'],[1,'#e0558f']]),'#7a1040',R=>{for(let i=0;i<40;i++){ell(-R*1.5+hr(i)*R*3,-R*.58+hr(i+40)*R*.6,1.6,1.6);c.fillStyle='rgba(255,255,255,.85)';c.fill();}});
    for(let i=0;i<2;i++){c.save();c.translate(x-60*g+i*120*g,H.FLOOR_Y-16*g);c.scale(g,g*.75);berry(0,0,1.2,1.4+i*1.2,i===1);c.restore();}}};

// ================= 3 — CARAMEL FLAN with cream + cherry =================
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
function flanTop(){plate(160);ell(0,150,150,20);shape(rad(-30,145,4,150,[[0,'#e07a1a'],[.6,CAR[1]],[1,'#7a3000']]),3,CAR[2]);gloss(-70,146,30,4,0,.55);flanBody();
  cream(0,FT-4,.85);cherry(4,FT-46,14);mint(-34,FT-2,-.9);}
const flO={draw:wob(flanTop,.06,2.2),top:-140,rot:Math.PI*0.5,burst:420,up:.95,spin:12,w:310,
  parts(){const o=[{dx:-45,dy:60,h:60,rest:28,draw:half(flanBody,-1,.55,-30)},{dx:45,dy:60,h:60,rest:28,draw:half(flanBody,1,.55,-30)}];
    for(let i=0;i<16;i++)o.push({dx:((i*41)%240)-120,dy:-10+(i%3)*30,h:22,rest:10,drag:.35,draw:()=>blob(i%2?'#ffd75e':'#ffe9a0',i,14,'#8a5a00')});
    for(let i=0;i<12;i++)o.push({dx:((i*29)%220)-110,dy:-60,h:14,rest:5,drag:.4,draw:()=>blob(CAR[1],i,11,CAR[2])});
    for(let i=0;i<6;i++)o.push({dx:((i*37)%160)-80,dy:-80,h:14,rest:6,drag:.4,draw:()=>blob('#ffffff',i,12,'#8a6a80')});
    o.push({dx:20,dy:-120,h:30,rest:14,draw:()=>cherry(0,0,14)});return shards(o);},
  decal(x,g){pool(x,g,186,'rgba(196,96,10,.95)',26,2.6);pool(x-70,g,69,'rgba(120,48,0,.93)',20,3.1,4);pool(x+80,g,57,'rgba(255,179,71,.95)',20,2.2,5);
    squashed(x-8,g,80,lin(0,-50,0,10,[[0,'#ffe9a0'],[1,'#e0a020']]),'#6a3a00',R=>{c.beginPath();c.ellipse(0,-R*.52,R*1.25,R*.14,0,0,Math.PI*2);c.fillStyle=CAR[1];c.fill();
      for(const xx of [-.9,-.4,.2,.7])  {c.beginPath();c.ellipse(xx*R,-R*.34,R*.08,R*.2,0,0,Math.PI*2);c.fillStyle=CAR[1];c.fill();}});
    c.save();c.translate(x+34*g,H.FLOOR_Y-38*g);c.scale(g*.75,g*.5);cream(0,0,1);c.restore();cherry(x+66*g,H.FLOOR_Y-40*g,13*g+3);mint(x-60*g,H.FLOOR_Y-10*g,1.3);}};

// ================= 4 — LEGEND: BERRY CHEESECAKE =================
const CT=-30,CRX=150,CRY=34,CB=140;
function cakeSide(){c.beginPath();c.moveTo(-CRX,CT);c.lineTo(-CRX,CB);c.ellipse(0,CB,CRX,CRY,0,Math.PI,0,true);c.lineTo(CRX,CT);c.closePath();}
function cTopFront(x){return CT+CRY*Math.sqrt(Math.max(0,1-(x/CRX)**2));}
const SAU=['#ff3355','#c8102e','#5a0010'];
function rasp(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);for(const [dx,dy] of [[-7,-6],[0,-9],[7,-6],[-9,1],[0,0],[9,1],[-5,7],[5,7],[0,-2]]){ell(dx,dy,6,6);shape(rad(dx-2,dy-2,1,7,[[0,'#ff8aa6'],[.6,'#e0123e'],[1,'#8a0020']]),1.8,'#5a0010');}gloss(-4,-6,2.5,1.6,-.4,.8);c.restore();}
function blue(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ell(0,0,10,10);shape(rad(-3,-3,1,12,[[0,'#8aa0ff'],[.5,'#2a3ab0'],[1,'#10154a']]),2.5,'#0a0c30');star5c(0,-4,3.5);gloss(-4,-4,2.5,1.6,-.4,.7);c.restore();}
function star5c(x,y,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fillStyle='#0a0c30';c.fill();}
function cakeBody(){cakeSide();shape(lin(-CRX,0,CRX,0,[[0,'#e8c98a'],[.3,'#fff4d8'],[.5,'#fffaea'],[.8,'#f8e4b0'],[1,'#d8b070']]),5,'#6a4a1a');
  c.save();cakeSide();c.clip();c.fillStyle=lin(0,CB-40,0,CB+30,[[0,'#d8955a'],[1,'#8a5226']]);c.fillRect(-CRX-10,CB-34,CRX*2+20,80);
  for(let i=0;i<40;i++){ell(-140+hr(i+5)*280,CB-26+hr(i+17)*50,1.8+hr(i)*2,1.5+hr(i)*1.5);c.fillStyle=i%2?'rgba(110,60,20,.55)':'rgba(255,220,170,.5)';c.fill();}
  c.beginPath();c.moveTo(-CRX,CB-34);c.ellipse(0,CB-34,CRX,CRY,0,Math.PI,0,true);c.lineWidth=3;c.strokeStyle='rgba(106,74,26,.6)';c.stroke();
  ell(-60,50,30,70,.1);c.fillStyle='rgba(255,255,255,.3)';c.fill();c.restore();
  ell(0,CT,CRX,CRY);shape(rad(-30,CT-8,4,CRX,[[0,'#fffdf2'],[1,'#f3dfae']]),5,'#6a4a1a');
  // glossy berry sauce: wavy pool on top + drips down the front
  c.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=1+Math.sin(i*1.9)*.04;c.lineTo(Math.cos(a)*(CRX-12)*r,CT+Math.sin(a)*(CRY-5)*r);}c.closePath();
  shape(rad(-40,CT-10,2,CRX,[[0,'#ff6a80'],[.4,SAU[0]],[.85,SAU[1]],[1,'#7a0018']]),4,SAU[2]);
  for(const [x,w,l] of [[-120,9,60],[-82,12,110],[-40,10,64],[0,13,130],[44,10,78],[86,12,104],[122,8,50]]){const y0=cTopFront(x)-8;c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w*.75,y0+l);c.arc(x,y0+l,w*.75,Math.PI,0,true);c.lineTo(x+w,y0);c.closePath();
    shape(lin(0,y0,0,y0+l,[[0,SAU[1]],[1,'#8a0020']]),3,SAU[2]);gloss(x-w*.3,y0+l*.45,2.5,7,0,.6);}
  gloss(-60,CT-8,30,5,-.08,.7);gloss(50,CT+10,14,3,-.1,.45);}
function cakeTop(){plate(180);cakeBody();rasp(-70,CT-14,1.2);rasp(40,CT-20,1.25);rasp(-8,CT+2,1.3);rasp(88,CT-2,1.1);blue(-30,CT-24,1.1);blue(14,CT-30,1);blue(66,CT+12,1.1);blue(-100,CT+4,1);mint(-6,CT-32,-.4);mint(8,CT-30,.4);}
const chO={draw:wob(cakeTop,.02,1.6),top:-95,rot:Math.PI*0.5,burst:470,up:1.0,spin:13,w:350,
  parts(){const o=[{dx:-55,dy:70,h:62,rest:30,draw:half(cakeBody,-1,.55,-30)},{dx:55,dy:70,h:62,rest:30,draw:half(cakeBody,1,.55,-30)}];
    for(let i=0;i<14;i++)o.push({dx:((i*43)%260)-130,dy:-10+(i%3)*30,h:24,rest:11,drag:.35,draw:()=>blob(i%2?'#fff4d8':'#f8e4b0',i,16,'#6a4a1a')});
    for(let i=0;i<10;i++)o.push({dx:((i*29)%240)-120,dy:-60,h:14,rest:5,drag:.4,draw:()=>blob(SAU[1],i,11,SAU[2])});
    for(let i=0;i<8;i++)o.push({dx:((i*37)%260)-130,dy:-90,h:26,rest:11,draw:()=>i%2?rasp(0,0,1.2):blue(0,0,1.2)});
    for(let i=0;i<8;i++)o.push({dx:((i*23)%200)-100,dy:60,h:10,rest:4,drag:.5,draw:()=>blob('#b0703a',i,7,'#5a3010')});return shards(o);},
  decal(x,g){pool(x,g,195,'rgba(200,16,46,.95)',26,2.6);pool(x-84,g,72,'rgba(255,51,85,.94)',20,3.1,4);pool(x+92,g,62,'rgba(122,0,24,.92)',20,2.2,5);pool(x+150,g,36,'rgba(42,58,176,.85)',16,2.9,3);
    squashed(x-8,g,88,lin(0,-50,0,10,[[0,'#fffaea'],[1,'#f0d498']]),'#6a4a1a',R=>{c.fillStyle='#c07a40';c.fillRect(-R*1.7,-R*.02,R*3.4,R*.3);
      c.beginPath();c.ellipse(0,-R*.55,R*1.2,R*.15,0,0,Math.PI*2);c.fillStyle=SAU[1];c.fill();for(const xx of [-.95,-.45,.15,.65,1.05]){c.beginPath();c.ellipse(xx*R,-R*.35,R*.08,R*.22,0,0,Math.PI*2);c.fillStyle=SAU[1];c.fill();}});
    for(let i=0;i<5;i++){const xx=x+(-170+i*85)*g,yy=H.FLOOR_Y-(6+hr(i+3)*16)*g;i%2?blue(xx,yy,g*1.2):rasp(xx,yy,g*1.3);}}};

// ---------- size + centring: drawing spans [top..174]; engine wants it centred with bottom at +h/2 ----------
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-174-o.top)/2;o.h=(174-o.top)*k;o.w=o.w*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
S(maO,1.14);S(moO,1.12);S(flO,1.16);S(chO,1.08);
// ---------- table: jar of mini marshmallows + pink cupcake ----------
function jar(x,y){c.save();c.translate(x,y);
  const P=[[-36,-20],[-8,-22],[22,-20],[44,-24],[-46,-46],[-18,-48],[10,-46],[38,-50],[-30,-74],[0,-76],[30,-72],[-42,-100],[-12,-102],[18,-100],[42,-98],[-24,-126],[8,-128],[34,-124]];
  c.beginPath();c.roundRect(-60,-150,120,150,20);shape('rgba(220,240,255,.35)',5,O);
  c.save();c.beginPath();c.roundRect(-56,-146,112,142,16);c.clip();P.forEach(([px,py],i)=>mini(px,py,.85,i,(i%5-2)*.35));c.restore();
  c.beginPath();c.roundRect(-60,-150,120,150,20);c.lineWidth=5;c.strokeStyle=O;c.stroke();
  c.beginPath();c.roundRect(-66,-176,132,30,8);shape(lin(0,-176,0,-146,[[0,'#ff7eb6'],[1,'#d43d82']]),5,O);gloss(-40,-60,6,40,0,.5);c.restore();}
function cupcake(x,y){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-46,-70);c.lineTo(46,-70);c.lineTo(34,0);c.lineTo(-34,0);c.closePath();shape(lin(-46,0,46,0,[[0,'#2a8adf'],[.5,'#6ac0ff'],[1,'#2a8adf']]),5,O);
  c.lineWidth=3;c.strokeStyle='rgba(0,40,100,.45)';for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*13,-68);c.lineTo(i*9.5,-2);c.stroke();}
  for(const [yy,rx,ry] of [[-74,56,20],[-96,46,18],[-116,34,15],[-132,18,10]]){ell(0,yy,rx,ry);shape(lin(0,yy-ry,0,yy+ry,[[0,'#ffd0e6'],[1,'#ff6fa8']]),4,'#7a1040');}
  for(let i=0;i<14;i++){c.save();c.translate(-40+hr(i+3)*80,-80-hr(i+9)*50);c.rotate(i);c.fillStyle=['#ffe066','#7af08a','#5ac8ff','#ffffff'][i%4];c.fillRect(-4,-1.5,8,3);c.restore();}
  cherry(4,-150,11);gloss(-18,-120,10,4,-.3,.8);c.restore();}
function onTable(f){FR=f;const y=880;jar(105,y);cupcake(250,y);}
return {tag:'CHALLENGE #55',ask:'MOST SATISFYING SQUISH? &darr;',askStyle:{background:'#ffd23f',color:'#3a0a2a',border:'5px solid #3a0a2a'},
 palette:{wallTop:'#1a1060',wallBot:'#7a8cff',sky1:'#6ec6ff',sky2:'#d8f1ff',night:false,floorA:'#fff6e8',floorB:'#ff5c8a'},
 objects:{mallow:maO,mochi:moO,flan:flO,cheese:chO},onTable};};
