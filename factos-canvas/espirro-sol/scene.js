export default (K)=>{const {c,NV,Y,clamp,ease,back,lin,rad,fs,text}=K;const PI=Math.PI;
// cortes = inícios das palavras (align3.py, voz 27,72 s)
const T1e=1.83,T1n=2.68,T2=4.32,T2a=4.55,T2b=4.99,T2c=5.33,T2s=5.84,T3=6.93,T3l=7.0,T3n=8.57,T3r=9.25,T3z=10.29,T4=10.96,T4b=11.36,T4c=11.88,T4m=12.55,T4x=12.92,T5=13.78,T5f=14.34,T5p=15.62,T5m=16.34,T5e=16.57,T5h=17.8,T5s=18.86,T6=19.98,T6n=20.45,T6c=20.67,T6s=21.68,T6a=22.42,T6i=23.24,T6e=24.05,T6g=24.59,T7=25.42,T7v=25.91,T7c=27.13;
const RED='#e5484d',GRN='#3ccf73',BLUE='#4fa3ff',SKIN='#ffc79c',SKIN2='#f3a77a',HAIR='#5a3a22',DROP='#9fe3ff';
// ---------- helpers ----------
function fit(s,x,y,size,maxW,fill='#fff',lw=18){c.font=`900 ${size}px M`;const w=c.measureText(s).width;const k=Math.min(1,maxW/w);text(s,x,y,size*k,fill,lw*Math.max(.7,k));}
function emo(s,x,y,size){c.font=`${size}px "Noto Color Emoji"`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(s,x,y);}
function emoW(s,size){c.font=`${size}px "Noto Color Emoji"`;return c.measureText(s).width;}
function pill(x,y,s,txt,bg=Y,fg=NV,size=56,rot=0){if(s<=0)return;c.font=`900 ${size}px M`;const w=c.measureText(txt).width+80;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=24;c.shadowOffsetY=10;c.beginPath();c.roundRect(-w/2,-size*.95,w,size*1.9,size*.95);fs(bg,7,NV);c.restore();text(txt,0,4,size,fg,0);c.restore();}
function header(t){if(window.nohead)return;const pu=1+.02*Math.sin(t*6);c.save();c.translate(540,200);c.scale(pu,pu);fit('VOCÊ ESPIRRA',0,-66,96,980,'#fff',18);
  c.font='900 104px M';const w=c.measureText('OLHANDO PRO SOL?').width;const ew=emoW('☀️🤧',88);const tot=w+22+ew;const k=Math.min(1,1010/tot);
  c.save();c.scale(k,k);const x0=-tot/2;text('OLHANDO PRO SOL?',x0+w/2,52,104,Y,22);emo('☀️🤧',x0+w+22+ew/2,50+4*Math.sin(t*8),88);c.restore();c.restore();}
function dust(t,col='255,255,255',n=40,a=.5){for(let i=0;i<n;i++){const sp=20+(i%7)*9;const x=(i*397+31+Math.sin(t*.6+i)*30)%1080;const y=((i*211+57)-t*sp+4000)%1920;const s=2+(i%4)*1.6;c.beginPath();c.arc(x,y,s,0,7);c.fillStyle=`rgba(${col},${a*(.4+.6*Math.abs(Math.sin(t*1.3+i)))})`;c.fill();}}
function flash(t,t0,a=.7){const k=t-t0;if(k<0||k>.25)return;c.fillStyle=`rgba(255,255,255,${a*(1-k/.25)})`;c.fillRect(0,0,1080,1920);}
function cam(s,x,y,fn,rot=0,cx=540,cy=900){c.save();c.translate(cx,cy);c.rotate(rot);c.scale(s,s);c.translate(-cx+x,-cy+y);fn();c.restore();}
function punch(t,t0,a=.08){const k=t-t0;return k<0?1:1+a*Math.exp(-k*7);}
function shake(t,t0,a=22){const k=t-t0;if(k<0||k>.6)return [0,0];const e=a*Math.exp(-k*6);return [e*Math.sin(k*95),e*Math.cos(k*77)];}
function sparkle(x,y,r,a){if(a<=0)return;c.save();c.translate(x,y);c.globalAlpha=clamp(a,0,1);c.beginPath();for(let i=0;i<8;i++){const ang=i*PI/4,rr=i%2?r*.28:r;c.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr);}c.closePath();c.fillStyle='#fff7c2';c.fill();c.restore();}
function burstText(x,y,s,txt,rot=0,bg='#fff',fg=RED,size=70,W=330){if(s<=.01)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=26;c.shadowOffsetY=10;c.beginPath();const n=14;for(let i=0;i<n*2;i++){const a=i/(n*2)*PI*2,r=i%2?118:170+((i*7)%3)*10;c.lineTo(Math.cos(a)*r*1.3*W/330,Math.sin(a)*r*.8);}c.closePath();fs(bg,8,NV);c.restore();
  fit(txt,0,6,size,W,fg,14);c.restore();}
