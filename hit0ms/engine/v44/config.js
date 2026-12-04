// Video #52 — DONUT CRIMES: four cursed donuts slide off the table and SQUISH on the floor (original illustrations, no brands)
//  1 HOT DOG DONUT — mustard glaze + darker mustard zigzag, sausage standing in the hole, two sausages on top  word HOTDOG
//  2 MAYO FRIES DONUT — round filled donut oozing mayonnaise, french fries stuck in the top                    word FRIES
//  3 BROCCOLI DONUT — pea-green glaze, broccoli florets standing on top, peas everywhere                      word GREEN
//  4 LEGEND: GIANT STRAWBERRY DONUT — pink glaze, rainbow sprinkles, strawberries, jam oozing out the side   word SWEET
export default (H)=>{const {c,lin,rad,shape,ell}=H;const O='#2a1a10',DST='#4a2508';
function gloss(x,y,rx,ry,a=-0.4,o=.6){ell(x,y,rx,ry,a);c.fillStyle=`rgba(255,255,255,${o})`;c.fill();}
function blob(col,i,r=12,st=O){ell(0,0,r+(i%3)*4,r*.8+(i%2)*3,i);shape(col,2,st);ell(-r*.3,-r*.3,r*.3,r*.18,i);c.fillStyle='rgba(255,255,255,.45)';c.fill();}
function pool(x,g,R,col,n=24,seedK=2.7,yo=2){c.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=(R+Math.sin(i*seedK)*R*.2)*g;c.lineTo(x+Math.cos(a)*r*1.45,H.FLOOR_Y+yo+Math.sin(a)*r*0.27);}c.closePath();c.fillStyle=col;c.fill();}
function sprinkles(cx,cy,rx,ry,n,k=0){const C=['#ff2d55','#ffd60a','#34c759','#0a84ff','#ffffff','#ff8c1a','#bf5af2'];
  for(let i=0;i<n;i++){const a=i*2.399+k,rr=Math.sqrt((i+.5)/n);c.save();c.translate(cx+Math.cos(a)*rx*rr,cy+Math.sin(a)*ry*rr);c.rotate(i*1.7+k);c.beginPath();c.roundRect(-8,-3,16,6,3);c.fillStyle=C[i%7];c.fill();c.lineWidth=1.2;c.strokeStyle='rgba(0,0,0,.35)';c.stroke();c.restore();}}
const half=(f,side,k=.62,ty=0)=>()=>{c.save();c.scale(k,k);c.translate(-side*55,ty);c.beginPath();c.rect(side<0?-200:0,-300,200,600);c.clip();f();c.restore();};
const hr=i=>{const s=Math.sin(i*12.9898+4.1)*43758.5453;return s-Math.floor(s);};
function plate(){ell(0,156,150,18);shape(lin(0,140,0,175,[[0,'#ffffff'],[1,'#c9d3de']]),4,'#3a4a5a');ell(0,152,120,10);c.fillStyle='rgba(120,140,160,.25)';c.fill();}
// ---------- ring donut building blocks (3/4 view; dough top centre y=60, bottom at ~154 on the plate) ----------
const CY=60,RX=128,RY=62,TH=32;
function ringPath(cy=CY,rx=RX,ry=RY,th=TH){c.beginPath();c.ellipse(0,cy,rx,ry,0,Math.PI,0);c.lineTo(rx,cy+th);c.ellipse(0,cy+th,rx,ry,0,0,Math.PI);c.closePath();}
function dough(cols=['#ffd08a','#e0954a','#9a5418']){ringPath();shape(lin(0,CY-RY,0,CY+RY+TH,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]),5,DST);
  ell(0,CY+TH*.5+RY*.75,RX*.55,8);c.fillStyle='rgba(255,230,170,.35)';c.fill();}
