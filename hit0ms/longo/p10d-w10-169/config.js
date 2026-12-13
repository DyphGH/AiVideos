// Hit0Ms "aprox" #08 — GARFO → GEMA de ovo estrelado em 3D realista (three.js). Primo do v05 (colher → ovo, o maior êxito).
// Um ovo estrelado (clara brilhante com bordo rendado e tostado, gema em cúpula, brilhante) numa tábua de ardósia escura.
// Um garfo de inox (dentes para baixo, inclinado, cabo para cima/direita) desce devagar na vertical.
// No frame em que o primeiro dente toca na gema (0ms) aparece a palavra secreta carimbada na gema e a membrana faz covinha
// por baixo dos dentes. Depois: k=1 os dentes afundam a membrana (covinhas fundas), k>=2 a membrana rebenta: a cúpula desaba
// (rugas), a gema líquida espalha-se por cima da clara numa poça brilhante que escorre para a frente, o garfo entra até à clara.
// Rewind volta tudo atrás e o ovo seguinte cresce.
// Toque exato: contacto em 3D analítico — para cada vértice do garfo, folga = y do vértice − altura da cúpula da gema nesse (x,z);
// YC = posição do garfo em que a folga mínima é 0 (os dentes ficam exatamente na superfície; nunca entram antes).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// WR = raio da clara; YR = raio da gema; yh = altura da cúpula (× YR); yolk = paleta da gema; crisp = bordo tostado; slate = tom da ardósia
const _A=[
  {word:'RUNNY', WR:1.22,YR:0.47,yh:0.60,yolk:['#ffa818','#ff8400','#d85400'],pool:0xf07000,crisp:0.8,slate:0xffffff,seed:3},
  {word:'GOLDEN',WR:1.26,YR:0.47,yh:0.58,yolk:['#ffc830','#ffa808','#e87c00'],pool:0xf89a00,crisp:1.0,slate:0xdfe6ff,seed:7},
  {word:'DIPPY', WR:1.2, YR:0.52,yh:0.62,yolk:['#ff9418','#ff6a00','#c84400'],pool:0xe05800,crisp:0.9,slate:0xffe8d6,seed:11},
  {word:'OOZY',  WR:1.3, YR:0.5,yh:0.60,yolk:['#ffa020','#ff7c00','#d45000'],pool:0xec6600,crisp:1.25,slate:0xe2f0e4,seed:19}];const MAP=[1, 3];const attempts=MAP.map((m,i)=>({..._A[m],word:'PERFECT'}));
