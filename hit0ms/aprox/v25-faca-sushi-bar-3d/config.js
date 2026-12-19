// Hit0Ms "aprox" #25 (CHALLENGE #77, 19/12/2026 15:00) — FACA em 3D (three.js) num balcão de sushi japonês claro.
// Base do motor da faca: v15 (mesma lâmina, cabo novo estilo japonês: madeira clara + virola preta). Estrutura/UI: v23/v24 (tension).
// 4 objetos: pitaya (DRAGON), rolo de sushi gigante (ROLL), sabonete (BUBBLES), cunha de queijo (HAPPY).
// Cenário novo: balcão de hinoki muito claro, tábua de corte, parede shoji branca com noren magenta; luz alta e limpa.
// Toque exato: raycast vertical de cada vértice do gume (com a faca em y=0) contra o objeto inteiro → YC = altura em que a folga
// mínima é 0. No 0ms a faca fica em YC (gume encostado à superfície) e a palavra aparece "impressa" (decalque projetado da câmara).
// Depois: a faca atravessa até à tábua, o objeto abre em duas metades (clipping planes + tampa com o interior), sumo/migalhas.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'DRAGON',name:'🐉 DRAGON FRUIT',lc:'#ff2d8a',ink:'#ffffff',edge:'rgba(90,0,40,0.9)',part:'juice'},
  {word:'ROLL',name:'🍣 GIANT SUSHI',lc:'#ff2d8a',ink:'#ffffff',edge:'rgba(200,20,110,0.95)',part:'rice'},
  {word:'BUBBLES',name:'🧼 SOAP BAR',lc:'#ff2d8a',ink:'#3a0650',edge:'rgba(255,255,255,0.95)',part:'soap'},
  {word:'HAPPY',name:'🧀 CHEESE',lc:'#ff2d8a',ink:'#5a1800',edge:'rgba(255,255,255,0.95)',part:'cheese'}];
const D=0.95;
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.localClippingEnabled=true;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
scene.background=new THREE.Color(0xf2ebe2);
const rnd=(()=>{let s=77;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const mkcv=(w,h=w)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')];};
// parede: shoji (papel de arroz branco + grelha de madeira clara) com noren magenta em cima; desfocada
const WZ=-3.2;
{const [cv,g]=mkcv(1200,1000);const U=200;   // 1 unidade = 200 px; parede 6×5 (y de -0.16 a 4.84)
  {const rg=g.createRadialGradient(420,560,0,420,560,820);rg.addColorStop(0,'#fffdf7');rg.addColorStop(1,'#eadfcd');g.fillStyle=rg;g.fillRect(0,0,1200,1000);}
  for(let i=0;i<5000;i++){g.fillStyle=`rgba(${rnd()<.5?255:205},${rnd()<.5?248:195},${rnd()<.5?235:175},0.10)`;g.fillRect(rnd()*1200,rnd()*1000,2+rnd()*10,1);}
  g.fillStyle='#d6b98c';for(let x=30;x<=1200;x+=110)g.fillRect(x-5,0,10,1000);for(let y=330;y<=1000;y+=120)g.fillRect(0,y-5,1200,10);
  g.fillStyle='#c39c68';for(let x of [30,580,1130])g.fillRect(x-16,0,32,1000);g.fillRect(0,880,1200,120);
  // noren magenta em cima (4 painéis com fendas, círculo branco)
  for(let p=0;p<5;p++){const x0=p*245+4;g.fillStyle='#e0157e';g.fillRect(x0,0,237,300);const sh=g.createLinearGradient(x0,0,x0+237,0);sh.addColorStop(0,'rgba(0,0,0,0.14)');sh.addColorStop(0.5,'rgba(255,255,255,0.07)');sh.addColorStop(1,'rgba(0,0,0,0.18)');g.fillStyle=sh;g.fillRect(x0,0,237,300);
    g.strokeStyle='rgba(255,255,255,0.92)';g.lineWidth=12;g.beginPath();g.arc(x0+118,175,64,0,2*PI);g.stroke();g.lineWidth=7;g.beginPath();g.arc(x0+118,175,36,0,2*PI);g.stroke();}
  g.fillStyle='#a87c4a';g.fillRect(0,0,1200,26);
  const [cv2,g2]=mkcv(1200,1000);g2.filter='blur(5px)';g2.drawImage(cv,0,0);g2.filter='none';const t=tex(cv2);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshStandardMaterial({map:t,roughness:0.9,envMapIntensity:0.3,emissive:0xffffff,emissiveIntensity:0.25,emissiveMap:t}));
  wall.position.set(0,-0.16+2.5,WZ);scene.add(wall);
  const wall2=new THREE.Mesh(new THREE.PlaneGeometry(40,20),new THREE.MeshStandardMaterial({color:0xefe4d2,roughness:0.9}));wall2.position.set(0,9,WZ-0.05);scene.add(wall2);}
// balcão de hinoki (madeira muito clara) + tábua de corte
function woodTex(base,dark,light,n,rep=1){const [cv,g]=mkcv(1024);g.fillStyle=base;g.fillRect(0,0,1024,1024);
  for(let i=0;i<n;i++){const y0=rnd()*1024,a=3+rnd()*10,f=0.002+rnd()*0.008,ph=rnd()*9;g.strokeStyle=rnd()<.65?dark:light;g.globalAlpha=0.05+rnd()*0.16;g.lineWidth=0.6+rnd()*2.4;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}
const counter=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshPhysicalMaterial({map:woodTex('#efe0c4','#c9a77a','#fff6e6',240,3),roughness:0.5,clearcoat:0.2,clearcoatRoughness:0.4,envMapIntensity:0.5}));
counter.rotation.x=-PI/2;counter.position.y=-0.16;counter.receiveShadow=true;scene.add(counter);
const rig=new THREE.Group();rig.rotation.y=0.62;scene.add(rig);   // plano do corte = plano x=0 do rig
{const bm=new THREE.MeshPhysicalMaterial({map:woodTex('#e6cfa6','#b8915e','#fbeed6',200,1),roughness:0.55,clearcoat:0.1,envMapIntensity:0.5});
  const board=new THREE.Mesh(new RoundedBoxGeometry(5.6,0.16,3.4,4,0.04),bm);board.position.set(0.1,-0.08,0);board.receiveShadow=true;board.castShadow=true;rig.add(board);}
// adereços no balcão (longe do corte): pauzinhos num apoio magenta + taça branca de molho
{const stick=new THREE.MeshPhysicalMaterial({color:0x3a2014,roughness:0.35,clearcoat:0.6});const restM=new THREE.MeshPhysicalMaterial({color:0xe0157e,roughness:0.3,clearcoat:0.8});
  const grp=new THREE.Group();for(const dz of [-0.09,0.09]){const s=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.04,2.4,12),stick);s.rotation.z=PI/2;s.position.set(0,0.1,dz);s.castShadow=true;grp.add(s);}
  const rest=new THREE.Mesh(new RoundedBoxGeometry(0.16,0.1,0.42,3,0.04),restM);rest.position.set(0.7,0.04,0);rest.castShadow=true;grp.add(rest);
  grp.position.set(-2.9,-0.16,-2.6);grp.rotation.y=0.25;scene.add(grp);
  const pts=[];for(let q=0;q<=16;q++){const t=q/16;pts.push(new THREE.Vector2(0.18+0.36*Math.sin(t*PI/2),0.26*(1-Math.cos(t*PI/2))));}
  const bowl=new THREE.Mesh(new THREE.LatheGeometry(pts,64),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.12,clearcoat:1,side:THREE.DoubleSide}));bowl.position.set(2.9,-0.16,-2.4);bowl.castShadow=true;scene.add(bowl);
  const soy=new THREE.Mesh(new THREE.CircleGeometry(0.47,48),new THREE.MeshPhysicalMaterial({color:0x2a0c02,roughness:0.05,clearcoat:1}));soy.rotation.x=-PI/2;soy.position.set(2.9,-0.16+0.17,-2.4);scene.add(soy);}