function glazePath(rx=RX*.93,ry=RY*.9,cy=CY-6,k=0){c.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=1+Math.sin(i*2.3+k)*.035+Math.sin(i*5.1+k)*.02;c.lineTo(Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r);}c.closePath();}
function frontY(x,rx=RX*.93,ry=RY*.9,cy=CY-6){const q=Math.max(0,1-(x/rx)**2);return cy+ry*Math.sqrt(q);}
function drips(list,cA,cB,st){for(const [x,w,l] of list){const y0=frontY(x)-6;c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w*.7,y0+l);c.arc(x,y0+l,w*.7,Math.PI,0,true);c.lineTo(x+w,y0);c.closePath();shape(lin(0,y0,0,y0+l,[[0,cA],[1,cB]]),3,st);gloss(x-w*.3,y0+l*.6,2.5,5,0,.6);}}
function hole(gst,rx=38,ry=17){ell(0,CY-6,rx+8,ry+5);c.fillStyle='rgba(0,0,0,.18)';c.fill();ell(0,CY-6,rx,ry);shape(lin(0,CY-6-ry,0,CY-6+ry,[[0,'#5a2e0c'],[.6,'#a8642a'],[1,'#e0a060']]),4,gst);}
function glaze(col,dk,st,dr,k=0){if(dr)drips(dr,col,dk,st);glazePath(RX*.93,RY*.9,CY-6,k);shape(rad(-RX*.3,CY-30,6,RX*1.1,[[0,'#ffffff'],[.22,col],[1,dk]]),5,st);gloss(-RX*.5,CY-34,RX*.18,6,-.25,.55);gloss(RX*.45,CY+20,RX*.12,4,-.2,.35);}
function ringBody(col,dk,st,dr,doughCols){dough(doughCols);glaze(col,dk,st,dr);hole(st);}
function squashed(x,g,R,cols,yo=0,hole2=true){const y=H.FLOOR_Y-4+yo;c.save();c.translate(x,y);c.scale(g*1.35,g*1.35);c.beginPath();
  for(let i=0;i<=28;i++){const a=Math.PI+i/28*Math.PI;const r=R*(1+Math.sin(i*2.1)*.08);c.lineTo(Math.cos(a)*r*1.5,Math.sin(a)*r*.38);}
  for(let i=0;i<=16;i++){const xx=R*1.5-i/16*R*3;c.lineTo(xx,6+(i%3===1?10:0)+Math.sin(i*1.7)*3);}c.closePath();
  shape(rad(-R*.4,-R*.25,2,R*1.6,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]),4,O);
  if(hole2){ell(R*.1,-R*.12,R*.32,R*.08,.05);shape('rgba(90,46,12,.85)',3,O);}gloss(-R*.6,-R*.22,R*.3,R*.05,-.05,.75);c.restore();}
function donutParts(bodyFn,crumb,frost,fst,extra){const o=[
  {dx:-40,dy:110,h:44,rest:20,draw:half(bodyFn,-1,.62,-40)},{dx:40,dy:110,h:44,rest:20,draw:half(bodyFn,1,.62,-40)},
  {dx:-95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.beginPath();c.arc(0,0,60,0,Math.PI);shape('#ffffff',4,'#3a4a5a');c.restore();}},
  {dx:95,dy:150,h:16,rest:6,draw:()=>{c.save();c.scale(.5,.5);c.rotate(.4);c.beginPath();c.arc(0,0,60,Math.PI,Math.PI*2);shape('#ffffff',4,'#3a4a5a');c.restore();}}];
  for(let i=0;i<12;i++)o.push({dx:((i*41)%230)-115,dy:60,h:14,rest:5,drag:.5,draw:()=>blob(crumb[i%crumb.length],i,10,DST)});
  for(let i=0;i<12;i++)o.push({dx:((i*29)%210)-105,dy:0,h:14,rest:5,drag:.4,draw:()=>blob(frost,i,12,fst)});
  return o.concat(extra());}