const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};const mix=(a,b,k)=>a+(b-a)*k;
// ---------- sol simpático (de óculos escuros) ----------
function sun(x,y,r,t){c.save();c.translate(x,y);c.rotate(t*.4);for(let i=0;i<12;i++){c.rotate(PI/6);c.beginPath();c.moveTo(r*1.08,-r*.17);c.lineTo(r*1.55+10*Math.sin(t*5+i),0);c.lineTo(r*1.08,r*.17);c.closePath();fs('#ffb21f',6,NV);}c.restore();
  c.save();c.translate(x,y);c.save();c.shadowColor='rgba(255,220,80,.9)';c.shadowBlur=60;c.beginPath();c.arc(0,0,r,0,7);fs(rad(-r*.3,-r*.3,r*.1,r*1.1,[[0,'#fff6b0'],[.6,'#ffd21f'],[1,'#ffa20d']]),7,NV);c.restore();
  // óculos
  c.fillStyle=NV;for(const sx of [-1,1]){c.beginPath();c.roundRect(sx*r*.42-r*.3,-r*.32,r*.6,r*.36,r*.14);c.fill();}c.fillRect(-r*.14,-r*.24,r*.28,r*.08);
  c.beginPath();c.arc(0,r*.18,r*.36,.3,PI-.3);c.lineWidth=r*.09;c.strokeStyle=NV;c.lineCap='round';c.stroke();c.restore();}
// ---------- criança/adulto de frente. st: 'smile' | 'pre' (vai espirrar) | 'achoo' | 'squint' ----------
function kid(x,y,s,t,o={}){const st=o.st||'smile';const pre=st==='pre',ach=st==='achoo';c.save();c.translate(x,y);c.scale(s,s);
  c.rotate(pre?-.06+.02*Math.sin(t*14):ach?.06:0);c.translate(0,pre?-8:ach?14:0);
  // corpo
  c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=26;c.shadowOffsetY=12;c.beginPath();c.roundRect(-140,120,280,300,[90,90,30,30]);fs(lin(0,120,0,420,[[0,o.shirt||'#ff5a5f'],[1,o.shirt2||'#d63a40']]),8,NV);c.restore();
  if(o.star){c.save();c.translate(0,250);c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,r=i%2?22:50;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();fs('#fff',5,NV);c.restore();}
  // orelhas + cabeça
  for(const sx of [-1,1]){c.beginPath();c.arc(sx*150,10,34,0,7);fs(SKIN2,7,NV);}
  c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=20;c.shadowOffsetY=8;c.beginPath();c.arc(0,0,155,0,7);fs(rad(-50,-60,10,190,[[0,'#ffe0c4'],[.6,SKIN],[1,SKIN2]]),8,NV);c.restore();
  // cabelo
  c.beginPath();if(o.adult){c.moveTo(-152,-20);c.bezierCurveTo(-170,-170,170,-170,152,-20);c.quadraticCurveTo(140,-90,60,-100);c.quadraticCurveTo(-60,-80,-152,-20);}
  else{c.moveTo(-158,0);c.bezierCurveTo(-190,-190,180,-210,160,-10);c.quadraticCurveTo(120,-80,60,-70);c.quadraticCurveTo(40,-110,0,-90);c.quadraticCurveTo(-60,-110,-90,-60);c.quadraticCurveTo(-130,-70,-158,0);}
  fs(o.hair||HAIR,7,NV);
  // olhos
  c.lineCap='round';c.lineWidth=11;c.strokeStyle=NV;
  if(ach){for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*80,-40);c.lineTo(sx*40,-22);c.lineTo(sx*80,-4);c.stroke();}}
  else if(pre||st==='squint'){for(const sx of [-1,1]){c.beginPath();c.arc(sx*58,-14,28,PI*1.15,PI*1.85);c.stroke();}}
  else{for(const sx of [-1,1]){c.beginPath();c.ellipse(sx*58,-22,24,30,0,0,7);fs('#fff',6,NV);c.beginPath();c.arc(sx*58+4,-18,13,0,7);c.fillStyle=NV;c.fill();c.beginPath();c.arc(sx*58+8,-24,4,0,7);c.fillStyle='#fff';c.fill();}}
  // sobrancelhas
  c.lineWidth=10;const by=pre?-70:ach?-58:-66;for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*88,by-(pre?12:0));c.quadraticCurveTo(sx*60,by-14,sx*32,by+(pre?8:0));c.stroke();}
  // bochechas
  for(const sx of [-1,1]){c.beginPath();c.ellipse(sx*96,40,26,15,0,0,7);c.fillStyle='rgba(255,100,120,.5)';c.fill();}
  // nariz (vermelho a coçar)
  const itch=o.itch||0;const nw=pre?6*Math.sin(t*40):0;c.beginPath();c.ellipse(nw,22,22+(pre?4:0),17,0,0,7);fs(itch>0?`rgb(${mix(243,255,itch)|0},${mix(167,90,itch)|0},${mix(122,100,itch)|0})`:SKIN2,6,NV);
  if(o.mus){c.beginPath();c.moveTo(0,48);c.bezierCurveTo(-30,36,-80,44,-92,70);c.bezierCurveTo(-60,62,-30,70,0,60);c.bezierCurveTo(30,70,60,62,92,70);c.bezierCurveTo(80,44,30,36,0,48);fs(o.hair||HAIR,5,NV);}
  // boca
  if(ach){c.beginPath();c.ellipse(0,88,52,38,0,0,7);fs('#7a2335',7,NV);c.beginPath();c.ellipse(0,108,26,12,0,0,7);c.fillStyle='#ff7a8a';c.fill();}
  else if(pre){c.beginPath();c.ellipse(0,88,20+4*Math.sin(t*9),26,0,0,7);fs('#7a2335',7,NV);}
  else{c.beginPath();c.arc(0,62,44,.3,PI-.3);c.closePath();fs('#7a2335',6,NV);}
  c.restore();}