const CAMY=2.75,CAMZ=13.2,LOOKY=0.76;const cam=new THREE.PerspectiveCamera(26,W/H,0.1,100);cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);
const key=new THREE.DirectionalLight(0xfff6ea,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5});key.shadow.radius=5;key.shadow.bias=-0.0005;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xffb8dc,1.7);rim.position.set(5,4,-5);scene.add(rim);
const fill=new THREE.DirectionalLight(0xfff0f4,0.8);fill.position.set(3,1.5,7);scene.add(fill);
// ---------- faca (lâmina do v15; cabo japonês) ----------
let brushed;{const [cv,g]=mkcv(1024,256);g.fillStyle='#3a3a3a';g.fillRect(0,0,1024,256);
  for(let i=0;i<900;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?90:20},${rnd()<.5?90:20},${rnd()<.5?90:20},${0.15+rnd()*0.3})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}
  brushed=new THREE.CanvasTexture(cv);}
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
const steel=new THREE.MeshPhysicalMaterial({color:0xeef1f5,metalness:1,roughness:0.06,roughnessMap:brushed,envMapIntensity:4.0,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const knife=new THREE.Group();rig.add(knife);
const blade=new THREE.Mesh(bladeGeo(),steel);blade.castShadow=true;knife.add(blade);
const HL=1.25,HY=HB-0.15;
const collar=new THREE.Mesh(new THREE.CylinderGeometry(0.118,0.118,0.2,8),new THREE.MeshPhysicalMaterial({color:0x141012,roughness:0.18,clearcoat:1}));collar.rotation.x=PI/2;collar.rotation.y=PI/8;collar.position.set(0,HY,S0+0.1);collar.castShadow=true;knife.add(collar);
const handle=new THREE.Mesh(new THREE.CylinderGeometry(0.112,0.124,HL,8),new THREE.MeshPhysicalMaterial({map:woodTex('#d9bc8c','#a8844f','#f4e2c0',140,1),roughness:0.5,clearcoat:0.25}));
handle.rotation.x=PI/2;handle.position.set(0,HY,S0+0.2+HL/2);handle.castShadow=true;knife.add(handle);
knife.rotation.x=-Math.atan(Math.cos(0.62)*(CAMY-1.07)/CAMZ);
// ---------- utilitários dos objetos ----------
function noiseCanvas(w,h,base,spots,n,blur=0){const [cv,g]=mkcv(w,h);g.fillStyle=base;g.fillRect(0,0,w,h);if(blur)g.filter=`blur(${blur}px)`;
  for(let i=0;i<n;i++){g.fillStyle=spots[Math.floor(rnd()*spots.length)];g.beginPath();g.ellipse(rnd()*w,rnd()*h,2+rnd()*14,2+rnd()*10,rnd()*3,0,2*PI);g.fill();}g.filter='none';return cv;}
// corte da malha no plano x=0 → envolvente convexa (z,y) para a tampa
function sliceHull(mesh){mesh.updateMatrix();const g=mesh.geometry,p=g.attributes.position,ix=g.index;const v=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];const pts=[];
  const nT=ix?ix.count/3:p.count/3;for(let t=0;t<nT;t++){for(let k=0;k<3;k++){const id=ix?ix.getX(t*3+k):t*3+k;v[k].fromBufferAttribute(p,id).applyMatrix4(mesh.matrix);}
    for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if((a.x<=0&&b.x>0)||(a.x>0&&b.x<=0)){const s=a.x/(a.x-b.x);pts.push([a.z+(b.z-a.z)*s,a.y+(b.y-a.y)*s]);}}}
  pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],hi=[];
  for(const q of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q);}
  for(let i=pts.length-1;i>=0;i--){const q=pts[i];while(hi.length>=2&&cr(hi[hi.length-2],hi[hi.length-1],q)<=0)hi.pop();hi.push(q);}
  hi.pop();lo.pop();return lo.concat(hi);}