// ================= 1 — HOT DOG MUSTARD DONUT =================
function sausage(x,y,len,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.roundRect(-len/2,-19,len,38,19);
  shape(lin(0,-19,0,19,[[0,'#f08a5a'],[.35,'#d0502a'],[1,'#7a2410']]),4,'#3a0e04');
  c.lineWidth=3;c.strokeStyle='rgba(80,20,5,.55)';for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*len*.25-8,-12);c.lineTo(i*len*.25+8,10);c.stroke();}
  c.beginPath();c.roundRect(-len/2+14,-13,len-28,6,3);c.fillStyle='rgba(255,220,190,.55)';c.fill();c.restore();}
function zigzag(y,hw,col,dk,amp=14,n=10){c.beginPath();c.moveTo(-hw,y);for(let i=1;i<=n;i++)c.quadraticCurveTo(-hw+(i-.5)*hw*2/n,y+(i%2?-amp:amp),-hw+i*hw*2/n,y);c.lineCap='round';c.lineWidth=13;c.strokeStyle=dk;c.stroke();c.lineWidth=8;c.strokeStyle=col;c.stroke();c.lineWidth=2.5;c.strokeStyle='rgba(255,255,255,.6)';c.stroke();}
const MUS=['#ffe14a','#d9a400','#5a3a00'];
function mustBody(){ringBody(MUS[0],MUS[1],MUS[2],[[-96,9,40],[-50,8,26],[8,10,52],[60,8,30],[100,9,44]]);}
function hotdogTop(){plate();dough();glaze(MUS[0],MUS[1],MUS[2],[[-96,9,40],[-50,8,26],[8,10,52],[60,8,30],[100,9,44]]);
  zigzag(CY+26,92,'#c98200','#5a3a00',12,9);
  ell(0,CY-6,38,17);shape(lin(0,CY-23,0,CY+11,[[0,'#5a2e0c'],[1,'#c07a36']]),4,MUS[2]);
  sausage(0,CY-70,140,Math.PI/2,1.15);ell(0,CY-4,40,12);c.fillStyle=MUS[0];c.fill();c.lineWidth=4;c.strokeStyle=MUS[2];c.beginPath();c.ellipse(0,CY-4,40,12,0,0,Math.PI);c.stroke();
  sausage(-66,CY+4,110,-.2);sausage(68,CY+6,110,.22);zigzag(CY-24,60,'#ffd000','#7a5200',7,6);}
const hdO={draw:hotdogTop,top:-160,rot:Math.PI*0.55,burst:420,up:.95,spin:12,
  parts(){return donutParts(mustBody,['#ffd08a','#e0954a'],MUS[0],MUS[2],()=>{const o=[{dx:0,dy:-120,h:38,rest:19,draw:()=>sausage(0,0,150,0)}];
    for(let i=0;i<2;i++)o.push({dx:-60+i*120,dy:-30,h:38,rest:19,draw:()=>sausage(0,0,110,0)});
    for(let i=0;i<10;i++)o.push({dx:((i*37)%220)-110,dy:-30,h:12,rest:5,drag:.4,draw:()=>blob('#ffc400',i,10,'#5a3a00')});return o;});},
  decal(x,g){pool(x,g,150,'rgba(255,205,20,.95)',26,2.6);pool(x+70,g,48,'rgba(255,208,138,.95)',20,3.1,4);pool(x-66,g,44,'rgba(200,130,0,.93)',18,2.2,3);
    squashed(x-10,g,62,['#ffe680','#ffc400','#a06a00']);for(let i=0;i<3;i++){c.save();c.translate(x-90*g+i*90*g,H.FLOOR_Y-10*g);c.scale(g,g*.65);sausage(0,0,120,(i-1)*.18);c.restore();}}};
// ================= 2 — MAYO FRIES FILLED DONUT =================
function fry(x,y,len,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.roundRect(-9,-len,18,len,3);shape(lin(-9,0,9,0,[[0,'#f2b51f'],[.45,'#ffe78a'],[1,'#d99a10']]),3.5,'#6a4200');
  c.beginPath();c.roundRect(-9,-len,18,12,3);c.fillStyle='rgba(170,90,0,.55)';c.fill();c.beginPath();c.roundRect(-4,-len+16,4,len-26,2);c.fillStyle='rgba(255,255,255,.5)';c.fill();c.restore();}