// espirro: nuvem + gotinhas a voar na direção da câmara (k = segundos desde o espirro)
function spray(x,y,s,k,n=34){if(k<0||k>1.3)return;c.save();c.translate(x,y);c.scale(s,s);const a=clamp(1.5-k*1.15,0,1);c.globalAlpha=a;
  for(let i=0;i<9;i++){const ang=-PI/2+(i/8-.5)*2.6+PI;const r=40+k*260*(.7+(i%3)*.2);const px=Math.cos(ang+PI)*r*.9,py=Math.sin(ang+PI)*r*.5+k*40+60;c.beginPath();c.arc(px,py,30+k*70,0,7);fs('rgba(255,255,255,.85)',4,'rgba(13,22,54,.25)');}
  for(let i=0;i<n;i++){const ang=(i/n)*PI*2+i*.37;const sp=300+((i*53)%10)*55;const d=k*sp;const px=Math.cos(ang)*d,py=Math.sin(ang)*d*.8+d*d*.0007+40;const r=(8+(i%4)*5)*(1+k*1.6);
    c.beginPath();c.moveTo(px,py-r*1.4);c.bezierCurveTo(px+r,py-r*.2,px+r,py+r,px,py+r);c.bezierCurveTo(px-r,py+r,px-r,py-r*.2,px,py-r*1.4);fs(DROP,3,NV);c.beginPath();c.arc(px-r*.3,py,r*.25,0,7);c.fillStyle='#fff';c.fill();}
  c.restore();}
function bubble(x,y,s,txt,size=64,tail=-1){if(s<=0)return;c.font=`900 ${size}px M`;const w=c.measureText(txt).width+70;c.save();c.translate(x,y);c.scale(s,s);c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=20;c.shadowOffsetY=8;
  c.beginPath();c.roundRect(-w/2,-size*.9,w,size*1.8,size*.6);c.moveTo(tail*w*.2,size*.85);c.lineTo(tail*w*.32,size*1.6);c.lineTo(tail*w*.05,size*.85);fs('#fff',7,NV);c.restore();
  c.beginPath();c.roundRect(-w/2+6,-size*.9+6,w-12,size*1.8-12,size*.55);c.fillStyle='#fff';c.fill();text(txt,0,4,size,NV,0);c.restore();}