function capGeo(hull,bb,sg){const shp=new THREE.Shape();hull.forEach(([z,y],q)=>{const X=sg>0?z:-z;q?shp.lineTo(X,y):shp.moveTo(X,y);});
  const cg=new THREE.ShapeGeometry(shp,1);const p=cg.attributes.position,uv=cg.attributes.uv;for(let q=0;q<p.count;q++){const z=sg>0?p.getX(q):-p.getX(q);uv.setXY(q,(z-bb[0])/(bb[1]-bb[0]),(p.getY(q)-bb[2])/(bb[3]-bb[2]));}return cg;}
// ---------- os 4 objetos (cada um: grupo inteiro + 2 metades) ----------
const LV=[];
function makeLevel(i,parts,body,capCanvas,bb,extra={}){// parts: [{geo,mat,cast}] — body: índice da parte principal (corte + decalque)
  const whole=new THREE.Group();rig.add(whole);const meshes=parts.map(pp=>{const m=new THREE.Mesh(pp.geo,pp.mat);if(pp.pos)m.position.copy(pp.pos);if(pp.mat4){m.matrixAutoUpdate=false;m.matrix.copy(pp.mat4);}m.castShadow=pp.cast!==false;m.receiveShadow=true;whole.add(m);return m;});
  const hull=sliceHull(meshes[body]);const capM=new THREE.MeshPhysicalMaterial({map:tex(capCanvas),roughness:extra.capRough??0.45,clearcoat:extra.capCoat??0.3,clearcoatRoughness:0.3,side:THREE.DoubleSide,envMapIntensity:0.6});
  const halves=[];for(const sg of [1,-1]){const grp=new THREE.Group();rig.add(grp);const plane=new THREE.Plane(new THREE.Vector3(sg,0,0),0);const local=plane.clone();
    meshes.forEach((m,q)=>{const mat=(Array.isArray(m.material)?m.material.map(x=>x.clone()):m.material.clone());(Array.isArray(mat)?mat:[mat]).forEach(x=>{x.clippingPlanes=[plane];x.clipShadows=true;});
      const mm=new THREE.Mesh(m.geometry,mat);mm.matrixAutoUpdate=false;if(m.matrixAutoUpdate)m.updateMatrix();mm.matrix.copy(m.matrix);mm.castShadow=m.castShadow;mm.receiveShadow=true;grp.add(mm);});
    const cap=new THREE.Mesh(capGeo(hull,bb,sg),capM);cap.rotation.y=sg>0?-PI/2:PI/2;cap.position.x=sg*0.0008;cap.receiveShadow=true;cap.castShadow=true;grp.add(cap);
    grp.visible=false;halves.push({grp,sg,plane,local});}
  whole.visible=false;const lv={whole,meshes,body:meshes[body],halves,hull,...extra};LV[i]=lv;return lv;}
