// Video #45 — ICE CREAM CRIMES: four cursed ice creams slide off the table and SQUISH on the floor (original illustrations)
//  1 KETCHUP CONE — 2 vanilla scoops, thick ketchup zigzag + drips, ketchup packet stuck in       word SCOOP
//  2 PICKLE CONE — 2 strawberry scoops, pickle slices + a whole pickle on top, brine drips         word BRINE
//  3 FRIES & MUSTARD CUP — chocolate scoops in a striped cup, fries stuck in, mustard zigzag        word SALTY
//  4 LEGEND: SPAGHETTI SUNDAE — glass sundae, spaghetti nest, tomato sauce, meatball "cherry", fork word FROZEN
// Helpers (scoop/gloss/blob/pool/bottle) adapted from v29 (hot dog crimes). Room: pink ice-cream parlour, mint checker floor.
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1a10';
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function blob(col,i,r=12,st=O){ell(0,0,r+(i%3)*4,r*.8+(i%2)*3,i);shape(col,2,st);ell(-r*.3,-r*.3,r*.3,r*.18,i);c.fillStyle='rgba(255,255,255,.45)';c.fill();}
function pool(x,g,R,col,n=24,seedK=2.7,yo=2){c.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=(R+Math.sin(i*seedK)*R*.2)*g;c.lineTo(x+Math.cos(a)*r*1.45,H.FLOOR_Y+yo+Math.sin(a)*r*0.27);}c.closePath();c.fillStyle=col;c.fill();}
const VAN=['#ffffff','#fff3d6','#e2c690'],STR=['#ffe3ef','#ff8cc0','#d14a86'],CHO=['#b07a50','#6b3a1e','#3a1a0a'];
function scoop(x,y,r,c1,c2,c3,drip=0){c.beginPath();c.arc(x,y,r,Math.PI*1.02,Math.PI*-0.02);
  const pts=6;for(let i=0;i<=pts;i++){const px=x+r-(2*r)*i/pts,py=y+r*.42+(i%2?r*.2:0)+(i===drip?r*.55:0);c.quadraticCurveTo(px+r/pts,py+(i%2?r*.12:-r*.02),px,py);}c.closePath();
  shape(rad(x-r*.35,y-r*.45,3,r*1.3,[[0,c1],[.55,c2],[1,c3]]),5,O);
  c.save();c.clip();ell(x+r*.25,y+r*.55,r*.95,r*.35);c.fillStyle='rgba(0,0,0,.08)';c.fill();c.restore();
  gloss(x-r*.38,y-r*.48,r*.24,r*.12,-.5,.7);}
function drips(list,cA,cB,st,y0){for(const [x,w,l] of list){c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w*.7,y0+l);c.arc(x,y0+l,w*.7,Math.PI,0,true);c.lineTo(x+w,y0);c.closePath();shape(lin(0,y0,0,y0+l,[[0,cA],[1,cB]]),3,st);gloss(x-w*.3,y0+l*.6,2.5,5,0,.6);}}
function zig(pts,w,col,st,hi='rgba(255,255,255,.5)'){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1];c.quadraticCurveTo(x1,y1,(x1+x2)/2,(y1+y2)/2);}c.lineTo(...pts[pts.length-1]);
  c.lineJoin='round';c.lineCap='round';c.lineWidth=w+7;c.strokeStyle=st;c.stroke();c.lineWidth=w;c.strokeStyle=col;c.stroke();
  c.save();c.translate(-w*.15,-w*.2);c.lineWidth=w*.18;c.strokeStyle=hi;c.stroke();c.restore();}
