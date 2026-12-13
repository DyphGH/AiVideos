// Hit0Ms "aprox" #15 (CHALLENGE #60) — FACA → BOLO COM COBERTURA ESPELHADA em 3D realista (three.js). Base: v04 (a mesma faca de chef).
// Um entremet redondo com cobertura espelhada (mirror glaze) super brilhante, com reflexos nítidos de janelas, numa base dourada.
// A faca desce devagar na vertical. No frame em que o gume toca na cobertura (0ms) aparece a palavra secreta escrita na cobertura.
// Depois: k=1 o gume afunda na cobertura, k>=2 a faca atravessa até à base, o bolo abre em duas metades e a metade da frente
// descola e desliza para fora, a mostrar o interior em camadas (base crocante, pão-de-ló, mousse, recheio, mousse, casca de cobertura);
// caem migalhas. A faca volta a subir. Rewind volta tudo atrás e o bolo seguinte cresce.
// Toque exato: contacto 3D analítico — para cada vértice da faca, folga = y do vértice − altura do topo do bolo nesse (x,z);
// YC = altura da faca em que a folga mínima é 0 (nunca entra antes). UV da cobertura = projeção plana a partir da câmara (palavra legível).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// glaze = paleta da cobertura; swirl = cores do marmoreado; layers = [base, pão-de-ló, mousse, recheio]
const _A=[
  {word:'GLAZE',kind:'galaxy',glaze:['#1a1060','#3a1890','#0a0830'],swirl:['#7a3cff','#1e6cff','#ff4fd8','#00d4ff'],stars:true,metal:0.05,
    layers:['#6a4020','#3a2216','#9a7ad6','#5a0e4a'],seed:3},
  {word:'SLICE',kind:'rasp',glaze:['#ff2d6e','#d0104a','#6a0420'],swirl:['#ffffff','#ff8ab0','#a0002e','#ff5a8a'],metal:0.0,
    layers:['#a06a30','#e8c88a','#f88aaa','#b80c28'],seed:7},
  {word:'SHINE',kind:'pist',glaze:['#9ad04a','#5e9a26','#2a4a10'],swirl:['#f4ffd0','#c8e86a','#3a6a14','#e8f4b0'],metal:0.0,
    layers:['#9a6a2e','#dcc07a','#b8d878','#4e7a14'],seed:11},
  {word:'YUM',kind:'gold',glaze:['#f0a830','#b86a10','#4a2402'],swirl:['#ffe6a0','#ffcc40','#7a3a04','#fff4d0'],metal:0.35,
    layers:['#8a5622','#e0c07a','#e2a860','#a85808'],seed:19}];const MAP=[1,2,0,1,3];const attempts=MAP.map((m,i)=>({..._A[m],word:i===MAP.length-1&&'U'?'U':'PERFECT'}));
const D=0.95;   // distância (vertical) que a faca desce até tocar
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.7;
{const cv=document.createElement('canvas');cv.width=8;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#141016');gr.addColorStop(.5,'#221c22');gr.addColorStop(1,'#08070a');g.fillStyle=gr;g.fillRect(0,0,8,512);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;scene.background=t;}
const LAND=W>H;const CAMY=LAND?2.4:2.75,CAMZ=13.2,LOOKY=LAND?0.75:0.62;const cam=new THREE.PerspectiveCamera(LAND?21:26,W/H,0.1,100);cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);
const key=new THREE.DirectionalLight(0xfff3e0,2.8);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0005;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,1.8);rim.position.set(5,4,-5);scene.add(rim);
const fill=new THREE.DirectionalLight(0xffd2a8,0.5);fill.position.set(3,1,7);scene.add(fill);
const rnd=(()=>{let s=60;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// mapa de reflexos nítido (janelas / softboxes) — é isto que faz a cobertura parecer um espelho
let mirrorEnv;{const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.MeshBasicMaterial({color:0x2a2a30,side:THREE.BackSide})));
  const panel=(w,h,x,y,z,I,col=[1,1,1])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(I*col[0],I*col[1],I*col[2]),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m);};
  // janela com caixilho (4 vidros) por cima/esquerda
  for(const [dx,dy] of [[-1.3,-1],[1.3,-1],[-1.3,1.6],[1.3,1.6]])panel(2.3,2.3,-5+dx,11+dy,5,5.0,[1,0.97,0.92]);
  panel(3,12,12,4,-2,2.0,[0.85,0.9,1]);panel(14,1.6,0,3,-12,1.4);panel(3,9,-12,3,6,1.6,[1,0.9,0.8]);panel(7,2.2,3,7,12,2.6);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshBasicMaterial({color:0x403830}));floor.rotation.x=-PI/2;floor.position.y=-3;es.add(floor);
  mirrorEnv=pm.fromScene(es,0.01).texture;}