// 1) PITAYA: elipsoide magenta com escamas (brácteas) de ponta verde; interior branco com sementes pretas
{const A=1.08,B=0.6,C=0.7,Y0=0.58;
  const sk=noiseCanvas(1024,512,'#e3127a',['rgba(255,90,170,0.35)','rgba(150,0,60,0.25)','rgba(255,140,200,0.25)'],900,6);
  {const g=sk.getContext('2d');for(let i=0;i<260;i++){g.strokeStyle='rgba(120,0,50,0.18)';g.lineWidth=1+rnd()*2;g.beginPath();const x=rnd()*1024,y=rnd()*512;g.moveTo(x,y);g.lineTo(x+20+rnd()*40,y+(rnd()-.5)*10);g.stroke();}}
  const bump=noiseCanvas(512,256,'#808080',['#909090','#707070','#a0a0a0'],1400,2);
  const skinM=new THREE.MeshPhysicalMaterial({map:tex(sk),bumpMap:tex(bump,false),bumpScale:2,roughness:0.38,clearcoat:0.5,clearcoatRoughness:0.25,sheen:0.3,sheenColor:new THREE.Color(0xffc0e0)});
  const geo=new THREE.SphereGeometry(1,160,96);geo.rotateZ(PI/2);{const p=geo.attributes.position;for(let q=0;q<p.count;q++){let x=p.getX(q),y=p.getY(q),z=p.getZ(q);const taper=1-0.1*x*x;p.setXYZ(q,x*A,y*B*taper+Y0,z*C*taper);}geo.computeVertexNormals();}
  // brácteas: folhas achatadas, base rosa → ponta verde-lima, a apontar para a ponta +x, fora da faixa do corte
  const bg=new THREE.ConeGeometry(0.17,0.4,12,6);bg.translate(0,0.2,0);bg.scale(1,1,0.22);{const p=bg.attributes.position,col=[];const c0=new THREE.Color(0xe8187f),c1=new THREE.Color(0xa8d43a),cc=new THREE.Color();
    for(let q=0;q<p.count;q++){const t=p.getY(q)/0.4;cc.copy(c0).lerp(c1,Math.max(0,Math.min(1,(t-0.55)/0.35)));col.push(cc.r,cc.g,cc.b);}bg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));bg.computeVertexNormals();}
  const bm=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.42,clearcoat:0.4,side:THREE.DoubleSide});
  const parts=[{geo,mat:skinM}];const surf=(th,ph)=>{const x=Math.cos(th),r=Math.sin(th);const y=r*Math.cos(ph),z=r*Math.sin(ph);const taper=1-0.1*x*x;return new THREE.Vector3(x*A,y*B*taper+Y0,z*C*taper);};
  let tries=0,nb=0;while(nb<46&&tries<6000){tries++;const th=0.25+rnd()*(PI-0.5),ph=rnd()*2*PI;const p=surf(th,ph);if(p.x>-0.62&&p.x<0.14)continue;if(p.y<0.22)continue;if((-0.58*p.x+0.81*p.z)/Math.hypot(p.x/A,p.z/C)>0.42&&Math.abs(p.y-Y0)<0.42)continue;
    const n=surf(th+0.01,ph).sub(surf(th-0.01,ph)).cross(surf(th,ph+0.01).sub(surf(th,ph-0.01))).normalize();if(n.dot(p.clone().sub(new THREE.Vector3(0,Y0,0)))<0)n.negate();
    const t=new THREE.Vector3(1,0,0).addScaledVector(n,-n.x).normalize();const d=t.clone().addScaledVector(n,0.26).normalize();const zz=n.clone().addScaledVector(d,-n.dot(d)).normalize();const xx=new THREE.Vector3().crossVectors(d,zz);
    const s=0.7+rnd()*0.5;const m4=new THREE.Matrix4().makeBasis(xx,d,zz).scale(new THREE.Vector3(s,s,s)).setPosition(p.clone().addScaledVector(n,-0.02));parts.push({geo:bg,mat:bm,mat4:m4});nb++;}
  {const st=new THREE.CylinderGeometry(0.05,0.1,0.22,12);st.rotateZ(-PI/2);parts.push({geo:st,mat:new THREE.MeshPhysicalMaterial({color:0x7aa02a,roughness:0.5}),pos:new THREE.Vector3(A*0.98,Y0,0)});}
  const bb=[-C,C,Y0-B,Y0+B];const [cv,g]=mkcv(1024,1024);const X=z=>(z-bb[0])/(bb[1]-bb[0])*1024,Yp=y=>(1-(y-bb[2])/(bb[3]-bb[2]))*1024;
  g.fillStyle='#d8106e';g.fillRect(0,0,1024,1024);const el=(s)=>{g.beginPath();g.ellipse(512,512,512*s,512*s,0,0,2*PI);};
  el(0.93);g.fillStyle='#ff6fae';g.fill();el(0.9);{const fg=g.createRadialGradient(512,520,0,512,512,470);fg.addColorStop(0,'#fffaf3');fg.addColorStop(0.8,'#f6f0ea');fg.addColorStop(1,'#f3d6e2');g.fillStyle=fg;g.fill();}
  g.save();el(0.88);g.clip();for(let i=0;i<500;i++){g.fillStyle='rgba(230,220,210,0.35)';g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,6+rnd()*16,3+rnd()*6,rnd()*3,0,2*PI);g.fill();}
  for(let i=0;i<1100;i++){const a=rnd()*2*PI,r=Math.sqrt(rnd())*440;const x=512+Math.cos(a)*r,y=512+Math.sin(a)*r;g.fillStyle='#121010';g.beginPath();g.ellipse(x,y,3.2+rnd()*1.6,2.2+rnd()*1.2,rnd()*3,0,2*PI);g.fill();g.fillStyle='rgba(255,255,255,0.5)';g.beginPath();g.arc(x-1,y-1,0.9,0,2*PI);g.fill();}
  g.restore();
  makeLevel(0,parts,0,cv,bb,{wordY:0.5,capRough:0.25,capCoat:0.8,top:Y0+B});}
