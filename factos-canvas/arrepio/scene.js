export default (K)=>{const {c,NV,Y,clamp,ease,back,lin,rad,fs,text}=K;const PI=Math.PI;
// cortes = inícios das frases/palavras (align3.py, voz à velocidade normal, 30,04 s)
const T1a=1.46,T1c=2.54,T1m=3.09,T2=3.62,T2p=5.02,T2r=5.99,T2m=6.67,T2u=7.99,T2b=9.3,T2bb=9.8,T3=10.78,T3h=11.36,T3m=13.56,T3a=14.67,T3x=16.38,T4=17.17,T4h=19.66,T4m=20.55,T4e=21.08,T5=22.16,T5i=22.42,T5g=23.45,T5d=24.52,T5p=25.29,T5b=26.97,T6=27.71,T6c=29.38;
const RED='#e5484d',GRN='#3ccf73',BLUE='#4fa3ff',SKIN='#ffc79c',SKIN2='#f3a77a',HAIR='#5a3a22',FUR='#8a5a32',FUR2='#6b4122';
// ---------- helpers ----------
function fit(s,x,y,size,maxW,fill='#fff',lw=18){c.font=`900 ${size}px M`;const w=c.measureText(s).width;const k=Math.min(1,maxW/w);text(s,x,y,size*k,fill,lw*Math.max(.7,k));}
function emo(s,x,y,size){c.font=`${size}px "Noto Color Emoji"`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(s,x,y);}
function emoW(s,size){c.font=`${size}px "Noto Color Emoji"`;return c.measureText(s).width;}
function pill(x,y,s,txt,bg=Y,fg=NV,size=56,rot=0){if(s<=0)return;c.font=`900 ${size}px M`;const w=c.measureText(txt).width+80;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=24;c.shadowOffsetY=10;c.beginPath();c.roundRect(-w/2,-size*.95,w,size*1.9,size*.95);fs(bg,7,NV);c.restore();text(txt,0,4,size,fg,0);c.restore();}
// texto fixo no topo desde o frame 0
function header(t){if(window.nohead)return;const pu=1+.02*Math.sin(t*6);c.save();c.translate(540,200);c.scale(pu,pu);fit('POR QUE VOCÊ FICA',0,-66,84,980,'#fff',18);
  c.font='900 120px M';const w=c.measureText('ARREPIADO?').width;const ew=emoW('🥶😱',96);const tot=w+24+ew;const k=Math.min(1,1010/tot);
  c.save();c.scale(k,k);const x0=-tot/2;text('ARREPIADO?',x0+w/2,52,120,Y,22);emo('🥶😱',x0+w+24+ew/2,50+4*Math.sin(t*8),96);c.restore();c.restore();}
function dust(t,col='255,255,255',n=40,a=.5){for(let i=0;i<n;i++){const sp=20+(i%7)*9;const x=(i*397+31+Math.sin(t*.6+i)*30)%1080;const y=((i*211+57)-t*sp+4000)%1920;const s=2+(i%4)*1.6;c.beginPath();c.arc(x,y,s,0,7);c.fillStyle=`rgba(${col},${a*(.4+.6*Math.abs(Math.sin(t*1.3+i)))})`;c.fill();}}
function flash(t,t0,a=.7){const k=t-t0;if(k<0||k>.25)return;c.fillStyle=`rgba(255,255,255,${a*(1-k/.25)})`;c.fillRect(0,0,1080,1920);}
function cam(s,x,y,fn,rot=0,cx=540,cy=900){c.save();c.translate(cx,cy);c.rotate(rot);c.scale(s,s);c.translate(-cx+x,-cy+y);fn();c.restore();}
function punch(t,t0,a=.08){const k=t-t0;return k<0?1:1+a*Math.exp(-k*7);}
function sparkle(x,y,r,a){if(a<=0)return;c.save();c.translate(x,y);c.globalAlpha=clamp(a,0,1);c.beginPath();for(let i=0;i<8;i++){const ang=i*PI/4,rr=i%2?r*.28:r;c.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr);}c.closePath();c.fillStyle='#fff7c2';c.fill();c.restore();}
function burstText(x,y,s,txt,rot=0,bg='#fff',fg=RED,size=70){if(s<=.01)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=26;c.shadowOffsetY=10;c.beginPath();const n=14;for(let i=0;i<n*2;i++){const a=i/(n*2)*PI*2,r=i%2?118:170+((i*7)%3)*10;c.lineTo(Math.cos(a)*r*1.3,Math.sin(a)*r*.8);}c.closePath();fs(bg,8,NV);c.restore();
  fit(txt,0,6,size,330,fg,14);c.restore();}
