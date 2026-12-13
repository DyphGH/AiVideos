// Hit0Ms "aprox" #06 — MARTELO → GLOBO DE NEVE em 3D realista (three.js). Base: v03 (estilhaçar) + v05 (calibração do toque, poça, rewind invertido).
// Um globo de neve de Natal (esfera de vidro com água, flocos a flutuar, mini cena numa base de madeira) numa mesa de madeira com luzes de Natal
// desfocadas atrás. Um martelinho (cabo de madeira, cabeça de aço) vem a balançar em câmara lenta de cima/direita.
// Toque exato: a face do martelo é tangente ao vidro no frame do 0ms (o ângulo do balanço é calibrado por bisseção em 3D: distância
// mínima vértices-da-cabeça ↔ esfera = 0). Nesse frame aparece a palavra secreta impressa no vidro.
// Depois: k=1-2 fissuras no vidro a partir do toque, k>=3 o vidro estilhaça em centenas de cacos, a água rebenta (gotas + poça na mesa)
// e a neve espalha-se. Tremor. Rewind volta a explosão para trás e o globo seguinte cresce.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const _A=[
  {word:'JINGLE',scene:'tree',    R:0.86,base:'walnut',water:0xdff0ff},
  {word:'FROSTY',scene:'snowman', R:0.86,base:'red',   water:0xe6f2ff},
  {word:'COZY',  scene:'cottage', R:0.86,base:'cream', water:0xfff3dc},
  {word:'LEGEND',scene:'village', R:0.93,base:'gold',  water:0xfff0c8}];const MAP=[1, 2, 0, 1, 3];const attempts=MAP.map((m,i)=>({..._A[m],word:i===MAP.length-1?'H':'PERFECT'}));
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x120c0c,16,34);const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.7;
const rnd=(()=>{let s=29;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// fundo: sala escura com luzes de Natal desfocadas (bokeh quente)
{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,960);gr.addColorStop(0,'#0b0a10');gr.addColorStop(.45,'#1d1416');gr.addColorStop(1,'#070506');g.fillStyle=gr;g.fillRect(0,0,540,960);
  const cols=['255,190,90','255,150,60','255,220,150','255,90,70','120,200,120','255,240,200'];
  for(let i=0;i<70;i++){const x=rnd()*540,y=120+rnd()*520,r=8+rnd()*34,col=cols[Math.floor(rnd()*cols.length)];const a=0.12+rnd()*0.35;
    const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(.75,`rgba(${col},${a*0.7})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();}
  const t=tex(cv);scene.background=t;}
const CAMP=new THREE.Vector3(0,2.7,11.8),LOOK=new THREE.Vector3(0,1.08,0);const cam=new THREE.PerspectiveCamera((W>H?30*0.84:30),W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
const key=new THREE.DirectionalLight(0xfff1de,2.8);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=5;key.shadow.bias=-0.0005;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,2.0);rim.position.set(5,4,-5);scene.add(rim);
const fill=new THREE.DirectionalLight(0xffc89a,0.6);fill.position.set(3,1,7);scene.add(fill);
const warm=new THREE.PointLight(0xffa040,6,6,2);warm.position.set(-1.6,1.4,-1.2);scene.add(warm);
// ---------- mesa de madeira ----------
function woodTex(base,dark,light,rep){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,1024,512);
  for(let i=0;i<170;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?dark:light;g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}
const table=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:woodTex('#4a2c18','#22120a','#7a4a2a',4),roughness:0.45,clearcoat:0.6,clearcoatRoughness:0.25}));
table.rotation.x=-PI/2;table.receiveShadow=true;scene.add(table);
// ---------- globo: base (torno) + vidro + cena ----------
const BASEH=0.5;
const gl=new THREE.Group();scene.add(gl);   // origem = centro da mesa debaixo do globo
const baseMats={walnut:new THREE.MeshPhysicalMaterial({map:woodTex('#5b3319','#2a1408','#8a5530',1),roughness:0.3,clearcoat:1,clearcoatRoughness:0.08}),
  red:new THREE.MeshPhysicalMaterial({color:0x8e0f16,roughness:0.25,clearcoat:1,clearcoatRoughness:0.05}),
  cream:new THREE.MeshPhysicalMaterial({color:0xefe6d2,roughness:0.35,clearcoat:1,clearcoatRoughness:0.06}),
  gold:new THREE.MeshPhysicalMaterial({color:0xe3b04a,metalness:1,roughness:0.18,clearcoat:0.6,clearcoatRoughness:0.08})};
const brass=new THREE.MeshPhysicalMaterial({color:0xd8a845,metalness:1,roughness:0.22});
let baseMesh,ringMesh;
function baseGeo(Rg){const s=Rg/0.86;const P=[[0,0],[0.86,0],[0.9,0.03],[0.9,0.09],[0.84,0.13],[0.8,0.22],[0.74,0.36],[0.7,0.44],[0.66,0.47],[0.6,0.5],[0,0.5]].map(p=>new THREE.Vector2(p[0]*s,p[1]));
  return new THREE.LatheGeometry(P,120);}
// vidro (transmissão: vê-se a cena lá dentro, refratada)
const glassM=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:0.03,transmission:1,thickness:0.6,ior:1.33,attenuationColor:new THREE.Color(0xdff0ff),attenuationDistance:6,
  specularIntensity:1,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:0.02,transparent:false});
const glass=new THREE.Mesh(new THREE.SphereGeometry(1,128,96),glassM);gl.add(glass);
// fissuras (k=1,2) e palavra (k=0): cascas finas por cima do vidro
const crackM=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false});const crackShell=new THREE.Mesh(new THREE.SphereGeometry(1.004,128,96),crackM);crackShell.renderOrder=8;gl.add(crackShell);
const wordM=new THREE.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:0.35,metalness:0});
const WPH=0.62,WTH0=0.98,WTH1=0.62;   // patch da palavra: meia-largura em phi, theta de cima e altura
const wordShell=new THREE.Mesh(new THREE.SphereGeometry(1.006,96,48,PI/2-WPH,2*WPH,WTH0,WTH1),wordM);wordShell.renderOrder=9;gl.add(wordShell);
const scn=new THREE.Group();gl.add(scn);   // mini cena (dentro do vidro)
// ---------- mini cenas ----------
const M=(o)=>new THREE.MeshStandardMaterial(o);const P=(o)=>new THREE.MeshPhysicalMaterial(o);
const snowM=P({color:0xfbfdff,roughness:0.75,sheen:0.6,sheenColor:new THREE.Color(0xffffff)});
const greenM=M({color:0x1d5a2c,roughness:0.7}),greenM2=M({color:0x2a7338,roughness:0.7}),trunkM=M({color:0x5a3418,roughness:0.85});
const goldM=P({color:0xffcf4a,metalness:1,roughness:0.15,emissive:0x5a3a00,emissiveIntensity:0.6});
const redM=P({color:0xc8101c,metalness:0.3,roughness:0.15,clearcoat:1}),blueM=P({color:0x2050c8,metalness:0.3,roughness:0.15,clearcoat:1});
const coalM=M({color:0x111111,roughness:0.5}),carrotM=M({color:0xf07a18,roughness:0.6}),hatM=M({color:0x151515,roughness:0.45});
const scarfM=M({color:0xc0141c,roughness:0.8}),scarfM2=M({color:0x1c7a3a,roughness:0.8});
const wallM=M({color:0x9a3a22,roughness:0.85}),woodM=M({color:0x6b3e1e,roughness:0.8}),winM=new THREE.MeshStandardMaterial({color:0xffc860,emissive:0xffa630,emissiveIntensity:2.2});
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
function tree(h){const t=new THREE.Group();const tr=mesh(new THREE.CylinderGeometry(0.035*h,0.045*h,0.18*h,12),trunkM);tr.position.y=0.09*h;t.add(tr);
  const tiers=[[0.36,0.42,0.15],[0.29,0.36,0.37],[0.21,0.3,0.57],[0.13,0.24,0.75]];
  tiers.forEach(([r,hh,y],q)=>{const co=mesh(new THREE.ConeGeometry(r*h,hh*h,28,1),q%2?greenM2:greenM);co.position.y=(y+hh/2)*h;t.add(co);
    const sc=mesh(new THREE.ConeGeometry(r*h*0.55,hh*h*0.42,28,1,true),snowM);sc.position.y=(y+hh*0.79)*h;t.add(sc);
    const nb=6-q;for(let b=0;b<nb;b++){const a=b/nb*2*PI+q*0.7;const ba=mesh(new THREE.SphereGeometry(0.03*h,12,8),[redM,goldM,blueM][(b+q)%3]);const rr=r*h*0.78;ba.position.set(Math.cos(a)*rr,(y+0.06)*h,Math.sin(a)*rr);t.add(ba);}});
  const st=new THREE.Shape();for(let q=0;q<10;q++){const a=PI/2+q*PI/5,rr=(q%2?0.035:0.085)*h;q?st.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):st.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}
  const star=mesh(new THREE.ExtrudeGeometry(st,{depth:0.02*h,bevelEnabled:true,bevelThickness:0.008*h,bevelSize:0.006*h,bevelSegments:2}),goldM);star.position.set(0,1.02*h,-0.01*h);t.add(star);return t;}
function snowman(h){const t=new THREE.Group();const s=[[0.2,0.2],[0.15,0.5],[0.11,0.74]];for(const [r,y] of s){const b=mesh(new THREE.SphereGeometry(r*h,40,28),snowM);b.position.y=y*h;t.add(b);}
  for(const sx of [-1,1]){const e=mesh(new THREE.SphereGeometry(0.014*h,10,8),coalM);e.position.set(sx*0.04*h,0.77*h,0.098*h);t.add(e);}
  for(let q=0;q<3;q++){const b=mesh(new THREE.SphereGeometry(0.016*h,10,8),coalM);b.position.set(0,(0.44+q*0.07)*h,(0.147-Math.abs(q-1)*0.004)*h);t.add(b);}
  const n=mesh(new THREE.ConeGeometry(0.02*h,0.12*h,14),carrotM);n.rotation.x=PI/2;n.position.set(0,0.73*h,0.16*h);t.add(n);
  const sc=mesh(new THREE.TorusGeometry(0.115*h,0.03*h,12,32),scarfM);sc.rotation.x=PI/2;sc.position.y=0.64*h;t.add(sc);
  const tail=mesh(new THREE.BoxGeometry(0.05*h,0.16*h,0.02*h),scarfM2);tail.position.set(0.07*h,0.57*h,0.11*h);tail.rotation.z=0.25;t.add(tail);
  const br=mesh(new THREE.CylinderGeometry(0.16*h,0.16*h,0.015*h,32),hatM);br.position.y=0.83*h;t.add(br);
  const tp=mesh(new THREE.CylinderGeometry(0.095*h,0.1*h,0.17*h,32),hatM);tp.position.y=0.92*h;t.add(tp);
  const bd=mesh(new THREE.CylinderGeometry(0.102*h,0.102*h,0.035*h,32),scarfM);bd.position.y=0.86*h;t.add(bd);
  for(const sx of [-1,1]){const arm=mesh(new THREE.CylinderGeometry(0.008*h,0.012*h,0.25*h,6),trunkM);arm.position.set(sx*0.24*h,0.56*h,0);arm.rotation.z=sx*1.0;t.add(arm);}
  return t;}
function cottage(h){const t=new THREE.Group();const w=0.5*h,d=0.38*h,wh=0.3*h;
  const walls=mesh(new THREE.BoxGeometry(w,wh,d),wallM);walls.position.y=wh/2;t.add(walls);
  const rs=new THREE.Shape();rs.moveTo(-w/2-0.04*h,0);rs.lineTo(0,0.24*h);rs.lineTo(w/2+0.04*h,0);rs.lineTo(-w/2-0.04*h,0);
  const roof=mesh(new THREE.ExtrudeGeometry(rs,{depth:d+0.08*h,bevelEnabled:false}),snowM);roof.position.set(0,wh,-d/2-0.04*h);t.add(roof);
  const eave=mesh(new THREE.BoxGeometry(w+0.1*h,0.025*h,d+0.1*h),woodM);eave.position.y=wh+0.005*h;t.add(eave);
  const ch=mesh(new THREE.BoxGeometry(0.07*h,0.16*h,0.07*h),wallM);ch.position.set(0.13*h,wh+0.17*h,-0.05*h);t.add(ch);
  const door=mesh(new THREE.BoxGeometry(0.09*h,0.16*h,0.01*h),woodM);door.position.set(-0.08*h,0.08*h,d/2+0.003*h);t.add(door);
  for(const [x,y] of [[0.11,0.17],[-0.08,0.235]]){const wi=mesh(new THREE.PlaneGeometry(0.08*h,0.08*h),winM,false);wi.position.set(x*h,y*h*(x<0?0.9:1),d/2+0.006*h);if(x<0){wi.scale.set(0.6,0.5,1);wi.position.y=0.21*h;}t.add(wi);}
  const sw=mesh(new THREE.PlaneGeometry(0.09*h,0.09*h),winM,false);sw.position.set(w/2+0.004*h,0.15*h,0);sw.rotation.y=PI/2;t.add(sw);
  const pl=new THREE.PointLight(0xffa030,0.6,1.2,2);pl.position.set(0,0.15*h,d/2+0.15*h);t.add(pl);
  return t;}
function sceneFor(kind,Rg){const g=new THREE.Group();
  // monte de neve no fundo do globo
  const yb=-Math.sqrt(Rg*Rg-(0.6*Rg/0.86*0.86)**2);
  const mound=mesh(new THREE.SphereGeometry(Rg*0.97,64,24,0,2*PI,PI*0.66,PI*0.34),snowM);g.add(mound);
  const yTop=-Math.cos(PI*0.34)*Rg*0.97;   // topo do monte (y local do centro do globo)
  {const cg=new THREE.CircleGeometry(Math.sin(PI*0.34)*Rg*0.97,64,0,2*PI);const p=cg.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q);p.setZ(q,0.025*Math.sin(x*9)*Math.cos(y*7)+0.04*(1-(x*x+y*y)/(Rg*Rg*0.85)));}cg.computeVertexNormals();
   const top=mesh(cg,snowM);top.rotation.x=-PI/2;top.position.y=yTop;g.add(top);}
  const add=(o,x,z,ry=0)=>{o.position.set(x,yTop-0.01,z);o.rotation.y=ry;g.add(o);};
  if(kind==='tree'){add(tree(0.9*Rg),0,-0.05);for(const [x,z,cl] of [[0.28,0.22,redM],[-0.3,0.18,blueM],[0.05,0.33,goldM]]){const b=mesh(new THREE.BoxGeometry(0.11,0.09,0.11),cl);b.position.set(x,yTop+0.035,z);b.rotation.y=x*3;g.add(b);
      const rb=mesh(new THREE.BoxGeometry(0.115,0.092,0.025),goldM);rb.position.copy(b.position);rb.rotation.y=b.rotation.y;g.add(rb);}}
  else if(kind==='snowman'){add(snowman(1.0*Rg),0,0.02,-0.25);add(tree(0.5*Rg),-0.42,-0.22);add(tree(0.42*Rg),0.45,-0.2);}
  else if(kind==='cottage'){add(cottage(1.25*Rg),0,-0.05,-0.35);add(tree(0.55*Rg),-0.45,0.05);add(tree(0.45*Rg),0.47,0.12);}
  else{add(cottage(0.85*Rg),-0.18,-0.25,-0.3);add(tree(0.72*Rg),0.34,-0.2);add(snowman(0.52*Rg),-0.12,0.3,0.3);add(tree(0.38*Rg),-0.52,0.05);}
  return {g,yTop};}
// ---------- flocos de neve (dentro do globo) ----------
const NF=320;const flakeM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.6,emissive:0xffffff,emissiveIntensity:0.25});
const flakes=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),flakeM,NF);flakes.castShadow=false;scene.add(flakes);
const FL=[];for(let i=0;i<NF;i++){let x,y,z;do{x=rnd()*2-1;y=rnd()*2-1;z=rnd()*2-1;}while(x*x+y*y+z*z>0.85);FL.push({x,y,z,s:0.008+rnd()*0.014,ph:rnd()*9,sp:0.05+rnd()*0.08,
  vx:(rnd()-.5)*2.2,vy:rnd()*2.0,vz:(rnd()-.3)*2.2,rx:rnd()*6,ry:rnd()*6});}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=new THREE.Vector3(),_s=new THREE.Vector3();
// ---------- martelo ----------
const steel=new THREE.MeshPhysicalMaterial({color:0xc9ced6,metalness:1,roughness:0.16,envMapIntensity:2.6,clearcoat:0.3});
const hammer=new THREE.Group();scene.add(hammer);   // origem = pivô (mão), +y ao longo do cabo até à cabeça, cabeça ao longo de x (face de bater em -x)
const HL=2.0,HR=0.16,HHL=0.78;   // comprimento do cabo, raio e comprimento da cabeça
let headVerts=[];
{const hm=P({map:woodTex('#a8703c','#6a3e1a','#d09a60',1),roughness:0.4,clearcoat:0.7,clearcoatRoughness:0.2});
  const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new THREE.Vector2(0.05+0.018*Math.sin(t*PI)+0.012*(1-t),t*HL));}
  const handle=mesh(new THREE.LatheGeometry(pts,24),hm);hammer.add(handle);
  const grip=mesh(new THREE.CylinderGeometry(0.075,0.072,0.55,24),M({color:0x1a1a1a,roughness:0.9}));grip.position.y=0.3;hammer.add(grip);
  const head=new THREE.Group();head.position.y=HL;hammer.add(head);
  const body=mesh(new THREE.CylinderGeometry(HR*0.86,HR*0.86,HHL*0.55,40),steel);body.rotation.z=PI/2;body.position.x=0.03;head.add(body);
  const neck=mesh(new THREE.CylinderGeometry(HR*0.8,HR,0.12,40),steel);neck.rotation.z=-PI/2;neck.position.x=-HHL/2+0.12;head.add(neck);
  const face=mesh(new THREE.CylinderGeometry(HR,HR,0.08,48,1),steel);face.rotation.z=PI/2;face.position.x=-HHL/2+0.04;head.add(face);   // face de bater em x=-HHL/2
  const peen=mesh(new THREE.SphereGeometry(HR*0.8,32,20),steel);peen.position.x=HHL/2-0.06;peen.scale.set(0.9,1,1);head.add(peen);
  const wedge=mesh(new THREE.BoxGeometry(0.12,0.09,0.05),hm);wedge.position.y=0.06;head.add(wedge);
  hammer.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(hammer.matrixWorld).invert();
  for(const o of [face,neck,body,peen]){o.updateMatrixWorld(true);const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);const p=o.geometry.attributes.position;
    for(let q=0;q<p.count;q++)headVerts.push(new THREE.Vector3().fromBufferAttribute(p,q).applyMatrix4(m));}
  // ponto central da face (garantido)
  headVerts.push(new THREE.Vector3(-HHL/2,HL,0));}
// ---------- cacos de vidro ----------
const shardM=new THREE.MeshPhysicalMaterial({color:0xeef6ff,metalness:0,roughness:0.02,transparent:true,opacity:0.2,envMapIntensity:2.8,specularIntensity:1,clearcoat:1,side:THREE.DoubleSide,depthWrite:false});
const shardEdgeM=new THREE.MeshPhysicalMaterial({color:0xbfdcff,roughness:0.05,transparent:true,opacity:0.28,envMapIntensity:2,side:THREE.DoubleSide,depthWrite:false});
const shardG=new THREE.Group();scene.add(shardG);let shards=[];
const waterM=new THREE.MeshPhysicalMaterial({color:0xeaf4ff,roughness:0.02,transparent:true,opacity:0.42,clearcoat:1,clearcoatRoughness:0.02,specularIntensity:1,envMapIntensity:2.2,depthWrite:false});
// poça/bolha de água (lente do v05)
function puddleGeo(seed,sgn){let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};const ph=[r()*9,r()*9,r()*9,r()*9];
  const Rr=a=>1+0.10*Math.sin(3*a+ph[0])+0.07*Math.sin(5*a+ph[1])+0.035*Math.sin(9*a+ph[2])+0.02*Math.sin(15*a+ph[3]);
  const NR=22,NA=140,pos=[],idx=[];pos.push(0,sgn,0);
  for(let i=1;i<=NR;i++){const rho=i/NR;const h=Math.pow(1-rho*rho,0.5);for(let j=0;j<NA;j++){const a=j/NA*2*PI,R0=Rr(a);pos.push(rho*R0*Math.cos(a),sgn*h,rho*R0*Math.sin(a));}}
  for(let j=0;j<NA;j++){const a=1+j,b=1+(j+1)%NA;sgn>0?idx.push(0,b,a):idx.push(0,a,b);}
  for(let i=1;i<NR;i++)for(let j=0;j<NA;j++){const a=1+(i-1)*NA+j,b=1+(i-1)*NA+(j+1)%NA,cc=1+i*NA+j,d=1+i*NA+(j+1)%NA;sgn>0?idx.push(a,b,cc,b,d,cc):idx.push(a,cc,b,b,cc,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;}
const blob=new THREE.Group();const blobT=new THREE.Mesh(puddleGeo(77,1),waterM),blobB=new THREE.Mesh(puddleGeo(77,-1),waterM);blobT.renderOrder=blobB.renderOrder=5;blob.add(blobT,blobB);scene.add(blob);
const drops=[];{const sg=new THREE.SphereGeometry(1,14,10);for(let i=0;i<110;i++){const m=new THREE.Mesh(sg,waterM);m.renderOrder=6;scene.add(m);
  const a=rnd()*2*PI,el=(rnd()-.2)*1.4;drops.push({m,dir:new THREE.Vector3(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)),sp:1.2+rnd()*3.2,s:0.012+rnd()*0.03,td:rnd()*2});}}
// ---------- nível ----------
let A=attempts[0],cur=-1,RG=0.86,C=new THREE.Vector3(),N=new THREE.Vector3(),IMP=new THREE.Vector3(),THC=0,crackT1=null,crackT2=null,wordT=null,curScene=null;
const SW=0.62;   // amplitude do balanço (rad) na aproximação
const hamBase=new THREE.Matrix4();let PIV=new THREE.Vector3();
function hamPose(th){// matriz do martelo para o ângulo th (0 = face centrada tangente no ponto de impacto)
  const rot=new THREE.Matrix4().makeRotationZ(th);const m=hamBase.clone().multiply(rot);m.setPosition(PIV);return m;}
function minGap(th){const m=hamPose(th);let g=1e9;for(const v of headVerts){_p.copy(v).applyMatrix4(m);g=Math.min(g,_p.distanceTo(C)-RG);}return g;}
const _v=new THREE.Vector3();function scr(p){_v.copy(p).project(cam);return [(_v.x+1)/2*W,(1-_v.y)/2*H];}
function crackCanvas(stage){const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;const g=cv.getContext('2d');
  // uv da esfera: x=-cos(phi)sin(th), y=cos(th), z=sin(phi)sin(th); u=phi/2pi, v=1-th/pi
  const n=N;const th=Math.acos(n.y),phi=Math.atan2(n.z,-n.x);const u0=((phi/(2*PI))%1+1)%1,v0=1-th/PI;const X0=u0*2048,Y0=(1-v0)*1024;
  const sx=1/Math.max(0.25,Math.sin(th));let s=stage*31+7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  g.lineCap='round';g.lineJoin='round';
  const walk=(x,y,a,len,w,dep)=>{const ps=[[x,y]];let L=0;while(L<len){const st=10+r()*18;a+=(r()-.5)*0.7;x+=Math.cos(a)*st*sx;y+=Math.sin(a)*st;L+=st;ps.push([x,y]);
      if(dep<2&&r()<0.08)walk(x,y,a+(r()<.5?1:-1)*(0.5+r()*0.7),(len-L)*0.55,w*0.7,dep+1);}
    for(const [col,ww] of [['rgba(20,30,45,0.35)',w*2.2],['rgba(255,255,255,0.97)',w],['rgba(170,200,230,0.6)',w*0.4]]){g.strokeStyle=col;g.lineWidth=ww;g.beginPath();ps.forEach(([px,py],q)=>{for(const off of [-2048,0,2048]){}q?g.lineTo(px,py):g.moveTo(px,py);});g.stroke();}};
  const NR=stage===1?12:20,len=stage===1?320:700;
  for(let k=0;k<NR;k++)walk(X0,Y0,k/NR*2*PI+r()*0.3,len*(0.5+r()*0.7),stage===1?4.5:5.5,0);
  // anéis concêntricos (teia de aranha)
  for(const rr of stage===1?[26,60,110]:[26,60,110,180,270]){g.strokeStyle='rgba(255,255,255,0.8)';g.lineWidth=2.4;g.beginPath();for(let q=0;q<=40;q++){const a=q/40*2*PI;const rj=rr*(0.8+r()*0.4);const px=X0+Math.cos(a)*rj*sx,py=Y0+Math.sin(a)*rj;q?g.lineTo(px,py):g.moveTo(px,py);}g.stroke();}
  // ponto esmagado
  const rg=g.createRadialGradient(X0,Y0,0,X0,Y0,26);rg.addColorStop(0,'rgba(255,255,255,0.95)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.save();g.translate(X0,Y0);g.scale(sx,1);g.translate(-X0,-Y0);g.beginPath();g.arc(X0,Y0,26,0,2*PI);g.fill();g.restore();
  return tex(cv);}
function wordCanvas(word){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');
  // o patch cobre 2*WPH em phi e WTH1 em theta; compensar o esticamento para as letras ficarem proporcionais
  const ky=(1024/(2*WPH))/(512/WTH1);g.save();g.translate(512,270);g.scale(1,1/ky);
  let fs=300;g.font=`400 ${fs}px Anton`;const mw=820;const w0=g.measureText(word).width;if(w0>mw)fs*=mw/w0;g.font=`400 ${fs}px Anton`;g.textAlign='center';g.textBaseline='middle';
  g.lineJoin='round';g.lineWidth=fs*0.12;g.strokeStyle='rgba(120,8,14,0.95)';g.strokeText(word,0,0);
  const gr=g.createLinearGradient(0,-fs/2,0,fs/2);gr.addColorStop(0,'#fff8e0');gr.addColorStop(1,'#ffd24a');g.fillStyle=gr;g.fillText(word,0,0);g.restore();
  g.font='400 46px Mono';g.textAlign='center';g.fillStyle='rgba(255,240,200,0.95)';g.fillText('❄ 0 ms ❄',512,66);
  return tex(cv);}
function fragGrid(){const out=[];const NU=30,NV=16;const iu=(Math.atan2(N.z,-N.x)/(2*PI)+1)%1,iv=Math.acos(N.y)/PI;
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const u0=i/NU,u1=(i+1)/NU,v0=j/NV*0.86,v1=(j+1)/NV*0.86;const du=Math.min(Math.abs(u0+.5/NU-iu),1-Math.abs(u0+.5/NU-iu)),dv=Math.abs((v0+v1)/2-iv);
    const near=Math.hypot(du*2,dv)<0.2;const sub=near?2:1;
    for(let a=0;a<sub;a++)for(let b=0;b<sub;b++){const ua=u0+(u1-u0)*a/sub,ub=u0+(u1-u0)*(a+1)/sub,va=v0+(v1-v0)*b/sub,vb=v0+(v1-v0)*(b+1)/sub;const flip=((i*13+j*7+a+b)%2)===0;
      if(!near&&(i*7+j*3)%4===0)out.push({ua,ub,va,vb,tri:0});else{out.push({ua,ub,va,vb,tri:flip?1:3});out.push({ua,ub,va,vb,tri:flip?2:4});}}}
  return out;}
function fragGeo(f){const n=4;const pos=[],idx=[];const TH=0.025;
  const Pt=(u,v,inset)=>{const r=RG-inset;const ph=u*2*PI,th=v*PI;return [-Math.cos(ph)*Math.sin(th)*r,Math.cos(th)*r,Math.sin(ph)*Math.sin(th)*r];};
  const jitU=(u,v)=>u+Math.sin(u*91.7+v*47.3)*0.18*(f.ub-f.ua),jitV=(u,v)=>v+Math.sin(u*63.1+v*29.9)*0.22*(f.vb-f.va);
  const map=(x,y)=>{let s=x/n,t=y/n;if(f.tri===1){t=t*s;}else if(f.tri===2){s=s*t;}else if(f.tri===3){t=t*(1-s);}else if(f.tri===4){s=Math.max(1-(1-s)*t,1-t);}return [f.ua+(f.ub-f.ua)*s,f.va+(f.vb-f.va)*t];};
  for(const inset of [0,TH])for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){let [u,v]=map(x,y);if(x===0||x===n||y===0||y===n){u=jitU(u,v);v=Math.max(0.001,jitV(u,v));}pos.push(...Pt(u,v,inset));}
  const L=(n+1)*(n+1);for(let s=0;s<2;s++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=s*L+y*(n+1)+x,b=a+1,c2=a+n+1,d=c2+1;if(s)idx.push(a,c2,b,b,c2,d);else idx.push(a,b,c2,b,d,c2);}
  const edge=[];for(let x=0;x<n;x++)edge.push([x,0]);for(let y=0;y<n;y++)edge.push([n,y]);for(let x=n;x>0;x--)edge.push([x,n]);for(let y=n;y>0;y--)edge.push([0,y]);
  const eidx=[];for(let k=0;k<edge.length;k++){const [x0,y0]=edge[k],[x1,y1]=edge[(k+1)%edge.length];const a=y0*(n+1)+x0,b=y1*(n+1)+x1;eidx.push(a,b,a+L,b,b+L,a+L);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx.concat(eidx));g.addGroup(0,idx.length,0);g.addGroup(idx.length,eidx.length,1);g.computeVertexNormals();
  g.computeBoundingBox();const ctr=new THREE.Vector3();g.boundingBox.getCenter(ctr);g.translate(-ctr.x,-ctr.y,-ctr.z);return {g,ctr};}
function buildShards(){for(const s of shards)s.mesh.geometry.dispose();shardG.clear();shards=[];K.setSeed(4321+cur);const imp=N.clone().multiplyScalar(RG);
  for(const f of fragGrid()){const {g,ctr}=fragGeo(f);const m=new THREE.Mesh(g,[shardM,shardEdgeM]);m.renderOrder=7;shardG.add(m);
    const out=ctr.clone().normalize();const toImp=ctr.clone().sub(imp);const dI=toImp.length();const push=Math.max(0,1.3-dI)*3.4;
    const vel=toImp.normalize().multiplyScalar(push*(0.8+K.rnd()*0.8)).add(out.multiplyScalar(1.6+K.rnd()*1.8)).add(new THREE.Vector3((K.rnd()-.5)*.5,0.4+K.rnd()*0.9,(K.rnd()-.5)*.5));
    shards.push({mesh:m,p0:ctr.clone().add(C),vel,rv:new THREE.Vector3(K.rnd()-.5,K.rnd()-.5,K.rnd()-.5).multiplyScalar(8+push*6),hi:ctr.y+C.y<BASEH+0.05});}}
function simShards(t){const G=-9.8;
  for(const s of shards){let x=s.p0.x,y=s.p0.y,z=s.p0.z,vx=s.vel.x,vy=s.vel.y,vz=s.vel.z;const dt=1/120;let st=0;
    for(let k=0;k<t;k+=dt){vy+=G*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;
      const fy=(Math.hypot(x-C.x,z-C.z)<RG*0.95)?BASEH+0.01:0.012;   // em cima da base ou na mesa
      if(y<fy){y=fy;vy*=-0.25;vx*=0.55;vz*=0.55;st+=dt;}}
    s.mesh.position.set(x,y,z);const k=Math.max(0,t-st*0.8);s.mesh.rotation.set(s.rv.x*k,s.rv.y*k,s.rv.z*k);}}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];RG=A.R;
  C.set(0,BASEH+RG*0.8,0);   // a esfera entra um pouco na base
  gl.position.set(0,0,0);glass.scale.setScalar(RG);glass.position.copy(C);crackShell.scale.setScalar(RG);crackShell.position.copy(C);wordShell.scale.setScalar(RG);wordShell.position.copy(C);
  glassM.attenuationColor.set(A.water);
  if(baseMesh){baseMesh.geometry.dispose();gl.remove(baseMesh);gl.remove(ringMesh);}
  baseMesh=mesh(baseGeo(RG),baseMats[A.base]);gl.add(baseMesh);
  ringMesh=mesh(new THREE.TorusGeometry(Math.sqrt(RG*RG-(RG*0.8)**2)+0.01,0.03,16,96),brass);ringMesh.rotation.x=PI/2;ringMesh.position.y=BASEH;gl.add(ringMesh);
  // placa de latão na frente da base
  if(curScene)scn.remove(curScene.g);curScene=sceneFor(A.scene,RG);scn.add(curScene.g);scn.position.copy(C);
  // ponto de impacto: direção de cima/direita no ecrã, na silhueta vista pela câmara (n·(cam−C)=R)
  cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);
  const d=CAMP.clone().sub(C);const dl=d.length();const e=d.clone().normalize();const want=new THREE.Vector3(Math.cos(0.8),Math.sin(0.8),0);const b=want.sub(e.clone().multiplyScalar(want.dot(e))).normalize();
  const be=RG/dl;N.copy(b.multiplyScalar(Math.sqrt(1-be*be))).addScaledVector(e,be).normalize();IMP.copy(C).addScaledVector(N,RG);
  // martelo: eixo da cabeça = N (face virada para o globo), cabo perpendicular a descer para a direita (mão fora do ecrã)
  const up=new THREE.Vector3(0,1,0).sub(N.clone().multiplyScalar(N.y)).normalize();const zz=new THREE.Vector3().crossVectors(N,up).normalize();
  hamBase.makeBasis(N,up,zz);const faceLocal=new THREE.Vector3(-HHL/2,HL,0).applyMatrix4(hamBase);PIV.copy(IMP).sub(faceLocal);
  // calibrar: o martelo roda de th<0 (afastado) até tocar; bisseção do primeiro contacto
  let lo=-SW,hi=0.3;for(let it=0;it<50;it++){const mid=(lo+hi)/2;if(minGap(mid)>0)lo=mid;else hi=mid;}THC=lo;
  const [ix,iy]=scr(IMP);console.error('CAL '+JSON.stringify({lvl:i,THC:+THC.toFixed(5),gap0:+minGap(THC).toFixed(5),gapPrev:[78,57,42,30].map(n=>+minGap(THC-SW/n).toFixed(4)),imp:[Math.round(ix),Math.round(iy)],C:scr(C).map(Math.round),top:Math.round(scr(C.clone().add(new THREE.Vector3(0,RG,0)))[1])}));
  for(const t of [crackT1,crackT2,wordT])if(t)t.dispose();crackT1=crackCanvas(1);crackT2=crackCanvas(2);wordT=wordCanvas(A.word);wordM.map=wordT;wordM.needsUpdate=true;
  buildShards();}
function placeFlakes(mode,t,T,sc){// mode 'in' (a flutuar dentro), 'out' (espalhados depois de partir, t segundos)
  for(let i=0;i<NF;i++){const f=FL[i];let x,y,z;
    if(mode==='in'||t<=0){x=f.x*RG*0.9+Math.sin(T*0.7+f.ph)*0.04;z=f.z*RG*0.9+Math.cos(T*0.6+f.ph)*0.04;y=((f.y+1-T*f.sp+f.ph*3)%2+2)%2-1;y=y*RG*0.85;const rr=Math.hypot(x,z);const mx=Math.sqrt(Math.max(0,RG*RG*0.8-y*y));if(rr>mx){x*=mx/rr;z*=mx/rr;}
      if(y<curScene.yTop+0.02)y=curScene.yTop+0.02;x=(x+C.x)*sc;y=(y+C.y)*sc;z=(z+C.z)*sc;}
    else{const x0=f.x*RG*0.9+C.x,y0=f.y*RG*0.85+C.y,z0=f.z*RG*0.9+C.z;const dr=1-Math.exp(-t*2.2);   // arrasto (flocos leves)
      x=x0+f.vx*dr/2.2*1.2;z=z0+f.vz*dr/2.2*1.2;y=y0+f.vy*dr/2.2-0.9*t*t;const fy=(Math.hypot(x-C.x,z-C.z)<RG*0.95)?BASEH+0.012:0.01;if(y<fy)y=fy;}
    _e.set(f.rx+T,f.ry,0);_q.setFromEuler(_e);_s.set(f.s,f.s*0.45,f.s);_p.set(x,y,z);_m.compose(_p,_q,_s);flakes.setMatrixAt(i,_m);}
  flakes.instanceMatrix.needsUpdate=true;}
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  let mode='whole',th=THC-SW,kf=0;
  if(st.phase==='approach'||st.phase==='contact')th=THC-SW*(1-st.u);
  else if(st.phase==='next')th=THC-SW;
  else if(st.phase==='after'){kf=st.k;mode=kf<3?'crack':'broken';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(25-1)*(1-p/0.5);mode=kf<3?'crack':'broken';}else th=THC-SW*K.inout((p-0.5)/0.5);}
  if(mode!=='whole'){// o martelo carrega, atravessa um bocadinho e ressalta
    if(kf<3)th=THC+0.012*kf;else th=THC+0.024+0.16*Math.sin(Math.min(1,(kf-3)/10)*PI/2)-0.3*Math.max(0,(kf-13)/12)**1.5;}
  const hm=hamPose(th);hammer.matrixAutoUpdate=false;hammer.matrix.copy(hm);hammer.matrixWorldNeedsUpdate=true;hammer.visible=st.phase!=='next'||st.w>0.0;
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;
  gl.scale.setScalar(sc);
  // vidro e água
  const whole=mode!=='broken';glass.visible=whole;crackShell.visible=mode==='crack';wordShell.visible=st.phase==='contact';
  if(mode==='crack'){crackM.map=kf<2?crackT1:crackT2;crackM.needsUpdate=true;}
  shardG.visible=mode==='broken';
  const tb=mode==='broken'?(kf-2)/30:0;
  if(mode==='broken')simShards(tb);
  placeFlakes(mode==='broken'?'out':'in',tb,T,sc);
  // água: bolha que perde a forma e espalha na mesa
  blob.visible=mode==='broken';
  if(blob.visible){const e=Math.min(1,tb/0.32)**2,sp=1-Math.pow(1-Math.min(1,Math.max(0,(tb-0.08)/0.6)),3);const S=RG*(0.9+2.2*sp),Ht=RG*(0.85*(1-e)+0.05*e)*(1-0.6*sp);const yc=(C.y-0.1)*(1-e)+0.004*e;
    blob.position.set(C.x-0.1*sp,yc,C.z+0.15*sp);blobT.scale.set(S,Ht,S*0.9);blobB.scale.set(S,Math.max(0.001,Ht*(1-e)),S*0.9);
    waterM.opacity=0.3-0.08*sp;}
  for(const d of drops){const tt=tb-d.td*0.02;if(mode!=='broken'||tt<=0){d.m.visible=false;continue;}d.m.visible=true;
    const p0=C.clone().addScaledVector(d.dir,RG*0.9);const v=d.dir.clone().multiplyScalar(d.sp).add(N.clone().multiplyScalar(-1.2));const G=-9.8;
    const y=p0.y+v.y*tt+0.5*G*tt*tt;if(y>0.006){d.m.position.set(p0.x+v.x*tt,y,p0.z+v.z*tt);const vv=Math.hypot(v.x,v.y+G*tt,v.z);d.m.scale.set(d.s,d.s*(1+Math.min(1.5,vv*0.25)),d.s);}
    else{const th2=(v.y+Math.sqrt(v.y*v.y+2*9.8*p0.y))/9.8;d.m.position.set(p0.x+v.x*th2,0.004,p0.z+v.z*th2);d.m.scale.set(d.s*2.6,d.s*0.3,d.s*2.6);}}
  // tremor
  const shk=mode!=='whole'&&kf<8?(8-kf)/8*0.03:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=T*0.2;
  R.render(scene,cam);c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(st.phase==='after'&&st.k>=1&&st.k<=3){c.fillStyle=`rgba(235,245,255,${0.22*(1-(st.k-1)/3)})`;c.fillRect(0,0,W,H);}}
const __handle=()=>{if(window.__noHandle)return;c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=12;c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();};
if(!window.__hp){window.__hp=true;const h0=window.hideUI;window.hideUI=()=>{window.__noHandle=true;h0&&h0();};}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 6 · THE HAMMER',tension:true,h2:'BEFORE THE GLASS SHATTERS ❄️',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw:async(st)=>{await draw(st);__handle();}};};