const D=1.1;   // distância (vertical) que o garfo desce até tocar
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
{const cv=document.createElement('canvas');cv.width=8;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#0d0e10');gr.addColorStop(.5,'#1d1f22');gr.addColorStop(1,'#060708');g.fillStyle=gr;g.fillRect(0,0,8,512);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;scene.background=t;}
const CAMY=5.9,CAMZ=8.2,LOOKY=0.05,LOOKZ=0.2;const cam=new THREE.PerspectiveCamera((W>H?30*0.84:30),W/H,0.1,100);
const key=new THREE.DirectionalLight(0xfff1de,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,1.5);rim.position.set(5,4,-5);scene.add(rim);
const glint=new THREE.PointLight(0xffe6c0,40,14,2);glint.position.set(1.8,3.6,-3.5);scene.add(glint);
const fill=new THREE.DirectionalLight(0xffd9b5,0.6);fill.position.set(3,1,7);scene.add(fill);
const rnd=(()=>{let s=23;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// ---------- tábua de ardósia (enche o fundo) ----------
let slateT,slateB;{const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#2a2c2f';g.fillRect(0,0,1024,1024);
  const cb=document.createElement('canvas');cb.width=cb.height=1024;const gb=cb.getContext('2d');gb.fillStyle='#808080';gb.fillRect(0,0,1024,1024);
  for(let i=0;i<260;i++){const y=rnd()*1024,x=rnd()*1024,l=80+rnd()*500;const v=rnd()<.5;g.strokeStyle=v?'rgba(255,255,255,0.035)':'rgba(0,0,0,0.12)';g.lineWidth=1+rnd()*6;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y+(rnd()-.5)*30);g.stroke();
    gb.strokeStyle=v?'rgba(200,200,200,0.25)':'rgba(40,40,40,0.25)';gb.lineWidth=1+rnd()*4;gb.beginPath();gb.moveTo(x,y);gb.lineTo(x+l,y+(rnd()-.5)*30);gb.stroke();}
  for(let i=0;i<20000;i++){const v=rnd();g.fillStyle=`rgba(${v<.5?0:255},${v<.5?0:255},${v<.5?0:255},${0.03+rnd()*0.05})`;g.fillRect(rnd()*1024,rnd()*1024,1+rnd()*2,1+rnd()*2);}
  slateT=tex(cv);slateB=tex(cb,false);for(const t of [slateT,slateB]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2.5,2.5);}}
const slateM=new THREE.MeshPhysicalMaterial({map:slateT,bumpMap:slateB,bumpScale:0.8,roughness:0.62,clearcoat:0.15,clearcoatRoughness:0.6});
const board=new THREE.Mesh(new THREE.PlaneGeometry(30,30),slateM);board.rotation.x=-PI/2;board.receiveShadow=true;scene.add(board);
// ---------- garfo de inox ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.08,roughnessMap:brushed,envMapIntensity:3.4,clearcoat:0.4,clearcoatRoughness:0.05});
{const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.MeshBasicMaterial({color:0x22252a,side:THREE.BackSide})));
  const panel=(w,h,x,y,z,I)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(I,I,I),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m);};
  panel(10,6,-4,12,4,4.0);panel(3,14,12,4,-2,2.2);panel(14,2,0,3,-12,1.6);panel(4,10,-12,3,6,1.4);panel(8,3,3,6,12,2.5);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshBasicMaterial({color:0x55585e}));floor.rotation.x=-PI/2;floor.position.y=-3;es.add(floor);
  steel.envMap=pm.fromScene(es,0.02).texture;steel.envMapIntensity=1.6;}
const fork=new THREE.Group();scene.add(fork);const FS=1.55;
const TIPS=[];   // pontas dos dentes (local)
{const s=new THREE.Shape();const HW=0.15,TW=0.036,NT=4,GAP=(2*HW-NT*TW)/(NT-1),TL=0.56;
  const pts=[[0.64,-HW-0.006]];
  for(let i=0;i<NT;i++){const z0=-HW+i*(TW+GAP),z1=z0+TW,zc=(z0+z1)/2;TIPS.push([0,zc]);
    pts.push([0.05,z0],[0.012,z0+0.012],[0,zc],[0.012,z1-0.012],[0.05,z1]);
    if(i<NT-1){pts.push([TL,z1]);for(let q=1;q<6;q++){const a=PI-PI*q/6;pts.push([TL+GAP/2*Math.sin(a)*0.9,(z1+z1+GAP)/2-GAP/2*Math.cos(a)]);}pts.push([TL,z1+GAP]);}}
  pts.push([0.64,HW+0.006]);
  // pescoço e cabo (lado +z para lá, lado −z para cá)
  const wd=x=>x<1.0?0.045+(HW-0.045)*Math.pow(1-(x-0.64)/0.36,1.6):0.045+0.09*Math.pow(Math.min(1,(x-1.0)/2.4),1.3);
  for(let q=0;q<=30;q++){const x=0.64+(3.4-0.64)*q/30;pts.push([x,wd(x)]);}
  for(let q=0;q<=12;q++){const a=PI/2-PI*q/12;pts.push([3.4+wd(3.4)*Math.cos(a)*0.8,wd(3.4)*Math.sin(a)]);}
  for(let q=30;q>=0;q--){const x=0.64+(3.4-0.64)*q/30;pts.push([x,-wd(x)]);}
  pts.forEach(([x,z],q)=>q?s.lineTo(x,-z):s.moveTo(x,-z));
  const g=new THREE.ExtrudeGeometry(s,{depth:0.03,bevelEnabled:true,bevelThickness:0.014,bevelSize:0.011,bevelSegments:4,curveSegments:8});g.translate(0,0,-0.015);g.rotateX(-PI/2);
  // ligeira curvatura: cabeça dobrada (dentes um pouco para baixo em y local) e concha transversal
  const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const b=x<0.9?0.07*Math.pow((0.9-x)/0.9,2):0;p.setXYZ(q,x,y-b+0.035*(z/HW)**2*(x<0.8?1:0),z);}
  g.computeVertexNormals();const m=new THREE.Mesh(g,steel);m.castShadow=true;m.scale.setScalar(FS);fork.add(m);}
{// orientação: eixo x local = direção ponta → cabo; z local = linha dos dentes (de frente para a câmara)
  const d=new THREE.Vector3(0.3,0.78,-0.56).normalize();const sz=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),d).normalize();const ny=new THREE.Vector3().crossVectors(sz,d);
  fork.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d,ny,sz));}
