// Hit0Ms "aprox" #12 (CHALLENGE #56) — COLHER → GELADO COM CASCA DE CHOCOLATE ("magic shell") em 3D realista (three.js). Base: v07 (crème
// brûlée: colher de inox, cacos em anéis à volta do toque, lascas, tremor) + v11 (fundo bokeh, mesa).
// Uma taça de sobremesa com pé, cheia de gelado em cúpula coberta por uma casca de chocolate dura e brilhante (clearcoat). A colher desce
// na vertical. No frame do toque (0ms) aparece a palavra secreta impressa na casca. Depois: k=1-2 fissuras finas, k>=3 a casca ESTALA em
// placas (os cacos do centro afundam e inclinam para dentro do gelado, que aparece cremoso nas rachas), lascas de chocolate saltam.
// Casca em cúpula: cada placa é um polígono em xz triangulado com pontos de Steiner e projetado na calote esférica (normais analíticas).
// Toque exato: a colher desce na vertical → y do toque = max sobre os vértices da colher de (topo da casca sob o vértice − y do vértice).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// ice = cor do gelado, sh = casca, bowl = cor da taça, S = escala
const _A=[
  {word:'CRACK', ice:'vanilla',   sh:'dark',    bowl:0xf6f3ee,bowlR:0.12,S:1.0},
  {word:'SHELL', ice:'strawberry',sh:'milk',    bowl:0x18181c,bowlR:0.16,S:1.0},
  {word:'FROZEN',ice:'mint',      sh:'white',   bowl:0xf2a9bf,bowlR:0.18,S:1.0},
  {word:'MAGIC', ice:'pistachio', sh:'caramel', bowl:0x23395e,bowlR:0.15,S:1.12}];const MAP=[1, 3];const attempts=MAP.map((m,i)=>({..._A[m],word:'PERFECT'}));