const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};const mix=(a,b,k)=>a+(b-a)*k;
function arrow(x0,y0,x1,y1,col=Y,w=16){const a=Math.atan2(y1-y0,x1-x0);c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w+12;c.strokeStyle=NV;c.stroke();c.lineWidth=w;c.strokeStyle=col;c.stroke();
  c.save();c.translate(x1,y1);c.rotate(a);c.beginPath();c.moveTo(26,0);c.lineTo(-22,-30);c.lineTo(-22,30);c.closePath();fs(col,6,NV);c.restore();}
// ---------- cara amarela (estilo dos anteriores) ----------
function face(x,y,r,t,o={}){c.save();c.translate(x,y);c.rotate(o.rot||0);
  c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=30;c.shadowOffsetY=12;c.beginPath();c.arc(0,0,r,0,7);fs(rad(-r*.35,-r*.4,r*.1,r*1.1,[[0,'#fff3a8'],[.55,'#ffd23f'],[1,'#f2a20d']]),r*.07,NV);c.restore();
  c.beginPath();c.ellipse(-r*.38,-r*.58,r*.24,r*.11,-.5,0,7);c.fillStyle='rgba(255,255,255,.55)';c.fill();
  const shock=o.shock||0,relax=o.relax||0;c.lineCap='round';
  if(relax>.5){c.lineWidth=r*.06;c.strokeStyle=NV;for(const sx of [-1,1]){c.beginPath();c.arc(sx*r*.34,-r*.16,r*.13,PI*1.1,PI*1.9);c.stroke();}
    c.beginPath();c.arc(0,r*.16,r*.3,.2,PI-.2);c.closePath();fs('#7a2335',r*.035,NV);}
  else{for(const ex of [-.34,.34]){const ey=-r*.2;const er=r*(.13+shock*.05);c.beginPath();c.ellipse(ex*r,ey,er,er*1.25,0,0,7);fs('#fff',r*.035,NV);c.beginPath();c.arc(ex*r,ey+r*.02,r*(.07-shock*.02),0,7);c.fillStyle=NV;c.fill();}
    c.lineWidth=r*.055;c.strokeStyle=NV;const bu=shock*r*.12;c.beginPath();c.moveTo(-r*.52,-r*.5-bu);c.quadraticCurveTo(-r*.36,-r*.62-bu,-r*.18,-r*.52-bu);c.moveTo(r*.52,-r*.5-bu);c.quadraticCurveTo(r*.36,-r*.62-bu,r*.18,-r*.52-bu);c.stroke();
    if(shock>.3){c.beginPath();c.ellipse(0,r*.42,r*.16,r*.22*shock,0,0,7);fs('#7a2335',r*.035,NV);}
    else if(o.meh){c.beginPath();c.moveTo(-r*.25,r*.36);c.lineTo(r*.25,r*.3);c.lineWidth=r*.06;c.stroke();}
    else{c.beginPath();c.arc(0,r*.22,r*.3,.25,PI-.25);c.closePath();fs('#7a2335',r*.035,NV);}}
  for(const ex of [-.6,.6]){c.beginPath();c.ellipse(ex*r,r*.12,r*.12,r*.07,0,0,7);c.fillStyle='rgba(255,100,120,.45)';c.fill();}
  c.restore();}
