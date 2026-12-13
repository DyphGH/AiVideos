// Hit0Ms "aprox" #18 (CHALLENGE #66, série VIRAL FOODS · EP 1) — GARFO → MOCHI GELADO em 3D realista (three.js). Base: v17 (gelatina).
// Mochi = cúpula macia e polvilhada (pele de mochi opaca com sheen) com gelado lá dentro; uma cor/sabor por nível (morango, matcha, manga, ube).
// O garfo desce; no 0ms a palavra aparece na parede da frente + covinha; depois afunda, o mochi parte-se em duas metades e vê-se o gelado.
// Semana de teste: tension:true + series (engine.html).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// col = cor da gelatina, att = cor de atenuação (miolo), ink/inkE = palavra
// col = pele do mochi, ice = gelado (miolo), ink/inkE = palavra
const attempts=[
  {word:'',col:'#ff86aa',ice:'#ff6f8e',ink:'#ffffff',inkE:'rgba(120,10,40,0.9)'},
  {word:'',col:'#86cc4e',ice:'#6fae3c',ink:'#ffffff',inkE:'rgba(20,60,0,0.9)'},
  {word:'',col:'#ffc43a',ice:'#ffae2a',ink:'#ffffff',inkE:'rgba(110,50,0,0.9)'},
  {word:'',col:'#a873ec',ice:'#8a52d6',ink:'#ffffff',inkE:'rgba(50,10,90,0.9)'},
  {word:'',col:'#ff86aa',ice:'#ff6f8e',ink:'#ffffff',inkE:'rgba(120,10,40,0.9)'},
  {word:'',col:'#86cc4e',ice:'#6fae3c',ink:'#ffffff',inkE:'rgba(20,60,0,0.9)'},
  {word:'',col:'#ffc43a',ice:'#ffae2a',ink:'#ffffff',inkE:'rgba(110,50,0,0.9)'},
  {word:'',col:'#a873ec',ice:'#8a52d6',ink:'#ffffff',inkE:'rgba(50,10,90,0.9)'},
  {word:'',col:'#ff86aa',ice:'#ff6f8e',ink:'#ffffff',inkE:'rgba(120,10,40,0.9)'},
  {word:'S',col:'#ffd23f',ice:'#ff9f1c',ink:'#ffffff',inkE:'rgba(110,50,0,0.95)'}];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.9;