// ---------- ovo estrelado ----------
const eggGrp=new THREE.Group();scene.add(eggGrp);
let A=attempts[0],cur=-1,WX=0.1,WZ=-0.1,Rph=[0,0,0,0,0];
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const Rw=a=>A.WR*(1+0.11*Math.sin(2*a+Rph[0])+0.07*Math.sin(3*a+Rph[1])+0.035*Math.sin(5*a+Rph[2])+0.018*Math.sin(9*a+Rph[3])+0.012*Math.sin(17*a+Rph[4]));
const lace=a=>0.022*Math.sin(11*a+Rph[1])+0.012*Math.sin(19*a+Rph[2])+0.006*Math.sin(31*a+Rph[0]);
function hW(x,z){const dx=x-WX,dz=z-WZ;const a=Math.atan2(dz,dx);const rho=Math.hypot(dx,dz)/(Rw(a)*(1+lace(a)));if(rho>=1)return 0;
  const dy=Math.hypot(x,z);
  return (0.07*(1-sstep(0.45,1,rho))+0.014+0.045*Math.exp(-(((dy-A.YR*1.02)/0.16)**2))+0.01*Math.exp(-(((rho-0.93)/0.035)**2)))*Math.sqrt(Math.min(1,(1-rho)/0.025));}
const TSP=2.0,TS=2048;const px=v=>(v+TSP)/(2*TSP)*TS;   // mundo (x ou z) → píxel do canvas da clara
function whiteGeo(){const NR=60,NA=240,pos=[],uv=[],idx=[];const P=(x,z)=>{pos.push(x,hW(x,z),z);uv.push((x+TSP)/(2*TSP),(z+TSP)/(2*TSP));};
  P(WX,WZ);for(let i=1;i<=NR;i++){const rr=1-Math.pow(1-i/NR,1.6);for(let j=0;j<NA;j++){const a=j/NA*2*PI;const R0=Rw(a)*(1+lace(a))*rr*0.9995;P(WX+R0*Math.cos(a),WZ+R0*Math.sin(a));}}
  for(let j=0;j<NA;j++)idx.push(0,1+(j+1)%NA,1+j);
  for(let i=1;i<NR;i++)for(let j=0;j<NA;j++){const a=1+(i-1)*NA+j,b=1+(i-1)*NA+(j+1)%NA,cc=1+i*NA+j,d=1+i*NA+(j+1)%NA;idx.push(a,b,cc,b,d,cc);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
function whiteCanvas(){const cv=document.createElement('canvas');cv.width=cv.height=TS;const g=cv.getContext('2d');let s=A.seed*991+7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const path=(k,j=0)=>{g.beginPath();for(let q=0;q<=360;q++){const a=q/360*2*PI;const R0=Rw(a)*(1+lace(a)*(1+j))*k;const x=px(WX+R0*Math.cos(a)),y=px(WZ+R0*Math.sin(a));q?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();};
  g.fillStyle='#9a5c22';g.fillRect(0,0,TS,TS);
  // bordo tostado (rendado): dourado → castanho
  path(1.02);g.fillStyle='#b8782e';g.fill();
  g.save();path(1.02);g.clip();for(let i=0;i<900;i++){const a=r()*2*PI,k=0.86+r()*0.16;const R0=Rw(a)*k;const x=px(WX+R0*Math.cos(a)),y=px(WZ+R0*Math.sin(a));
    g.globalAlpha=(0.2+r()*0.5)*Math.min(1,A.crisp);g.fillStyle=r()<0.5?'#5a2e0c':(r()<.5?'#d89a44':'#7a4214');g.beginPath();g.ellipse(x,y,4+r()*16,3+r()*10,r()*3,0,2*PI);g.fill();}g.restore();
  // clara branca (opaca) com transição suave para o tostado
  g.save();g.shadowColor='rgba(250,248,240,1)';g.shadowBlur=18;path(0.9-0.05*(A.crisp-0.8),1.5);g.fillStyle='#f6f4ee';g.fill();g.restore();
  g.save();path(0.9-0.05*(A.crisp-0.8),1.5);g.clip();
  // zonas mais finas (acinzentadas/translúcidas) e zonas mais brancas
  for(let i=0;i<60;i++){const a=r()*2*PI,k=0.45+r()*0.45;const R0=Rw(a)*k;const x=px(WX+R0*Math.cos(a)),y=px(WZ+R0*Math.sin(a));const rr=40+r()*120;const gr=g.createRadialGradient(x,y,0,x,y,rr);
    gr.addColorStop(0,r()<.6?'rgba(214,212,204,0.45)':'rgba(255,255,255,0.6)');gr.addColorStop(1,'rgba(230,228,220,0)');g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  // bolhinhas tostadas perto do bordo
  for(let i=0;i<220;i++){const a=r()*2*PI,k=0.7+r()*0.22;const R0=Rw(a)*k;const x=px(WX+R0*Math.cos(a)),y=px(WZ+R0*Math.sin(a));const rr=2+r()*7;
    g.globalAlpha=0.25+r()*0.35*A.crisp;g.strokeStyle='#a0622a';g.lineWidth=1.5;g.beginPath();g.arc(x,y,rr,0,2*PI);g.stroke();g.globalAlpha=0.5;g.fillStyle='#ffffff';g.beginPath();g.arc(x-rr*.3,y-rr*.3,rr*.35,0,2*PI);g.fill();}
  g.globalAlpha=1;
  // halo mais branco e opaco à volta da gema
  {const x=px(0),y=px(0),gr=g.createRadialGradient(x,y,A.YR*TS/(2*TSP)*0.9,x,y,A.YR*TS/(2*TSP)*1.9);gr.addColorStop(0,'rgba(255,255,255,0.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,TS,TS);}
  for(let i=0;i<14000;i++){g.fillStyle=r()<.5?'rgba(255,255,255,0.25)':'rgba(150,140,120,0.08)';g.fillRect(r()*TS,r()*TS,1+r()*2,1+r()*2);}
  g.restore();
  const t=tex(cv);t.flipY=false;return t;}
let whiteBump;{const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,1024,1024);
  for(let i=0;i<900;i++){const x=rnd()*1024,y=rnd()*1024,rr=1.5+rnd()*5;g.fillStyle=rnd()<.5?'rgba(170,170,170,0.5)':'rgba(70,70,70,0.4)';g.beginPath();g.arc(x,y,rr,0,2*PI);g.fill();}
  for(let i=0;i<200;i++){const x=rnd()*1024,y=rnd()*1024,rr=20+rnd()*60;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(150,150,150,0.35)');gr.addColorStop(1,'rgba(128,128,128,0)');g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  whiteBump=tex(cv,false);whiteBump.flipY=false;}
const whiteM=new THREE.MeshPhysicalMaterial({roughness:0.24,clearcoat:0.7,clearcoatRoughness:0.12,sheen:0.3,sheenColor:new THREE.Color(0xffffff),bumpMap:whiteBump,bumpScale:0.6,specularIntensity:0.7});
const white=new THREE.Mesh(new THREE.BufferGeometry(),whiteM);white.receiveShadow=true;white.castShadow=true;eggGrp.add(white);
// gema: meia esfera (cúpula), UV planar de cima (u = x, v = z → no canvas "para baixo" = para a câmara)
const YG=new THREE.SphereGeometry(1,120,48,0,2*PI,0,PI/2);
{const p=YG.attributes.position,uv=YG.attributes.uv;for(let q=0;q<p.count;q++)uv.setXY(q,(p.getX(q)+1)/2,(p.getZ(q)+1)/2);}
const YB=YG.attributes.position.array.slice();
const yolkM=new THREE.MeshPhysicalMaterial({roughness:0.1,clearcoat:1,clearcoatRoughness:0.03,sheen:0.2,sheenColor:new THREE.Color(0xffc050),sheenRoughness:0.5,specularIntensity:1,emissive:0xffffff,emissiveIntensity:0.07});
const yolk=new THREE.Mesh(YG,yolkM);yolk.castShadow=true;yolk.receiveShadow=true;eggGrp.add(yolk);
function yolkCanvas(word){const T=1024;const cv=document.createElement('canvas');cv.width=cv.height=T;const g=cv.getContext('2d');const [c0,c1,c2]=A.yolk;let s=A.seed*313+1;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const gr=g.createRadialGradient(T*0.44,T*0.4,0,T*0.5,T*0.5,T*0.52);gr.addColorStop(0,c0);gr.addColorStop(0.55,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,T,T);
  for(let i=0;i<90;i++){const x=r()*T,y=r()*T,rr=30+r()*110;const q=g.createRadialGradient(x,y,0,x,y,rr);const cc=r()<.5?c0:c2;q.addColorStop(0,cc+'40');q.addColorStop(1,cc+'00');g.fillStyle=q;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  // película branca leve na base (clara cozida a subir pela gema)
  {const q=g.createRadialGradient(T/2,T/2,T*0.4,T/2,T/2,T*0.5);q.addColorStop(0,'rgba(255,240,210,0)');q.addColorStop(1,'rgba(255,240,210,0.35)');g.fillStyle=q;g.fillRect(0,0,T,T);}
  for(let i=0;i<4000;i++){g.fillStyle=r()<.5?'rgba(255,230,150,0.12)':'rgba(160,60,0,0.07)';g.fillRect(r()*T,r()*T,1+r()*2,1+r()*2);}
  if(word){// carimbo na gema (esticado na vertical para compensar o escorço da câmara)
    const KY=1.5;let fpx=230;g.font=`400 ${fpx}px Anton`;const mw=T*0.56,w0=g.measureText(word).width;if(w0>mw)fpx*=mw/w0;
    g.save();g.translate(T*0.5,T*0.65);g.scale(1,KY);g.textAlign='center';g.textBaseline='middle';const ink='#4a0f00';
    g.font=`400 ${fpx}px Anton`;const tw=g.measureText(word).width;g.strokeStyle=ink;g.globalAlpha=0.85;g.lineWidth=fpx*0.055;g.beginPath();g.ellipse(0,0,tw/2+fpx*0.3,fpx*0.72,0,0,2*PI);g.stroke();
    g.font=`700 ${fpx*0.16}px Mono`;g.fillStyle=ink;g.fillText('★ 0 ms ★',0,-fpx*0.5);
    g.font=`400 ${fpx}px Anton`;g.globalAlpha=0.92;g.fillText(word,0,fpx*0.06);g.restore();
    g.save();g.globalCompositeOperation='source-atop';for(let i=0;i<500;i++){g.fillStyle=c1;g.globalAlpha=0.2+r()*0.45;g.beginPath();g.arc(T*0.5+(r()-.5)*T*0.7,T*0.65+(r()-.5)*T*0.6,0.6+r()*r()*3,0,2*PI);g.fill();}g.restore();}
  const t=tex(cv);t.flipY=false;return t;}
// poça de gema líquida (atualizada a cada frame, assenta por cima da clara)
const poolM=new THREE.MeshPhysicalMaterial({color:0xff8a08,roughness:0.05,clearcoat:1,clearcoatRoughness:0.02,specularIntensity:1,emissive:0xff5a00,emissiveIntensity:0.05});
const PNR=30,PNA=200;const pool=new THREE.Mesh(new THREE.BufferGeometry(),poolM);pool.receiveShadow=true;eggGrp.add(pool);
{const pos=new Float32Array((1+PNR*PNA)*3),idx=[];for(let j=0;j<PNA;j++)idx.push(0,1+(j+1)%PNA,1+j);
  for(let i=1;i<PNR;i++)for(let j=0;j<PNA;j++){const a=1+(i-1)*PNA+j,b=1+(i-1)*PNA+(j+1)%PNA,cc=1+i*PNA+j,d=1+i*PNA+(j+1)%PNA;idx.push(a,b,cc,b,d,cc);}
  pool.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));pool.geometry.setIndex(idx);}
const PPH=[rnd()*9,rnd()*9,rnd()*9,rnd()*9],AF=1.15;   // direção para onde escorre mais (para a frente/direita)
function setPool(sc,th){const p=pool.geometry.attributes.position;p.setXYZ(0,0,hW(0,0)+th+0.004,0);
  for(let i=1;i<=PNR;i++){const rho=i/PNR;for(let j=0;j<PNA;j++){const a=j/PNA*2*PI;
    const lob=1+0.16*Math.sin(2*a+PPH[0])+0.09*Math.sin(3*a+PPH[1])+0.045*Math.sin(7*a+PPH[2])+0.02*Math.sin(13*a+PPH[3])+0.4*Math.pow(Math.max(0,Math.cos(a-AF)),3)*Math.min(1,sc/(A.YR*1.6));
    const rr=rho*sc*lob,x=rr*Math.cos(a),z=rr*Math.sin(a);const h=th*Math.pow(Math.max(0,1-rho*rho),0.35)+0.0015;p.setXYZ(1+(i-1)*PNA+j,x,Math.max(hW(x,z),0)+h+0.002,z);}}
  p.needsUpdate=true;pool.geometry.computeVertexNormals();pool.geometry.computeBoundingSphere();}
// ---------- níveis ----------
let T0=null,T1=null,TW_=null,YBASE=0,YH=0,YC=0,tipW=[],gap0=[];const _v=new THREE.Vector3();
const domeY=(x,z)=>{const q=1-(x*x+z*z)/(A.YR*A.YR);return q<=0?-1e9:YBASE+YH*Math.sqrt(q);};
const FX=0.0,FZ=-0.14;   // onde as pontas dos dentes caem (em relação ao centro da gema)
function forkVerts(){fork.updateMatrixWorld(true);const out=[];fork.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){_v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);out.push(_v.x,_v.y,_v.z);}});return out;}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  let s=A.seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};Rph=[r()*9,r()*9,r()*9,r()*9,r()*9];WX=0.06+0.06*r();WZ=-0.12-0.06*r();
  for(const t of [T0,T1,TW_])if(t)t.dispose();T0=yolkCanvas(null);T1=yolkCanvas(A.word);TW_=whiteCanvas();
  whiteM.map=TW_;whiteM.needsUpdate=true;white.geometry.dispose();white.geometry=whiteGeo();
  slateM.color.set(A.slate);poolM.color.set(A.pool);
  // base da gema: um pouco abaixo da clara à volta dela
  let mn=1e9;for(let q=0;q<64;q++){const a=q/64*2*PI;mn=Math.min(mn,hW(A.YR*Math.cos(a),A.YR*Math.sin(a)));}YBASE=mn-0.012;YH=A.YR*A.yh;
  eggGrp.scale.setScalar(1);eggGrp.updateMatrixWorld(true);
  // calibrar o toque: garfo com as pontas por cima de (FX,FZ); folga mínima (vertical) entre o garfo e a cúpula
  fork.position.set(0,0,0);let v=forkVerts();let tx=0,tz=0;
  {const m=fork.children[0];m.updateMatrixWorld(true);let ax=0,az=0;for(const [x,z] of TIPS){_v.set(x,0,z).applyMatrix4(m.matrixWorld);ax+=_v.x;az+=_v.z;}tx=FX-ax/TIPS.length;tz=FZ-az/TIPS.length;}
  fork.position.set(tx,0,tz);v=forkVerts();let g=1e9,gw=1e9;
  for(let q=0;q<v.length;q+=3){const y=domeY(v[q],v[q+2]);if(y>-1e8)g=Math.min(g,v[q+1]-y);gw=Math.min(gw,v[q+1]-hW(v[q],v[q+2]));}
  YC=-g;fork.position.y=YC;
  // pontas no toque (mundo) e folga de cada uma
  fork.updateMatrixWorld(true);const m=fork.children[0];tipW=TIPS.map(([x,z])=>{_v.set(x,-0.07*1-0.0,-z);   // ponta (y local da curvatura)
    let mnY=1e9,best=null;const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){if(p.getX(q)>0.02||Math.abs(p.getZ(q)-z)>0.02)continue;_v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);if(_v.y<mnY){mnY=_v.y;best=_v.clone();}}return best;});
  gap0=tipW.map(t=>t.y-domeY(t.x,t.z));
  console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(4),gapWhite:+(gw+YC).toFixed(3),tipGaps:gap0.map(x=>+x.toFixed(4)),gapPrevFrame:[60,44,31,22].map(n=>+(D/n).toFixed(4))}));}