// ---------- braço em close (faixa de pele com pelinhos). raise(x) = 0 deitado … 1 em pé ----------
function hair(x,y,a,len,w=7){c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*len*.55-Math.sin(a)*len*.08,y+Math.sin(a)*len*.55+Math.cos(a)*len*.08,x+Math.cos(a)*len,y+Math.sin(a)*len);c.lineWidth=w;c.strokeStyle=HAIR;c.stroke();}
function armBand(x0,x1,h,raise,t){// eixo do braço = y 0; topo em -h/2
  c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=30;c.shadowOffsetY=14;c.beginPath();c.roundRect(x0,-h/2,x1-x0,h,h/2);fs(lin(0,-h/2,0,h/2,[[0,'#ffe0c4'],[.5,SKIN],[1,SKIN2]]),9,NV);c.restore();
  // pelinhos na superfície (vista de cima): ficam de pé e aparece a bolinha
  for(let i=0;;i++){const x=x0+40+i*64;if(x>x1-40)break;for(let j=0;j<3;j++){const xx=x+((i*37+j*53)%30)-15+(j%2)*32,yy=-h/2+h*(.28+j*.24)+((i*13+j*7)%14)-7;const r=raise(xx);
    if(r>.05){c.beginPath();c.arc(xx,yy,4+9*r,0,7);c.fillStyle=`rgba(225,130,95,${.55*r})`;c.fill();c.beginPath();c.arc(xx-2,yy-3,2+3*r,0,7);c.fillStyle=`rgba(255,240,225,${.7*r})`;c.fill();}
    hair(xx,yy,mix(-.18,-1.25,r),mix(42,30,r),5);}}
  // pelinhos da borda de cima (silhueta): deitados → em pé
  for(let i=0;;i++){const x=x0+60+i*34;if(x>x1-60)break;const r=raise(x);const y=-h/2+2;
    if(r>.05){c.beginPath();c.arc(x,y,13*r,PI,0);c.fillStyle=SKIN;c.fill();c.lineWidth=5;c.strokeStyle=NV;c.stroke();}
    hair(x,y-10*r,mix(-.22,-1.5,r)+.06*Math.sin(t*9+i)*r,mix(50,62,r),6);}}
function emotes(t,list){}
// ---------- A: braço com pelinhos a levantar em onda ----------
function sceneA(t){K.sunburst(540,860,'#2a4fb8','#3460cc',t*.2,24);dust(t,'255,255,255',30,.45);
  const front=-480+t*620;const raise=x=>sm((front-x)/260);
  cam(punch(t,T1a,.05)*(1+t*.02),0,0,()=>{c.save();c.translate(540,870);c.rotate(-.26);armBand(-900,900,330,raise,t);c.restore();
    // lupa a chegar ("músculo minúsculo")
    if(t>=T1m){const k=back((t-T1m)/.35);c.save();c.translate(560,820);c.scale(k,k);c.beginPath();c.arc(0,0,150,0,7);c.fillStyle='rgba(200,240,255,.35)';c.fill();c.lineWidth=26;c.strokeStyle=NV;c.stroke();c.lineWidth=14;c.strokeStyle='#ffd21f';c.stroke();
      c.lineCap='round';c.beginPath();c.moveTo(110,110);c.lineTo(230,230);c.lineWidth=50;c.strokeStyle=NV;c.stroke();c.lineWidth=34;c.strokeStyle='#ff6b4a';c.stroke();c.restore();}
  });
  // 😱 a saltar
  const b=Math.abs(Math.sin(t*5))*18;emo('😱',830,470-b,150);
  if(t>=T1a&&t<T1m)pill(300,1180,back((t-T1a)/.3),'ARREPIOU?',Y,NV,56,-.05);
  if(t>=T1m)pill(330,1180,back((t-T1m-.4)/.3),'MÚSCULO MINÚSCULO!',RED,'#fff',46,-.04);
  for(let i=0;i<5;i++)sparkle(200+i*170,1060-((i*90+t*120)%300),14,.5+.5*Math.sin(t*6+i));
  header(t);}