const rnd=(()=>{let s=64;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,960);gr.addColorStop(0,'#140c1c');gr.addColorStop(.5,'#2a1a32');gr.addColorStop(1,'#08060c');g.fillStyle=gr;g.fillRect(0,0,540,960);
  const cols=['255,90,130','110,200,255','255,200,90','150,255,140','255,140,230'];
  for(let i=0;i<44;i++){const x=rnd()*540,y=140+rnd()*420,r=10+rnd()*34,col=cols[Math.floor(rnd()*cols.length)];const a=0.06+rnd()*0.18;
    const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(.75,`rgba(${col},${a*0.7})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();}
  scene.background=tex(cv);}
const CAMP=new THREE.Vector3(0,6.6,13.2),LOOK=new THREE.Vector3(0,0.82,0);const LAND=W>H;if(LAND){CAMP.set(0,5.2,10.4);LOOK.set(0,0.95,0);}const cam=new THREE.PerspectiveCamera(LAND?21:24.5,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
const key=new THREE.DirectionalLight(0xfff4e6,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,2.2);rim.position.set(5,4,-5);scene.add(rim);
const glint=new THREE.PointLight(0xfff0e0,46,14,2);glint.position.set(-1.8,3.2,4.0);scene.add(glint);
const fill=new THREE.DirectionalLight(0xffe2c8,0.7);fill.position.set(3,1,7);scene.add(fill);
// ---------- mesa de madeira ----------
function woodTex(base,dark,light,rep){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,1024,512);
  for(let i=0;i<170;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?dark:light;g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}
const table=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:woodTex('#5a3a22','#2e1a0c','#8a5a36',3),color:0x4a3a30,roughness:0.5,clearcoat:0.4,clearcoatRoughness:0.3}));
table.rotation.x=-PI/2;table.receiveShadow=true;scene.add(table);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- prato de porcelana ----------
const PR=1.72,PY=0.07,PF=1.22;   // raio, altura do fundo, raio do fundo plano
const plateM=new THREE.MeshPhysicalMaterial({color:0xf6f4f0,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05});
{const pr=[new THREE.Vector2(0.001,0),new THREE.Vector2(0.9,0),new THREE.Vector2(0.95,0.02),new THREE.Vector2(1.0,0.0),new THREE.Vector2(PR-0.05,0.1),new THREE.Vector2(PR,0.16),new THREE.Vector2(PR-0.03,0.19),
  new THREE.Vector2(PR-0.1,0.17),new THREE.Vector2(PF,PY+0.005),new THREE.Vector2(PF-0.1,PY),new THREE.Vector2(0.001,PY)];
  scene.add(mesh(new THREE.LatheGeometry(pr,200),plateM));}
const plateY=r=>r<PF-0.1?PY:r<PR-0.1?PY+(0.17-PY)*(r-(PF-0.1))/(PR-0.1-(PF-0.1)):0.17;
// ---------- perfil da gelatina (resample por comprimento de arco) ----------
const RB=1.04,RT=0.3,HF=0.92,CB=0.07,CT=0.15,NPf=150;const ECY=0.4,ERY=HF-ECY;
const prof=(()=>{const raw=[];const seg=(a,b,n)=>{for(let i=0;i<n;i++)raw.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);};
  const arc=(cx,cy,r,a0,a1,n)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;raw.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}};
  const t0=Math.asin(-ECY/ERY);const r0=RB*Math.cos(t0);
  seg([0.001,0],[r0,0],24);const NA=110;for(let q=0;q<NA;q++){const a=t0+(PI/2-t0)*q/NA;raw.push([Math.max(0.001,RB*Math.cos(a)),ECY+ERY*Math.sin(a)]);}raw.push([0.001,HF]);
  const w0=[RB*Math.cos(-0.05),ECY+ERY*Math.sin(-0.05)],w1=[RB*Math.cos(0.85),ECY+ERY*Math.sin(0.85)],ctc=[0.3,HF];
  const L=[0];for(let i=1;i<raw.length;i++)L.push(L[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));const LT=L[L.length-1];
  const pts=[];let j=0;for(let i=0;i<NPf;i++){const s=i/(NPf-1)*LT;while(j<raw.length-2&&L[j+1]<s)j++;const k=(s-L[j])/Math.max(1e-9,L[j+1]-L[j]);pts.push(new THREE.Vector2(raw[j][0]+(raw[j+1][0]-raw[j][0])*k,raw[j][1]+(raw[j+1][1]-raw[j][1])*k));}
  const vAt=(p)=>{let best=1e9,bi=0;raw.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<best){best=d;bi=i;}});return L[bi]/LT;};
  return {pts,LT,vW0:vAt(w0),vW1:vAt(w1),vT:vAt([ctc[0],HF]),ctcx:ctc[0]};})();
function surfH(r){let y=-1e9;const p=prof.pts;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];const lo=Math.min(a.x,b.x),hi=Math.max(a.x,b.x);if(r>=lo&&r<=hi&&hi>lo){const k=(r-a.x)/(b.x-a.x);y=Math.max(y,a.y+(b.y-a.y)*k);}}return y;}
// caneluras da forma (só na parede): raio × (1 + RA·cos(RN·φ)·w(y)); normais corrigidas analiticamente (sem costura)
const RA=0.0,RN=12;const sst=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const rw=y=>sst(0.0,0.14,y)*(1-sst(HF-0.24,HF-0.08,y));
function ridge(g,ph0=0){const p=g.attributes.position,n=g.attributes.normal;
  for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const r=Math.hypot(x,z);if(r<1e-5)continue;const ph=Math.atan2(x,z)+ph0;const w=rw(y);if(w<=0)continue;
    const f=1+RA*Math.cos(RN*ph)*w;p.setXYZ(q,x*f,y,z*f);
    if(n){const nx=n.getX(q),ny=n.getY(q),nz=n.getZ(q);const nh=Math.hypot(nx,nz);const k=RA*RN*Math.sin(RN*ph)*w*nh;const tx=z/r,tz=-x/r;   // φ̂ = (cosφ,0,−sinφ)
      let ax=nx+tx*k,ay=ny,az=nz+tz*k;const L=Math.hypot(ax,ay,az);n.setXYZ(q,ax/L,ay/L,az/L);}}
  p.needsUpdate=true;if(n)n.needsUpdate=true;}
// ---------- materiais / malhas da gelatina ----------
// pele de mochi: opaca, macia, polvilhada (amido) → roughness alta + sheen branco + grão fino
let powder;{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#b8b8b8';g.fillRect(0,0,512,512);
  for(let q=0;q<9000;q++){const v=150+Math.floor(rnd()*105);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1+rnd()*2);}powder=tex(cv,false);powder.wrapS=powder.wrapT=THREE.RepeatWrapping;powder.repeat.set(6,3);}
const bodyM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.62,roughnessMap:powder,bumpMap:powder,bumpScale:0.35,sheen:0.35,sheenColor:0xffffff,sheenRoughness:0.7,clearcoat:0.15,clearcoatRoughness:0.6,emissive:0x000000});
// face do corte: pele fina à volta + gelado lá dentro (textura feita por nível)
const cutM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.5,clearcoat:0.5,clearcoatRoughness:0.25,side:THREE.DoubleSide});
const pud=new THREE.Group();pud.matrixAutoUpdate=false;scene.add(pud);
const rot=new THREE.Group();pud.add(rot);
const halves=[];
for(const sgn of [1,-1]){const hg=new THREE.Group();hg.matrixAutoUpdate=false;rot.add(hg);
  const g=new THREE.LatheGeometry(prof.pts,110,sgn>0?0:PI,PI);{const pa=g.attributes.position;for(let q=0;q<pa.count;q++)if(Math.abs(pa.getX(q))<1e-6)pa.setX(q,0);}ridge(g);const body=mesh(g,bodyM);hg.add(body);
  const shp=new THREE.Shape();prof.pts.forEach((p,i)=>i?shp.lineTo(p.x,p.y):shp.moveTo(p.x,p.y));for(let i=prof.pts.length-1;i>=0;i--)shp.lineTo(-prof.pts[i].x,prof.pts[i].y);
  const cg=new THREE.ShapeGeometry(shp,8);{const p=cg.attributes.position;for(let q=0;q<p.count;q++)p.setX(q,p.getX(q)*(1+RA*rw(p.getY(q))));}
  {const p=cg.attributes.position,uv=cg.attributes.uv;for(let q=0;q<p.count;q++)uv.setXY(q,(p.getX(q)+RB)/(2*RB),p.getY(q)/HF);uv.needsUpdate=true;}
  cg.rotateY(sgn>0?-PI/2:PI/2);const cut=mesh(cg,cutM);hg.add(cut);
  halves.push({sgn,hg,body,cut,base:Float32Array.from(g.attributes.position.array),nbase:Float32Array.from(g.attributes.normal.array)});}
{const g=new THREE.LatheGeometry(prof.pts,240);ridge(g);const body=mesh(g,bodyM);rot.add(body);halves.push({whole:true,sgn:0,body,base:Float32Array.from(g.attributes.position.array),nbase:Float32Array.from(g.attributes.normal.array)});}
// palavra impressa na parede da frente (casca fininha só nessa zona; caneluras aplicadas depois de saber ROT)
const WPH=0.78;const wordM=new THREE.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:0.3});
const wpts=prof.pts.filter((p,i)=>{const v=i/(NPf-1);return v>=prof.vW0&&v<=prof.vW1;}).map(p=>new THREE.Vector2(p.x+0.008,p.y));
const wordShell=new THREE.Mesh(new THREE.LatheGeometry(wpts,96,-WPH,2*WPH),wordM);wordShell.renderOrder=9;pud.add(wordShell);
// ---------- garfo de inox (igual ao do v13) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.07,roughnessMap:brushed,envMapIntensity:3.4,clearcoat:0.4,clearcoatRoughness:0.05});
const fork=new THREE.Group();scene.add(fork);const FS=1.3;
const FD=new THREE.Vector3(0.3,0.78,-0.56).normalize();   // direção ponta → cabo
{const s=new THREE.Shape();const HW=0.15,TW=0.036,NT=4,GAP=(2*HW-NT*TW)/(NT-1),TL=0.56;
  const pts=[[0.64,-HW-0.006]];
  for(let i=0;i<NT;i++){const z0=-HW+i*(TW+GAP),z1=z0+TW,zc=(z0+z1)/2;
    pts.push([0.05,z0],[0.012,z0+0.012],[0,zc],[0.012,z1-0.012],[0.05,z1]);
    if(i<NT-1){pts.push([TL,z1]);for(let q=1;q<6;q++){const a=PI-PI*q/6;pts.push([TL+GAP/2*Math.sin(a)*0.9,(z1+z1+GAP)/2-GAP/2*Math.cos(a)]);}pts.push([TL,z1+GAP]);}}
  pts.push([0.64,HW+0.006]);
  const wd=x=>x<1.0?0.045+(HW-0.045)*Math.pow(1-(x-0.64)/0.36,1.6):0.045+0.09*Math.pow(Math.min(1,(x-1.0)/2.4),1.3);
  for(let q=0;q<=30;q++){const x=0.64+(3.4-0.64)*q/30;pts.push([x,wd(x)]);}
  for(let q=0;q<=12;q++){const a=PI/2-PI*q/12;pts.push([3.4+wd(3.4)*Math.cos(a)*0.8,wd(3.4)*Math.sin(a)]);}
  for(let q=30;q>=0;q--){const x=0.64+(3.4-0.64)*q/30;pts.push([x,-wd(x)]);}
  pts.forEach(([x,z],q)=>q?s.lineTo(x,-z):s.moveTo(x,-z));
  const g=new THREE.ExtrudeGeometry(s,{depth:0.03,bevelEnabled:true,bevelThickness:0.014,bevelSize:0.011,bevelSegments:4,curveSegments:8});g.translate(0,0,-0.015);g.rotateX(-PI/2);
  const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const b=x<0.9?0.07*Math.pow((0.9-x)/0.9,2):0;p.setXYZ(q,x,y-b+0.035*(z/HW)**2*(x<0.8?1:0),z);}
  g.computeVertexNormals();const m=new THREE.Mesh(g,steel);m.castShadow=true;m.scale.setScalar(FS);fork.add(m);
  const sz=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),FD).normalize();const ny=new THREE.Vector3().crossVectors(sz,FD);
  fork.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(FD,ny,sz));}
const D=1.1,SINK1=0.12,SINK2=HF-0.22;   // distância que desce até tocar; afundar antes de partir; afundar total
// ---------- pedacinhos de gelatina ----------
const NDp=46;const dropM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.35,clearcoat:0.6,clearcoatRoughness:0.2});
const drops=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),dropM,NDp);drops.castShadow=true;scene.add(drops);
const DL=[];for(let i=0;i<NDp;i++){const a=rnd()*2*PI,sp=0.45+rnd()*1.2;DL.push({a,v:new THREE.Vector3(Math.cos(a)*sp,1.0+rnd()*1.5,Math.sin(a)*sp+0.25),s:0.018+Math.pow(rnd(),2)*0.05,td:rnd()*0.1});}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_col=new THREE.Color(),_up=new THREE.Vector3(0,1,0);
function floorY(x,z){const r=Math.hypot(x,z);if(r<RT-0.05)return PY+HF;if(r<RB)return PY+surfH(r);if(r>PR)return 0.012;return plateY(r)+0.02;}
function sim(p0,v0,t){let x=p0.x,y=p0.y,z=p0.z,vx=v0.x,vy=v0.y,vz=v0.z;const dt=1/120;let land=-1;
  for(let k=0;k<t;k+=dt){if(land>=0)break;vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fy=floorY(x,z);if(y<fy&&vy<0){y=fy;land=k;}}
  return {x,y,z,vx,vy,vz,land};}
// ---------- nível ----------
let A=attempts[0],cur=-1,YC=0,ROT=0,wordT=null;const IMP=new THREE.Vector3(),IMPL=new THREE.Vector3();
const _v=new THREE.Vector3();function scr(p){_v.copy(p).project(cam);return [(_v.x+1)/2*W,(1-_v.y)/2*H];}
function calib(sx,sz){fork.position.set(sx,0,sz);fork.updateMatrixWorld(true);let best=-1e9,bp=null;const v=new THREE.Vector3();
  fork.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);const r=Math.hypot(v.x,v.z);if(r>=RB)continue;
    const need=PY+surfH(r)-v.y;if(need>best){best=need;bp=v.clone();}}});return {YC:best,bp};}
function gapAt(y){fork.position.y=y;fork.updateMatrixWorld(true);let g=1e9;const v=new THREE.Vector3();
  fork.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);const r=Math.hypot(v.x,v.z);if(r>=RB)continue;g=Math.min(g,v.y-(PY+surfH(r)));}});return g;}
let SX=0,SZ=0;
{// posição do garfo: os dentes tocam um pouco à frente do centro, e o corte passa pelo eixo do garfo
  const ax=new THREE.Vector3(FD.x,0,FD.z).normalize();
  let sx=0.2,sz=0.1;for(let it=0;it<4;it++){const {bp}=calib(sx,sz);const tgt=ax.clone().multiplyScalar(-0.12);sx+=tgt.x-bp.x;sz+=tgt.z-bp.z;}
  SX=sx;SZ=sz;ROT=Math.atan2(-ax.x,-ax.z);rot.rotation.y=ROT;
  ridge(wordShell.geometry,-ROT);wordShell.geometry.computeVertexNormals();}
function wordCanvas(word){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');
  const arcW=2*WPH*RB*0.97,hW=(prof.vW1-prof.vW0)*prof.LT;const ky=(1024/arcW)/(512/hW);g.save();g.translate(512,290);g.scale(1,1/ky);
  let fs=word.length<=1?420:300;g.font=`400 ${fs}px Anton`;const mw=660;const w0=g.measureText(word).width;if(w0>mw)fs*=mw/w0;g.font=`400 ${fs}px Anton`;g.textAlign='center';g.textBaseline='middle';
  g.lineJoin='round';g.lineWidth=fs*0.12;g.strokeStyle=A.inkE;g.strokeText(word,0,0);g.fillStyle=A.ink;g.fillText(word,0,0);g.restore();
  g.font='700 40px Mono';g.textAlign='center';g.fillStyle=A.ink;g.strokeStyle=A.inkE;g.lineWidth=8;g.strokeText('★ 0 ms ★',512,462);g.fillText('★ 0 ms ★',512,462);
  return tex(cv);}
let cutT=null;function cutCanvas(){const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');
  const P=(k)=>{g.beginPath();prof.pts.forEach((p,q)=>{const x=(p.x*k+RB)/(2*RB)*512,y=(1-(p.y*k+ (1-k)*0.06))*512/HF*HF;q?g.lineTo(x,512-(p.y*k+(1-k)*0.04)/HF*512):g.moveTo(x,512-(p.y*k+(1-k)*0.04)/HF*512);});
    for(let q=prof.pts.length-1;q>=0;q--){const p=prof.pts[q];g.lineTo((-p.x*k+RB)/(2*RB)*512,512-(p.y*k+(1-k)*0.04)/HF*512);}g.closePath();};
  g.fillStyle=A.col;g.fillRect(0,0,512,512);P(0.86);g.fillStyle=A.ice;g.fill();
  for(let q=0;q<260;q++){g.fillStyle=`rgba(255,255,255,${0.05+rnd()*0.12})`;g.beginPath();g.arc(rnd()*512,rnd()*512,1+rnd()*4,0,PI*2);g.fill();}
  return tex(cv);}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  _col.set(A.col);bodyM.color.copy(_col);bodyM.emissive.set(A.col).multiplyScalar(0.06);
  if(cutT)cutT.dispose();cutT=cutCanvas();cutM.map=cutT;cutM.needsUpdate=true;dropM.color.set(A.ice);
  cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);
  const cb=calib(SX,SZ);YC=cb.YC;IMP.set(cb.bp.x,cb.bp.y+YC,cb.bp.z);
  IMPL.set(IMP.x,IMP.y-PY,IMP.z).applyAxisAngle(_up,-ROT);
  fork.position.set(SX,YC,SZ);
  const [ix,iy]=scr(IMP);console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(5),gap0:+gapAt(YC).toFixed(5),gapPrev:[60,44,31,22].map(n=>+gapAt(YC+D/n).toFixed(4)),ROT:+ROT.toFixed(3),impL:[IMPL.x,IMPL.y,IMPL.z].map(x=>+x.toFixed(3)),imp:[Math.round(ix),Math.round(iy)]}));
  if(wordT)wordT.dispose();wordT=wordCanvas(A.word);wordM.map=wordT;wordM.needsUpdate=true;}
// covinha: deforma o topo à volta do ponto de toque (coords locais de rot)
let lastDent=-1;
function dent(depth){if(Math.abs(depth-lastDent)<1e-5)return;lastDent=depth;
  for(const h of halves){const g=h.body.geometry,p=g.attributes.position.array,b=h.base;
    if(depth<=0){p.set(b);g.attributes.normal.array.set(h.nbase);}
    else{const n=g.attributes.normal.array,nb=h.nbase,S2=0.24*0.24,RS=0.08*0.08;
      for(let q=0;q<p.length;q+=3){const x=b[q],y=b[q+1],z=b[q+2];const dx=x-IMPL.x,dz=z-IMPL.z,d2=dx*dx+dz*dz,d=Math.sqrt(d2)+1e-6;const top=Math.max(0,Math.min(1,(y-HF*0.55)/(HF*0.45)));
        const e=Math.exp(-d2/S2),er=Math.exp(-((d-0.28)**2)/RS);const hh=(-depth*e+0.14*depth*er)*top;p[q]=x;p[q+1]=y+hh;p[q+2]=z;
        const gr=(depth*e*2*d/S2-0.14*depth*er*2*(d-0.28)/RS)*top;const gx=gr*dx/d,gz=gr*dz/d;
        let nx=nb[q]-gx*nb[q+1],ny=nb[q+1],nz=nb[q+2]-gz*nb[q+1];const L=Math.hypot(nx,ny,nz);n[q]=nx/L;n[q+1]=ny/L;n[q+2]=nz/L;}}
    g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;}}
const jig=t=>Math.exp(-2.6*t)*Math.sin(2*PI*5.2*t);
const _M=new THREE.Matrix4(),_S=new THREE.Matrix4(),_T=new THREE.Matrix4(),_Z=new THREE.Matrix4();
function setPud(sc,shx,shz,sq){_T.makeTranslation(0,PY,0);_Z.makeScale(sc*(1+sq*0.5),sc*(1-sq),sc*(1+sq*0.5));_S.makeShear(0,0,shx,shz,0,0);pud.matrix.copy(_T).multiply(_S).multiply(_Z);pud.matrixWorldNeedsUpdate=true;}
function setHalf(h,sep,sh,sq){const s=h.sgn;_T.makeTranslation(s*sep,0,0);_S.makeShear(0,0,s*sh/HF,0,0,0);_Z.makeScale(1+sq*0.6,1-sq,1+sq*0.3);h.hg.matrix.copy(_T).multiply(_S).multiply(_Z);h.hg.matrixWorldNeedsUpdate=true;}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let mode='whole',sy=YC+D,kf=0;
  if(st.phase==='approach'||st.phase==='contact')sy=YC+D*(1-st.u);
  else if(st.phase==='next')sy=YC+D;
  else if(st.phase==='after'){kf=st.k;mode='hit';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(25-1)*(1-p/0.5);mode='hit';}else sy=YC+D*K.inout((p-0.5)/0.5);}
  const t=kf/30;let dd=0,sep=0,sh=0,sq=0,pshx=0,pshz=0,psq=0;
  if(st.phase==='contact'){dd=0.02;sy=YC-0.012;}
  if(mode==='hit'){
    const s1=Math.min(1,kf/3);sy=YC-0.012-SINK1*K.ease(s1);dd=0.02+SINK1*K.ease(s1);
    if(kf>3){const e=K.ease(Math.min(1,(kf-3)/7));sy=YC-0.012-SINK1-(SINK2-SINK1)*e;dd=(0.02+SINK1)*(1-e*0.6);
      const tj=Math.max(0,(kf-3)/30);sep=0.32*e;sh=0.15*e+0.13*jig(tj);sq=0.06*e+0.09*jig(tj+0.05);}
    pshx=0.1*jig(t);pshz=0.06*jig(t+0.05);psq=0.12*Math.exp(-2.6*t)*Math.cos(2*PI*5.2*t)*(kf>3?0.5:1);}
  dent(dd);
  const split=sep>0.002;for(const h of halves){if(h.whole){h.body.visible=!split;continue;}h.hg.visible=split;setHalf(h,sep,sh,sq);}
  // próxima gelatina: aparece com bounce (escala + squash a tremer)
  let sc=1;if(st.phase==='next'){const w=st.w;sc=0.6+0.4*K.ease(Math.min(1,w*1.6));psq=-0.12*Math.exp(-4*w)*Math.cos(2*PI*2.2*w);}
  setPud(sc,pshx,pshz,psq);
  fork.position.set(SX,sy,SZ);
  wordShell.visible=st.phase==='contact';
  const td=mode==='hit'?Math.max(0,(kf-3.5)/30):0;drops.visible=td>0;
  if(td>0){for(let q=0;q<NDp;q++){const d=DL[q];const tt=Math.max(0,td-d.td);const p0=_p.set(IMP.x,IMP.y+0.02,IMP.z);
      if(tt<=0){_m.makeScale(0.0001,0.0001,0.0001);drops.setMatrixAt(q,_m);continue;}
      const r=sim(p0,d.v,tt);let sxz=d.s,syy=d.s;
      if(r.land>=0){const k=Math.min(1,(tt-r.land)/0.12);const wob=Math.exp(-6*(tt-r.land))*Math.sin(2*PI*7*(tt-r.land));syy=d.s*(1-0.5*k+0.25*wob);sxz=d.s*(1+0.45*k-0.15*wob);_q.identity();}
      else{const vv=new THREE.Vector3(r.vx,r.vy,r.vz);const sp=vv.length();_q.setFromUnitVectors(_up,vv.normalize());syy=d.s*(1+Math.min(1.0,sp*0.18));sxz=d.s*0.9;}
      _s.set(sxz,syy,sxz);_m.compose(_p.set(r.x,r.y+syy*0.5*(r.land>=0?1:0),r.z),_q,_s);drops.setMatrixAt(q,_m);}
    drops.instanceMatrix.needsUpdate=true;}
  const shk=mode==='hit'&&kf>3&&kf<10?(10-kf)/7*0.02:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=T*0.25;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,240,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,LAND?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,LAND?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 1 · THE FORK',tension:true,h2:'BEFORE THE FORK SINKS IN 🍴',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