// ---------- bancada de pedra escura + base dourada ----------
let stoneT;{const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#2c2a2e';g.fillRect(0,0,1024,1024);
  for(let i=0;i<20000;i++){g.fillStyle=rnd()<.5?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.12)';g.fillRect(rnd()*1024,rnd()*1024,1+rnd()*2,1+rnd()*2);}
  for(let i=0;i<14;i++){g.strokeStyle='rgba(220,215,225,0.08)';g.lineWidth=1+rnd()*2;g.beginPath();let x=rnd()*1024,y=rnd()*1024;g.moveTo(x,y);for(let q=0;q<30;q++){x+=(rnd()-.4)*60;y+=(rnd()-.5)*50;g.lineTo(x,y);}g.stroke();}
  stoneT=tex(cv);stoneT.wrapS=stoneT.wrapT=THREE.RepeatWrapping;stoneT.repeat.set(6,6);}
const counter=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:stoneT,roughness:0.45,clearcoat:0.3,clearcoatRoughness:0.3}));counter.rotation.x=-PI/2;counter.position.y=-0.06;counter.receiveShadow=true;scene.add(counter);
const goldM=new THREE.MeshPhysicalMaterial({color:0xe8b85a,metalness:1,roughness:0.25,envMapIntensity:2.6});
const BR=2.3;const plate=new THREE.Mesh(new THREE.CylinderGeometry(BR,BR,0.06,128),goldM);plate.position.y=-0.03;plate.receiveShadow=true;plate.castShadow=true;scene.add(plate);
const rig=new THREE.Group();rig.rotation.y=0.62;scene.add(rig);   // plano do corte = plano x=0 do rig
// ---------- faca (a mesma do v04) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#3a3a3a';g.fillRect(0,0,1024,256);
  for(let i=0;i<900;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?90:20},${rnd()<.5?90:20},${rnd()<.5?90:20},${0.15+rnd()*0.3})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}
  brushed=new THREE.CanvasTexture(cv);}