function mayo(x,y,rx,ry,dr){c.beginPath();for(let i=0;i<=26;i++){const a=i/26*Math.PI*2,r=1+Math.sin(i*3.1)*.08;c.lineTo(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r);}c.closePath();
  if(dr)for(const [dx,w,l] of dr){c.moveTo(x+dx-w,y);c.lineTo(x+dx-w*.7,y+l);c.arc(x+dx,y+l,w*.7,Math.PI,0,true);c.lineTo(x+dx+w,y);}
  shape(rad(x-rx*.3,y-ry*.4,2,rx*1.3,[[0,'#ffffff'],[.6,'#fff8dc'],[1,'#e8d9a0']]),4,'#8a7a40');gloss(x-rx*.35,y-ry*.35,rx*.25,ry*.15,-.2,.8);}
function ballBody(){ell(0,74,126,80);shape(rad(-40,30,10,150,[[0,'#ffd895'],[.5,'#e0943e'],[1,'#8a4810']]),5,DST);
  c.save();ell(0,74,126,80);c.clip();c.beginPath();c.ellipse(0,96,140,40,0,0,Math.PI*2);c.ellipse(0,92,140,26,0,0,Math.PI*2,true);c.fillStyle='rgba(255,236,180,.9)';c.fill('evenodd');c.restore();
  ell(0,74,126,80);c.lineWidth=5;c.strokeStyle=DST;c.stroke();gloss(-60,30,26,10,-.5,.35);
  for(let i=0;i<26;i++){ell(-90+hr(i)*180,10+hr(i+40)*40,2.4,2.4);c.fillStyle='rgba(255,255,255,.85)';c.fill();}}
function mayoBody(){ballBody();mayo(0,6,70,28,[[-40,9,44],[10,11,62],[50,8,34]]);}
function mayoTop(){plate();ballBody();
  fry(-40,0,120,-.42);fry(-10,-4,150,-.12);fry(22,0,140,.2);fry(52,4,112,.5);fry(4,6,100,-.3);
  mayo(0,6,74,30,[[-44,9,48],[8,11,70],[50,8,36],[-80,7,30]]);
  fry(-72,14,74,-.85);fry(80,16,70,.9);
  mayo(-14,-18,26,12);}
const mayoO={draw:mayoTop,top:-160,rot:Math.PI*0.6,burst:420,up:.95,spin:13,
  parts(){return donutParts(mayoBody,['#ffd895','#e0943e'],'#fffbe8','#8a7a40',()=>{const o=[];
    for(let i=0;i<8;i++)o.push({dx:((i*53)%220)-110,dy:-70,h:18,rest:9,draw:()=>fry(0,50,100,Math.PI/2)});
    for(let i=0;i<14;i++)o.push({dx:((i*31)%230)-115,dy:-30,h:12,rest:4,drag:.4,draw:()=>blob('#fff6d0',i,11,'#8a7a40')});return o;});},
  decal(x,g){pool(x,g,150,'rgba(255,250,226,.97)',26,2.4);pool(x+70,g,50,'rgba(240,226,170,.95)',20,3.1,4);pool(x-74,g,44,'rgba(224,148,62,.95)',18,2.2,3);
    squashed(x-10,g,60,['#ffd895','#e0943e','#8a4810'],0,false);c.save();c.translate(x-10,H.FLOOR_Y-14*g);c.scale(g*1.3,g*.55);mayo(0,0,60,26,[]);c.restore();
    for(let i=0;i<6;i++){c.save();c.translate(x-130*g+i*52*g,H.FLOOR_Y-4*g);c.scale(g,g);fry(0,0,70+(i%3)*14,Math.PI/2+(i%2?-1:1)*(.25+i*.08));c.restore();}}};
