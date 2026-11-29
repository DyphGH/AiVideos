export default (K)=>{const {c,NV,Y,clamp,ease,back,lin,rad,fs,text}=K;const PI=Math.PI;
// cortes = inícios das frases (align3.py, voz à velocidade normal, 24,35 s)
const T1b=2.2,T1x=3.31,T2=4.18,T2n=5.46,T2m=5.87,T2v=6.4,T2a=7.8,T2p=8.69,T2f=9.12,T3=9.89,T3n=10.63,T3c=11.8,T3e=12.51,T3m=12.96,T4=14.08,T4s=14.97,T4g=16.35,T4w=16.76,T4p=17.76,T4c=18.78,T5=19.16,T5c=19.87,T5d=20.37,T6=21.52,T6e=22.07,T6r=22.44,T6d=22.82,T6c=23.71;
const RED='#e5484d',GRN='#3ccf73',BLUE='#4fa3ff',SKIN='#ffc79c',SKIN2='#f3a77a',GRY='#9aa6bd';
// ---------- helpers ----------
function fit(s,x,y,size,maxW,fill='#fff',lw=18){c.font=`900 ${size}px M`;const w=c.measureText(s).width;const k=Math.min(1,maxW/w);text(s,x,y,size*k,fill,lw*Math.max(.7,k));}
function pill(x,y,s,txt,bg=Y,fg=NV,size=56,rot=0){if(s<=0)return;c.font=`900 ${size}px M`;const w=c.measureText(txt).width+80;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=24;c.shadowOffsetY=10;c.beginPath();c.roundRect(-w/2,-size*.95,w,size*1.9,size*.95);fs(bg,7,NV);c.restore();text(txt,0,4,size,fg,0);c.restore();}
function header(l1,l2,t0,t,c2=Y,icon=0){if(window.nohead)return;const p=t0<=0?1:back((t-t0)/.35);if(p<=0)return;const pu=1+.025*Math.sin(t*6);c.save();c.translate(540,215);c.scale(p*pu,p*pu);fit(l1,0,-62,78,980,'#fff',18);
  if(icon){c.font='900 118px M';const w=Math.min(800,c.measureText(l2).width);fit(l2,-60,52,118,800,c2,22);face(-60+w/2+80,48,52,t,{shock:1,rot:.15*Math.sin(t*5)});}else fit(l2,0,52,118,1000,c2,22);c.restore();}
function dust(t,col='255,255,255',n=40,a=.5){for(let i=0;i<n;i++){const sp=20+(i%7)*9;const x=(i*397+31+Math.sin(t*.6+i)*30)%1080;const y=((i*211+57)-t*sp+4000)%1920;const s=2+(i%4)*1.6;c.beginPath();c.arc(x,y,s,0,7);c.fillStyle=`rgba(${col},${a*(.4+.6*Math.abs(Math.sin(t*1.3+i)))})`;c.fill();}}
function vign(a=.5){c.fillStyle=rad(540,900,300,1300,[[0,'rgba(0,0,0,0)'],[1,`rgba(0,0,0,${a})`]]);c.fillRect(0,0,1080,1920);}
function flash(t,t0,a=.7){const k=t-t0;if(k<0||k>.25)return;c.fillStyle=`rgba(255,255,255,${a*(1-k/.25)})`;c.fillRect(0,0,1080,1920);}
function cam(s,x,y,fn,rot=0,cx=540,cy=900){c.save();c.translate(cx,cy);c.rotate(rot);c.scale(s,s);c.translate(-cx+x,-cy+y);fn();c.restore();}
function punch(t,t0,a=.08){const k=t-t0;return k<0?1:1+a*Math.exp(-k*7);}
function sparkle(x,y,r,a){if(a<=0)return;c.save();c.translate(x,y);c.globalAlpha=clamp(a,0,1);c.beginPath();for(let i=0;i<8;i++){const ang=i*PI/4,rr=i%2?r*.28:r;c.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr);}c.closePath();c.fillStyle='#fff7c2';c.fill();c.restore();}
function burstText(x,y,s,txt,rot=0,bg='#fff',fg=RED,size=70){if(s<=.01)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=26;c.shadowOffsetY=10;c.beginPath();const n=14;for(let i=0;i<n*2;i++){const a=i/(n*2)*PI*2,r=i%2?118:170+((i*7)%3)*10;c.lineTo(Math.cos(a)*r*1.3,Math.sin(a)*r*.8);}c.closePath();fs(bg,8,NV);c.restore();
  fit(txt,0,6,size,330,fg,14);c.restore();}