// ---------- B: corte da pele, musculinho a puxar o pelo ----------
function sceneB(t){K.sunburst(540,830,'#5a2ab0','#6a36c4',t*.2,22);dust(t,'255,255,255',26,.4);
  const k=sm((t-T2u-.1)/.75)*(1+.04*Math.sin(t*10)*(t>T2u+.8?1:0));// contração
  const zin=back((t-T2)/.45);
  c.save();c.translate(540,830);c.scale(zin*punch(t,T2bb,.04),zin*punch(t,T2bb,.04));const R=420;
  c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=40;c.shadowOffsetY=16;c.beginPath();c.arc(0,0,R,0,7);c.fillStyle='#bfe9ff';c.fill();c.restore();
  c.save();c.beginPath();c.arc(0,0,R,0,7);c.clip();
  const hx=-20,bump=k;const surf=(x,off=0)=>-90+off-bump*(70-off*.4)*Math.exp(-(((x-hx)/110)**2));
  c.fillStyle=lin(0,-420,0,-90,[[0,'#9fdcff'],[1,'#e4f7ff']]);c.fillRect(-R,-R,2*R,2*R);
  const band=(off0,off1,fill)=>{c.beginPath();for(let x=-R;x<=R;x+=10)c.lineTo(x,surf(x,off0));for(let x=R;x>=-R;x-=10)c.lineTo(x,off1>=900?R:surf(x,off1));c.closePath();c.fillStyle=fill;c.fill();};
  band(0,900,'#ff9f9a');// derme
  band(0,70,lin(0,-100,0,0,[[0,'#ffd6b5'],[1,SKIN2]]));// epiderme
  // gordura
  c.fillStyle='#ffe08a';c.fillRect(-R,260,2*R,R);for(let i=0;i<9;i++){c.beginPath();c.arc(-380+i*95,300+(i%2)*45,40,0,7);c.fillStyle='#ffd04d';c.fill();c.lineWidth=4;c.strokeStyle='rgba(13,22,54,.25)';c.stroke();}
  // vasinhos
  c.lineWidth=10;c.strokeStyle='rgba(200,40,60,.5)';c.beginPath();c.moveTo(-R,200);c.bezierCurveTo(-200,150,100,250,R,190);c.stroke();
  // contorno da superfície
  c.beginPath();for(let x=-R;x<=R;x+=10)c.lineTo(x,surf(x));c.lineWidth=8;c.strokeStyle=NV;c.stroke();
  // pelo + raiz (roda à volta da base)
  const bx=hx,by=surf(hx);const a=mix(-.72,-1.5,k);const da=a+PI;const FL=300,HL=300;
  const bul=[bx+Math.cos(da)*FL,by+Math.sin(da)*FL];
  c.lineCap='round';c.beginPath();c.moveTo(bx,by);c.lineTo(...bul);c.lineWidth=58;c.strokeStyle=NV;c.stroke();c.lineWidth=44;c.strokeStyle='#ffc2b8';c.stroke();
  c.beginPath();c.moveTo(bx+Math.cos(da)*10,by+Math.sin(da)*10);c.lineTo(...bul);c.lineWidth=16;c.strokeStyle=HAIR;c.stroke();
  c.beginPath();c.arc(bul[0],bul[1],38,0,7);fs('#c9785a',7,NV);
  c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+Math.cos(a)*HL*.5+12,by+Math.sin(a)*HL*.5,bx+Math.cos(a)*HL,by+Math.sin(a)*HL);c.lineWidth=26;c.strokeStyle=NV;c.stroke();c.lineWidth=14;c.strokeStyle=HAIR;c.stroke();
  // musculinho: do meio da raiz até debaixo da pele (lado direito)
  const M=[bx+Math.cos(da)*FL*.62,by+Math.sin(da)*FL*.62],A=[160,surf(160,62)];const mw=34+20*k;
  const on=t>=T2m;const glow=on?.5+.5*Math.sin(t*9):0;
  if(on||k>0){c.save();c.shadowColor=`rgba(255,60,60,${.9*glow})`;c.shadowBlur=40*glow;}
  c.beginPath();c.moveTo(...M);c.lineTo(...A);c.lineWidth=mw+14;c.strokeStyle=NV;c.stroke();c.lineWidth=mw;c.strokeStyle=on?'#ff3b3b':'#d64545';c.stroke();
  if(on||k>0)c.restore();
  // estrias
  const ma=Math.atan2(A[1]-M[1],A[0]-M[0]),ml=Math.hypot(A[0]-M[0],A[1]-M[1]);c.save();c.translate(...M);c.rotate(ma);c.lineWidth=4;c.strokeStyle='rgba(120,0,20,.55)';for(let s=20;s<ml-15;s+=20){c.beginPath();c.moveTo(s,-mw*.35);c.lineTo(s+8,mw*.35);c.stroke();}c.restore();
  if(t>=T2u&&t<T2b+.6){const p=((t-T2u)*1.6)%1;const q=[mix(A[0],M[0],.3+.0*p),mix(A[1],M[1],.3)];arrow(mix(M[0],A[0],.25),mix(M[1],A[1],.25)+70,mix(M[0],A[0],.7)+0,mix(M[1],A[1],.7)+70,Y,12);}
  c.restore();
  c.lineWidth=26;c.beginPath();c.arc(0,0,R,0,7);c.strokeStyle=NV;c.stroke();c.lineWidth=14;c.strokeStyle='#ffd21f';c.stroke();
  // etiquetas
  if(t>=T2p)pill(bx+Math.cos(a)*HL*.8+(k>.5?-170:150),Math.max(-290,by+Math.sin(a)*HL*.8-10),back((t-T2p-.25)/.3),'PELO',Y,NV,44,-.05);
  if(t>=T2r)pill(bul[0]-30,bul[1]+80,back((t-T2r)/.3),'RAIZ',BLUE,'#fff',40,.04);
  if(t>=T2m)pill(220,90,back((t-T2m)/.3)*(1+.05*Math.sin(t*8)),'MUSCULINHO',RED,'#fff',40,.05);
  if(t>=T2bb)burstText(220,-230,back((t-T2bb)/.3),'BOLINHA!',-.08,'#fff',RED,60);
  c.restore();
  if(!window.nohead&&t>=T2u&&t<T3)pill(540,1290,back((t-T2u)/.3),'PUXA O PELO! 💪',GRN,'#fff',46,-.03);
  header(t);flash(t,T2,.5);}