// forma da gema: p = quanto o garfo já entrou (covinhas), e = colapso (0..1)
function shapeYolk(p,e){const pos=yolk.geometry.attributes.position;const R0=A.YR;
  for(let q=0;q<pos.count;q++){const ux=YB[3*q],uy=YB[3*q+1],uz=YB[3*q+2];
    const sx=1+0.05*Math.min(1,p/0.04)*(1-e)+0.3*e;let x=ux*R0*sx,z=uz*R0*sx;
    let y=YBASE+uy*YH*(1-0.8*e);
    if(p>0&&e<1){let dsum=0;for(let t=0;t<tipW.length;t++){const dd=Math.max(0,p-gap0[t]);if(dd<=0)continue;const d2=(x-tipW[t].x)**2+(z-tipW[t].z)**2;dsum=Math.max(dsum,dd*Math.exp(-d2/(0.045*0.045))+0.45*dd*Math.exp(-d2/(0.14*0.14)));}
      y-=dsum*(1-e)*uy;}
    if(e>0){const az=Math.atan2(uz,ux);y-=0.03*e*uy*(0.5+0.5*Math.sin(9*az+6*uy))+0.02*e*uy*Math.exp(-((x-FX)**2+(z-FZ)**2)/0.03);x+=0.08*e*uy*Math.cos(AF)*(1-uy);z+=0.08*e*uy*Math.sin(AF)*(1-uy);}
    pos.setXYZ(q,x,y,z);}
  pos.needsUpdate=true;yolk.geometry.computeVertexNormals();}