// ---------- cone + chrome cone stand ----------
const WAF=[[0,'#e3a24f'],[.45,'#f6cf86'],[1,'#b8742a']];
function waffle(x0,x1,y0,y1){c.strokeStyle='rgba(140,80,20,.55)';c.lineWidth=4;for(let k=x0-200;k<=x1+200;k+=26){c.beginPath();c.moveTo(k,y0);c.lineTo(k+(y1-y0),y1);c.stroke();c.beginPath();c.moveTo(k,y0);c.lineTo(k-(y1-y0),y1);c.stroke();}}
function post(){c.beginPath();c.roundRect(-12,-50,24,100,8);shape(lin(-12,0,12,0,[[0,'#7d8794'],[.5,'#f4f7fb'],[1,'#5f6874']]),4,'#2a2f36');}
function base(){ell(0,0,84,17);shape(lin(0,-17,0,17,[[0,'#ff8fbe'],[.5,'#ff4f97'],[1,'#b0124f']]),5,'#4a0a24');ell(-24,-6,34,5);c.fillStyle='rgba(255,255,255,.55)';c.fill();}
function cone(){const top=-24,tip=110,hw=74;c.beginPath();c.moveTo(-hw,top);c.lineTo(hw,top);c.lineTo(7,tip);c.quadraticCurveTo(0,tip+9,-7,tip);c.closePath();
  shape(lin(-hw,0,hw,0,WAF),5,O);c.save();c.clip();waffle(-hw,hw,top,tip);ell(-30,30,14,60,-.25);c.fillStyle='rgba(255,240,200,.3)';c.fill();c.restore();}
function coneRim(){c.beginPath();c.roundRect(-82,-34,164,24,11);shape(lin(0,-34,0,-10,[[0,'#f8d898'],[1,'#c98a3a']]),4,O);c.strokeStyle='rgba(140,80,20,.4)';c.lineWidth=3;for(let x=-70;x<80;x+=16){c.beginPath();c.moveTo(x,-31);c.lineTo(x,-13);c.stroke();}}
function standBack(){c.save();c.translate(0,108);post();c.restore();c.save();c.translate(0,158);base();c.restore();}
function standRing(){c.beginPath();c.ellipse(0,64,34,9,0,0,Math.PI);c.lineWidth=11;c.strokeStyle='#2a2f36';c.stroke();c.lineWidth=6;c.strokeStyle='#dfe5ec';c.stroke();}
function coneAll(top,over){standBack();cone();coneRim();top();standRing();if(over)over();}
// ---------- break helpers ----------
function conePiece(i){c.save();c.rotate(i*1.3);c.beginPath();c.moveTo(-32,-20);c.lineTo(36,-12);c.lineTo(4,28);c.closePath();shape(lin(-32,0,36,0,WAF),4,O);c.save();c.clip();waffle(-40,40,-24,30);c.restore();c.restore();}
function flatScoop(cols,r){c.save();c.scale(1.15,.6);scoop(0,0,r,...cols,2);c.restore();}
function squashed(x,g,R,cols,yo=0){const y=H.FLOOR_Y-4+yo;c.save();c.translate(x,y);c.scale(g*1.35,g*1.35);c.beginPath();
  for(let i=0;i<=28;i++){const a=Math.PI+i/28*Math.PI;const r=R*(1+Math.sin(i*2.1)*.08);c.lineTo(Math.cos(a)*r*1.5,Math.sin(a)*r*.38);}
  for(let i=0;i<=16;i++){const xx=R*1.5-i/16*R*3;c.lineTo(xx,6+(i%3===1?10:0)+Math.sin(i*1.7)*3);}c.closePath();
  shape(rad(-R*.4,-R*.25,2,R*1.6,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]),4,O);gloss(-R*.5,-R*.2,R*.35,R*.06,-.05,.75);c.restore();}