function woodTex(base,dark,light,n,w=512,h=256){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<n;i++){const y0=rnd()*h,a=4+rnd()*14,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?dark:light;g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=w;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  g.globalAlpha=1;return tex(cv);}
const L=2.75,HB=0.54,S0=0.40*L,TMAX=0.034;
const edgeY=s=>s<S0?0.07*((S0-s)/S0)**1.6:0.30*((s-S0)/(L-S0))**2.1;
const spineY=s=>s<0.62*L?HB:HB-(HB-edgeY(L))*((s-0.62*L)/(0.38*L))**1.9;
function bladeGeo(){const N=120,M=24,pos=[],uv=[],idx=[];const thick=(s,h)=>TMAX*(1-0.65*(s/L)**2)*Math.pow(Math.min(1,h/0.42),0.85);
  for(const sg of [1,-1])for(let i=0;i<=N;i++){const s=L*i/N,e=edgeY(s),sp=Math.max(e+1e-4,spineY(s));for(let j=0;j<=M;j++){const h=j/M,t=e+(sp-e)*h;pos.push(sg*thick(s,h)/2,t,S0-s);uv.push(s/L,t/HB);}}
  const NV=(N+1)*(M+1),id=(sd,i,j)=>sd*NV+i*(M+1)+j;
  for(let sd=0;sd<2;sd++)for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=id(sd,i,j),b=id(sd,i+1,j),cc=id(sd,i,j+1),d=id(sd,i+1,j+1);if(sd===0)idx.push(a,b,cc,b,d,cc);else idx.push(a,cc,b,b,cc,d);}
  for(let i=0;i<N;i++){const a=id(0,i,M),b=id(0,i+1,M),cc=id(1,i,M),d=id(1,i+1,M);idx.push(a,cc,b,b,cc,d);}
  for(let j=0;j<M;j++){const a=id(0,0,j),b=id(0,0,j+1),cc=id(1,0,j),d=id(1,0,j+1);idx.push(a,b,cc,b,d,cc);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
const steel=new THREE.MeshPhysicalMaterial({color:0xe9edf2,metalness:1,roughness:0.06,roughnessMap:brushed,envMapIntensity:4.2,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const knife=new THREE.Group();rig.add(knife);
const blade=new THREE.Mesh(bladeGeo(),steel);blade.castShadow=true;knife.add(blade);
const bol=new THREE.Mesh(new RoundedBoxGeometry(0.075,0.30,0.12,3,0.025),steel);bol.position.set(0,HB-0.15,S0+0.05);bol.castShadow=true;knife.add(bol);
const HL=1.2;const handle=new THREE.Mesh(new RoundedBoxGeometry(0.17,0.25,HL,5,0.07),new THREE.MeshPhysicalMaterial({map:woodTex('#4a2a17','#1e0f06','#7a4a2a',90),roughness:0.4,clearcoat:0.7,clearcoatRoughness:0.15}));
handle.position.set(0,HB-0.14,S0+0.11+HL/2);handle.castShadow=true;knife.add(handle);
for(const z of [0.24,0.6,0.95]){const rv=new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.032,0.176,20),steel);rv.rotation.z=PI/2;rv.position.set(0,HB-0.14,S0+0.11+z);knife.add(rv);}
knife.rotation.x=-Math.atan(Math.cos(0.62)*(CAMY-1.07)/CAMZ);   // anula a perspetiva (o lado do cabo fica mais perto da câmara)
// ---------- bolo: perfil de revolução ----------
const CR=1.3,HC=0.9,EE=0.22,DOME=0.17,FOOT=0.07;
const topY=r=>{r=Math.abs(r);if(r<=CR-EE)return HC+DOME*(1-(r/(CR-EE))**2)**2;if(r<CR)return HC-EE+Math.sqrt(Math.max(0,EE*EE-(r-(CR-EE))**2));return -1e9;};
const PROF=[];{// (r,y) de baixo (pé de cobertura escorrida) até ao centro do topo
  for(let q=0;q<=8;q++){const t=q/8;PROF.push([CR+FOOT*(1-t)**1.6,0.004+0.07*t*t]);}
  for(let q=1;q<=10;q++)PROF.push([CR,0.074+(HC-EE-0.074)*q/10]);
  for(let q=1;q<=14;q++){const a=q/14*PI/2;PROF.push([CR-EE+EE*Math.cos(a),HC-EE+EE*Math.sin(a)]);}
  for(let q=1;q<=24;q++){const r=(CR-EE)*(1-q/24);PROF.push([Math.max(r,1e-4),topY(r)]);}}
const PV=PROF.map(([r,y])=>new THREE.Vector2(r,y));
const glazeM=new THREE.MeshPhysicalMaterial({roughness:0.03,clearcoat:1,clearcoatRoughness:0.0,envMap:mirrorEnv,envMapIntensity:1.25,specularIntensity:1,ior:1.5});
const cutM=new THREE.MeshPhysicalMaterial({color:0xe4e4e4,roughness:0.5,clearcoat:0.45,clearcoatRoughness:0.3,envMapIntensity:0.35,side:THREE.DoubleSide});
const cake=new THREE.Mesh(new THREE.LatheGeometry(PV,256),glazeM);cake.castShadow=true;cake.receiveShadow=true;rig.add(cake);
const halves=[];for(const sg of [1,-1]){const grp=new THREE.Group();rig.add(grp);
  const sh=new THREE.Mesh(new THREE.LatheGeometry(PV,128,sg>0?0:PI,PI),glazeM);sh.castShadow=true;sh.receiveShadow=true;
  const shp=new THREE.Shape();PROF.forEach(([r,y],q)=>q?shp.lineTo(r,y):shp.moveTo(r,y));for(let q=PROF.length-1;q>=0;q--)shp.lineTo(-PROF[q][0],PROF[q][1]);
  const cg=new THREE.ShapeGeometry(shp,24);const RM=CR+FOOT,HT=HC+DOME;{const p=cg.attributes.position,uv=cg.attributes.uv;for(let q=0;q<p.count;q++)uv.setXY(q,(p.getX(q)*sg+RM)/(2*RM),p.getY(q)/HT);}
  const cap=new THREE.Mesh(cg,cutM);cap.rotation.y=sg>0?-PI/2:PI/2;cap.receiveShadow=true;cap.castShadow=true;
  grp.add(sh,cap);halves.push({grp,sh,sg});}
// UV projetada a partir da câmara (mundo) para a cobertura
const CC=new THREE.Vector3(0,HC*0.55,0),VD=new THREE.Vector3(),RT=new THREE.Vector3(1,0,0),UP=new THREE.Vector3();const S2=2*(CR+FOOT)*1.06;
VD.set(0,CAMY,CAMZ).sub(CC).normalize();UP.set(0,VD.z,-VD.y);
const uvOf=p=>{const d=p.clone().sub(CC);return [d.dot(RT)/S2+0.5,d.dot(UP)/S2+0.5];};
function projUV(mesh){rig.updateMatrixWorld(true);const p=mesh.geometry.attributes.position,uv=mesh.geometry.attributes.uv;const v=new THREE.Vector3();
  for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(rig.matrixWorld);const [a,b]=uvOf(v);uv.setXY(q,a,b);}uv.needsUpdate=true;}