let handleOn=true,lastShape='';
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=T*0.3;
  let mode='whole',fy=0,kf=0;
  if(st.phase==='approach'){fy=YC+D*(1-st.u);}
  else if(st.phase==='contact'){fy=YC;}
  else if(st.phase==='next'){fy=YC+D;}
  else if(st.phase==='after'){kf=st.k;mode='pop';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(24-1)*(1-p/0.5);mode='pop';}else{fy=YC+D*K.inout((p-0.5)/0.5);}}
  // garfo: toque (covinha pequena) → carrega → rebenta e entra até à clara
  const P0=0.012,P1=0.06;let press=0,e=0;
  if(st.phase==='contact'){press=P0;fy=YC-P0;}
  if(mode==='pop'){
    if(kf<=1){press=P0+(P1-P0)*kf;fy=YC-press;}
    else{e=K.ease(Math.min(1,(kf-1)/7));press=P1;const gmin=Math.min(...tipW.map(t=>t.y-hW(t.x,t.z)));const yEnd=YC-gmin+0.006;fy=YC-P1+(yEnd-(YC-P1))*K.ease(Math.min(1,(kf-1)/6));}}
  fork.position.y=fy;
  const key_=press.toFixed(4)+'|'+e.toFixed(4)+'|'+i;if(key_!==lastShape){shapeYolk(press,e);lastShape=key_;}
  yolkM.map=st.phase==='contact'?T1:T0;yolkM.emissiveMap=yolkM.map;yolkM.needsUpdate=true;
  // poça
  pool.visible=mode==='pop'&&kf>1;
  if(pool.visible){const sp=1-Math.pow(1-Math.min(1,(kf-1)/22),3);setPool(A.YR*(0.85+0.85*sp),0.055-0.02*sp);}
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;eggGrp.scale.setScalar(sc);
  // tremor no rebentar
  const shk=mode==='pop'&&kf>=1&&kf<7?(7-kf)/6*0.02:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,LOOKZ);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=2&&st.k<=3){c.fillStyle=`rgba(255,236,190,${0.14*(1-(st.k-2)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 10 · THE BOSS',tension:true,h2:'BEFORE THE YOLK POPS 🍳',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