function coneParts(cols,extra){const o=[
  {dx:0,dy:158,h:34,rest:16,draw:base},{dx:-30,dy:108,h:24,rest:12,draw:()=>{c.save();c.rotate(1.57);post();c.restore();}},
  {dx:40,dy:60,h:20,rest:6,draw:()=>{c.beginPath();c.ellipse(0,0,34,9,0,0,7);c.lineWidth=6;c.strokeStyle='#dfe5ec';c.stroke();}},
  {dx:-50,dy:-30,h:24,rest:12,draw:()=>{c.save();c.scale(.6,.9);coneRim();c.restore();}}];
  for(let i=0;i<6;i++)o.push({dx:(i-2.5)*30,dy:10+i*14,h:40,rest:16,draw:()=>conePiece(i)});
  o.push({dx:-60,dy:-50,h:50,rest:18,draw:()=>flatScoop(cols,46)},{dx:70,dy:-110,h:50,rest:17,draw:()=>flatScoop(cols,42)});
  for(let i=0;i<16;i++)o.push({dx:((i*37)%220)-110,dy:-60,h:14,rest:5,drag:.5,draw:()=>blob(cols[i%2?1:0],i,10,cols[2])});
  return o.concat(extra());}
// ================= 1 — KETCHUP CONE =================
const KET=['#ff4d4d','#d10f0f','#5a0606'];
function packet(){c.save();c.translate(56,-160);c.rotate(.42);c.beginPath();c.roundRect(-26,-46,52,82,6);shape(lin(-26,0,26,0,[[0,'#ff6b6b'],[.5,'#e03131'],[1,'#a10d0d']]),4,'#3a0606');
  c.fillStyle='#fff6e0';c.beginPath();c.roundRect(-20,-14,40,26,4);c.fill();c.fillStyle='#c1121f';c.font='400 13px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText('KETCHUP',0,-1);
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;for(const y of [-40,-36,28,32]){c.beginPath();c.moveTo(-24,y);c.lineTo(24,y);c.stroke();}c.restore();}
function ketchupTop(){scoop(0,-62,64,...VAN,3);packet();scoop(0,-128,56,...VAN,2);
  zig([[-60,-150],[-20,-172],[10,-140],[46,-160],[52,-120],[0,-96],[-56,-110],[-62,-70],[-10,-50],[40,-74],[66,-44]],15,KET[1],KET[2]);
  ell(0,-188,18,14);shape(rad(-5,-192,2,20,[[0,'#ff7a7a'],[.6,'#d10f0f'],[1,'#7a0606']]),4,KET[2]);gloss(-6,-193,6,3,-.4,.8);}
function ketchupOver(){drips([[-56,10,46],[-18,8,30],[30,11,58],[62,8,26]],KET[1],KET[2],'#4a0404',-34);}
const ketO={h:350,w:200,rot:Math.PI*0.6,burst:400,up:.95,spin:12,draw:()=>{c.save();c.translate(0,-2);coneAll(ketchupTop,ketchupOver);c.restore();},
  parts(){return coneParts(VAN,()=>{const o=[{dx:60,dy:-160,h:40,rest:8,draw:()=>{c.save();c.rotate(1.57);c.beginPath();c.roundRect(-26,-46,52,82,6);shape('#e03131',4,'#3a0606');c.restore();}}];
    for(let i=0;i<20;i++)o.push({dx:((i*41)%200)-100,dy:-120,h:14,rest:5,drag:.4,draw:()=>blob(KET[i%2],i,9,KET[2])});return o;});},
  decal(x,g){pool(x,g,140,'rgba(255,248,230,.95)',26,2.6);pool(x+60,g,52,'rgba(209,15,15,.93)',20,3.1,4);pool(x-90*g,g,34,'rgba(209,15,15,.9)',16,2.2,1);
    squashed(x-10,g,62,VAN);c.save();c.beginPath();c.moveTo(x-80*g,H.FLOOR_Y-18*g);for(let i=1;i<7;i++)c.lineTo(x-80*g+i*26*g,H.FLOOR_Y-(i%2?30:12)*g);c.lineWidth=12*g;c.lineCap='round';c.lineJoin='round';c.strokeStyle=KET[1];c.stroke();c.restore();}};