// 2) ROLO DE SUSHI GIGANTE (maki): alga por fora, arroz + salmão/pepino/abacate nas pontas e no corte
{const Rr=0.6,Lx=2.4;
  const nori=noiseCanvas(1024,512,'#1d2616',['rgba(60,80,40,0.35)','rgba(5,10,5,0.4)','rgba(90,110,60,0.18)'],2200,3);
  {const g=nori.getContext('2d');for(let i=0;i<500;i++){g.strokeStyle=`rgba(${rnd()<.5?80:10},${rnd()<.5?100:20},${rnd()<.5?50:10},0.25)`;g.lineWidth=0.6+rnd()*1.6;g.beginPath();const x=rnd()*1024,y=rnd()*512;g.moveTo(x,y);g.lineTo(x+(rnd()-.5)*40,y+(rnd()-.5)*40);g.stroke();}}
  const noriM=new THREE.MeshPhysicalMaterial({map:tex(nori),bumpMap:tex(nori,false),bumpScale:1.5,roughness:0.55,sheen:0.6,sheenColor:new THREE.Color(0x5a7a40),clearcoat:0.15});
  const [cv,g]=mkcv(1024,1024);g.fillStyle='#1a2214';g.fillRect(0,0,1024,1024);g.beginPath();g.arc(512,512,486,0,2*PI);g.fillStyle='#f4f1ea';g.fill();
  g.save();g.beginPath();g.arc(512,512,484,0,2*PI);g.clip();
  for(let i=0;i<5200;i++){const x=rnd()*1024,y=rnd()*1024,a=rnd()*PI;g.fillStyle='rgba(150,140,125,0.35)';g.beginPath();g.ellipse(x+1.5,y+2,13,6.5,a,0,2*PI);g.fill();g.fillStyle=rnd()<.5?'#fbfaf6':'#efebe2';g.beginPath();g.ellipse(x,y,12,6,a,0,2*PI);g.fill();g.fillStyle='rgba(255,255,255,0.8)';g.beginPath();g.ellipse(x-3,y-2,5,2,a,0,2*PI);g.fill();}
  // recheio: salmão, abacate, pepino
  g.save();g.translate(470,500);g.rotate(-0.15);g.fillStyle='#ff7440';g.beginPath();g.roundRect(-120,-110,230,200,30);g.fill();
  for(let k=0;k<7;k++){g.strokeStyle='rgba(255,235,215,0.75)';g.lineWidth=7;g.beginPath();g.moveTo(-120,-100+k*32);g.bezierCurveTo(-40,-120+k*32,30,-80+k*32,110,-105+k*32);g.stroke();}
  {const sg=g.createLinearGradient(-120,-110,110,90);sg.addColorStop(0,'rgba(255,255,255,0.15)');sg.addColorStop(1,'rgba(120,20,0,0.2)');g.fillStyle=sg;g.fillRect(-120,-110,230,200);}g.restore();
  g.save();g.translate(640,640);g.rotate(0.5);{const ag=g.createLinearGradient(-80,0,80,0);ag.addColorStop(0,'#3f7a1a');ag.addColorStop(0.18,'#a8c83a');ag.addColorStop(1,'#e8ec8a');g.fillStyle=ag;}g.beginPath();g.ellipse(0,0,100,62,0,0,2*PI);g.fill();g.restore();
  for(const [x,y] of [[640,370],[360,690]]){g.fillStyle='#2c7a1e';g.beginPath();g.roundRect(x-55,y-55,110,110,18);g.fill();g.fillStyle='#bfe58a';g.beginPath();g.roundRect(x-42,y-42,84,84,12);g.fill();g.fillStyle='rgba(255,255,255,0.6)';for(let k=0;k<5;k++){g.beginPath();g.ellipse(x-20+k*10,y,4,9,0,0,2*PI);g.fill();}}
  g.restore();g.strokeStyle='rgba(0,0,0,0.5)';g.lineWidth=4;g.beginPath();g.arc(512,512,486,0,2*PI);g.stroke();
  const secM=new THREE.MeshPhysicalMaterial({map:tex(cv),roughness:0.5,clearcoat:0.25,envMapIntensity:0.6});
  const geo=new THREE.CylinderGeometry(Rr,Rr,Lx,128,1);geo.rotateZ(PI/2);geo.translate(0,Rr,0);
  const parts=[{geo,mat:[noriM,secM,secM]}];
  // wasabi e gengibre ao lado
  {const wg=new THREE.SphereGeometry(0.2,32,16);wg.scale(1,0.7,1);parts.push({geo:wg,mat:new THREE.MeshPhysicalMaterial({color:0x8fc23a,roughness:0.75}),pos:new THREE.Vector3(-1.7,0.1,1.15)});
   const gm=new THREE.MeshPhysicalMaterial({color:0xffb3c8,roughness:0.3,transmission:0.3,thickness:0.1,clearcoat:0.6,side:THREE.DoubleSide});
   for(let k=0;k<4;k++){const sl=new THREE.CylinderGeometry(0.22,0.22,0.02,24);const m4=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.3+k*0.15,k*0.7,0.2*k)).setPosition(-1.2+k*0.08,0.06+k*0.04,1.35-k*0.05);parts.push({geo:sl,mat:gm,mat4:m4});}}
  makeLevel(1,parts,0,cv,[-Rr,Rr,0,2*Rr],{wordY:0.55,capRough:0.5,capCoat:0.2,top:2*Rr});}