// ---------- C: ancestral peludo assustado fica MAIOR ----------
function furBall(x,y,R,sp,t,col=FUR){c.save();c.translate(x,y);c.beginPath();const N=72;for(let i=0;i<=N;i++){const a=i/N*PI*2;const r=R*(1+(i%2?sp*.16:-sp*.05)+.02*Math.sin(t*12+i*1.7)*sp);c.lineTo(Math.cos(a)*r,Math.sin(a)*r*1.08);}c.closePath();
  c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=30;c.shadowOffsetY=14;fs(rad(-R*.3,-R*.4,R*.1,R*1.2,[[0,'#b07a48'],[1,col]]),9,NV);c.restore();
  c.lineWidth=5;c.strokeStyle=FUR2;for(let i=0;i<26;i++){const a=i*2.4,r=R*(.35+(i%5)*.11);const xx=Math.cos(a)*r,yy=Math.sin(a)*r;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+Math.cos(a)*(14+sp*14),yy+Math.sin(a)*(14+sp*14));c.stroke();}c.restore();}
function apeFace(x,y,s,t,scare){c.save();c.translate(x,y);c.scale(s,s);
  for(const sx of [-1,1]){c.beginPath();c.arc(sx*150,-20,48,0,7);fs('#e8b98a',8,NV);c.beginPath();c.arc(sx*150,-20,24,0,7);c.fillStyle='#c98f5e';c.fill();}
  c.beginPath();c.ellipse(0,10,130,120,0,0,7);fs(lin(0,-110,0,130,[[0,'#f3cfa6'],[1,'#dca476']]),8,NV);
  for(const sx of [-1,1]){const er=26+scare*10;c.beginPath();c.ellipse(sx*48,-25,er,er*1.2,0,0,7);fs('#fff',6,NV);c.beginPath();c.arc(sx*48+(scare?-6:0),-20,11-scare*3,0,7);c.fillStyle=NV;c.fill();
    c.lineWidth=9;c.strokeStyle=FUR2;c.lineCap='round';c.beginPath();c.moveTo(sx*80,-72-scare*18);c.lineTo(sx*22,-62-scare*8+(scare?0:8));c.stroke();}
  c.beginPath();c.ellipse(0,28,30,18,0,0,7);c.fillStyle='#b9805a';c.fill();for(const sx of [-1,1]){c.beginPath();c.arc(sx*12,28,5,0,7);c.fillStyle=NV;c.fill();}
  if(scare){c.beginPath();c.ellipse(0,82,30,22+12*scare,0,0,7);fs('#7a2335',6,NV);c.beginPath();c.rect(-20,62,40,10);c.fillStyle='#fff';c.fill();}
  else{c.beginPath();c.arc(0,62,40,.3,PI-.3);c.lineWidth=8;c.strokeStyle=NV;c.stroke();}
  if(scare){c.beginPath();c.moveTo(128,-70);c.bezierCurveTo(142,-48,140,-30,128,-30);c.bezierCurveTo(116,-30,114,-48,128,-70);fs('#7fd3ff',4,NV);}
  c.restore();}