// ================= 3 — BROCCOLI PEA DONUT =================
function pea(x,y,r=9){ell(x,y,r,r);shape(rad(x-r*.35,y-r*.35,1,r*1.2,[[0,'#c8ff8a'],[.55,'#5cc22a'],[1,'#2a7a0a']]),2.5,'#124a04');gloss(x-r*.35,y-r*.35,r*.3,r*.2,-.4,.8);}
function broc(x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.beginPath();c.moveTo(-14,0);c.lineTo(-10,-46);c.lineTo(10,-46);c.lineTo(14,0);c.closePath();shape(lin(-14,0,14,0,[[0,'#9ed36a'],[.5,'#d8f5a8'],[1,'#7ab84a']]),3.5,'#1e4a08');
  for(const [bx,by,r] of [[-26,-56,20],[26,-56,20],[-14,-76,22],[14,-78,22],[0,-58,20],[0,-94,18]]){ell(bx,by,r,r*.92);shape(rad(bx-r*.3,by-r*.4,1,r*1.2,[[0,'#7fd24a'],[.6,'#2e8a14'],[1,'#145a06']]),3.5,'#0e3a04');
    for(let k=0;k<5;k++){ell(bx+Math.cos(k*1.3)*r*.5,by+Math.sin(k*1.3)*r*.5,r*.2,r*.18);c.fillStyle='rgba(160,240,110,.55)';c.fill();}}c.restore();}
const GRN=['#8fe04a','#3f9a12','#174a04'];
function brocBody(){ringBody(GRN[0],GRN[1],GRN[2],[[-92,9,46],[-40,8,28],[14,10,58],[64,8,32],[102,8,40]]);}
function brocTop(){plate();brocBody();
  broc(-60,CY-12,1.0,-.25);broc(64,CY-10,.95,.28);broc(2,CY-30,1.15,.04);
  for(let i=0;i<16;i++){const a=i*2.399,rr=.55+hr(i)*.4;pea(Math.cos(a)*RX*.8*rr,CY-4+Math.sin(a)*RY*.75*rr,8+hr(i+9)*3);}
  pea(-30,CY+36,10);pea(34,CY+40,10);pea(92,CY+20,9);pea(-96,CY+22,9);}
const brO={draw:brocTop,top:-110,rot:Math.PI*0.55,burst:420,up:.95,spin:12,
  parts(){return donutParts(brocBody,['#ffd08a','#e0954a'],GRN[0],GRN[2],()=>{const o=[];
    for(let i=0;i<3;i++)o.push({dx:-70+i*70,dy:-80,h:60,rest:30,draw:()=>{c.save();c.translate(0,40);broc(0,0,.8,0);c.restore();}});
    for(let i=0;i<22;i++)o.push({dx:((i*43)%230)-115,dy:-40,h:12,rest:6,drag:.25,draw:()=>pea(0,0,10)});
    for(let i=0;i<10;i++)o.push({dx:((i*37)%220)-110,dy:-50,h:12,rest:5,drag:.4,draw:()=>blob(GRN[0],i,10,GRN[2])});return o;});},
  decal(x,g){pool(x,g,150,'rgba(110,200,40,.94)',26,2.6);pool(x+72,g,48,'rgba(255,208,138,.95)',20,3.1,4);pool(x-70,g,46,'rgba(40,120,10,.94)',18,2.2,3);
    squashed(x-10,g,60,['#b8f07a','#5cc22a','#2a6a0a']);for(let i=0;i<3;i++){c.save();c.translate(x-90*g+i*90*g,H.FLOOR_Y+4*g);c.scale(g*.8,g*.6);c.rotate((i-1)*.5);broc(0,0,.8,0);c.restore();}
    for(let i=0;i<12;i++)pea(x+(-170+hr(i+3)*340)*g,H.FLOOR_Y+(-6+hr(i+7)*22)*g,8*g+2);}};