// 3) SABONETE: barra arredondada lilás-rosa marmoreada, cerosa; interior com espirais
{const Wx=2.3,Hy=0.9,Dz=1.45;
  const marble=(w,h,base,cols,n)=>{const [cv,g]=mkcv(w,h);g.fillStyle=base;g.fillRect(0,0,w,h);g.filter='blur(5px)';
    for(let i=0;i<n;i++){g.strokeStyle=cols[Math.floor(rnd()*cols.length)];g.globalAlpha=0.25+rnd()*0.45;g.lineWidth=4+rnd()*22;g.lineCap='round';g.beginPath();let x=rnd()*w,y=rnd()*h,a=rnd()*2*PI;g.moveTo(x,y);
      for(let q=0;q<40;q++){a+=(rnd()-.5)*0.7;x+=Math.cos(a)*18;y+=Math.sin(a)*18;g.lineTo(x,y);}g.stroke();}g.filter='none';g.globalAlpha=1;return cv;};
  const sk=marble(1024,1024,'#d6a2ee',['#ffffff','#f6d6ff','#ff7cc0','#b77ce0'],70);
  const soapM=new THREE.MeshPhysicalMaterial({map:tex(sk),roughness:0.3,clearcoat:0.6,clearcoatRoughness:0.2,sheen:0.5,sheenColor:new THREE.Color(0xffffff),transmission:0.05,thickness:0.5});
  const geo=new RoundedBoxGeometry(Wx,Hy,Dz,8,0.24);geo.translate(0,Hy/2,0);
  const cv=marble(1024,1024,'#cf95ea',['#ffffff','#ff5fb0','#a462d8','#f8e4ff'],110);
  {const g=cv.getContext('2d');const sh=g.createLinearGradient(0,0,0,1024);sh.addColorStop(0,'rgba(255,255,255,0.18)');sh.addColorStop(1,'rgba(80,0,90,0.12)');g.fillStyle=sh;g.fillRect(0,0,1024,1024);}
  makeLevel(2,[{geo,mat:soapM}],0,cv,[-Dz/2,Dz/2,0,Hy],{wordY:0.42,capRough:0.35,capCoat:0.6,top:Hy});}
// 4) CUNHA DE QUEIJO com buracos (amarelo), interior com buracos cortados
{const Hc=1.0;
  const holes=(w,h,base,n,cut)=>{const [cv,g]=mkcv(w,h);g.fillStyle=base;g.fillRect(0,0,w,h);
    for(let i=0;i<4000;i++){g.fillStyle=rnd()<.5?'rgba(255,240,170,0.18)':'rgba(170,110,0,0.10)';g.fillRect(rnd()*w,rnd()*h,1+rnd()*3,1+rnd()*3);}
    for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h,r=(cut?14:8)+rnd()*rnd()*(cut?70:46);const hg=g.createRadialGradient(x,y-r*0.35,r*0.1,x,y,r);hg.addColorStop(0,'#b77a08');hg.addColorStop(0.75,'#d9a21a');hg.addColorStop(1,'#f8d468');g.fillStyle=hg;g.beginPath();g.ellipse(x,y,r,r*(cut?0.85:0.9),0,0,2*PI);g.fill();
      g.strokeStyle='rgba(255,248,200,0.75)';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,r,r*0.9,0,0.15*PI,0.85*PI);g.stroke();}return cv;};
  const sk=holes(1024,1024,'#f6c843',70,false);
  const t=tex(sk);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(0.42,0.42);
  const chM=new THREE.MeshPhysicalMaterial({map:t,roughness:0.5,clearcoat:0.15,sheen:0.3,sheenColor:new THREE.Color(0xfff0b0)});
  const shp=new THREE.Shape();shp.moveTo(-1.35,0);shp.lineTo(1.1,-0.92);shp.lineTo(1.1,0.92);shp.closePath();
  const geo=new THREE.ExtrudeGeometry(shp,{depth:Hc-0.08,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:3,curveSegments:1});geo.rotateX(-PI/2);geo.translate(0,0.04,0);geo.rotateY(0.72);
  // casca da parte de trás (+x)
  const rind=new THREE.Mesh(new RoundedBoxGeometry(0.05,Hc,1.92,2,0.02),new THREE.MeshPhysicalMaterial({color:0xd9a030,roughness:0.6}));
  const cvC=holes(1024,1024,'#f8cf4c',22,true);
  makeLevel(3,[{geo,mat:chM},{geo:rind.geometry,mat:rind.material,mat4:new THREE.Matrix4().makeRotationY(0.72).multiply(new THREE.Matrix4().makeTranslation(1.125,Hc/2,0))}],0,cvC,[-1.2,1.2,0,Hc],{wordY:0.5,wordDX:0.28,S2:2.05,capRough:0.55,capCoat:0.1,top:Hc});}