// ================= 2 — PICKLE CONE =================
function pickle(x,y,len,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.ellipse(0,0,len/2,len*.19,0,0,7);shape(lin(0,-len*.19,0,len*.19,[[0,'#b4dc64'],[.45,'#6aa52e'],[1,'#2f5a12']]),4,'#16300a');
  for(let i=0;i<14;i++){ell(-len*.4+((i*29)%(len*.8)),-len*.12+((i*13)%(len*.22)),3.2,2.2);c.fillStyle=i%2?'rgba(210,240,150,.8)':'rgba(30,60,10,.45)';c.fill();}
  gloss(-len*.12,-len*.1,len*.22,3.5,0,.6);c.restore();}
function pslice(x,y,r,rot){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.82);ell(0,0,r,r);shape('#4f8a22',3.5,'#16300a');ell(0,0,r*.8,r*.8);c.fillStyle=rad(0,0,1,r*.8,[[0,'#eaf7c0'],[1,'#a9d066']]);c.fill();
  for(let k=0;k<7;k++){const a=k/7*Math.PI*2;ell(Math.cos(a)*r*.42,Math.sin(a)*r*.42,3.4,2,a);c.fillStyle='#fbfde8';c.fill();c.lineWidth=1;c.strokeStyle='#6a8a3a';c.stroke();}
  c.strokeStyle='rgba(30,60,10,.35)';c.lineWidth=2;for(let k=0;k<12;k++){const a=k/12*Math.PI*2;c.beginPath();c.moveTo(Math.cos(a)*r*.82,Math.sin(a)*r*.82);c.lineTo(Math.cos(a)*r*.96,Math.sin(a)*r*.96);c.stroke();}c.restore();}
function pickleTop(){scoop(0,-62,64,...STR,4);pslice(-46,-66,24,-.4);pslice(40,-50,22,.5);scoop(0,-128,56,...STR,2);
  pickle(14,-196,118,-1.15);pslice(-30,-140,22,.2);pslice(36,-118,20,-.6);pslice(-8,-96,19,.9);}
function pickleOver(){drips([[-50,9,40],[-6,7,26],[44,10,50]],'#d8f08a','#8cbf3a','#2f5a12',-34);}
const pickO={h:350,w:200,rot:Math.PI*0.65,burst:400,up:.95,spin:13,draw:()=>{c.save();c.translate(0,-2);coneAll(pickleTop,pickleOver);c.restore();},
  parts(){return coneParts(STR,()=>{const o=[{dx:20,dy:-200,h:40,rest:20,draw:()=>pickle(0,0,118,0)}];
    for(let i=0;i<6;i++)o.push({dx:(i-2.5)*36,dy:-100,h:30,rest:8,draw:()=>{c.save();c.scale(1,.45);pslice(0,0,22,0);c.restore();}});
    for(let i=0;i<14;i++)o.push({dx:((i*31)%200)-100,dy:-60,h:12,rest:4,drag:.5,draw:()=>blob('#c8e87a',i,7,'#4f8a22')});return o;});},
  decal(x,g){pool(x,g,140,'rgba(255,170,205,.95)',26,2.4);pool(x+70,g,48,'rgba(200,232,122,.85)',20,3.3,4);squashed(x-10,g,62,STR);
    for(let i=0;i<3;i++){c.save();c.translate(x-60*g+i*55*g,H.FLOOR_Y-26*g);c.scale(g,g*.5);pslice(0,0,20,0);c.restore();}}};
// ================= 3 — FRIES & MUSTARD CUP =================
const MUS=['#ffe14a','#f2b705','#5a4000'];
function fry(x,y,len,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.roundRect(-10,-len/2,20,len,4);shape(lin(-10,0,10,0,[[0,'#ffe58a'],[.5,'#f7c548'],[1,'#d1921a']]),3.5,'#6a4206');
  c.fillStyle='rgba(170,100,10,.45)';c.beginPath();c.roundRect(-10,-len/2,20,8,4);c.fill();c.fillStyle='rgba(255,255,255,.4)';c.fillRect(-6,-len/2+10,3,len-20);c.restore();}