// ================= 4 — LEGEND: GIANT STRAWBERRY SPRINKLE DONUT (jam filled) =================
function berry(x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(0,26);c.bezierCurveTo(-30,6,-26,-20,0,-18);c.bezierCurveTo(26,-20,30,6,0,26);
  shape(rad(-6,-6,2,30,[[0,'#ff6b6b'],[.6,'#e3001b'],[1,'#7a0010']]),3.5,'#4a0008');
  for(let i=0;i<9;i++){ell(((i*11)%30)-15,-8+((i*7)%26),1.8,2.6,.3);c.fillStyle='#ffe066';c.fill();}
  for(let k=0;k<5;k++){c.beginPath();const a=Math.PI+k*Math.PI/4;c.moveTo(0,-18);c.lineTo(Math.cos(a-.25)*6,-18+Math.sin(a-.25)*4);c.lineTo(Math.cos(a)*18,-18+Math.sin(a)*10);c.lineTo(Math.cos(a+.25)*6,-18+Math.sin(a+.25)*4);c.closePath();shape('#3fbf2a',2,'#155a0a');}
  gloss(-9,-4,4,6,-.3,.7);c.restore();}
function jam(x,y,rx,ry,l){c.beginPath();for(let i=0;i<=20;i++){const a=i/20*Math.PI*2,r=1+Math.sin(i*2.7)*.1;c.lineTo(x+Math.cos(a)*rx*r,y+Math.sin(a)*ry*r);}c.closePath();
  if(l){c.moveTo(x-rx*.4,y);c.lineTo(x-rx*.3,y+l);c.arc(x,y+l,rx*.3,Math.PI,0,true);c.lineTo(x+rx*.4,y);}
  shape(rad(x-rx*.3,y-ry*.3,1,rx*1.3,[[0,'#ff6a7a'],[.5,'#d6002a'],[1,'#7a0016']]),3.5,'#4a0008');gloss(x-rx*.3,y-ry*.35,rx*.25,ry*.15,-.3,.8);}
const PK=['#ff8fc8','#ff3d8b','#7a0a40'];
function strawBody(){dough();glaze(PK[0],PK[1],PK[2],[[-104,8,34],[-6,10,56],[96,9,40]]);jam(-62,CY+62,30,16,30);jam(52,CY+66,32,17,38);
  c.save();glazePath(RX*.93,RY*.9,CY-6);c.clip();sprinkles(0,CY-6,RX*.86,RY*.82,46,.4);c.restore();hole(PK[2]);}
function strawTop(){plate();strawBody();berry(-70,CY-24,1.3,-.35);berry(72,CY-20,1.25,.35);berry(0,CY-54,1.45,0);gloss(-40,CY-30,14,5,-.2,.5);}
const stO={draw:strawTop,top:-20,rot:Math.PI*0.6,burst:460,up:1.0,spin:14,
  parts(){return donutParts(strawBody,['#ffd08a','#e0954a'],PK[0],PK[2],()=>{const o=[];
    for(let i=0;i<3;i++)o.push({dx:-60+i*60,dy:-110,h:40,rest:20,draw:()=>berry(0,0,1.2,i)});
    for(let i=0;i<8;i++)o.push({dx:((i*41)%220)-110,dy:-40,h:16,rest:6,drag:.4,draw:()=>jam(0,0,16,10,0)});
    for(let i=0;i<26;i++)o.push({dx:((i*43)%240)-120,dy:-90,h:6,rest:3,drag:.3,draw:()=>sprinkles(0,0,1,1,1,i*1.9)});return o;});},
  decal(x,g){pool(x,g,154,'rgba(255,90,160,.95)',26,2.6);pool(x-74,g,50,'rgba(214,0,42,.94)',20,3.3,3);pool(x+76,g,46,'rgba(255,208,138,.95)',18,2.2,4);pool(x+10,g,40,'rgba(180,0,40,.92)',18,2.9,5);
    squashed(x-10,g,62,['#ffc0e0','#ff3d8b','#9a1050']);c.save();c.translate(x,H.FLOOR_Y-12*g);c.scale(g,g*.5);sprinkles(0,0,180,34,56,.7);c.restore();
    for(let i=0;i<2;i++){c.save();c.translate(x-70*g+i*150*g,H.FLOOR_Y-8*g);c.scale(g,g*.7);berry(0,0,1.1,1.2+i);c.restore();}}};