function sceneC(t){K.sunburst(540,860,'#2f8a4a','#38a056',t*.2,22);dust(t,'255,255,255',26,.4);
  const sc=t>=T3m?1:0;const grow=sm((t-T3a)/1.2)+.25*sm((t-T3x)/.3)*Math.exp(-Math.max(0,t-T3x-.3)*3);const sp=sc?(.4+1.6*sm((t-T3a)/.6)):.25;
  const R=250*(1+.32*grow);const shake=sc?3*Math.sin(t*60):0;
  cam(punch(t,T3m,.05)*punch(t,T3x,.06),0,0,()=>{
    // silhueta do tamanho original (tracejado)
    if(t>=T3a){c.save();c.setLineDash([22,18]);c.lineDashOffset=-t*60;c.beginPath();c.ellipse(560,900,250,270,0,0,7);c.lineWidth=8;c.strokeStyle='rgba(255,255,255,.8)';c.stroke();c.restore();}
    // pés
    for(const sx of [-1,1]){c.beginPath();c.ellipse(560+sx*110,900+R*1.02,70,34,0,0,7);fs('#c98f5e',8,NV);}
    furBall(560+shake,900,R,sp,t);apeFace(560+shake,880-R*.05,.95+grow*.2,t,sc);
    // ameaça: tigre na moita
    if(t>=T3m){const k=back((t-T3m)/.35);c.save();c.translate(150,1120);c.scale(k,k);c.beginPath();for(let i=0;i<9;i++)c.arc(-90+i*25,20-Math.sin(i)*20,60,0,7);c.fillStyle='#1f6b35';c.fill();emo('🐯',10,-30+3*Math.sin(t*20),130);c.restore();
      pill(210,965,back((t-T3m-.15)/.3),'GRRR!',RED,'#fff',40,-.08);}
    if(t>=T3x){const k=back((t-T3x)/.3);arrow(560-R-20,620,560-R-150*k,620,Y,18);arrow(560+R+20,620,560+R+150*k,620,Y,18);burstText(560,500,k,'MAIOR!',-.05,'#fff',RED,80);}
  });
  if(t>=T3h&&t<T3x)pill(540,440,back((t-T3h)/.3),'ANCESTRAL PELUDO',Y,NV,48,-.03);
  if(t>=T3a&&t<T3x)pill(820,1220,back((t-T3a)/.3),'PELO ARREPIADO!',GRN,'#fff',38,.05);
  header(t);flash(t,T3,.5);}
// ---------- D: em você não ajuda… mas acontece com música ----------
function phones(x,y,r,s){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.beginPath();c.arc(0,0,r*1.12,PI*1.08,PI*1.92);c.lineWidth=46;c.strokeStyle=NV;c.stroke();c.lineWidth=30;c.strokeStyle='#ff3d7f';c.stroke();
  for(const sx of [-1,1]){c.beginPath();c.roundRect(sx*r*1.06-48,-20,96,150,40);fs(lin(0,-20,0,130,[[0,'#ff6b9a'],[1,'#d81f63']]),9,NV);c.beginPath();c.roundRect(sx*r*1.06-24,10,48,90,20);c.fillStyle='rgba(255,255,255,.35)';c.fill();}c.restore();}
function sceneD(t){const mus=t>=T4h;K.sunburst(540,700,mus?'#d0367a':'#3b4a6b',mus?'#e0458a':'#46577a',t*.25,22);dust(t,'255,255,255',30,.45);
  const front=-200+(t-T4m)*1500;const raise=x=>mus?sm((front-x)/220):.08;const bob=mus?10*Math.sin(t*9):0;
  cam(punch(t,T4h,.06)*punch(t,T4e,.05),0,0,()=>{
    face(540,660+bob,190,t,{meh:!mus,relax:mus&&t<T4e?1:0,shock:t>=T4e?.8:0,rot:mus?.08*Math.sin(t*4.5):0});
    phones(540,660+bob,190,mus?back((t-T4h)/.35):0);
    c.save();c.translate(540,1110);c.rotate(-.05);armBand(-700,700,230,raise,t);c.restore();
    if(mus)for(let i=0;i<7;i++){const p=((t-T4h)*.55+i/7)%1;const sx=i%2?1:-1;const x=540+sx*(260+p*250)+Math.sin(p*9+i)*40,y=720-p*420;c.globalAlpha=Math.min(1,(1-p)*2);text(i%3?'♪':'♫',x,y,90+(i%3)*20,i%2?Y:'#7be0a8',14);c.globalAlpha=1;}
  });
  if(!mus)pill(540,920,back((t-T4-.1)/.3),'NÃO SERVE PRA NADA 🤷',  '#c9d3ea',NV,44,-.03);
  else if(t<T4e)pill(540,920,back((t-T4m)/.3),'🎧 MÚSICA EMOCIONANTE',Y,NV,44,-.03);
  if(t>=T4e)burstText(800,960,back((t-T4e)/.3),'ARREPIOU!',.06,'#fff',RED,62);
  header(t);flash(t,T4,.45);}