projUV(cake);for(const h of halves)projUV(h.sh);
const TS=1024;const cpx=([u,v])=>[u*TS,(1-v)*TS];
// textura da cobertura (marmoreado + estrelas na galáxia); word = palavra do 0ms
function glazeTex(A,word){const cv=document.createElement('canvas');cv.width=cv.height=TS;const g=cv.getContext('2d');let s=A.seed*313+1;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const [c0,c1,c2]=A.glaze;const gr=g.createRadialGradient(TS*0.42,TS*0.38,0,TS*0.5,TS*0.5,TS*0.62);gr.addColorStop(0,c0);gr.addColorStop(0.6,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,TS,TS);
  // marmoreado: fitas suaves e curvas (cobertura derramada em espiral)
  g.save();g.filter='blur(10px)';
  for(let i=0;i<46;i++){const col=A.swirl[Math.floor(r()*A.swirl.length)];g.strokeStyle=col;g.globalAlpha=0.18+r()*0.35;g.lineWidth=10+r()*46;g.lineCap='round';
    const cx=TS*(0.2+0.6*r()),cy=TS*(0.2+0.6*r()),r0=40+r()*300,a0=r()*PI*2,sp=(r()<.5?-1:1)*(1.5+r()*2.5);g.beginPath();
    for(let q=0;q<=40;q++){const t=q/40;const a=a0+sp*t;const rr=r0*(0.4+0.9*t);const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*0.8;q?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  g.filter='blur(2px)';
  for(let i=0;i<40;i++){const col=A.swirl[Math.floor(r()*A.swirl.length)];g.strokeStyle=col;g.globalAlpha=0.25+r()*0.45;g.lineWidth=2+r()*7;
    const cx=TS*(0.15+0.7*r()),cy=TS*(0.15+0.7*r()),r0=30+r()*260,a0=r()*PI*2,sp=(r()<.5?-1:1)*(1+r()*3);g.beginPath();
    for(let q=0;q<=50;q++){const t=q/50;const a=a0+sp*t;const rr=r0*(0.5+0.8*t);const x=cx+Math.cos(a)*rr+Math.sin(t*9)*6,y=cy+Math.sin(a)*rr*0.8;q?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  g.restore();g.globalAlpha=1;
  if(A.stars){for(let i=0;i<420;i++){const x=r()*TS,y=r()*TS,rr=r()<0.92?0.6+r()*1.4:2+r()*2.5;g.fillStyle=`rgba(255,255,255,${0.5+r()*0.5})`;g.beginPath();g.arc(x,y,rr,0,2*PI);g.fill();
      if(rr>2){g.strokeStyle='rgba(255,255,255,0.5)';g.lineWidth=1;g.beginPath();g.moveTo(x-rr*3,y);g.lineTo(x+rr*3,y);g.moveTo(x,y-rr*3);g.lineTo(x,y+rr*3);g.stroke();}}
    for(let i=0;i<6;i++){const x=r()*TS,y=r()*TS,rr=80+r()*160;const q=g.createRadialGradient(x,y,0,x,y,rr);q.addColorStop(0,'rgba(255,120,240,0.25)');q.addColorStop(1,'rgba(255,120,240,0)');g.fillStyle=q;g.fillRect(x-rr,y-rr,2*rr,2*rr);}}
  if(A.kind==='gold'){for(let i=0;i<500;i++){g.fillStyle=`rgba(255,240,190,${0.3+r()*0.5})`;g.beginPath();g.arc(r()*TS,r()*TS,0.6+r()*1.8,0,2*PI);g.fill();}}
  if(word){// palavra escrita na parede da frente do bolo (só no 0ms): letras de chocolate branco/escuro
    const [x,y]=cpx(uvOf(new THREE.Vector3(0,HC*0.47,CR)));
    let fpx=190;g.font=`400 ${fpx}px Anton`;const mw=TS*0.5,w0=g.measureText(word).width;if(w0>mw)fpx*=mw/w0;
    g.save();g.translate(x,y);g.textAlign='center';g.textBaseline='middle';g.font=`400 ${fpx}px Anton`;
    const dark=A.kind==='pist'||A.kind==='gold';const ink=dark?'#3a1a06':'#fff6ea',edge=dark?'rgba(255,240,210,0.7)':'rgba(40,0,30,0.75)';
    g.lineJoin='round';g.lineWidth=fpx*0.11;g.strokeStyle=edge;g.strokeText(word,0,0);
    g.fillStyle=ink;g.fillText(word,0,0);
    g.restore();}
  return tex(cv);}
// textura do interior (corte): camadas com fronteiras irregulares, bolhinhas na mousse, migalha no pão-de-ló, base crocante
function cutTex(A){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');let s=A.seed*97+5;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const RM=CR+FOOT,HT=HC+DOME;const X=z=>(z+RM)/(2*RM)*1024,Y=y=>(1-y/HT)*512;
  g.fillStyle=A.glaze[1];g.fillRect(0,0,1024,512);
  // casca de cobertura: o perfil por fora; o interior é o perfil encolhido
  const ins=0.045;g.save();g.beginPath();g.moveTo(X(-(CR-ins)),Y(0));g.lineTo(X(CR-ins),Y(0));
  for(let q=0;q<=60;q++){const z=(CR-ins)*(1-2*q/60);g.lineTo(X(z),Y(Math.max(0,topY(Math.min(CR-0.0001,Math.abs(z)*(CR/(CR-ins))))-ins)));}g.closePath();g.clip();
  const [cb,cs,cm,cj]=A.layers;const fr=[0,0.13,0.34,0.6,0.73,1.2];const cols=[cb,cs,cm,cj,cm];
  for(let L=0;L<5;L++){const y0=fr[L]*HC,y1=fr[L+1]*HC;const ph=r()*9,am=L===3?7:4;
    g.fillStyle=cols[L];g.beginPath();g.moveTo(0,Y(y0)+Math.sin(ph)*am);for(let x=0;x<=1024;x+=16)g.lineTo(x,Y(y0)+Math.sin(x*0.02+ph)*am+Math.sin(x*0.057+ph*2)*am*0.5);
    g.lineTo(1024,0);g.lineTo(0,0);g.closePath();
    // desenha de baixo para cima: cada camada pinta tudo acima da sua fronteira de baixo
    g.fill();
    const top=Y(y1),bot=Y(y0);
    if(L===0){for(let i=0;i<2600;i++){const x=r()*1024,y=top+r()*(bot-top);g.fillStyle=r()<.5?'rgba(60,30,8,0.45)':'rgba(255,220,160,0.35)';g.beginPath();g.arc(x,y,1+r()*3.5,0,2*PI);g.fill();}}
    if(L===1){for(let i=0;i<3000;i++){const x=r()*1024,y=top+r()*(bot-top);g.fillStyle=r()<.6?'rgba(0,0,0,0.16)':'rgba(255,255,255,0.12)';g.beginPath();g.ellipse(x,y,1+r()*4,1+r()*3,r()*3,0,2*PI);g.fill();}}
    if(L===2||L===4){const gr=g.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'rgba(255,255,255,0.10)');gr.addColorStop(1,'rgba(0,0,0,0.05)');g.fillStyle=gr;g.fillRect(0,top,1024,bot-top);
      for(let i=0;i<700;i++){const x=r()*1024,y=top+r()*(bot-top);const rr=0.8+r()*r()*4;g.fillStyle='rgba(0,0,0,0.07)';g.beginPath();g.arc(x,y,rr,0,2*PI);g.fill();g.fillStyle='rgba(255,255,255,0.18)';g.beginPath();g.arc(x-rr*0.3,y-rr*0.3,rr*0.4,0,2*PI);g.fill();}}
    if(L===3){for(let i=0;i<120;i++){const x=r()*1024,y=top+r()*(bot-top);g.fillStyle='rgba(255,255,255,0.22)';g.beginPath();g.ellipse(x,y,2+r()*6,1+r()*2,0,0,2*PI);g.fill();}
      for(let i=0;i<60;i++){const x=r()*1024,y=top+r()*(bot-top);g.fillStyle='rgba(0,0,0,0.18)';g.beginPath();g.arc(x,y,2+r()*4,0,2*PI);g.fill();}}}
  g.restore();
  // linha brilhante da casca
  g.strokeStyle='rgba(255,255,255,0.18)';g.lineWidth=3;g.beginPath();for(let q=0;q<=60;q++){const z=(CR-0.02)*(1-2*q/60);const x=X(z),y=Y(topY(Math.min(CR-0.0001,Math.abs(z)))-0.02);q?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
  return tex(cv);}
// migalhas que caem do corte
const NCR=40;const crumbs=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:0.8}),NCR);crumbs.frustumCulled=false;crumbs.castShadow=true;rig.add(crumbs);
const CRB=[];for(let q=0;q<NCR;q++)CRB.push({z:(rnd()-.5)*2*CR*0.9,y:0.05+rnd()*0.5,vx:(rnd()-.5)*1.2,vy:0.2+rnd()*1.2,td:2+rnd()*6,s:0.012+rnd()*0.022,rx:rnd()*9,ry:rnd()*9});
const DM=new THREE.Object3D();
// ---------- níveis ----------
let CP=null,cur=-1,A=attempts[0],T0=null,T1=null,TC=null,YC=0,KMIN=0;
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const t of [T0,T1,TC])if(t)t.dispose();
  T0=glazeTex(A,null);T1=glazeTex(A,A.word);TC=cutTex(A);cutM.map=TC;cutM.needsUpdate=true;
  glazeM.metalness=A.metal;crumbs.material.color.set(A.layers[0]);
  // calibrar o toque: folga vertical mínima entre os vértices da faca e o topo do bolo
  knife.position.set(0,0,0);rig.updateMatrixWorld(true);knife.updateMatrixWorld(true);const v=new THREE.Vector3();let g=1e9;KMIN=1e9;const inv=rig.matrixWorld.clone().invert();
  knife.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld).applyMatrix4(inv);
    if(o===blade)KMIN=Math.min(KMIN,v.y);const t=topY(Math.hypot(v.x,v.z));if(t>-1e8&&v.y-t<g){g=v.y-t;CP=v.clone();}}});
  YC=-g;
  // controlo no ecrã: contorno de cima do bolo por coluna e sobreposição (px) do gume com esse contorno
  cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);cam.updateMatrixWorld(true);const scr=(x,y,z)=>{v.set(x,y,z).applyMatrix4(rig.matrixWorld).project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H];};
  const top=new Float32Array(W+1).fill(1e9);for(let a=0;a<=720;a++){const ph=a/720*2*PI;for(let b=0;b<=200;b++){const r=CR*b/200;const [sx,sy]=scr(r*Math.cos(ph),topY(r),r*Math.sin(ph));const ix=Math.round(sx);if(ix>=0&&ix<=W&&sy<top[ix])top[ix]=sy;}}
  const bp=blade.geometry.attributes.position;const loc=[];for(let q=0;q<bp.count;q++){v.fromBufferAttribute(bp,q);loc.push(v.x,v.y,v.z);}
  const over=y=>{let w=-1e9;for(let q=0;q<loc.length;q+=3){const [sx,sy]=scr(loc[q],loc[q+1]+y,loc[q+2]);const ix=Math.round(sx);if(ix>=0&&ix<=W&&top[ix]<1e8)w=Math.max(w,sy-top[ix]);}return w;};
  const cps=scr(CP.x,CP.y+YC,CP.z);console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(4),cp:[+CP.x.toFixed(3),+CP.z.toFixed(3)],cps:cps.map(Math.round),topAt:Math.round(top[Math.round(cps[0])]),overPx0:+over(YC).toFixed(2),overPxPrev:[66,48,34,24].map(n=>+over(YC+D/n).toFixed(2))}));}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=T*0.3;
  let mode='whole',ky=0,kf=0;
  if(st.phase==='approach')ky=YC+D*(1-st.u);
  else if(st.phase==='contact')ky=YC-0.012;   // 0ms: o gume encosta e marca a cobertura
  else if(st.phase==='next')ky=YC+D;
  else if(st.phase==='after'){mode='cut';kf=st.k;}
  else{const p=st.rw/0.7;const kfs=st.k-st.rw*11;if(p<0.5){kf=1+(kfs-1)*(1-p/0.5);mode='cut';}else ky=YC+D*K.inout((p-0.5)/0.5);}
  let e=0;const floorY=0.002-KMIN;   // gume encostado à base
  if(mode==='cut'){
    if(kf<=1)ky=YC-0.14*kf;
    else if(kf<=5)ky=YC-0.14-(YC-0.14-floorY)*K.ease((kf-1)/4);
    else if(kf<=10)ky=floorY;
    else ky=floorY+(YC+D*0.85-floorY)*K.inout(Math.min(1,(kf-10)/12));
    e=kf<=2?0:K.ease(Math.min(1,(kf-2)/10));}
  knife.position.set(0,ky,0);
  const split=mode==='cut'&&kf>2;cake.visible=!split;for(const h of halves)h.grp.visible=split;
  if(split){for(const h of halves){if(h.sg<0){h.grp.position.set(-0.95*e,0,0.05*e);h.grp.rotation.set(0,-0.18*e,0);}else{h.grp.position.set(0.05*e,0,0);h.grp.rotation.set(0,0.32*e,0);}}}
  glazeM.map=st.phase==='contact'?T1:T0;glazeM.needsUpdate=true;
  // migalhas
  crumbs.visible=mode==='cut'&&kf>2;if(crumbs.visible){const G=-9.8;CRB.forEach((d,q)=>{const tt=Math.max(0,(kf-d.td)/30);let x=d.vx*tt*0.3,y=d.y+d.vy*tt+0.5*G*tt*tt;if(y<d.s){y=d.s;}
      DM.position.set(x+(d.vx<0?-0.95*e:0.05*e),kf<d.td?-5:y,d.z);DM.rotation.set(d.rx+tt*5,d.ry,0);DM.scale.setScalar(d.s);DM.updateMatrix();crumbs.setMatrixAt(q,DM.matrix);});crumbs.instanceMatrix.needsUpdate=true;}
  const shk=mode==='cut'&&kf>=1&&kf<6?(6-kf)/5*0.02:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,0);
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;rig.scale.setScalar(1);cake.scale.setScalar(sc);
  R.render(scene,cam);paint();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 3 · THE KNIFE',tension:true,h2:'BEFORE THE KNIFE TOUCHES IT 🔪',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