function cupPath(){c.beginPath();c.moveTo(-84,24);c.lineTo(84,24);c.lineTo(64,174);c.quadraticCurveTo(0,182,-64,174);c.closePath();}
function cup(){cupPath();shape('#fff7fb',5,'#4a0a24');c.save();cupPath();c.clip();c.fillStyle='#ff4f97';for(let x=-90;x<90;x+=36){c.beginPath();c.moveTo(x,24);c.lineTo(x+18,24);c.lineTo(x*0.78+14,180);c.lineTo(x*0.78,180);c.closePath();c.fill();}
  c.fillStyle='rgba(0,0,0,.12)';c.fillRect(30,24,60,160);c.restore();cupPath();c.lineWidth=5;c.strokeStyle='#4a0a24';c.stroke();
  c.beginPath();c.roundRect(-92,12,184,24,10);shape(lin(0,12,0,36,[[0,'#ffffff'],[1,'#ffc2dc']]),4,'#4a0a24');
  c.beginPath();c.roundRect(-44,92,88,40,8);shape('#ffe14a',3,'#4a0a24');c.fillStyle='#c2185b';c.font='400 24px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText('GELATO',0,113);}
function friesBack(){fry(-62,-80,120,-.5);fry(-20,-118,130,-.12);fry(30,-112,124,.22);fry(70,-74,110,.6);fry(4,-96,120,.05);}
function friesTop(){friesBack();scoop(-42,-8,56,...CHO,3);scoop(44,-8,56,...CHO,4);scoop(0,-62,58,...CHO,2);fry(-48,-70,84,-.75);fry(58,-58,80,.85);fry(18,-124,70,.35);
  zig([[-74,-34],[-50,-60],[-26,-30],[-4,-96],[20,-46],[40,-80],[60,-36],[78,-58]],13,MUS[0],MUS[2]);}
function friesOver(){drips([[-60,9,36],[-10,8,24],[50,9,44]],'#8a5530','#3a1a0a','#1a0a04',26);drips([[22,7,30]],MUS[0],MUS[1],MUS[2],26);}
const friesO={h:350,w:210,rot:Math.PI*0.55,burst:400,up:.95,spin:12,draw:()=>{c.save();c.translate(0,-4);cup();friesTop();friesOver();c.restore();},
  parts(){const o=[{dx:0,dy:110,h:60,rest:26,draw:()=>{c.save();c.scale(.6,.5);c.translate(0,-100);cup();c.restore();}},
      {dx:-50,dy:-10,h:50,rest:18,draw:()=>flatScoop(CHO,46)},{dx:60,dy:-60,h:50,rest:17,draw:()=>flatScoop(CHO,42)}];
    for(let i=0;i<9;i++)o.push({dx:(i-4)*26,dy:-90,h:20,rest:10,draw:()=>fry(0,0,70+(i%3)*14,1.57+(i%2?.2:-.2))});
    for(let i=0;i<16;i++)o.push({dx:((i*37)%220)-110,dy:-60,h:14,rest:5,drag:.5,draw:()=>blob(i%3?CHO[1]:MUS[0],i,10,i%3?CHO[2]:MUS[2])});return o;},
  decal(x,g){pool(x,g,140,'rgba(90,46,22,.95)',26,2.4);pool(x+60,g,46,'rgba(255,215,40,.95)',20,3.1,4);squashed(x-10,g,62,CHO);
    c.save();c.beginPath();c.moveTo(x-70*g,H.FLOOR_Y-16*g);for(let i=1;i<6;i++)c.lineTo(x-70*g+i*28*g,H.FLOOR_Y-(i%2?28:10)*g);c.lineWidth=11*g;c.lineCap='round';c.lineJoin='round';c.strokeStyle=MUS[0];c.stroke();c.restore();}};
// ================= 4 — LEGEND: SPAGHETTI SUNDAE =================
function bowlPath(){c.beginPath();c.moveTo(-98,-30);c.bezierCurveTo(-98,44,-52,94,-16,100);c.lineTo(16,100);c.bezierCurveTo(52,94,98,44,98,-30);c.closePath();}
function glass(){c.beginPath();c.roundRect(-11,96,22,56,6);shape('rgba(215,235,250,.85)',4,'#3a4a5a');ell(0,160,72,14);shape(lin(0,146,0,174,[[0,'#eef6fc'],[1,'#a9bfd2']]),4,'#3a4a5a');
  bowlPath();c.save();c.clip();const L=[['#fff3d6',-40],['#ff8cc0',10],['#fff3d6',36],['#d14a86',66],['#fff3d6',84]];for(const [col,y] of L){c.fillStyle=col;c.fillRect(-100,y,200,120);}
  c.fillStyle='rgba(255,255,255,.28)';c.fillRect(-100,-40,200,150);c.restore();bowlPath();c.lineWidth=5;c.strokeStyle='#3a4a5a';c.stroke();
  c.beginPath();c.moveTo(-80,-20);c.bezierCurveTo(-80,30,-60,62,-40,78);c.lineWidth=7;c.strokeStyle='rgba(255,255,255,.75)';c.lineCap='round';c.stroke();
  ell(0,-30,98,10);c.lineWidth=4;c.strokeStyle='#3a4a5a';c.stroke();}
function fork(){c.save();c.translate(70,-160);c.rotate(.5);c.beginPath();c.roundRect(-6,-10,12,110,5);shape(lin(-6,0,6,0,[[0,'#9aa4b2'],[.5,'#ffffff'],[1,'#7d8794']]),3,'#2f3640');
  c.beginPath();c.moveTo(-14,-10);c.lineTo(14,-10);c.lineTo(14,-50);for(let k=0;k<4;k++){c.lineTo(14-k*9.3,-50);c.lineTo(14-k*9.3-4,-24);}c.lineTo(-14,-50);c.closePath();shape('#e6ebf1',3,'#2f3640');c.restore();}
function strand(i,cx,cy,rx,ry){const a=i*2.399,b=a+1.6+(i%3)*.7;c.beginPath();c.moveTo(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry);
  c.bezierCurveTo(cx+Math.cos(a+1)*rx*.4+Math.sin(i*5)*30,cy+Math.sin(a+1)*ry*.4-20,cx+Math.cos(b-1)*rx*.5,cy+Math.sin(b-1)*ry*.6+18,cx+Math.cos(b)*rx,cy+Math.sin(b)*ry);
  c.lineCap='round';c.lineWidth=9;c.strokeStyle='#a8741e';c.stroke();c.lineWidth=5.5;c.strokeStyle=i%4?'#ffe08a':'#fff0b8';c.stroke();}
function nest(cx,cy,rx,ry,n=34){for(let i=0;i<n;i++)strand(i,cx,cy,rx,ry);}
function hangers(){for(const [x,l,s] of [[-86,70,1],[-40,46,-1],[60,84,1],[90,40,-1]]){c.beginPath();c.moveTo(x,-58);c.bezierCurveTo(x+12*s,-58+l*.4,x-14*s,-58+l*.7,x+4*s,-58+l);c.lineCap='round';c.lineWidth=9;c.strokeStyle='#a8741e';c.stroke();c.lineWidth=5.5;c.strokeStyle='#ffe08a';c.stroke();}}
function sauceBlob(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(-60,0);c.bezierCurveTo(-64,-30,-20,-38,0,-34);c.bezierCurveTo(30,-40,66,-26,60,0);
  for(const [xx,l] of [[44,26],[14,14],[-18,30],[-46,16]]){c.lineTo(xx+8,6);c.lineTo(xx+7,6+l);c.arc(xx,6+l,7,0,Math.PI);c.lineTo(xx-8,8);}c.closePath();
  shape(lin(0,-38,0,40,[[0,'#ff5a3c'],[.5,'#d62d14'],[1,'#8a1404']]),4,'#3a0602');gloss(-24,-22,16,5,-.15,.6);
  c.fillStyle='rgba(255,140,90,.7)';for(let i=0;i<6;i++){ell(-40+i*16,-14+(i%2)*8,4,3);c.fill();}c.restore();}
function meatball(x,y,r){ell(x,y,r,r*.92);shape(rad(x-r*.3,y-r*.35,2,r*1.2,[[0,'#a8653a'],[.6,'#6e3818'],[1,'#3a1a08']]),4,'#1e0c02');
  c.fillStyle='rgba(30,12,2,.4)';for(let i=0;i<10;i++){ell(x-r*.6+((i*13)%(r*1.2)),y-r*.5+((i*7)%(r)),2.6,2);c.fill();}gloss(x-r*.35,y-r*.4,r*.3,r*.14,-.5,.55);}
function basil(x,y,r){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(18,-18,40,0);c.quadraticCurveTo(18,16,0,0);shape('#2f9e44',2.5,'#0b3d16');c.beginPath();c.moveTo(4,0);c.lineTo(36,0);c.lineWidth=1.5;c.strokeStyle='#8ce99a';c.stroke();c.restore();}
function spagTop(){glass();scoop(-46,-50,48,...VAN,3);scoop(46,-50,48,...STR,2);fork();scoop(0,-92,52,...VAN,4);nest(0,-118,96,40);hangers();sauceBlob(0,-136,1);meatball(0,-170,30);basil(14,-196,-.5);basil(-30,-192,3.6);
  c.fillStyle='#fffbe6';for(let i=0;i<18;i++){c.save();c.translate(-50+((i*23)%100),-150+((i*11)%34));c.rotate(i);c.fillRect(-3,-1.5,6,3);c.restore();}}
const spagO={h:352,w:210,rot:Math.PI*0.6,burst:440,up:1.0,spin:14,draw:()=>{c.save();c.translate(0,0);spagTop();c.restore();},
  parts(){const o=[{dx:0,dy:160,h:28,rest:13,draw:()=>{ell(0,0,72,14);shape('#d9e8f4',4,'#3a4a5a');}},
      {dx:-24,dy:120,h:20,rest:10,draw:()=>{c.save();c.rotate(1.57);c.beginPath();c.roundRect(-11,-28,22,56,6);shape('rgba(215,235,250,.9)',4,'#3a4a5a');c.restore();}},
      {dx:0,dy:-170,h:56,rest:26,draw:()=>meatball(0,0,28)},{dx:70,dy:-150,h:20,rest:6,draw:()=>{c.save();c.rotate(-1.1);c.translate(-70,160);fork();c.restore();}},
      {dx:-60,dy:-40,h:50,rest:18,draw:()=>flatScoop(VAN,44)},{dx:60,dy:-60,h:50,rest:17,draw:()=>flatScoop(STR,42)}];
    for(let i=0;i<14;i++)o.push({dx:((i*41)%220)-110,dy:-10-((i*19)%60),h:22,rest:5,draw:()=>{c.save();c.rotate(i*.7);c.beginPath();c.moveTo(-22,-14);c.lineTo(20,-8);c.lineTo(-4,18);c.closePath();shape('rgba(220,238,252,.8)',3,'#3a4a5a');c.beginPath();c.moveTo(-14,-8);c.lineTo(6,-4);c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.restore();}});
    for(let i=0;i<12;i++)o.push({dx:((i*29)%200)-100,dy:-110,h:14,rest:5,draw:()=>{c.save();c.rotate(i);c.beginPath();c.moveTo(-26,0);c.bezierCurveTo(-10,-14,8,14,26,0);c.lineCap='round';c.lineWidth=8;c.strokeStyle='#a8741e';c.stroke();c.lineWidth=5;c.strokeStyle='#ffe08a';c.stroke();c.restore();}});
    for(let i=0;i<16;i++)o.push({dx:((i*37)%220)-110,dy:-80,h:14,rest:5,drag:.5,draw:()=>blob(i%2?'#d62d14':'#fff3d6',i,10,i%2?'#3a0602':'#b89a60')});return o;},
  decal(x,g){pool(x,g,146,'rgba(255,246,226,.96)',26,2.6);pool(x-40,g,56,'rgba(255,140,192,.92)',20,3.3,3);pool(x+70,g,50,'rgba(214,45,20,.94)',20,2.2,4);squashed(x-10,g,58,VAN);
    c.save();c.translate(x+20,H.FLOOR_Y-22*g);c.scale(g,g*.55);nest(0,0,90,40,22);sauceBlob(0,-6,.8);c.restore();
    c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<12;i++){c.save();c.translate(x-150*g+((i*53)%300)*g,H.FLOOR_Y-3+((i*3)%6));c.rotate(i);c.beginPath();c.moveTo(-8,-3);c.lineTo(8,-1);c.lineTo(-2,4);c.closePath();c.fill();c.restore();}}};