// ---------- E: ganso / goosebumps ----------
function goose(x,y,s,t,plk){c.save();c.translate(x,y);c.scale(s,s);
  const body=plk>0?`rgb(${255},${mix(255,190,plk)|0},${mix(255,190,plk)|0})`:'#fff';
  for(const sx of [-1,1]){c.lineCap='round';c.beginPath();c.moveTo(sx*60,120);c.lineTo(sx*70,250);c.lineWidth=30;c.strokeStyle=NV;c.stroke();c.lineWidth=18;c.strokeStyle='#ff9a1f';c.stroke();c.beginPath();c.ellipse(sx*70+20,258,48,18,0,0,7);fs('#ff9a1f',7,NV);}
  // pescoço
  c.lineCap='round';c.beginPath();c.moveTo(140,-20);c.bezierCurveTo(230,-120,120,-200,190,-330);c.lineWidth=96;c.strokeStyle=NV;c.stroke();c.lineWidth=80;c.strokeStyle=body;c.stroke();
  c.save();c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=30;c.shadowOffsetY=14;c.beginPath();c.moveTo(-250,-30);c.quadraticCurveTo(-330,-90,-300,10);c.bezierCurveTo(-280,160,200,190,250,30);c.bezierCurveTo(260,-80,-120,-120,-250,-30);fs(body,9,NV);c.restore();
  // asa
  if(plk<.6){c.globalAlpha=1-plk/.6;c.beginPath();c.moveTo(-180,-10);c.bezierCurveTo(-60,-60,100,-20,110,30);c.bezierCurveTo(20,90,-140,70,-180,-10);fs('#e8eef8',7,NV);c.lineWidth=5;c.strokeStyle='rgba(13,22,54,.3)';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-120+i*60,30);c.lineTo(-60+i*60,10);c.stroke();}c.globalAlpha=1;}
  // bolinhas
  if(plk>0){for(let i=0;i<46;i++){const px=-260+((i*97)%500),py=-60+((i*53)%170);const inb=((px+20)/270)**2+((py-40)/115)**2<1;const neck=i<10;const X=neck?150+((i*31)%60)-10:px,Yy=neck?-60-i*25:py;if(!inb&&!neck)continue;
      c.beginPath();c.arc(X,Yy,7*plk,0,7);c.fillStyle='#ff9d9d';c.fill();c.lineWidth=3;c.strokeStyle='rgba(13,22,54,.4)';c.stroke();c.beginPath();c.arc(X-2,Yy-2,2.5*plk,0,7);c.fillStyle='#fff';c.fill();}}
  // cabeça
  c.save();c.translate(195,-370);c.beginPath();c.moveTo(60,-10);c.lineTo(170,10+6*Math.sin(t*8));c.lineTo(60,40);c.closePath();fs('#ff9a1f',8,NV);
  c.beginPath();c.arc(0,0,92,0,7);fs(body,9,NV);c.beginPath();c.ellipse(30,-15,26,32,0,0,7);fs('#fff',6,NV);c.beginPath();c.arc(36,-12,12,0,7);c.fillStyle=NV;c.fill();
  c.lineWidth=8;c.strokeStyle=NV;c.lineCap='round';c.beginPath();c.moveTo(0,-62);c.quadraticCurveTo(30,-82,62,-60);c.stroke();
  if(plk>0){c.beginPath();c.ellipse(-10,32,26,14,0,0,7);c.fillStyle=`rgba(255,80,110,${.6*plk})`;c.fill();}c.restore();
  c.restore();}