const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
// "?!" a pulsar
function qmark(x,y,s,t,rot=0){if(s<=0)return;const pu=1+.12*Math.abs(Math.sin(t*7));c.save();c.translate(x,y);c.rotate(rot+.08*Math.sin(t*5));c.scale(s*pu,s*pu);text('?!',0,0,120,Y,22);c.restore();}
// ---------- cara ----------
function face(x,y,r,t,o={}){c.save();c.translate(x,y);c.rotate(o.rot||0);
  c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=30;c.shadowOffsetY=12;c.beginPath();c.arc(0,0,r,0,7);fs(rad(-r*.35,-r*.4,r*.1,r*1.1,[[0,'#fff3a8'],[.55,'#ffd23f'],[1,'#f2a20d']]),r*.07,NV);c.restore();
  c.beginPath();c.ellipse(-r*.38,-r*.58,r*.24,r*.11,-.5,0,7);c.fillStyle='rgba(255,255,255,.55)';c.fill();
  const shock=o.shock||0,strain=o.strain||0,relax=o.relax||0;c.lineCap='round';
  if(strain>.5){c.lineWidth=r*.07;c.strokeStyle=NV;for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*r*.5,-r*.32);c.lineTo(sx*r*.24,-r*.2);c.lineTo(sx*r*.5,-r*.08);c.stroke();}
    c.beginPath();c.roundRect(-r*.36,r*.18,r*.72,r*.3,r*.1);fs('#fff',r*.045,NV);c.beginPath();c.moveTo(-r*.36,r*.33);c.lineTo(r*.36,r*.33);for(const xx of [-.18,0,.18]){c.moveTo(xx*r,r*.18);c.lineTo(xx*r,r*.48);}c.lineWidth=r*.03;c.stroke();}
  else if(relax>.5){c.lineWidth=r*.06;c.strokeStyle=NV;for(const sx of [-1,1]){c.beginPath();c.arc(sx*r*.34,-r*.2,r*.13,PI*1.1,PI*1.9);c.stroke();}
    c.beginPath();c.arc(0,r*.2,r*.2,.3,PI-.3);c.stroke();}
  else{for(const ex of [-.34,.34]){const ey=-r*.2;const er=r*(.13+shock*.05);c.beginPath();c.ellipse(ex*r,ey,er,er*1.25,0,0,7);fs('#fff',r*.035,NV);c.beginPath();c.arc(ex*r+(o.look||0)*r*.04,ey+r*.02,r*(.07-shock*.02),0,7);c.fillStyle=NV;c.fill();}
    c.lineWidth=r*.055;c.strokeStyle=NV;const bu=shock*r*.12;c.beginPath();c.moveTo(-r*.52,-r*.5-bu);c.quadraticCurveTo(-r*.36,-r*.62-bu,-r*.18,-r*.52-bu);c.moveTo(r*.52,-r*.5-bu);c.quadraticCurveTo(r*.36,-r*.62-bu,r*.18,-r*.52-bu);c.stroke();
    if(shock>.3){c.beginPath();c.ellipse(0,r*.42,r*.16,r*.22*shock,0,0,7);fs('#7a2335',r*.035,NV);}
    else{c.beginPath();c.arc(0,r*.22,r*.3,.25,PI-.25);c.closePath();fs('#7a2335',r*.035,NV);}}
  for(const ex of [-.6,.6]){c.beginPath();c.ellipse(ex*r,r*.12,r*.12,r*.07,0,0,7);c.fillStyle=`rgba(255,${strain>.5?60:100},${strain>.5?80:120},${strain>.5?.7:.45})`;c.fill();}
  if(o.sweat){c.beginPath();c.moveTo(r*.78,-r*.5);c.bezierCurveTo(r*.92,-r*.3,r*.9,-r*.15,r*.8,-r*.15);c.bezierCurveTo(r*.68,-r*.15,r*.66,-r*.3,r*.78,-r*.5);fs('#7fd3ff',r*.03,NV);}
  c.restore();}
function timer(x,y,s,sec,t){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=26;c.shadowOffsetY=12;c.beginPath();c.arc(0,0,132,0,7);fs('#fff',9,NV);c.restore();
  c.beginPath();c.roundRect(-26,-172,52,36,10);fs('#cfd6e6',7,NV);
  c.beginPath();c.arc(0,0,104,0,7);c.lineWidth=22;c.strokeStyle='#e3e8f3';c.stroke();
  c.beginPath();c.arc(0,0,104,-PI/2,-PI/2+2*PI*clamp(sec/30,0,1));c.lineWidth=22;c.lineCap='round';c.strokeStyle=sec>=30?GRN:RED;c.stroke();
  text(String(Math.floor(sec)),0,-8,104,NV,0);text('SEG',0,56,30,NV,0);
  // "acelerado"
  c.save();c.translate(0,170);c.beginPath();c.roundRect(-92,-34,184,68,34);fs(Y,7,NV);c.fillStyle=NV;const fx=-58+((t*6)%1)*6;for(const dx of [0,30]){c.beginPath();c.moveTo(fx+dx,-17);c.lineTo(fx+dx+26,0);c.lineTo(fx+dx,17);c.closePath();c.fill();}text('x10',36,3,38,NV,0);c.restore();
  c.restore();}