// ---------- size + centring: drawing spans [top..175]; engine wants it centred with bottom at +h/2 ----------
function S(o,k=1.08){const d=o.draw,p=o.parts,sh=(-174-o.top)/2;o.h=(174-o.top)*k;o.w=300*k;
  o.draw=()=>{c.save();c.scale(k,k);c.translate(0,sh);d();c.restore();};
  o.parts=()=>p().map(q=>({...q,dx:q.dx*k,dy:(q.dy+sh)*k,h:q.h*k,rest:q.rest*k,draw:()=>{c.save();c.scale(k,k);q.draw();c.restore();}}));return o;}
S(hdO,1.15);S(mayoO,1.12);S(brO,1.15);S(stO,1.42);
// ---------- table: mustard bottle, mayo bottle, coffee cup with a mini donut ----------
function bottle(x,y,body,dark,label,txt,tc,cap='#ffffff'){c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-6,-196);c.lineTo(6,-196);c.lineTo(10,-168);c.lineTo(-10,-168);c.closePath();shape(cap,4,O);
  c.beginPath();c.moveTo(-26,-150);c.lineTo(-14,-170);c.lineTo(14,-170);c.lineTo(26,-150);c.closePath();shape(cap,4,O);
  c.beginPath();c.roundRect(-36,-152,72,152,[20,20,12,12]);shape(lin(-36,0,36,0,[[0,dark],[.3,body],[.6,body],[1,dark]]),5,O);
  c.beginPath();c.roundRect(-30,-100,60,46,6);shape(label,3,O);c.fillStyle=tc;c.font='400 16px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,-77);
  c.beginPath();c.roundRect(-24,-142,8,128,4);c.fillStyle='rgba(255,255,255,.4)';c.fill();c.restore();}
function cup(x,y){c.save();c.translate(x,y);c.beginPath();c.moveTo(-40,-120);c.lineTo(40,-120);c.lineTo(30,0);c.lineTo(-30,0);c.closePath();shape(lin(-40,0,40,0,[[0,'#d8d0c4'],[.35,'#ffffff'],[1,'#bdb4a6']]),5,O);
  c.beginPath();c.moveTo(-37,-84);c.lineTo(37,-84);c.lineTo(34,-46);c.lineTo(-34,-46);c.closePath();shape('#ff3d8b',3,O);
  c.beginPath();c.roundRect(-46,-136,92,18,6);shape('#6a3a1a',4,O);
  c.save();c.translate(0,-140);c.scale(.36,.36);c.translate(0,-150);dough();glaze('#7a3a14','#3a1606','#1a0802',null);sprinkles(0,CY-6,RX*.8,RY*.75,18,.9);hole('#1a0802');c.restore();c.restore();}
function onTable(){const y=880;bottle(66,y,'#ffd000','#b08a00','#ffffff','MUSTARD','#b07800','#ffd000');bottle(158,y,'#fffbe8','#d9cfa8','#0a84ff','MAYO','#ffffff','#0a84ff');cup(260,y);}
return {tag:'CHALLENGE #52',ask:'WORST DONUT CRIME? &darr;',askStyle:{background:'#ffd60a',color:'#d6005c',border:'5px solid #d6005c'},
 palette:{wallTop:'#073b5a',wallBot:'#2ec4b6',sky1:'#6ec6ff',sky2:'#d8f1ff',night:false,floorA:'#fff6e0',floorB:'#7a3cff'},
 objects:{hotdog:hdO,mayo:mayoO,broc:brO,straw:stO},onTable};};