// ---------- decalque da palavra (projeção a partir da câmara) ----------
const camPos=new THREE.Vector3(0,CAMY,CAMZ);
function makeDecal(lv,A){rig.updateMatrixWorld(true);lv.whole.updateMatrixWorld(true);const body=lv.body;
  // ponto da palavra: raio da câmara para o centro do objeto à altura wordY
  const tgt=new THREE.Vector3(0,lv.wordY,0).applyMatrix4(rig.matrixWorld);tgt.x+=lv.wordDX||0;const rc=new THREE.Raycaster(camPos.clone(),tgt.clone().sub(camPos).normalize());lv.whole.visible=true;
  const hit=rc.intersectObject(body,false)[0];const CC=hit?hit.point:tgt;const VD=camPos.clone().sub(CC).normalize();const RT=new THREE.Vector3(1,0,0);RT.addScaledVector(VD,-VD.x).normalize();const UP=new THREE.Vector3().crossVectors(VD,RT).negate();
  const S2=lv.S2||2.4;const geo=body.geometry.clone();const p=geo.attributes.position,uv=new Float32Array(p.count*2);const v=new THREE.Vector3();
  for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(body.matrixWorld).sub(CC);uv[q*2]=v.dot(RT)/S2+0.5;uv[q*2+1]=-v.dot(UP)/S2+0.5;}geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.clearGroups();
  const [cv,g]=mkcv(1024,1024);g.clearRect(0,0,1024,1024);let fpx=230;g.font=`400 ${fpx}px Anton`;const mw=1024*0.6,w0=g.measureText(A.word).width;if(w0>mw)fpx*=mw/w0;
  g.font=`400 ${fpx}px Anton`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=fpx*0.13;g.strokeStyle=A.edge;g.strokeText(A.word,512,512);g.fillStyle=A.ink;g.fillText(A.word,512,512);
  const t=tex(cv);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  const m=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({map:t,transparent:true,roughness:0.35,clearcoat:0.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
  m.matrixAutoUpdate=false;body.updateMatrix();m.matrix.copy(body.matrix);m.renderOrder=3;lv.whole.add(m);lv.decal=m;m.visible=false;lv.whole.visible=false;}
// ---------- calibração do toque (raycast vertical do gume contra o objeto inteiro) ----------
function calib(lv,i){knife.position.set(0,0,0);rig.updateMatrixWorld(true);knife.updateMatrixWorld(true);lv.whole.visible=true;lv.whole.updateMatrixWorld(true);
  const objs=lv.meshes;const rc=new THREE.Raycaster();const v=new THREE.Vector3(),o=new THREE.Vector3();const dn=new THREE.Vector3(0,-1,0);let g=1e9,cp=null,kmin=1e9;
  const p=blade.geometry.attributes.position;const M=24;
  for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(blade.matrixWorld);kmin=Math.min(kmin,v.y);if(q%(M+1)>2)continue;
    o.set(v.x,20,v.z);rc.set(o,dn);const h=rc.intersectObjects(objs,false)[0];if(!h)continue;const gap=v.y-h.point.y;if(gap<g){g=gap;cp=h.point.clone();}}
  lv.YC=-g;lv.KMIN=kmin;lv.whole.visible=false;
  const sp=cp.clone().project(cam);console.error('CAL '+JSON.stringify({lvl:i,YC:+lv.YC.toFixed(4),cp:[+cp.x.toFixed(3),+cp.y.toFixed(3),+cp.z.toFixed(3)],scr:[Math.round((sp.x+1)/2*W),Math.round((1-sp.y)/2*H)]}));}