// cérebro
function brain(x,y,r,t,glow=0){c.save();c.translate(x,y);
  if(glow>0){c.fillStyle=rad(0,0,r*.3,r*1.8,[[0,`rgba(255,240,140,${.55*glow})`],[1,'rgba(255,240,140,0)']]);c.beginPath();c.arc(0,0,r*1.8,0,7);c.fill();}
  c.beginPath();c.ellipse(r*.35,r*.62,r*.32,r*.22,.2,0,7);fs('#e86a8c',r*.05,NV);
  c.beginPath();c.roundRect(r*.05,r*.55,r*.22,r*.55,r*.1);fs('#e86a8c',r*.05,NV);
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=30;c.shadowOffsetY=12;c.beginPath();
  const n=11;for(let i=0;i<=n;i++){const a=PI+i/n*PI;const rr=r*(1+.06*Math.sin(i*2.7));c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*.82);}c.quadraticCurveTo(r*1.05,r*.55,r*.3,r*.62);c.quadraticCurveTo(-r*.4,r*.75,-r*1.0,r*.25);c.closePath();
  fs(rad(-r*.3,-r*.4,r*.1,r*1.2,[[0,'#ffd1dd'],[.6,'#ff98b3'],[1,'#e86a8c']]),r*.05,NV);c.restore();
  c.save();c.clip();c.lineWidth=r*.045;c.strokeStyle='rgba(160,40,80,.55)';c.lineCap='round';
  const sq=[[-.7,-.3,-.35,-.55,-.05,-.3],[-.85,.1,-.5,-.1,-.2,.15],[.05,-.6,.3,-.35,.6,-.5],[.2,-.1,.5,.1,.85,-.1],[-.5,.4,-.2,.25,.1,.45],[.3,.3,.55,.45,.8,.3],[-.2,-.75,0,-.5,-.05,-.15]];
  for(const [a,b,cc,d,e,f] of sq){c.beginPath();c.moveTo(a*r,b*r);c.quadraticCurveTo(cc*r,d*r,e*r,f*r);c.stroke();}
  c.restore();
  c.beginPath();c.ellipse(-r*.38,-r*.5,r*.24,r*.09,-.4,0,7);c.fillStyle='rgba(255,255,255,.5)';c.fill();c.restore();}
function bez(p0,p1,p2,p3,u){const v=1-u;return [v*v*v*p0[0]+3*v*v*u*p1[0]+3*v*u*u*p2[0]+u*u*u*p3[0],v*v*v*p0[1]+3*v*v*u*p1[1]+3*v*u*u*p2[1]+u*u*u*p3[1]];}
function bolt(x,y,s,col=Y){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(6,-30);c.lineTo(-14,4);c.lineTo(0,4);c.lineTo(-6,30);c.lineTo(14,-6);c.lineTo(0,-6);c.closePath();fs(col,4,NV);c.restore();}
// botões SIM / NÃO
function btn(x,y,s,label,col,ok,t){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=26;c.shadowOffsetY=12;c.beginPath();c.roundRect(-190,-88,380,176,88);fs(col,9,NV);c.restore();
  c.beginPath();c.roundRect(-176,-80,352,60,30);c.fillStyle='rgba(255,255,255,.22)';c.fill();
  c.beginPath();c.arc(-100,0,52,0,7);fs('#fff',7,NV);c.lineWidth=15;c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.beginPath();
  if(ok){c.moveTo(-124,0);c.lineTo(-106,20);c.lineTo(-74,-18);}else{c.moveTo(-120,-20);c.lineTo(-80,20);c.moveTo(-80,-20);c.lineTo(-120,20);}c.stroke();
  text(label,44,6,84,'#fff',16);c.restore();}