// ---------- A: menino sai de casa para o sol (olha para nós, nunca para o sol) ----------
function sceneA(t){K.sunburst(880,520,'#ff9b3d','#ffad55',t*.2,24);dust(t,'255,250,220',30,.5);
  const ach=t>=T1e;const [sx,sy]=shake(t,T1e,26);
  cam(punch(t,T1e,.07)*(1+t*.015),sx,sy,()=>{
    sun(870,560,95,t);
    // porta de casa à esquerda
    c.save();c.translate(150,1000);c.beginPath();c.rect(-170,-420,300,760);fs('#7a4b2a',9,NV);c.beginPath();c.rect(-130,-380,220,720);c.fillStyle='#1b1430';c.fill();
    c.beginPath();c.moveTo(90,-380);c.lineTo(190,-340);c.lineTo(190,380);c.lineTo(90,340);c.closePath();fs('#a86a3a',7,NV);c.beginPath();c.arc(165,10,10,0,7);fs(Y,4,NV);c.restore();
    // chão
    c.fillStyle='#5fbf5a';c.fillRect(-100,1290,1300,800);c.fillStyle='#4aa647';c.fillRect(-100,1290,1300,18);
    const wx=mix(330,560,ease(t/1.2));const bob=t<1.2?Math.abs(Math.sin(t*9))*-14:0;
    kid(wx,820+bob,1.25,t,{st:ach?(t<T1e+.9?'achoo':'smile'):'pre',itch:ach?0:.5+.5*Math.sin(t*7),star:1});
    if(ach)spray(wx,930,1.1,t-T1e,22);
  });
  if(!ach){bubble(800,850,1+.05*Math.sin(t*12),t<.9?'AH…':'AH… AH…',62,-1);emo('🤧',880,1120+8*Math.sin(t*6),130);}
  if(ach&&t<T1n)burstText(560,1160,back((t-T1e)/.25),'ATCHIM!',-.06,'#fff',RED,90,380);
  if(t>=T1n){pill(540,1180,back((t-T1n)/.3),'NÃO É DOENÇA! ✅',GRN,'#fff',54,-.04);}
  for(let i=0;i<5;i++)sparkle(640+i*90,360+((i*70+t*60)%200),12,.4+.5*Math.sin(t*6+i));
  header(t);}
// ---------- B: 1 em cada 3 ----------
function sceneB(t){K.sunburst(540,820,'#2a62c8','#3572d8',t*.2,22);dust(t,'255,255,255',26,.4);
  const sn=t>=T2s;const [sx,sy]=shake(t,T2s,14);
  cam(punch(t,T2c,.05),sx,sy,()=>{
    const L=[[230,'#4fa3ff','#2f7fd8',HAIR],[540,'#3ccf73','#25a85a','#2b1d14'],[850,'#ff5a5f','#d63a40','#c9781f']];
    L.forEach(([x,sh,sh2,hr],i)=>{const k=back((t-T2-i*.1)/.35);if(k<=0)return;const hot=i===2&&t>=T2c;
      if(hot){c.save();c.translate(x,860);c.rotate(t*.8);for(let j=0;j<12;j++){c.rotate(PI/6);c.beginPath();c.moveTo(0,0);c.arc(0,0,280,0,PI/12);c.closePath();c.fillStyle='rgba(255,230,120,.45)';c.fill();}c.restore();}
      c.save();c.translate(x,860);c.scale(k,k);c.translate(-x,-860);
      kid(x,820,.78,t+i,{st:i===2?(sn?(t<T2s+.8?'achoo':'squint'):(t>=T2c?'pre':'smile')):'smile',shirt:sh,shirt2:sh2,hair:hr,itch:i===2&&t>=T2c?1:0});
      if(i===2&&sn)spray(x,890,.75,t-T2s,22);c.restore();
      const nt=[T2a,T2b,T2c][i];if(t>=nt){const q=back((t-nt)/.3);c.save();c.translate(x,1240);c.scale(q,q);c.beginPath();c.arc(0,0,64,0,7);fs(i===2?RED:'#fff',8,NV);text(String(i+1),0,6,70,i===2?'#fff':NV,0);c.restore();}
    });
    if(sn)burstText(850,560,back((t-T2s)/.25),'ATCHIM!',.08,'#fff',RED,58,260);
  });
  if(t>=T2c)pill(420,470,back((t-T2c)/.3),'1 EM CADA 3!',Y,NV,56,-.05);
  header(t);flash(t,T2,.45);}