// ---------- scale (objects big) ----------
function S(o,k=1.08){const d=o.draw,p=o.parts;return Object.assign(o,{h:o.h*k,w:o.w*k,draw(){c.save();c.scale(k,k);d();c.restore();},
  parts(){return p().map(q=>({...q,dx:q.dx*k,dy:q.dy*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));}});}
[ketO,pickO,friesO,spagO].forEach(o=>S(o));
// ---------- table: ketchup, mustard, pickle jar ----------
function bottle(x,y,body,dark,label,txt,tc){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-6,-196);c.lineTo(6,-196);c.lineTo(10,-168);c.lineTo(-10,-168);c.closePath();shape(body,4,O);
  c.beginPath();c.moveTo(-26,-150);c.lineTo(-14,-170);c.lineTo(14,-170);c.lineTo(26,-150);c.closePath();shape(lin(-26,0,26,0,[[0,'#ffffff'],[1,'#b0b6be']]),4,O);
  c.beginPath();c.roundRect(-36,-152,72,152,[20,20,12,12]);shape(lin(-36,0,36,0,[[0,dark],[.3,body],[.6,body],[1,dark]]),5,O);
  c.beginPath();c.roundRect(-30,-100,60,46,6);shape(label,3,O);c.fillStyle=tc;c.font='400 16px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-77);
  c.beginPath();c.roundRect(-24,-142,8,128,4);c.fillStyle='rgba(255,255,255,.4)';c.fill();c.restore();}