cam.updateMatrixWorld(true);
LV.forEach((lv,i)=>{makeDecal(lv,attempts[i]);calib(lv,i);});
// ---------- partículas: sumo / arroz / lascas + bolhas / migalhas ----------
const NP=70;const pm_=new THREE.MeshPhysicalMaterial({roughness:0.3,clearcoat:0.8});const parts=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),pm_,NP);parts.frustumCulled=false;parts.castShadow=true;rig.add(parts);
const PD=[];for(let q=0;q<NP;q++)PD.push({z:(rnd()-.5)*1.4,y:rnd(),vx:(rnd()-.5)*2.2,vy:0.6+rnd()*1.8,vz:(rnd()-.5)*0.8,td:1+rnd()*5,s:rnd(),rx:rnd()*9,ry:rnd()*9,c:rnd()});
const PAL={juice:[0xff4fa0,0xfff4f8,0x141010,0xff8cc0],rice:[0xfbf8f0,0xf2eee4,0xffffff,0xff8050],soap:[0xd9a6f2,0xffffff,0xf2c2ff,0xff8ad0],cheese:[0xf6c843,0xffd860,0xe8b030,0xffe48a]};
const NB=16;const bubM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0,metalness:0,transparent:true,opacity:0.32,iridescence:1,iridescenceIOR:1.3,iridescenceThicknessRange:[200,800],envMapIntensity:2.5,clearcoat:1,depthWrite:false});
const bubs=new THREE.InstancedMesh(new THREE.SphereGeometry(1,24,16),bubM,NB);bubs.frustumCulled=false;rig.add(bubs);
const BD=[];for(let q=0;q<NB;q++)BD.push({x:(rnd()-.5)*0.5,z:(rnd()-.5)*1.2,y:0.3+rnd()*0.5,vy:0.25+rnd()*0.5,r:0.04+rnd()*0.11,ph:rnd()*9,td:2+rnd()*8});
const DM=new THREE.Object3D();const col=new THREE.Color();
// ---------- desenho ----------
let cur=-1,lvCur=null,A=attempts[0];
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];LV.forEach((lv,q)=>{lv.whole.visible=q===i;for(const h of lv.halves)h.grp.visible=false;});lvCur=LV[i];
  const pal=PAL[A.part];for(let q=0;q<NP;q++){col.setHex(pal[Math.floor(PD[q].c*pal.length)]);parts.setColorAt(q,col);}parts.instanceColor.needsUpdate=true;
  pm_.roughness=A.part==='juice'?0.08:A.part==='cheese'?0.6:0.35;pm_.transmission=0;pm_.needsUpdate=true;}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);const lv=lvCur;const YC=lv.YC;
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=T*0.25;
  let mode='whole',ky=0,kf=0;
  if(st.phase==='approach')ky=YC+D*(1-st.u);
  else if(st.phase==='contact')ky=YC;   // 0ms: o gume encosta exatamente na superfície
  else if(st.phase==='next')ky=YC+D;
  else if(st.phase==='after'){mode='cut';kf=st.k;}
  else{const p=st.rw/0.7;const kfs=st.k-st.rw*11;if(p<0.5){kf=1+(kfs-1)*(1-p/0.5);mode='cut';}else ky=YC+D*K.inout((p-0.5)/0.5);}
  let e=0;const floorY=0.003-lv.KMIN;
  if(mode==='cut'){
    if(kf<=1)ky=YC-0.12*kf;
    else if(kf<=5)ky=YC-0.12-(YC-0.12-floorY)*K.ease((kf-1)/4);
    else if(kf<=10)ky=floorY;
    else ky=floorY+(YC+D*0.85-floorY)*K.inout(Math.min(1,(kf-10)/12));
    e=kf<=2?0:K.ease(Math.min(1,(kf-2)/10));}
  knife.position.set(0,ky,0);
  const split=mode==='cut'&&kf>2;lv.whole.visible=!split;lv.decal.visible=st.phase==='contact';
  for(const h of lv.halves){h.grp.visible=split;if(split){if(h.sg<0){h.grp.position.set(-0.9*e,0,0.08*e);h.grp.rotation.set(0,-0.2*e,0);}else{h.grp.position.set(0.12*e,0,-0.04*e);h.grp.rotation.set(0,0.34*e,0);}
      h.grp.updateMatrixWorld(true);h.plane.copy(h.local).applyMatrix4(h.grp.matrixWorld);}}
  // partículas
  const G=-9.8;parts.visible=mode==='cut'&&kf>=1;
  if(parts.visible){const sz=A.part==='juice'?0.028:A.part==='rice'?0.03:A.part==='soap'?0.035:0.03;const top=lv.top;
    PD.forEach((d,q)=>{const tt=Math.max(0,(kf-d.td)/30);const born=kf>=d.td;let x=d.vx*tt*0.45,y=top*(0.35+0.6*d.y)+d.vy*tt+0.5*G*tt*tt,z=d.z*(A.part==='cheese'?0.5:1)+d.vz*tt*0.3;const s=sz*(0.5+d.s);if(y<s)y=s;
      DM.position.set(x+(d.vx<0?-0.9*e:0.12*e),born?y:-5,z);DM.rotation.set(d.rx+tt*6,d.ry,tt*3);
      if(A.part==='rice')DM.scale.set(s*1.9,s*0.85,s*0.85);else if(A.part==='soap')DM.scale.set(s*1.6,s*0.35,s*1.2);else if(A.part==='juice')DM.scale.set(s,s*(1+Math.min(1.2,tt*3)),s);else DM.scale.setScalar(s);
      DM.updateMatrix();parts.setMatrixAt(q,DM.matrix);});parts.instanceMatrix.needsUpdate=true;}
  bubs.visible=A.part==='soap'&&mode==='cut'&&kf>=2;
  if(bubs.visible){BD.forEach((d,q)=>{const tt=Math.max(0,(kf-d.td)/30);const born=kf>=d.td;DM.position.set(d.x+Math.sin(tt*3+d.ph)*0.08,lv.top*0.6+d.y+d.vy*tt,d.z);DM.rotation.set(0,0,0);DM.scale.setScalar(born?d.r*Math.min(1,tt*6+0.2):0.0001);DM.updateMatrix();bubs.setMatrixAt(q,DM.matrix);});bubs.instanceMatrix.needsUpdate=true;}
  const shk=mode==='cut'&&kf>=1&&kf<6?(6-kf)/5*0.02:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,0);
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;lv.whole.scale.setScalar(sc);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,255,255,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=W-50-w,y=610,h=70;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(40,0,22,0.62)');g.addColorStop(0.2,'rgba(40,0,22,0.12)');g.addColorStop(0.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,0,12,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #77',series:'KNIFE TEST',tension:true,h2:'BEFORE THE BLADE TOUCHES IT 🔪',askStyle:{background:'#ff2d8a',color:'#ffffff'},
  ask:'WHAT WOULD YOU CUT NEXT?<br><span style="font-size:32px">the secret word only shows at <b style="color:#fff36b">0ms</b> 👀</span>',attempts,draw};};