// ---------- C: perfil, luz forte → nervo do olho ao nariz ----------
const NP=[[600,735],[520,700],[430,720],[420,800],[500,860],[600,880],[700,880]];// olho → atrás → nariz
function nervePt(p){const n=NP.length-1;const f=clamp(p,0,1)*n;const i=Math.min(n-1,Math.floor(f));const k=f-i;return [mix(NP[i][0],NP[i+1][0],k),mix(NP[i][1],NP[i+1][1],k)];}
function profile(t,nose){c.save();
  // pescoço + ombro
  c.beginPath();c.moveTo(360,1000);c.lineTo(560,1000);c.lineTo(600,1180);c.quadraticCurveTo(470,1260,250,1240);c.lineTo(300,1080);c.closePath();fs(SKIN2,8,NV);
  c.beginPath();c.moveTo(120,1330);c.quadraticCurveTo(160,1150,330,1130);c.lineTo(620,1150);c.quadraticCurveTo(800,1180,860,1330);c.closePath();fs(lin(0,1130,0,1330,[[0,'#7a5cff'],[1,'#5a3ed8']]),8,NV);
  // cabeça de perfil (virada à direita)
  c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=30;c.shadowOffsetY=12;c.beginPath();c.moveTo(560,520);
  c.bezierCurveTo(680,540,720,640,715,720);c.lineTo(790,860);c.quadraticCurveTo(796,884,770,890);c.lineTo(720,895);c.quadraticCurveTo(735,930,720,950);c.quadraticCurveTo(735,975,715,995);
  c.quadraticCurveTo(690,1060,600,1050);c.quadraticCurveTo(520,1045,470,1010);c.bezierCurveTo(330,1000,250,880,260,760);c.bezierCurveTo(270,600,410,500,560,520);c.closePath();
  fs(rad(520,680,40,460,[[0,'#ffe0c4'],[.6,SKIN],[1,SKIN2]]),9,NV);c.restore();
  // cabelo
  c.beginPath();c.moveTo(600,535);c.bezierCurveTo(500,480,300,520,262,720);c.quadraticCurveTo(255,820,300,900);c.quadraticCurveTo(330,800,380,760);c.quadraticCurveTo(470,640,640,600);c.quadraticCurveTo(660,560,600,535);fs(HAIR,8,NV);
  // orelha
  c.beginPath();c.ellipse(420,800,46,64,-.1,0,7);fs(SKIN2,8,NV);c.beginPath();c.arc(420,800,22,-1,2);c.lineWidth=6;c.strokeStyle=NV;c.stroke();
  // olho semicerrado (luz forte)
  c.lineCap='round';c.lineWidth=11;c.strokeStyle=NV;c.beginPath();c.arc(630,745,30,PI*1.1,PI*1.9);c.stroke();c.beginPath();c.moveTo(600,700);c.quadraticCurveTo(630,680,665,700);c.lineWidth=10;c.stroke();
  // nariz a coçar
  if(nose>0){c.beginPath();c.ellipse(755,868,26,18,.3,0,7);c.fillStyle=`rgba(255,80,90,${.65*nose})`;c.fill();}
  // boca + bochecha
  c.beginPath();c.moveTo(700,955);c.quadraticCurveTo(680,965,655,955);c.lineWidth=9;c.stroke();c.beginPath();c.ellipse(610,900,34,20,0,0,7);c.fillStyle='rgba(255,100,120,.45)';c.fill();
  c.restore();}
function sceneC(t){K.sunburst(300,800,'#14806e','#17917d',t*.2,22);dust(t,'255,255,255',26,.4);
  const beam=sm((t-T3l)/.4);const pn=sm((t-T3n)/(T3z-T3n));const nose=sm((t-T3z)/.25);
  cam(punch(t,T3n,.04)*punch(t,T3z,.05)*(1+(t-T3)*.012),0,0,()=>{
    // feixes de luz vindos do canto (sem sol à vista)
    if(beam>0){c.save();c.globalAlpha=.75*beam*(.85+.15*Math.sin(t*10));for(let i=0;i<3;i++){c.beginPath();c.moveTo(1120,360+i*40);c.lineTo(mix(1120,640,beam),mix(360,730,beam)+i*16-16);c.lineTo(mix(1120,650,beam),mix(400,760,beam)+i*16-16);c.lineTo(1120,420+i*40);c.closePath();c.fillStyle=i===1?'#fff6b0':'#ffd21f';c.fill();}c.restore();}
    profile(t,nose);
    // nervo amarelo a acender do olho ao nariz
    if(pn>0){const pts=[];for(let i=0;i<=60;i++)pts.push(nervePt(i/60*pn));
      const g=.6+.4*Math.sin(t*14);c.save();c.lineCap='round';c.lineJoin='round';c.shadowColor=`rgba(255,230,60,${g})`;c.shadowBlur=40;
      c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=30;c.strokeStyle=NV;c.stroke();c.lineWidth=18;c.strokeStyle='#ffe23a';c.stroke();c.restore();
      const [hx,hy]=pts[pts.length-1];sparkle(hx,hy,34,1);
      if(pn>=1){const q=((t-T3z)*1.4)%1;const [px,py]=nervePt(q);c.beginPath();c.arc(px,py,20,0,7);fs('#fff',5,NV);}}
    if(nose>0){for(let i=0;i<3;i++){const a=-.6+i*.6;const r=60+10*Math.sin(t*20+i);c.lineCap='round';c.beginPath();c.moveTo(790+Math.cos(a)*r,868+Math.sin(a)*r);c.lineTo(790+Math.cos(a)*(r+40),868+Math.sin(a)*(r+40));c.lineWidth=10;c.strokeStyle=RED;c.stroke();}}
  });
  if(t>=T3l&&t<T3n)pill(750,420,back((t-T3l)/.3),'LUZ FORTE!',Y,NV,52,.04);
  if(t>=T3n)pill(330,560,back((t-T3n-.15)/.3),'NERVO',Y,NV,54,-.05);
  if(t>=T3z)pill(820,1060,back((t-T3z)/.3),'NARIZ 👃',RED,'#fff',50,.05);
  header(t);flash(t,T3,.45);}