const D=1.15;   // distância que a colher desce até tocar
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.85;
const rnd=(()=>{let s=56;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// fundo: gelataria desfocada (bokeh frio/quente)
{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,960);gr.addColorStop(0,'#141018');gr.addColorStop(.45,'#2c2230');gr.addColorStop(1,'#0b080c');g.fillStyle=gr;g.fillRect(0,0,540,960);
  {const rg=g.createRadialGradient(140,260,0,140,260,330);rg.addColorStop(0,'rgba(255,214,170,0.22)');rg.addColorStop(1,'rgba(255,214,170,0)');g.fillStyle=rg;g.fillRect(0,0,540,960);}
  const cols=['255,190,150','255,150,190','170,230,255','255,230,180'];
  for(let i=0;i<50;i++){const x=rnd()*540,y=110+rnd()*450,r=10+rnd()*36,col=cols[Math.floor(rnd()*cols.length)];const a=0.05+rnd()*0.18;
    const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(.75,`rgba(${col},${a*0.7})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();}
  scene.background=tex(cv);}
const CAMY=6.6,CAMZ=13.6,LOOKY=1.05;const cam=new THREE.PerspectiveCamera((W>H?26*0.84:26),W/H,0.1,100);cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);
const key=new THREE.DirectionalLight(0xfff1de,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xcfe0ff,1.6);rim.position.set(5,4,-5);scene.add(rim);
const glint=new THREE.PointLight(0xffe6c0,40,14,2);glint.position.set(-1.8,3.8,4.0);scene.add(glint);
const fill=new THREE.DirectionalLight(0xffd9b5,0.6);fill.position.set(3,1,7);scene.add(fill);
// ---------- mesa de madeira clara ----------
function woodTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#7a5434';g.fillRect(0,0,1024,512);
  for(let i=0;i<170;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?'#3e2512':'#a87a4c';g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t;}
const table=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:woodTex(),color:0x6a5444,roughness:0.5,clearcoat:0.4,clearcoatRoughness:0.3}));table.rotation.x=-PI/2;table.receiveShadow=true;scene.add(table);
// ---------- colher de inox (igual à do v07) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.07,roughnessMap:brushed,envMapIntensity:3.6,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const BA=0.47,BC=0.17,BB=0.33,SPS=1.15;
const spoon=new THREE.Group();scene.add(spoon);spoon.rotation.y=0.5;spoon.scale.setScalar(SPS);
{const bg=new THREE.SphereGeometry(1,96,40,0,2*PI,PI/2,PI/2);
  const p=bg.attributes.position;for(let q=0;q<p.count;q++){let x=p.getX(q),y=p.getY(q),z=p.getZ(q);const wz=1-0.16*x;p.setXYZ(q,x*BA,y*BC+BC,z*BB*wz);}bg.computeVertexNormals();
  const bowl=new THREE.Mesh(bg,steel);bowl.castShadow=true;spoon.add(bowl);
  const pts=[];for(let i=0;i<=128;i++){const t=i/128*2*PI;const x=Math.cos(t);pts.push(new THREE.Vector3(x*BA,BC,Math.sin(t)*BB*(1-0.16*x)));}
  const lip=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),160,0.013,10,true),steel);lip.castShadow=true;spoon.add(lip);
  const s=new THREE.Shape();const N=40,X0=0,X1=1.85;const wd=t=>t<0.14?0.05-0.018*(t/0.14):0.032+0.11*Math.pow((t-0.14)/0.86,1.6);
  for(let i=0;i<=N;i++){const t=i/N,x=X0+(X1-X0)*t;i?s.lineTo(x,wd(t)):s.moveTo(x,wd(t));}
  s.absarc(X1,0,wd(1),PI/2,-PI/2,true);for(let i=N;i>=0;i--){const t=i/N;s.lineTo(X0+(X1-X0)*t,-wd(t));}
  const hg=new THREE.ExtrudeGeometry(s,{depth:0.028,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:3,curveSegments:24});hg.rotateX(-PI/2);
  const handle=new THREE.Mesh(hg,steel);handle.castShadow=true;const hgp=new THREE.Group();hgp.position.set(BA-0.05,BC-0.02,0);hgp.rotation.z=0.34;hgp.add(handle);spoon.add(hgp);}
// ---------- taça de sobremesa com pé ----------
const RIN=1.05,RO=1.14,YB=0.95,HD=0.6,CT=0.04;   // raio interior do bordo, raio exterior, cota do bordo, altura da cúpula, espessura da casca
const RS=(RIN*RIN+HD*HD)/(2*HD),CY=YB+HD-RS;     // esfera da cúpula
const hD=r=>CY+Math.sqrt(Math.max(0,RS*RS-Math.min(r,RIN)*Math.min(r,RIN)));   // superfície do gelado (r local)
const dessert=new THREE.Group();scene.add(dessert);
const bowlM=new THREE.MeshPhysicalMaterial({color:0xf6f3ee,roughness:0.12,clearcoat:1,clearcoatRoughness:0.06,specularIntensity:0.8});
{const pr=[];
  pr.push(new THREE.Vector2(0.001,0.52),new THREE.Vector2(0.3,0.53),new THREE.Vector2(0.62,0.62),new THREE.Vector2(0.86,0.76),new THREE.Vector2(RIN-0.01,YB-0.08),new THREE.Vector2(RIN,YB-0.03));
  const rc=(RO-RIN)/2;for(let i=0;i<=10;i++){const a=PI-PI*i/10;pr.push(new THREE.Vector2(RIN+rc+rc*Math.cos(a),YB-0.03+rc*Math.sin(a)*1.1));}
  pr.push(new THREE.Vector2(RO-0.002,YB-0.08),new THREE.Vector2(1.06,0.74),new THREE.Vector2(0.86,0.55),new THREE.Vector2(0.55,0.42),new THREE.Vector2(0.28,0.36),new THREE.Vector2(0.17,0.31),
    new THREE.Vector2(0.13,0.24),new THREE.Vector2(0.12,0.13),new THREE.Vector2(0.16,0.08),new THREE.Vector2(0.48,0.045),new THREE.Vector2(0.58,0.03),new THREE.Vector2(0.6,0.012),new THREE.Vector2(0.57,0),new THREE.Vector2(0.001,0));
  pr.reverse();const g=new THREE.LatheGeometry(pr,200);g.computeVertexNormals();const m=new THREE.Mesh(g,bowlM);m.castShadow=true;m.receiveShadow=true;dessert.add(m);}
// ---------- gelado ----------
const ICE={vanilla:{base:'#f6d98a',dk:'#e2bb5e',bit:'#3a2210',nb:900,bs:1.2},strawberry:{base:'#f2648f',dk:'#d84474',bit:'#b8183e',nb:260,bs:6},
  mint:{base:'#55d6a0',dk:'#34b882',bit:'#2a1408',nb:220,bs:7},pistachio:{base:'#8fbb3c',dk:'#6a9a22',bit:'#5a7a20',nb:300,bs:4}};
function iceCanvas(P,seed){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  g.fillStyle=P.base;g.fillRect(0,0,1024,512);
  for(let i=0;i<220;i++){const x=r()*1024,y=r()*512,rr=10+r()*60;const gr=g.createRadialGradient(x,y,0,x,y,rr);const col=r()<.6?P.dk:'#ffffff';gr.addColorStop(0,col);gr.addColorStop(1,col+'00');g.globalAlpha=0.1+r()*0.2;g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  for(let i=0;i<P.nb;i++){g.globalAlpha=0.6+r()*0.4;g.fillStyle=P.bit;g.beginPath();const x=r()*1024,y=r()*512,rr=P.bs*(0.4+r());g.ellipse(x,y,rr,rr*(0.5+r()*0.5),r()*PI,0,PI*2);g.fill();}
  g.globalAlpha=1;return tex(cv);}
let iceBump;{const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,1024,512);
  for(let i=0;i<900;i++){const x=rnd()*1024,y=rnd()*512,rr=4+rnd()*26;const gr=g.createRadialGradient(x,y,0,x,y,rr);const v=rnd()<.5?175:85;gr.addColorStop(0,`rgba(${v},${v},${v},0.6)`);gr.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  iceBump=tex(cv,false);}
const iceM=new THREE.MeshPhysicalMaterial({roughness:0.5,sheen:0.25,sheenColor:new THREE.Color(0xffffff),sheenRoughness:0.5,clearcoat:0.25,clearcoatRoughness:0.35,bumpMap:iceBump,bumpScale:2.5});
{const th=Math.asin(RIN/RS);const g=new THREE.SphereGeometry(RS-0.004,160,80,0,2*PI,0,th);g.translate(0,CY,0);const m=new THREE.Mesh(g,iceM);m.receiveShadow=true;dessert.add(m);}
// ---------- casca de chocolate ----------
const SHP={dark:   {base:'#3b1e0f',dk:'#1c0c04',lt:'#6a3a1e',ink:'#f4ddb0',inkSh:'rgba(255,220,150,0.5)',crk:'#0d0502',crkL:'rgba(255,235,200,0.35)'},
           milk:   {base:'#4e2611',dk:'#2e1407',lt:'#74401e',ink:'#fff2da',inkSh:'rgba(255,230,190,0.55)',crk:'#1a0904',crkL:'rgba(255,225,190,0.35)'},
           white:  {base:'#e8d8b4',dk:'#cbb388',lt:'#f8efdc',ink:'#5a2a10',inkSh:'rgba(90,40,10,0.35)',crk:'#7a5a36',crkL:'rgba(255,255,255,0.6)'},
           caramel:{base:'#9a5214',dk:'#5e2c06',lt:'#c47a2a',ink:'#2e1002',inkSh:'rgba(255,220,150,0.5)',crk:'#3a1a02',crkL:'rgba(255,230,170,0.45)'}};
const TS=1024,PX=-0.06,PZ=-0.12;   // ponto do toque (local xz)
const cu=x=>(x+RIN)/(2*RIN)*TS,cv_=z=>(z+RIN)/(2*RIN)*TS;   // local → píxel do canvas (topo do canvas = fundo da cena)
function shellCanvas(P,word,stage,seed){const cv=document.createElement('canvas');cv.width=cv.height=TS;const g=cv.getContext('2d');
  let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  g.fillStyle=P.base;g.fillRect(0,0,TS,TS);
  const blob=(x,y,rr,col,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,col);gr.addColorStop(1,col+'00');g.globalAlpha=a;g.fillStyle=gr;g.beginPath();g.arc(x,y,rr,0,PI*2);g.fill();};
  for(let i=0;i<60;i++)blob(r()*TS,r()*TS,60+r()*160,P.lt,0.12+r()*0.18);
  for(let i=0;i<50;i++)blob(r()*TS,r()*TS,50+r()*140,P.dk,0.12+r()*0.2);
  // escorrido: anéis concêntricos suaves (a casca a escorrer do topo para o bordo)
  for(let i=0;i<0;i++){const rr=TS*(0.05+i*0.018)+r()*8;g.globalAlpha=0.04+r()*0.05;g.strokeStyle=r()<.5?P.lt:P.dk;g.lineWidth=3+r()*8;g.beginPath();
    for(let q=0;q<=90;q++){const a=q/90*2*PI;const w=rr*(1+0.03*Math.sin(a*5+i)+0.02*Math.sin(a*11+i*3));const x=cu(0)+Math.cos(a)*w,y=cv_(0)+Math.sin(a)*w;q?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  {g.globalAlpha=1;const gr=g.createRadialGradient(TS/2,TS/2,TS*0.38,TS/2,TS/2,TS*0.5);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,P.dk+'aa');g.fillStyle=gr;g.fillRect(0,0,TS,TS);}
  for(let i=0;i<2500;i++){g.globalAlpha=0.05+r()*0.12;g.fillStyle=r()<.5?P.dk:P.lt;g.fillRect(r()*TS,r()*TS,1+r()*2,1+r()*2);}
  g.globalAlpha=1;
  if(word){// impresso na casca (lado da frente, à vista)
    const x0=cu(0.0),y0=cv_(0.5);let fpx=210;g.font=`400 ${fpx}px Anton`;const mw=TS*0.6,w0=g.measureText(word).width;if(w0>mw)fpx*=mw/w0;
    g.save();g.translate(x0,y0);g.textAlign='center';g.textBaseline='middle';g.font=`400 ${fpx}px Anton`;
    g.shadowColor=P.inkSh;g.shadowBlur=10;g.fillStyle=P.ink;g.globalAlpha=0.95;g.fillText(word,0,0);
    g.shadowBlur=0;g.font=`700 ${fpx*0.2}px Mono`;g.fillText('★ 0 ms ★',0,-fpx*0.64);g.restore();
    g.save();g.globalCompositeOperation='source-atop';for(let i=0;i<300;i++){g.fillStyle=P.base;g.globalAlpha=0.15+r()*0.3;g.beginPath();g.arc(x0+(r()-.5)*TS*0.6,y0+(r()-.5)*TS*0.3,0.6+r()*r()*3,0,PI*2);g.fill();}g.restore();}
  if(stage>0){// fissuras finas a partir do toque
    let s2=999;const r2=()=>{s2=(s2*16807)%2147483647;return s2/2147483647;};
    const walk=(x,z,dir,len,w,dep)=>{const ps=[[cu(x),cv_(z)]];let L=0;while(L<len){const st=0.03+r2()*0.03;dir+=(r2()-.5)*0.7;x+=Math.cos(dir)*st;z+=Math.sin(dir)*st;L+=st;if(Math.hypot(x,z)>RIN)break;ps.push([cu(x),cv_(z)]);
        if(dep<2&&r2()<0.12)walk(x,z,dir+(r2()<.5?1:-1)*(0.5+r2()*0.6),(len-L)*0.5,w*0.7,dep+1);}
      g.lineCap='round';g.lineJoin='round';g.strokeStyle=P.crkL;g.lineWidth=w+2.5;g.globalAlpha=1;g.beginPath();ps.forEach(([a,b],q)=>q?g.lineTo(a+1.5,b+1.5):g.moveTo(a+1.5,b+1.5));g.stroke();
      g.strokeStyle=P.crk;g.lineWidth=w;g.globalAlpha=0.9;g.beginPath();ps.forEach(([a,b],q)=>q?g.lineTo(a,b):g.moveTo(a,b));g.stroke();g.globalAlpha=1;};
    for(let k=0;k<16;k++)walk(PX,PZ,k/16*2*PI+r2()*0.3,(0.3+r2()*0.6)*(stage>1?1.5:0.8),3.2,0);}
  return tex(cv);}
const shellM=new THREE.MeshPhysicalMaterial({roughness:0.22,clearcoat:1,clearcoatRoughness:0.04,specularIntensity:0.6,envMapIntensity:0.35});
let bumpT;{const cv=document.createElement('canvas');cv.width=cv.height=TS;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,TS,TS);
  for(let i=0;i<30;i++){const rr=TS*(0.05+i*0.016)+rnd()*10;g.strokeStyle=rnd()<.5?'rgba(140,140,140,0.25)':'rgba(115,115,115,0.25)';g.lineWidth=4+rnd()*10;g.filter='blur(4px)';g.beginPath();
    for(let q=0;q<=90;q++){const a=q/90*2*PI;const w=rr*(1+0.03*Math.sin(a*5+i)+0.02*Math.sin(a*11+i*3));const x=TS/2+Math.cos(a)*w,y=TS/2+Math.sin(a)*w;q?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  g.filter='none';bumpT=tex(cv,false);}
shellM.bumpMap=bumpT;shellM.bumpScale=0.35;
// placa de casca: grelha (s,t) → xz → topo/fundo na calote (normais analíticas) + paredes laterais. uv = projeção de cima (igual ao canvas).
function plate(fn,ns,nt){const G=[];for(let i=0;i<=ns;i++){const row=[];for(let k=0;k<=nt;k++)row.push(fn(i/ns,k/nt));G.push(row);}
  const P=[],Nn=[],U=[];const nrm=(x,z)=>{const y=hD(Math.hypot(x,z))-CY;const l=Math.hypot(x,y,z);return [x/l,y/l,z/l];};
  const vtx=(x,y,z,n)=>{P.push(x,y,z);Nn.push(...n);U.push((x+RIN)/(2*RIN),1-(z+RIN)/(2*RIN));};
  const tri=(a,b,c_,want)=>{// a,b,c_ = [x,y,z,n]; troca a ordem se a normal geométrica não concordar com want
    const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c_[0]-a[0],vy=c_[1]-a[1],vz=c_[2]-a[2];const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
    if(Math.hypot(nx,ny,nz)<1e-12)return;if(nx*want[0]+ny*want[1]+nz*want[2]<0){const t=b;b=c_;c_=t;}for(const v of [a,b,c_])vtx(v[0],v[1],v[2],v[3]);};
  const top=([x,z])=>[x,hD(Math.hypot(x,z))+CT,z,nrm(x,z)],bot=([x,z])=>{const n=nrm(x,z);return [x,hD(Math.hypot(x,z))+0.003,z,[-n[0],-n[1],-n[2]]];};
  for(let i=0;i<ns;i++)for(let k=0;k<nt;k++){const a=G[i][k],b=G[i+1][k],d=G[i+1][k+1],e=G[i][k+1];const n=nrm((a[0]+d[0])/2,(a[1]+d[1])/2),m=n.map(v=>-v);
    tri(top(a),top(b),top(d),n);tri(top(a),top(d),top(e),n);tri(bot(a),bot(b),bot(d),m);tri(bot(a),bot(d),bot(e),m);}
  let cx=0,cz=0,cn=0;for(const row of G)for(const [x,z] of row){cx+=x;cz+=z;cn++;}cx/=cn;cz/=cn;
  const loop=[];for(let i=0;i<=ns;i++)loop.push(G[i][0]);for(let k=1;k<=nt;k++)loop.push(G[ns][k]);for(let i=ns-1;i>=0;i--)loop.push(G[i][nt]);for(let k=nt-1;k>0;k--)loop.push(G[0][k]);
  for(let i=0;i<loop.length;i++){const a=loop[i],b=loop[(i+1)%loop.length];if(Math.hypot(b[0]-a[0],b[1]-a[1])<1e-6)continue;let ox=b[1]-a[1],oz=-(b[0]-a[0]);const mx=(a[0]+b[0])/2-cx,mz=(a[1]+b[1])/2-cz;if(ox*mx+oz*mz<0){ox=-ox;oz=-oz;}const l=Math.hypot(ox,oz)||1;const n=[ox/l,0,oz/l];
    const ta=top(a),tb=top(b),ba=bot(a),bb=bot(b);ta[3]=tb[3]=ba[3]=bb[3]=n;tri(ta,tb,bb,n);tri(ta,bb,ba,n);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
  return {g,cx,cz};}
const wholeShell=new THREE.Mesh(plate((s,t)=>{const a=s*2*PI,r=t*(RIN+0.012);return [Math.cos(a)*r,Math.sin(a)*r];},260,44).g,shellM);wholeShell.castShadow=wholeShell.receiveShadow=true;dessert.add(wholeShell);
// cacos: anéis à volta do ponto do toque, recortados pelo bordo, linhas radiais serrilhadas; folga fixa entre placas (rachas)
const cells=[];
{const Rc=RIN+0.012;const dmax=a=>{const dx=Math.cos(a),dz=Math.sin(a);const b=PX*dx+PZ*dz,cc=PX*PX+PZ*PZ-Rc*Rc;return -b+Math.sqrt(b*b-cc);};
  const jit=(sd,t)=>0.06*Math.sin(t*7.3+sd*3.1)+0.035*Math.sin(t*15.7+sd*1.7)+0.02*Math.sin(t*31+sd);
  const ringF=[0,0.3,0.6,1];const ringJ=(i,a)=>i===0||i===3?ringF[i]:ringF[i]+0.035*Math.sin(a*5+i*2)+0.02*Math.sin(a*13+i);
  const sets=[5,8,9].map((n,i)=>{const o=rnd()*2;return Array.from({length:n},(_,j)=>j/n*2*PI+o+(rnd()-.5)*0.35);});
  for(let ri=0;ri<3;ri++){const L=sets[ri],n=L.length,sd=ri*10;
    const radial=(j,f)=>L[j]+0.25*jit(sd+j,f*3);
    for(let j=0;j<n;j++){const j2=(j+1)%n;let a0=L[j],a1=L[j2];if(a1<a0)a1+=2*PI;const off2=a1-L[j2];
      const fi=ringF[ri],fo=ringF[ri+1];
      const raw=(s,t)=>{const f0=fi+(fo-fi)*t;const a=radial(j,f0)+(radial(j2,f0)+off2-radial(j,f0))*s;const f=ringJ(ri,a)+(ringJ(ri+1,a)-ringJ(ri,a))*t;const d=f*dmax(a);return [PX+d*Math.cos(a),PZ+d*Math.sin(a)];};
      let cx=0,cz=0;for(let q=0;q<25;q++){const [x,z]=raw((q%5+0.5)/5,(Math.floor(q/5)+0.5)/5);cx+=x;cz+=z;}cx/=25;cz/=25;
      const GAP=ri===0?0.02:0.013;const fn=(s,t)=>{const [x,z]=raw(s,t);const dx=x-cx,dz=z-cz,l=Math.hypot(dx,dz)||1;const k=Math.max(0,1-GAP/l);return [cx+dx*k,cz+dz*k];};
      const ns=Math.max(6,Math.round((a1-a0)*fo*1.1/0.025)),nt=Math.max(4,Math.round((fo-fi)*1.1/0.025));
      const {g}=plate(fn,ns,nt);const cy=hD(Math.hypot(cx,cz))+CT/2;g.translate(-cx,-cy,-cz);const m=new THREE.Mesh(g,shellM);m.castShadow=m.receiveShadow=true;dessert.add(m);
      const ang=Math.atan2(cz-PZ,cx-PX);const dir=new THREE.Vector3(Math.cos(ang),0,Math.sin(ang));const axis=new THREE.Vector3(0,1,0).cross(dir).normalize();
      {const q0=new THREE.Quaternion().setFromAxisAngle(axis,0.3);const v=dir.clone().negate().applyQuaternion(q0);if(v.y>0)axis.negate();}   // inclina: lado de dentro para baixo
      cells.push({m,ring:ri,cx,cy,cz,axis,rr:rnd(),pop:ri===1&&(j===1||j===5),pv:0.9+rnd()*0.8,pd:new THREE.Vector3((rnd()-.5)*0.7,0,(rnd()-.5)*0.5+0.2),spin:new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize()});}}}
// lascas de chocolate a saltar
const chipM=new THREE.MeshPhysicalMaterial({color:0x3b1e0f,roughness:0.2,clearcoat:1,clearcoatRoughness:0.05});
const chips=[];for(let i=0;i<30;i++){const sh=new THREE.Shape();const n=3+Math.floor(rnd()*3),sz=0.03+rnd()*0.06;for(let q=0;q<n;q++){const a=q/n*2*PI+(rnd()-.5)*0.7,rr=sz*(0.5+rnd()*0.7);q?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}
  const g=new THREE.ExtrudeGeometry(sh,{depth:0.02,bevelEnabled:false});g.translate(0,0,-0.01);const m=new THREE.Mesh(g,chipM);m.castShadow=true;scene.add(m);
  const a=rnd()*2*PI,sp=0.5+rnd()*1.5;chips.push({m,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp*0.8+0.3,vy:1.2+rnd()*2.4,rx:rnd()*24-12,ry:rnd()*24-12,td:rnd()*1.5,fr:rnd()*PI});}
// ---------- níveis ----------
let cur=-1,A=attempts[0],T0=null,T1=null,TC1=null,TC2=null,TI=null,YC=0;
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  for(const t of [T0,T1,TC1,TC2,TI])if(t)t.dispose();const P=SHP[A.sh];const sd=1000+i*777;
  T0=shellCanvas(P,null,0,sd);T1=shellCanvas(P,A.word,0,sd);TC1=shellCanvas(P,null,1,sd);TC2=shellCanvas(P,null,2,sd);TI=iceCanvas(ICE[A.ice],sd+5);
  iceM.map=TI;iceM.sheenColor.set(ICE[A.ice].base);iceM.needsUpdate=true;bowlM.color.set(A.bowl);bowlM.roughness=A.bowlR;chipM.color.set(P.base);
  dessert.scale.setScalar(A.S);dessert.position.set(0,0,0);dessert.updateMatrixWorld(true);
  // calibrar o toque: a colher desce na vertical sobre (PX,PZ)*S → y do toque = max(topo da casca sob cada vértice − y do vértice)
  spoon.position.set(PX*A.S,0,PZ*A.S);spoon.updateMatrixWorld(true);let best=-1e9,bp=null;const v=new THREE.Vector3();
  spoon.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);const r=Math.hypot(v.x,v.z)/A.S;
    const need=r<RIN+0.012?A.S*(hD(r)+CT)-v.y:A.S*(YB+0.02)-v.y;if(need>best){best=need;bp=[v.x/A.S,v.z/A.S];}}});
  YC=best;console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(4),contactXZ:bp.map(x=>+x.toFixed(3)),gapPrevFrame:+(D/40).toFixed(4)}));}
function placeCells(kf){const e3=K.ease(Math.min(1,Math.max(0,(kf-2)/6)));const e1=Math.min(1,kf/2);
  for(const cl of cells){const m=cl.m;let drop=0,tilt=0;
    if(cl.ring===0){drop=0.02*e1+0.17*e3*(0.8+0.4*cl.rr);tilt=0.07*e1+0.7*e3*(0.7+0.5*cl.rr);}
    else if(cl.ring===1){drop=0.006*e1+0.035*e3*(0.6+0.8*cl.rr);tilt=0.025*e1+0.18*e3*(0.6+0.8*cl.rr);}
    else{drop=0.004*e3*cl.rr;tilt=0.04*e3*cl.rr;}
    m.position.set(cl.cx,cl.cy-drop,cl.cz);m.quaternion.setFromAxisAngle(cl.axis,tilt);
    if(cl.pop&&kf>2){const t=(kf-2)/30;const h=Math.max(0,cl.pv*t-4.5*t*t);m.position.y+=h;const land=Math.min(t,cl.pv/4.5);m.position.x+=cl.pd.x*land;m.position.z+=cl.pd.z*land;
      if(h>0)m.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(cl.spin,t*9));else m.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(cl.spin,0.35));}}}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=T*0.3;
  let mode='whole',sy=0,kf=0;
  if(st.phase==='approach'||st.phase==='contact'){sy=YC+D*(1-st.u);}
  else if(st.phase==='next'){sy=YC+D;}
  else if(st.phase==='after'){kf=st.k;mode='crack';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(24-1)*(1-p/0.5);mode='crack';}else{sy=YC+D*K.inout((p-0.5)/0.5);}}
  if(mode==='crack'){const sink=0.14*A.S;
    if(kf<=2)sy=YC-0.012*kf;else if(kf<9)sy=YC-0.024-(sink-0.024)*K.ease((kf-2)/7);else sy=YC-sink+0.02*K.inout(Math.min(1,(kf-9)/16));}
  spoon.position.set(PX*A.S,sy,PZ*A.S);
  wholeShell.visible=mode==='whole';for(const cl of cells)cl.m.visible=mode==='crack';
  shellM.map=st.phase==='contact'?T1:mode==='whole'?T0:kf<2?TC1:TC2;shellM.needsUpdate=true;
  if(mode==='crack')placeCells(kf);
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;dessert.scale.setScalar(A.S*sc);
  // lascas (balística; assentam na casca, no bordo ou na mesa)
  const G=-9,p0=[PX*A.S,(hD(Math.hypot(PX,PZ))+CT)*A.S+0.02,PZ*A.S];
  for(const ch of chips){const tt=(kf-1.5-ch.td)/30;if(mode!=='crack'||tt<=0){ch.m.visible=false;continue;}ch.m.visible=true;
    const tx=t=>[p0[0]+ch.vx*t,p0[2]+ch.vz*t];
    let tl=(ch.vy+Math.sqrt(ch.vy*ch.vy-2*G*(p0[1]-0.0)))/(-G);let [lx,lz]=tx(tl);let rr=Math.hypot(lx,lz)/A.S;let fy=0.01;
    if(rr<RIN){fy=(hD(rr)+CT)*A.S+0.006;}else if(rr<RO+0.02){fy=(YB+0.02)*A.S+0.006;}
    tl=(ch.vy+Math.sqrt(ch.vy*ch.vy-2*G*(p0[1]-fy)))/(-G);const t2=Math.min(tt,tl);const [x,z]=tx(t2);
    ch.m.position.set(x,Math.max(fy,p0[1]+ch.vy*t2+0.5*G*t2*t2),z);
    if(tt<tl)ch.m.rotation.set(ch.rx*tt,ch.ry*tt,0);else ch.m.rotation.set(-PI/2,0,ch.fr);}
  const shk=mode==='crack'&&kf<6?(6-kf)/6*0.022:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,0);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,220,${0.16*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 10 · THE BOSS',tension:true,h2:'BEFORE THE SHELL CRACKS 🍫',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