function sceneE(t){K.sunburst(540,900,'#1f8fbf','#27a3d6',t*.2,24);dust(t,'255,255,255',26,.4);
  const plk=sm((t-T5p)/.6);
  cam(punch(t,T5g,.05)*punch(t,T5p,.06),0,0,()=>{
    goose(500,960,1.05,t,plk);
    // penas a voar
    if(t>=T5p)for(let i=0;i<18;i++){const k=(t-T5p)*(1+(i%4)*.25);if(k>2.2)continue;const a=-PI/2+(i/18-.5)*3.6;const x=500+Math.cos(a)*(60+k*420)+((i*41)%120)-60,y=960+Math.sin(a)*(40+k*300)+k*k*120;
      c.save();c.globalAlpha=clamp(1.6-k*.8,0,1);c.translate(x,y);c.rotate(k*4+i);c.beginPath();c.ellipse(0,0,34,13,0,0,7);fs('#fff',4,NV);c.beginPath();c.moveTo(-34,0);c.lineTo(34,0);c.lineWidth=3;c.stroke();c.restore();}
    if(t>=T5b)burstText(820,1210,back((t-T5b)/.3),'BOLINHAS!',.06,'#fff',RED,58);
  });
  // letreiro
  if(t>=T5i){const k=back((t-T5i)/.35);c.save();c.translate(540,470);c.rotate(-.03+.015*Math.sin(t*3));c.scale(k,k);
    c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=26;c.shadowOffsetY=12;c.beginPath();c.roundRect(-450,-95,900,190,36);fs(lin(0,-95,0,95,[[0,'#fff6d6'],[1,'#ffe39a']]),9,NV);c.restore();
    fit('GOOSEBUMPS',0,-38,70,820,RED,14);
    if(t>=T5g){c.globalAlpha=clamp((t-T5g)/.2,0,1);c.font='900 62px M';const w=c.measureText('= PELE DE GANSO').width;text('= PELE DE GANSO',-35,42,62,'#fff',14);emo('🪿',-35+w/2+50,40,64);c.globalAlpha=1;}
    c.restore();}
  if(t>=T5d&&t<T5b)pill(800,1225,back((t-T5p)/.3),'DEPENADO 😳',Y,NV,40,.05);
  header(t);flash(t,T5,.45);}
// ---------- F: botões finais ----------
function btn(x,y,s,em,lab,col,t,hot){if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=30;c.shadowOffsetY=14;c.beginPath();c.roundRect(-380,-90,760,180,90);fs(col,9,NV);c.restore();
  c.beginPath();c.roundRect(-360,-80,720,70,40);c.fillStyle='rgba(255,255,255,.22)';c.fill();emo(em,-250,4,110);text(lab,70,8,92,'#fff',18);
  if(hot){c.lineWidth=10;c.strokeStyle=`rgba(255,255,255,${.5+.5*Math.sin(t*12)})`;c.beginPath();c.roundRect(-396,-106,792,212,106);c.stroke();}c.restore();}
function sceneF(t){K.sunburst(540,880,'#7a2fd0','#8b3ee0',t*.22,22);dust(t,'255,255,255',30,.5);
  const hot=Math.floor((t-T6)*2.5)%3;
  cam(punch(t,T6,.05),0,0,()=>{
    pill(540,450,back((t-T6)/.3),'QUAL TE ARREPIA MAIS?',Y,NV,48,-.03);
    const L=[['🎵','MÚSICA','#ff3d7f'],['🥶','FRIO',BLUE],['😱','MEDO','#ff8a1f']];
    L.forEach(([e,l,col],i)=>{const pu=i===hot?1.06:1;btn(540,640+i*215,back((t-T6-.15-i*.15)/.3)*pu,e,l,col,t,i===hot);});
    if(t>=T6c){emo('👇',540,1260+12*Math.sin(t*12),110);}
  });
  header(t);flash(t,T6,.45);}
function frame(t){if(t<T2)return sceneA(t);if(t<T3)return sceneB(t);if(t<T4)return sceneC(t);if(t<T5)return sceneD(t);if(t<T6)return sceneE(t);sceneF(t);}
return {frame};};