function jar(x,y){c.save();c.translate(x,y);c.beginPath();c.roundRect(-48,-118,96,118,16);shape('rgba(200,230,150,.55)',5,'#2a3a1a');
  c.save();c.beginPath();c.roundRect(-46,-100,92,98,14);c.clip();c.fillStyle='rgba(170,200,60,.55)';c.fillRect(-50,-100,100,100);for(let i=0;i<4;i++)pickle(-28+i*19,-50+(i%2)*8,80,1.45+(i%2?.12:-.1));c.restore();
  c.beginPath();c.roundRect(-38,-76,76,34,5);shape('#fff6e0',3,'#2a3a1a');c.fillStyle='#2f7a12';c.font='400 18px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText('PICKLES',0,-59);
  c.beginPath();c.roundRect(-44,-134,88,22,6);shape(lin(0,-134,0,-112,[[0,'#ff6b6b'],[1,'#a10d0d']]),4,'#3a0606');c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-34,-110,8,96);c.restore();}
function onTable(){const y=880;bottle(80,y,'#e03131','#8a0a0a','#fff6e0','KETCHUP','#c1121f');bottle(172,y,'#ffd21a','#b88a00','#c1121f','MUSTARD','#fff6e0');jar(270,y);}
return {tag:'CHALLENGE #45',ask:'WORST ICE CREAM CRIME? &darr;',askStyle:{background:'#ffe14a',color:'#c2185b',border:'5px solid #c2185b'},
 palette:{wallTop:'#8e1550',wallBot:'#ff7eb6',sky1:'#6ec6ff',sky2:'#d8f1ff',night:false,floorA:'#fff4fa',floorB:'#22c3a6'},
 objects:{ketchup:ketO,pickle:pickO,fries:friesO,spag:spagO},onTable};};