function plane(x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.moveTo(90,0);c.lineTo(-70,-60);c.lineTo(-40,0);c.lineTo(-70,60);c.closePath();fs('#fff',7,NV);c.beginPath();c.moveTo(90,0);c.lineTo(-40,0);c.lineTo(-30,40);c.closePath();fs('#cfe3ff',6,NV);c.restore();}
// ---------- dedo / mão ----------
function mixc(a,b,k){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`;}
// dedo visto pelo lado da polpa: base em (0,0), ponta em (0,-L). wr 0..1 = rugas
function finger(L,W,wr,o={}){const sk=mixc(SKIN,'#f6d9c8',wr*.6);c.save();
  c.beginPath();const n=28;const pts=[];
  for(let i=0;i<=n;i++){const u=i/n;const y=-u*(L-W/2);const wob=wr*3.5*Math.sin(u*40)*(u>.45?1:0);pts.push([-W/2+wob,y]);}
  for(let i=0;i<=20;i++){const a=PI+i/20*PI;pts.push([Math.cos(a)*W/2,-(L-W/2)+Math.sin(a)*W/2]);}
  for(let i=n;i>=0;i--){const u=i/n;const y=-u*(L-W/2);const wob=wr*3.5*Math.sin(u*40+1)*(u>.45?1:0);pts.push([W/2-wob,y]);}
  pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=18;c.shadowOffsetY=8;fs(sk,W*.07,NV);c.restore();
  c.save();c.clip();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-W*.18,-L*.62,W*.12,L*.22,0,0,7);c.fill();
  // dobras das falanges
  c.lineCap='round';c.strokeStyle='rgba(150,70,40,.55)';c.lineWidth=W*.035;for(const f of [.33,.62]){c.beginPath();c.moveTo(-W*.3,-L*f);c.quadraticCurveTo(0,-L*f+W*.06,W*.3,-L*f);c.stroke();}
  if(wr>0){c.strokeStyle=`rgba(140,60,40,${.75*clamp(wr*1.4,0,1)})`;c.lineWidth=W*.04;
    for(let k=0;k<7;k++){const y0=-L+W*.3+k*W*.19;const ph=k*1.7;c.beginPath();for(let x=-W*.42;x<=W*.42;x+=4){const yy=y0+Math.sin(x/W*9+ph)*W*.05*wr+Math.abs(x)/W*W*.12;x===-W*.42?c.moveTo(x,yy):c.lineTo(x,yy);}c.stroke();}
    for(let k=0;k<3;k++){const y0=-L*.5+k*W*.18;c.beginPath();for(let x=-W*.35;x<=W*.35;x+=4){const yy=y0+Math.sin(x/W*11+k)*W*.04*wr;x===-W*.35?c.moveTo(x,yy):c.lineTo(x,yy);}c.stroke();}}
  c.restore();
  if(o.nerve!=null){const cut=o.cut||0;c.save();c.lineCap='round';c.lineWidth=W*.1;c.strokeStyle=o.nerveCol||Y;
    const y1=-L+W*.45;if(cut<=0){c.beginPath();c.moveTo(0,40);c.lineTo(0,y1);c.stroke();}
    else{const g=-L*.25,gap=W*.35*cut;c.beginPath();c.moveTo(0,40);c.lineTo(0,g+gap/2);c.moveTo(0,g-gap/2);c.lineTo(0,y1);c.stroke();
      c.strokeStyle='rgba(120,120,120,.8)';c.lineWidth=W*.04;c.beginPath();c.moveTo(0,g-gap/2);c.lineTo(0,y1);c.stroke();}
    c.restore();}
  c.restore();}
function hand(x,y,s,wr,t,o={}){c.save();c.translate(x,y);c.scale(s,s);
  // braço + palma
  c.beginPath();c.roundRect(-95,40,190,420,60);fs(SKIN2,9,NV);
  const F=[[-120,-150,250,92,-.12],[-40,-175,300,96,-.03],[42,-170,290,94,.04],[118,-140,235,86,.14]];
  for(const [fx,fy,L,W,r] of F){c.save();c.translate(fx,fy+40);c.rotate(r);finger(L,W,wr);c.restore();}
  c.beginPath();c.roundRect(-165,-160,330,260,[60,60,110,110]);fs(SKIN,9,NV);
  c.beginPath();c.moveTo(-80,-60);c.quadraticCurveTo(0,-20,80,-70);c.lineWidth=7;c.strokeStyle='rgba(150,70,40,.45)';c.lineCap='round';c.stroke();
  c.save();c.translate(-150,-10);c.rotate(-.85);finger(190,92,wr);c.restore();
  c.restore();}
function bath(yTop,t,a=1){c.save();c.globalAlpha=a;c.beginPath();c.moveTo(0,1920);c.lineTo(0,yTop);for(let x=0;x<=1080;x+=20)c.lineTo(x,yTop+Math.sin(x/70+t*3)*10+Math.sin(x/31-t*2)*5);c.lineTo(1080,1920);c.closePath();
  c.fillStyle=lin(0,yTop,0,1920,[[0,'rgba(120,200,255,.78)'],[1,'rgba(30,90,200,.92)']]);c.fill();c.lineWidth=8;c.strokeStyle='rgba(255,255,255,.75)';c.stroke();
  for(let i=0;i<14;i++){const bx=(i*173+50)%1080,by=yTop+40+((i*97-t*90)%400+400)%400;c.beginPath();c.arc(bx+Math.sin(t*2+i)*10,by,6+(i%3)*5,0,7);c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.6)';c.stroke();}c.restore();}
function tiles(c1,c2){c.fillStyle=c1;c.fillRect(0,0,1080,1920);c.strokeStyle=c2;c.lineWidth=5;for(let x=0;x<=1080;x+=135){c.beginPath();c.moveTo(x,0);c.lineTo(x,1920);c.stroke();}for(let y=0;y<=1920;y+=135){c.beginPath();c.moveTo(0,y);c.lineTo(1080,y);c.stroke();}}
function drop(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-90);c.bezierCurveTo(50,-20,70,20,0,62);c.bezierCurveTo(-70,20,-50,-20,0,-90);fs(lin(0,-90,0,62,[[0,'#bfe8ff'],[1,'#3d9bff']]),8,NV);c.beginPath();c.ellipse(-18,-5,10,22,-.3,0,7);c.fillStyle='rgba(255,255,255,.7)';c.fill();c.restore();}
function bigX(x,y,s){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';for(const [w,col] of [[48,NV],[30,RED]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(-70,-70);c.lineTo(70,70);c.moveTo(70,-70);c.lineTo(-70,70);c.stroke();}c.restore();}
function check(x,y,s){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.lineJoin='round';for(const [w,col] of [[44,NV],[26,GRN]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(-60,0);c.lineTo(-15,45);c.lineTo(65,-50);c.stroke();}c.restore();}
function scissors(x,y,s,open,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);for(const sg of [-1,1]){c.save();c.rotate(sg*open*.45);c.beginPath();c.moveTo(0,0);c.lineTo(150,sg*-10);c.lineTo(150,sg*8);c.closePath();fs('#dfe6f2',6,NV);c.beginPath();c.ellipse(-60,sg*28,38,24,0,0,7);c.lineWidth=16;c.strokeStyle=NV;c.stroke();c.lineWidth=10;c.strokeStyle=RED;c.stroke();c.restore();}c.beginPath();c.arc(0,0,9,0,7);fs(GRY,4,NV);c.restore();}
function tyre(x,y,r,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.arc(0,0,r,0,7);fs('#23262e',10,NV);
  for(let i=0;i<20;i++){c.save();c.rotate(i/20*PI*2);c.beginPath();c.moveTo(r*.78,-r*.05);c.lineTo(r-4,-r*.11);c.lineTo(r-4,r*.02);c.lineTo(r*.78,r*.08);c.closePath();c.fillStyle='#4a505c';c.fill();c.restore();}
  c.beginPath();c.arc(0,0,r*.6,0,7);fs('#c7cfdc',8,NV);c.beginPath();c.arc(0,0,r*.2,0,7);fs('#7b8496',6,NV);for(let i=0;i<5;i++){c.save();c.rotate(i/5*PI*2);c.beginPath();c.arc(0,-r*.4,r*.08,0,7);fs('#7b8496',4,NV);c.restore();}c.restore();}
function rain(t,n=60,a=.7,sp=1400){c.save();c.strokeStyle=`rgba(200,230,255,${a})`;c.lineWidth=5;c.lineCap='round';for(let i=0;i<n;i++){const x=(i*137+40)%1100;const y=((i*263)+t*sp)%2100-100;c.beginPath();c.moveTo(x,y);c.lineTo(x-14,y+60);c.stroke();}c.restore();}
function bubble(x,y,s,txt,col,side){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.font='900 60px M';const w=c.measureText(txt).width+80;c.beginPath();c.roundRect(-w/2,-60,w,120,50);c.moveTo(side*30,55);c.lineTo(side*70,110);c.lineTo(side*80,50);fs('#fff',8,NV);text(txt,0,4,60,col,0);c.restore();}
function scientist(x,y,s,t,o){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(-150,330);c.quadraticCurveTo(-150,120,0,110);c.quadraticCurveTo(150,120,150,330);c.closePath();fs('#fff',9,NV);
  c.beginPath();c.moveTo(0,115);c.lineTo(-40,330);c.moveTo(0,115);c.lineTo(40,330);c.lineWidth=7;c.strokeStyle=NV;c.stroke();c.restore();
  face(x,y,110*s,t,o);c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=8;c.strokeStyle=NV;for(const ex of [-37,37]){c.beginPath();c.arc(ex,-22,34,0,7);c.stroke();}c.beginPath();c.moveTo(-3,-22);c.lineTo(3,-22);c.stroke();c.restore();}
function btn2(x,y,s,label,col,t){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=26;c.shadowOffsetY=12;c.beginPath();c.roundRect(-210,-80,420,160,80);fs(col,9,NV);c.restore();
  c.beginPath();c.roundRect(-196,-72,392,54,27);c.fillStyle='rgba(255,255,255,.22)';c.fill();fit(label,0,6,80,360,'#fff',16);c.restore();}
function stopwatch(x,y,s,t,spd){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.roundRect(-22,-112,44,30,8);fs('#cfd6e6',6,NV);c.beginPath();c.arc(0,0,90,0,7);fs('#fff',9,NV);
  c.lineWidth=12;c.lineCap='round';c.strokeStyle=RED;c.beginPath();c.moveTo(0,0);const a=t*spd;c.lineTo(Math.sin(a)*62,-Math.cos(a)*62);c.stroke();c.beginPath();c.arc(0,0,10,0,7);fs(NV);c.restore();}
// ---------- cenas ----------
function sceneA(t){// 0–T2: a mão sai da água já a enrugar; "não é porque a pele bebe água"
  tiles('#7fc4ef','#a9dcfa');vign(.35);
  const up=ease(t/.7),wr=t<T1b?clamp((t-.3)/1.3,0,1):1;
  cam(punch(t,.64,.07)*(t>=T1x?punch(t,T1x,.06):1),0,0,()=>{
    hand(540,1560-up*500,1.15,wr,t);bath(1230,t);
    if(t>=.64&&t<T1b){for(let i=0;i<5;i++)sparkle(400+i*70,700+Math.sin(i*2)*40,30,Math.sin((t-.64)*6+i));}
    if(t>=T1b){const k=back((t-T1b)/.35);drop(840,640,k*1.2);if(t>=T1x)bigX(840,640,back((t-T1x)/.3));
      if(t<T1x){c.save();c.setLineDash([16,14]);c.lineWidth=8;c.strokeStyle='rgba(255,255,255,.85)';c.beginPath();c.moveTo(780,700);c.quadraticCurveTo(700,780,620,760);c.stroke();c.restore();}}
  });
  if(t<T1b)header('SEU DEDO ENRUGA','NO BANHO…',0,t,Y);else header('NÃO É A PELE','BEBENDO ÁGUA!',T1b,t,'#ff9a8a');
  flash(t,T1x,.4);}
function skin(x0,y0,w,h,p,t,glowV){// corte da pele: p = 0..1 vasos apertam/pele afunda
  const V=[x0+w*.17,x0+w*.39,x0+w*.61,x0+w*.83];const sy=y0+120;
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=30;c.shadowOffsetY=12;c.beginPath();c.roundRect(x0,y0-40,w,h+40,40);fs('#ffffff',8,NV);c.restore();
  c.save();c.beginPath();c.roundRect(x0,y0-40,w,h+40,40);c.clip();
  c.fillStyle=lin(0,y0-40,0,sy,[[0,'#bfe8ff'],[1,'#8fd0ff']]);c.fillRect(x0,y0-40,w,sy-y0+80);
  const surf=x=>sy+V.reduce((a,v)=>a+p*70*Math.exp(-(((x-v)/(w*.07))**2)),0);
  c.beginPath();c.moveTo(x0,y0+h);for(let x=x0;x<=x0+w;x+=6)c.lineTo(x,surf(x));c.lineTo(x0+w,y0+h);c.closePath();c.fillStyle=lin(0,sy,0,y0+h,[[0,'#ffd7b8'],[.25,'#ffbe98'],[1,'#f08f7a']]);c.fill();
  c.beginPath();for(let x=x0;x<=x0+w;x+=6)x===x0?c.moveTo(x,surf(x)):c.lineTo(x,surf(x));c.lineWidth=9;c.strokeStyle=NV;c.stroke();
  // vasos
  for(const v of V){const r=46-24*p;const vy=sy+170;c.save();if(glowV){c.shadowColor='rgba(255,60,60,.9)';c.shadowBlur=30*glowV;}c.beginPath();c.ellipse(v,vy,r*1.15,r,0,0,7);fs(lin(0,vy-r,0,vy+r,[[0,'#ff6b6b'],[1,'#c0262e']]),7,NV);c.restore();
    c.beginPath();c.ellipse(v-r*.3,vy-r*.35,r*.3,r*.15,-.3,0,7);c.fillStyle='rgba(255,255,255,.55)';c.fill();
    if(p>.05&&p<.95){c.lineWidth=7;c.strokeStyle=Y;c.lineCap='round';for(const sg of [-1,1]){c.beginPath();c.moveTo(v+sg*(r*1.15+40),vy);c.lineTo(v+sg*(r*1.15+14),vy);c.stroke();}}}
  c.restore();return {V,sy};}
function sceneB(t){// T2–T3: é o cérebro → nervos → vasinhos apertam → pele afunda
  K.sunburst(540,700,'#2a3f9a','#3350b0',t*.2,22);dust(t,'255,255,255',30,.45);
  const mv=sm((t-T2n)/.45);const bx=540,by=850-mv*400,br=210-mv*120;
  cam(punch(t,T2)*(t>=T2a?punch(t,T2a,.05):1)*(t>=T2f?punch(t,T2f,.07):1),0,0,()=>{
    if(t>=T2n){const k=back((t-T2n-.1)/.4);c.save();c.globalAlpha=clamp(k,0,1);const {V,sy}=skin(90,760,900,480,sm((t-T2a)/.9)*.55+sm((t-T2f)/.4)*.45,t,t>=T2v&&t<T2a?.6+.4*Math.sin(t*12):0);
      // nervo do cérebro até à pele
      const p0=[bx,by+br*.8],p3=[540,sy-10],p1=[bx+160,by+br+80],p2=[380,sy-150];
      c.beginPath();c.moveTo(...p0);c.bezierCurveTo(...p1,...p2,...p3);c.lineWidth=16;c.lineCap='round';c.strokeStyle=NV;c.stroke();c.lineWidth=9;c.strokeStyle=t>=T2m?Y:'#ffe9a0';c.stroke();
      if(t>=T2m){for(let i=0;i<3;i++){const u=((t-T2m)*1.3+i/3)%1;const [x,y]=bez(p0,p1,p2,p3,u);c.fillStyle=rad(x,y,2,40,[[0,'rgba(255,240,150,.95)'],[1,'rgba(255,240,150,0)']]);c.beginPath();c.arc(x,y,40,0,7);c.fill();bolt(x,y,.85);}}
      if(t>=T2v&&t<T2a)pill(V[0]+40,1180,back((t-T2v)/.3),'VASINHOS',RED,'#fff',44,-.03);
      if(t>=T2a&&t<T2f)pill(V[3]-40,1180,back((t-T2a)/.3),'APERTAM!',RED,'#fff',48,.03);
      if(t>=T2f){pill(540,1180,back((t-T2f)/.3),'A PELE AFUNDA = RUGAS',Y,NV,44,-.02);}
      c.restore();}
    brain(bx,by,br*(t<T2n?punch(t,T2+.6,.12):1),t,t<T2n?.8:.5+.3*Math.sin(t*9));
    if(t<T2n){for(let i=0;i<6;i++){const a=i/6*PI*2+t;sparkle(bx+Math.cos(a)*300,by+Math.sin(a)*260,34,Math.sin(t*5+i));}}
  });
  if(t<T2n)header('É O SEU','CÉREBRO!',T2,t,Y,1);else if(t<T2p)header('OS NERVOS MANDAM','OS VASINHOS APERTAREM',T2n,t,'#ffe08a');else header('E A PELE','AFUNDA!',T2p,t,Y);
  flash(t,T2,.5);flash(t,T2f,.35);}
function sceneC(t){// T3–T4: a prova — nervo cortado, o dedo não enruga
  tiles('#2a2f5a','#353b70');vign(.45);
  const k0=back((t-T3)/.4);const wet=sm((t-T3e)/.6);
  cam(punch(t,T3)*(t>=T3c?punch(t,T3c,.08):1),0,0,()=>{
    if(t<T3n){c.save();c.translate(540,900);c.scale(k0,k0);text('A PROVA:',0,0,150,Y,26);c.restore();}
    else{const a=back((t-T3n)/.4);
      c.save();c.translate(300,1300);c.scale(a*1.05,a*1.05);finger(560,200,sm((t-T3e-.2)/.8),{nerve:1,nerveCol:Y});c.restore();
      c.save();c.translate(780,1300);c.scale(a*1.05,a*1.05);finger(560,200,0,{nerve:1,nerveCol:Y,cut:t>=T3c?back((t-T3c)/.25):0});c.restore();
      if(t>=T3c-.5&&t<T3e){const o=t<T3c?.6*sm((T3c-t)/.5)+.05:0;scissors(780,1300-560*.25*1.05,1,o+.05,.0);}
      if(t>=T3c){for(let i=0;i<6;i++){const g=(t-T3c);if(g<.5){const ang=i/6*PI*2;sparkle(780+Math.cos(ang)*g*160,1300-147+Math.sin(ang)*g*160,26,1-g*2);}}}
      pill(300,620,a,'NORMAL',GRN,'#fff',44,-.03);pill(780,620,a,'NERVO CORTADO',RED,'#fff',40,.03);
      if(t>=T3e){bath(1200-wet*30,t,.8);}
      if(t>=T3m){check(300,880,back((t-T3m)/.3)*.9);bigX(780,880,back((t-T3m-.15)/.3)*.8);pill(780,1050,back((t-T3m-.25)/.3),'NÃO ENRUGA!',Y,NV,46,-.03);}
    }
  });
  if(t<T3e)header('A PROVA:','NERVO CORTADO…',T3n<=t?T3n:T3,t,'#ff9a8a');else header('O DEDO NÃO','ENRUGA MAIS!',T3e,t,Y);
  flash(t,T3c,.5);}
function sceneD(t){// T4–T5: pra quê? segurar coisa molhada, igual pneu de chuva
  c.fillStyle=lin(0,0,0,1920,[[0,'#24345e'],[1,'#0f1a3a']]);c.fillRect(0,0,1080,1920);rain(t,t>=T4c?90:50,t>=T4c?.8:.45);
  cam(punch(t,T4)*(t>=T4p?punch(t,T4p,.06):1)*(t>=T4c?punch(t,T4c,.08):1),0,0,()=>{
    if(t<T4s){c.save();c.translate(540,1250);finger(620,230,1);c.restore();qmark(780,640,back((t-T4)/.3)*1.3,t,.1);}
    else{const sh=t>=T4p?sm((t-T4p)/.4):0;const fx=540-sh*250;
      c.save();c.translate(fx,1260);finger(600,220,1);c.restore();
      if(t>=T4g){// sabonete molhado preso na ponta
        const k=back((t-T4g)/.35);c.save();c.translate(fx,660);c.scale(k,k);c.beginPath();c.roundRect(-120,-60,240,120,50);fs('#ff9ad5',8,NV);c.beginPath();c.roundRect(-90,-45,110,26,13);c.fillStyle='rgba(255,255,255,.55)';c.fill();
        for(let i=0;i<4;i++){c.save();c.translate(-100+i*65,72+((t*120+i*20)%60));c.scale(.25,.25);c.beginPath();c.moveTo(0,-90);c.bezierCurveTo(50,-20,70,20,0,62);c.bezierCurveTo(-70,20,-50,-20,0,-90);fs('#8fd0ff',10,NV);c.restore();}c.restore();
        if(t>=T4w&&t<T4p)pill(fx,500,back((t-T4w)/.3),'NÃO ESCORREGA!',GRN,'#fff',44,-.03);}
      if(t>=T4p){const k=back((t-T4p)/.4);c.save();c.translate(820,900);c.scale(k,k);tyre(0,0,210,t*2.2);c.restore();
        text('=',540,900,140*k,Y,22);pill(820,1180,k,'PNEU',NV,'#fff',44,.03);}
    }
  });
  if(t<T4s)header('E PRA','QUÊ?',T4,t,Y,1);else if(t<T4p)header('PRA SEGURAR','COISA MOLHADA',T4s,t,'#8fd8ff');else header('IGUAL PNEU','DE CHUVA!',T4p,t,Y);
  flash(t,T4c,.3);}
function sceneE(t){// T5–T6: até hoje tem cientista discutindo
  K.sunburst(540,900,'#8a3a1a','#9c4622',t*.25,22);dust(t,'255,220,180',30,.4);
  const k=back((t-T5)/.4);
  cam(punch(t,T5)*(t>=T5d?punch(t,T5d,.06):1),0,0,()=>{
    scientist(290,930+Math.sin(t*9)*6,1.05*k,t,{shock:t>=T5d?.4:0,rot:-.08+.05*Math.sin(t*7)});
    scientist(790,930+Math.cos(t*9)*6,1.05*k,t,{shock:t>=T5c?.9:0,rot:.08-.05*Math.sin(t*7)});
    const sw=Math.floor((t-T5)*2.2)%2;
    bubble(290,640,back((t-T5c)/.3)*(sw?1.05:.92),'SERVE!',GRN,1);bubble(790,640,back((t-T5c-.35)/.3)*(sw?.92:1.05),'NÃO SERVE!',RED,-1);
    if(t>=T5d){for(let i=0;i<3;i++)bolt(540+Math.sin(t*20+i*2)*30,780+i*90,1.4);}
  });
  header('ATÉ HOJE TEM','CIENTISTA DISCUTINDO!',T5,t,'#ffe08a');
  flash(t,T5,.4);}
function sceneF(t){// T6–fim: o seu dedo enruga rápido ou demora? COMENTA
  tiles('#7fc4ef','#a9dcfa');vign(.35);
  const loop=t>24.6?sm((t-24.6)/.4):0;
  cam(punch(t,T6)*(t>=T6c?punch(t,T6c,.06):1),0,0,()=>{
    hand(540,1180,1.0,.5+.5*Math.sin(t*1.5)**2,t);bath(1120,t);
    stopwatch(830,560,back((t-T6)/.35)*.9,t,t>=T6r&&t<T6d?14:2.5);
    const pu=1+.05*Math.sin(t*8);
    btn2(290,1230,back((t-T6r+.05)/.3)*pu*.78,'RÁPIDO',GRN,t);btn2(790,1230,back((t-T6d)/.3)*pu*.78,'DEMORA',RED,t);
    if(t>=T6c)pill(540,430,back((t-T6c)/.3),'COMENTA AÍ! 👇'.replace(' 👇',''),RED,'#fff',50,-.03);
  });
  header('O SEU DEDO ENRUGA','RÁPIDO OU DEMORA?',T6,t,Y);
  if(loop>0){c.fillStyle=`rgba(127,196,239,${loop})`;c.fillRect(0,0,1080,1920);}
  flash(t,T6,.4);}
function frame(t){if(t<T2)return sceneA(t);if(t<T3)return sceneB(t);if(t<T4)return sceneC(t);if(t<T5)return sceneD(t);if(t<T6)return sceneE(t);sceneF(t);}
return {frame};};