// ---------- D: cérebro confuso → ATCHIM ----------
function brain(x,y,s,t,conf,on){c.save();c.translate(x,y);c.scale(s,s);c.rotate(conf?.06*Math.sin(t*7):0);
  if(on){c.save();c.shadowColor='rgba(255,240,120,.95)';c.shadowBlur=70;}
  c.beginPath();const B=[[-170,-40,130],[-80,-120,120],[60,-125,125],[170,-40,125],[150,80,110],[-140,80,110],[0,60,140]];B.forEach(([bx,by,r])=>{c.moveTo(bx+r,by);c.arc(bx,by,r,0,7);});
  c.fillStyle=on?'#ffb3c7':'#ff9ab5';c.fill();if(on)c.restore();
  c.save();c.clip();c.lineWidth=9;c.strokeStyle='#e06a8f';c.lineCap='round';for(let i=0;i<7;i++){c.beginPath();const yy=-170+i*55;c.moveTo(-300,yy);for(let xx=-300;xx<=300;xx+=40)c.quadraticCurveTo(xx+20,yy+((xx/40+i)%2?30:-30),xx+40,yy);c.stroke();}c.restore();
  B.forEach(([bx,by,r])=>{c.beginPath();c.arc(bx,by,r,0,7);});c.lineWidth=0;
  // contorno: desenha de novo só a borda externa
  c.save();c.globalCompositeOperation='destination-over';c.beginPath();B.forEach(([bx,by,r])=>{c.moveTo(bx+r+9,by);c.arc(bx,by,r+9,0,7);});c.fillStyle=NV;c.fill();c.restore();
  c.beginPath();c.moveTo(0,-230);c.quadraticCurveTo(-20,-60,10,180);c.lineWidth=10;c.strokeStyle='#c94d74';c.stroke();
  // carinha
  for(const sx of [-1,1]){c.beginPath();c.arc(sx*70,-10,38,0,7);fs('#fff',7,NV);
    if(conf){c.save();c.translate(sx*70,-10);c.rotate(t*8*sx);c.beginPath();for(let a=0;a<12;a+=.3){const r=a*2.6;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.lineWidth=6;c.strokeStyle=NV;c.stroke();c.restore();}
    else{c.beginPath();c.arc(sx*70+6,-6,16,0,7);c.fillStyle=NV;c.fill();}}
  if(conf){c.beginPath();c.moveTo(-50,90);for(let i=0;i<=6;i++)c.lineTo(-50+i*17,90+(i%2?-12:12));c.lineWidth=9;c.strokeStyle=NV;c.lineCap='round';c.stroke();}
  else{c.beginPath();c.ellipse(0,90,30,22,0,0,7);fs('#7a2335',6,NV);}
  c.restore();}
function sceneD(t){if(t>=T4x)return sceneD2(t);K.sunburst(540,820,'#b8337a','#c8418a',t*.2,22);dust(t,'255,255,255',26,.4);
  const conf=t>=T4c,on=t>=T4m;
  cam(punch(t,T4b,.05)*punch(t,T4m,.06),0,0,()=>{
    brain(540,800,back((t-T4)/.4)*(1+.03*Math.sin(t*9)),t,conf,on);
    if(conf)for(let i=0;i<5;i++){const a=t*1.6+i*PI*2/5;text('?',540+Math.cos(a)*380,800+Math.sin(a)*300,90+(i%2)*20,i%2?Y:'#fff',14);}
    if(on){c.save();c.lineCap='round';c.lineJoin='round';const k=sm((t-T4m)/.25);c.beginPath();c.moveTo(540,1010);c.lineTo(500,1080);c.lineTo(580,1110);c.lineTo(530,mix(1110,1230,k));c.lineWidth=34;c.strokeStyle=NV;c.stroke();c.lineWidth=20;c.strokeStyle=Y;c.stroke();c.restore();}
  });
  if(t>=T4b&&t<T4m){pill(260,460,back((t-T4b)/.3),'LUZ? 💡',Y,NV,46,-.08);pill(820,470,back((t-T4b-.25)/.3),'NARIZ? 👃',BLUE,'#fff',46,.08);}
  if(conf&&t<T4m)pill(540,1200,back((t-T4c)/.3),'CONFUSO! 😵‍💫',RED,'#fff',48,-.03);
  if(on)pill(540,1260,back((t-T4m)/.25),'MANDA ESPIRRAR!',GRN,'#fff',48,-.03);
  header(t);flash(t,T4,.45);}
function sceneD2(t){K.sunburst(540,860,'#e0532f','#ee6a3f',t*.3,26);dust(t,'255,255,255',30,.5);const [sx,sy]=shake(t,T4x,40);
  cam(punch(t,T4x,.12),sx,sy,()=>{kid(540,760,1.9,t,{st:'achoo',shirt:'#ffd21f',shirt2:'#f2a20d',itch:1});spray(540,940,1.9,t-T4x,40);});
  burstText(540,1180,back((t-T4x)/.22)*(1+.04*Math.sin(t*20)),'ATCHIM!',-.05,'#fff',RED,110,460);
  header(t);flash(t,T4x,.8);}
// ---------- E: pai e filho espirram juntos, 50% ----------
function sceneE(t){K.sunburst(540,860,'#2f8a4a','#38a056',t*.2,22);dust(t,'255,255,255',26,.4);
  const sn=t>=T5e+.3;const st=sn?(t<T5e+1.1?'achoo':'smile'):(t>=T5e-.6?'pre':'smile');const [sx,sy]=shake(t,T5e+.3,22);
  cam(punch(t,T5f,.04)*punch(t,T5h,.05),sx,sy,()=>{
    // pai (esquerda) e filho (direita)
    const zp=t>=T5p&&t<T5e?.06*Math.exp(-(t-T5p)*3):0;
    kid(330,720,1.0+zp,t,{st,adult:1,mus:1,shirt:'#4fa3ff',shirt2:'#2f7fd8',hair:'#3b2616',itch:t>=T5e-.6?1:0});
    kid(770,840,.72,t+.4,{st,shirt:'#ff5a5f',shirt2:'#d63a40',itch:t>=T5e-.6?1:0,star:1});
    if(sn){spray(330,820,1,t-T5e-.3,26);spray(770,915,.72,t-T5e-.3,20);}
  });
  // rótulos
  if(t<T5e+.3){if(t>=T5p)pill(330,1110,back((t-T5p)/.3),'PAI',BLUE,'#fff',46,-.05);if(t>=T5f)pill(770,1150,back((t-T5f-.2)/.3),'FILHO',RED,'#fff',46,.05);}
  if(t>=T5m&&t<T5e+.3)pill(330,470,back((t-T5m)/.3),'(OU MÃE!)','#ff8ad8',NV,40,-.06);
  if(t>=T5f&&t<T5p)pill(540,470,back((t-T5f)/.3),'VEM DE FAMÍLIA 🧬',Y,NV,50,-.03);
  if(sn&&t<T5h)burstText(560,470,back((t-T5e-.3)/.25),'ATCHIM!',-.05,'#fff',RED,70,330);
  if(t>=T5h){// 50% em pizza
    const k=back((t-T5h)/.35);c.save();c.translate(540,1170);c.scale(k,k);c.rotate(-.05);c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=26;c.shadowOffsetY=10;c.beginPath();c.roundRect(-330,-110,660,220,110);fs('#fff',9,NV);c.restore();
    c.save();c.translate(-200,0);c.beginPath();c.arc(0,0,78,0,7);fs('#e6ecf7',7,NV);const sw=PI*sm((t-T5h-.15)/.5);c.beginPath();c.moveTo(0,0);c.arc(0,0,78,-PI/2,-PI/2+sw);c.closePath();fs(RED,7,NV);c.restore();
    text('50%',90,8,124,RED,18);c.restore();
    if(t>=T5s)pill(540,450,back((t-T5s)/.3),'METADE DA CHANCE!',Y,NV,48,-.03);}
  header(t);flash(t,T5,.45);}
// ---------- F: letreiro A-C-H-O-O ----------
function tile(x,y,s,ch,col,rot){if(s<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=24;c.shadowOffsetY=12;c.beginPath();c.roundRect(-85,-105,170,210,30);fs(col,9,NV);c.restore();
  c.beginPath();c.roundRect(-70,-92,140,60,24);c.fillStyle='rgba(255,255,255,.25)';c.fill();text(ch,0,8,150,'#fff',20);c.restore();}
function sceneF(t){K.sunburst(540,820,'#6a2fd0','#7b3ee0',t*.2,22);dust(t,'255,255,255',30,.45);
  const reveal=t>=T6a;const [sx,sy]=shake(t,T6a,18);
  cam(punch(t,T6a,.07),sx,sy,()=>{
    if(t>=T6c&&t<T6a)pill(540,500,back((t-T6c)/.3),'NOME CIENTÍFICO 🔬',Y,NV,52,-.03);
    if(t>=T6s){const k=back((t-T6s)/.3);c.save();c.translate(540,600);c.scale(k,k);fit('SÍNDROME',0,0,110,900,'#fff',20);c.restore();}
    const COL=[RED,'#ff8a1f',GRN,BLUE,'#ff3d7f'];
    'ACHOO'.split('').forEach((ch,i)=>{const x=540+(i-2)*190;const t0=T6a+i*.09;let s,y=860;
      if(!reveal){s=back((t-T6-.1-i*.06)/.3);tile(x,y,s,'?','#3b2a7a',0);return;}
      s=back((t-t0)/.25);const hop=Math.abs(Math.sin((t-t0)*6+i*.9))*(t>t0+.3?36:0);tile(x,y-hop,s,ch,COL[i],.06*Math.sin(t*5+i));});
    if(t>=T6i){kid(540,1110,.55,t,{st:t>=T6e&&t<T6e+.8?'achoo':(t<T6e?'pre':'smile'),shirt:'#ffd21f',shirt2:'#f2a20d',itch:1});if(t>=T6e)spray(540,1160,.45,t-T6e,12);}
  });
  if(t>=T6i){bubble(840,1040,back((t-T6e)/.25),'ACHOO!',54,-1);}
  if(t>=T6g)pill(260,1050,back((t-T6g)/.3),'INGLÊS 🇺🇸',BLUE,'#fff',40,-.06);
  header(t);flash(t,T6,.45);}
// ---------- G: botões finais ----------
function btn(x,y,s,em,lab,col,t,hot){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=30;c.shadowOffsetY=14;c.beginPath();c.roundRect(-380,-100,760,200,100);fs(col,9,NV);c.restore();
  c.beginPath();c.roundRect(-360,-88,720,76,40);c.fillStyle='rgba(255,255,255,.22)';c.fill();emo(em,-240,4,120);text(lab,70,8,110,'#fff',20);
  if(hot){c.lineWidth=10;c.strokeStyle=`rgba(255,255,255,${.5+.5*Math.sin(t*12)})`;c.beginPath();c.roundRect(-396,-116,792,232,116);c.stroke();}c.restore();}
function sceneG(t){K.sunburst(540,880,'#ff8a1f','#ff9b3d',t*.22,22);dust(t,'255,255,255',30,.5);
  const hot=Math.floor((t-T7)*2.5)%2;
  cam(punch(t,T7v,.05),0,0,()=>{
    pill(540,470,back((t-T7)/.3),'E AÍ? VOCÊ ESPIRRA?',Y,NV,50,-.03);
    btn(540,710,back((t-T7-.15)/.3)*(hot===0?1.06:1),'🤧','SIM!',RED,t,hot===0);
    btn(540,960,back((t-T7-.3)/.3)*(hot===1?1.06:1),'😎','NÃO!',BLUE,t,hot===1);
    if(t>=T7c)emo('👇',540,1210+12*Math.sin(t*12),110);
  });
  header(t);flash(t,T7,.45);}
function frame(t){if(t<T2)return sceneA(t);if(t<T3)return sceneB(t);if(t<T4)return sceneC(t);if(t<T5)return sceneD(t);if(t<T6)return sceneE(t);if(t<T7)return sceneF(t);sceneG(t);}
return {frame};};
