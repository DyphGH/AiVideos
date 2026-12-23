// Hit0Ms "aprox" #34 (PREVIEW, dez. 2026) — FACA em 4 comidas recheadas; o recheio escorre quando abrem.
// Lâmina, corte em metades, decalque e calibração do toque: v25. Novo aqui: cenário escuro azul-petróleo com ardósia, as 4 comidas
// (geometria com ruído + cores por vértice) e o recheio líquido (campo de distâncias → marching cubes: bolha, fios, escorrido e poça).
// Usa clean:true no motor: menos texto, subtítulo branco com contorno, sem "LEVEL n · Xs" grande.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {MarchingCubes} from 'three/addons/objects/MarchingCubes.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'PUFF',name:'1 · CREAM PUFF',lc:'#ffd23f',ink:'#ffffff',edge:'rgba(70,28,0,0.95)',lava:0xffd766,pal:[0xffdf80,0xc98a45,0xe0a860]},
  {word:'CREAMY',name:'2 · BURRATA',lc:'#ffd23f',ink:'#0c5a3a',edge:'rgba(255,255,255,0.95)',lava:0xfff6e4,pal:[0xfffaf0,0xffffff,0xf4ecd8]},
  {word:'MOLTEN',name:'3 · BLACK BAO',lc:'#ffd23f',ink:'#ffd23f',edge:'rgba(0,0,0,0.95)',lava:0xff9a0a,pal:[0xffa414,0xffc040,0x2a2a2e]},
  {word:'BURST',name:'4 · RASPBERRY BOMB',lc:'#ffd23f',ink:'#ffffff',edge:'rgba(80,0,20,0.95)',lava:0x86c92c,pal:[0x9ad83a,0xd8123c,0xb8e860]}];
const D=0.72;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.localClippingEnabled=true;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.55;
scene.background=new THREE.Color(0x06262c);
const rnd=(()=>{let s=3434;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const mkcv=(w,h=w)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')];};
const hsh=(x,y,z)=>{const h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h);};
function vn(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);let a=x-xi,b=y-yi,d=z-zi;a=a*a*(3-2*a);b=b*b*(3-2*b);d=d*d*(3-2*d);const M=(p,q,t)=>p+(q-p)*t;
  return M(M(M(hsh(xi,yi,zi),hsh(xi+1,yi,zi),a),M(hsh(xi,yi+1,zi),hsh(xi+1,yi+1,zi),a),b),M(M(hsh(xi,yi,zi+1),hsh(xi+1,yi,zi+1),a),M(hsh(xi,yi+1,zi+1),hsh(xi+1,yi+1,zi+1),a),b),d);}
const fbm=(x,y,z,o=4)=>{let s=0,m=0.5;for(let i=0;i<o;i++){s+=m*(vn(x,y,z)*2-1);x=x*2.03+1.7;y=y*2.03+3.1;z=z*2.03+0.6;m*=0.5;}return s;};
const cl=x=>Math.max(0,Math.min(1,x)),sst=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t);};
// células (fendas da crosta): distância à fronteira entre as 2 células mais próximas
function crack(x,y,z){let d1=9,d2=9;const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const a=xi+i,b=yi+j,e=zi+k;const dx=a+hsh(a,b,e)-x,dy=b+hsh(a+7,b,e)-y,dz=e+hsh(a,b+5,e)-z;const d=Math.sqrt(dx*dx+dy*dy+dz*dz);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return d2-d1;}
function woodTex(base,dark,light,n,rep=1){const [cv,g]=mkcv(1024);g.fillStyle=base;g.fillRect(0,0,1024,1024);
  for(let i=0;i<n;i++){const y0=rnd()*1024,a=3+rnd()*10,f=0.002+rnd()*0.008,ph=rnd()*9;g.strokeStyle=rnd()<.65?dark:light;g.globalAlpha=0.05+rnd()*0.16;g.lineWidth=0.6+rnd()*2.4;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}

// ---------- cenário: parede azul-petróleo escura com luzes quentes desfocadas; bancada escura; tábua de ardósia ----------
{const [cv,g]=mkcv(1200,1400);const rg=g.createRadialGradient(600,860,20,600,800,820);rg.addColorStop(0,'#1f7078');rg.addColorStop(0.45,'#0d444c');rg.addColorStop(1,'#041a20');g.fillStyle=rg;g.fillRect(0,0,1200,1400);
  for(let i=0;i<26;i++){const x=rnd()*1200,y=380+rnd()*560,r=22+rnd()*46;const a=0.10+rnd()*0.22;const b=g.createRadialGradient(x,y,r*0.2,x,y,r);b.addColorStop(0,`rgba(255,196,110,${a})`);b.addColorStop(0.82,`rgba(255,176,90,${a*0.85})`);b.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=b;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();}
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(9,10.5),new THREE.MeshBasicMaterial({map:tex(cv),toneMapped:false}));wall.position.set(0,1.6,-4.6);scene.add(wall);}
const counter=new THREE.Mesh(new THREE.PlaneGeometry(30,14),new THREE.MeshPhysicalMaterial({color:0x8a8078,map:woodTex('#3a241a','#1c0f0a','#6a4630',260,3),roughness:0.5,clearcoat:0.35,clearcoatRoughness:0.35,envMapIntensity:0.35}));
counter.rotation.x=-PI/2;counter.position.set(0,-0.14,2.4);counter.receiveShadow=true;scene.add(counter);
const rig=new THREE.Group();rig.rotation.y=0.62;scene.add(rig);
{const [cv,g]=mkcv(1024);g.fillStyle='#2b3136';g.fillRect(0,0,1024,1024);for(let i=0;i<2600;i++){g.fillStyle=rnd()<.5?'rgba(120,135,145,0.07)':'rgba(0,0,0,0.12)';g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,4+rnd()*46,1+rnd()*7,-0.3+rnd()*0.4,0,2*PI);g.fill();}
  const t=tex(cv);const slate=new THREE.Mesh(new THREE.CylinderGeometry(1.86,1.9,0.14,120),new THREE.MeshPhysicalMaterial({map:t,bumpMap:t,bumpScale:1.6,roughness:0.55,clearcoat:0.25,clearcoatRoughness:0.45,envMapIntensity:0.6}));
  slate.position.y=-0.07;slate.receiveShadow=true;slate.castShadow=true;rig.add(slate);}
const CAMY=3.3,CAMZ=13.2,LOOKY=0.74;const cam=new THREE.PerspectiveCamera(22.5,W/H,0.1,100);cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);
const key=new THREE.DirectionalLight(0xfff0dc,3.4);key.position.set(-4,7,5.5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4});key.shadow.radius=6;key.shadow.bias=-0.0005;key.shadow.normalBias=0.012;scene.add(key);
const rim=new THREE.DirectionalLight(0x7fe6f2,2.6);rim.position.set(4.5,3.5,-5);scene.add(rim);
const fill=new THREE.DirectionalLight(0xffe2c0,0.75);fill.position.set(3,1.5,7);scene.add(fill);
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

// ---------- as 4 comidas ----------
// corpo: esfera deformada com base achatada. shape(dir)->{r, dy}; paint(p, dir)->THREE.Color
function body(rx,ry,rz,disp,paint,flat=0.74){const g=new THREE.SphereGeometry(1,360,220);g.deleteAttribute('uv');const P=g.attributes.position,col=new Float32Array(P.count*3);const v=new THREE.Vector3();const base=ry*flat;
  for(let q=0;q<P.count;q++){v.fromBufferAttribute(P,q);const n=v.clone();const k=1+disp(n.x,n.y,n.z);let y=n.y*ry*k;if(y<-base)y=-base+(y+base)*0.06;const bulge=y<0?1+0.05*(y/base)**2:1;
    P.setXYZ(q,n.x*rx*k*bulge,y+base+0.004,n.z*rz*k*bulge);const cc=paint(n.x,n.y,n.z,k);col[q*3]=cc.r;col[q*3+1]=cc.g;col[q*3+2]=cc.b;}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
  {// costura da esfera: igualar normais da primeira e última coluna
    const N=g.attributes.normal;for(let j=0;j<=220;j++){const a=j*361,b=a+360;const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l);}}
  g.userData.base=base;return g;}
const C1=new THREE.Color(),C2=new THREE.Color();const mix=(a,b,t)=>C1.set(a).lerp(C2.set(b),cl(t)).clone();
// face do corte: polígono do contorno desenhado em escalas sucessivas
function face(geo,layers,extra){const hull=sliceHull(new THREE.Mesh(geo));let a=1e9,b=-1e9,d=1e9,e=-1e9;hull.forEach(([z,y])=>{a=Math.min(a,z);b=Math.max(b,z);d=Math.min(d,y);e=Math.max(e,y);});const bb=[a,b,d,e];const S=1024;const [cv,g]=mkcv(S);
  const cz=(a+b)/2,cy=(d+e)/2;const path=(s,wob=0)=>{g.beginPath();hull.forEach(([z,y],i)=>{const an=Math.atan2(y-cy,z-cz);const w=s+wob*Math.sin(an*5+1)+wob*0.7*Math.sin(an*9);const X=(cz+(z-cz)*w-a)/(b-a)*S,Y=(1-(cy+(y-cy)*w-d)/(e-d))*S;i?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();};
  g.fillStyle=layers[0][1];g.fillRect(0,0,S,S);for(const [s,colr,wob] of layers){path(s,wob||0);g.fillStyle=colr;g.fill();}
  if(extra)extra(g,S,path);return {cv,bb};}
const pores=(cols,n,rmax)=>(g,S,path)=>{g.save();path(0.95);g.clip();for(let i=0;i<n;i++){const x=rnd()*S,y=rnd()*S,r=2+rnd()*rnd()*rmax;const dd=Math.hypot(x-S/2,y-S/2)/(S/2);if(dd<0.6)continue;g.fillStyle=cols[i%cols.length];g.beginPath();g.ellipse(x,y,r*1.2,r,rnd()*3,0,2*PI);g.fill();}g.restore();};
const vc=(o)=>new THREE.MeshPhysicalMaterial({vertexColors:true,...o});
function add(i,geo,mat,layers,extra,more,o){const f=face(geo,layers,extra);const top=f.bb[3];makeLevel(i,[{geo,mat},...(more||[])],0,f.cv,f.bb,{wordY:top*0.52,top,capRough:0.42,capCoat:0.45,cy:(f.bb[2]+f.bb[3])/2,cr:o.cr,S2:2.2});}
// 1) CREAM PUFF: massa choux dourada com crosta craquelada e açúcar em pó
{const P=[0.93,0.74,0.88];const cr=(x,y,z)=>{const w=0.5*fbm(x*3,y*3,z*3,3),w2=0.5*fbm(x*3+9,y*3,z*3+4,3);return crack(x*5.4+9+w,y*5.4+3+w2,z*5.4+5-w);};
  const g=body(...P,(x,y,z)=>0.05*fbm(x*2.2,y*2.2+4,z*2.2,3)+(y>-0.35?0.02*sst(0,0.16,cr(x,y,z))*sst(-0.35,0.1,y)-0.012:-0.012)+0.006*fbm(x*18,y*18,z*18,2),
    (x,y,z)=>{const k=sst(0.0,0.15,cr(x,y,z));let q=mix('#9a5418','#c67a2a',0.5+0.9*fbm(x*4,y*4,z*4,4));q=mix(q,'#6e3208',(1-k)*0.75*sst(-0.45,-0.05,y));q=mix(q,'#e0a050',k*0.35*vn(x*7,y*7,z*7));q=mix(q,'#6a300c',sst(-0.2,-0.75,y)*0.55);
      const su=sst(0.45,0.9,y+0.28*fbm(x*6,y*6,z*6,3))*(0.35+0.65*vn(x*48,y*48,z*48));return q.lerp(new THREE.Color('#fff6e8'),su*0.85);});
  add(0,g,vc({roughness:0.62,clearcoat:0.12,sheen:0.25,sheenColor:new THREE.Color(0xffd8a0)}),[[1,'#a85a1c'],[0.955,'#f0cf8e'],[0.86,'#f8e2ae',0.012],[0.7,'#ffd766',0.02],[0.6,'#f6c548',0.02]],pores(['rgba(196,140,70,0.55)','rgba(255,244,214,0.8)'],900,22),null,{cr:[0.40,0.5]});}
// 2) BURRATA: saco branco brilhante com nó em cima
{const P=[0.92,0.76,0.9];const g=body(...P,(x,y,z)=>{const a=Math.atan2(z,x),r=Math.hypot(x,z);const pl=sst(0.62,0.05,r)*(y>0?1:0);return 0.035*fbm(x*1.8,y*1.8,z*1.8+7,3)+pl*(0.035*Math.sin(a*9+2*fbm(x*3,y*3,z*3,2))*sst(0,0.18,r)+0.09*sst(0.35,0,r))+0.003*fbm(x*14,y*14,z*14,2);},
    (x,y,z)=>mix('#fffdf6','#efe6d2',0.35+0.5*fbm(x*3,y*3,z*3,3)+0.35*sst(-0.2,-0.8,y)));
  const kn=new THREE.SphereGeometry(1,72,48);{const p=kn.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q),a=Math.atan2(z,x);const s=y>0?1+0.55*y+0.16*Math.sin(a*7):0.8+0.25*Math.abs(y);p.setXYZ(q,x*0.17*s,y*0.13,z*0.17*s);}kn.computeVertexNormals();}
  const top=0.76*(1+0.74);const km=new THREE.MeshPhysicalMaterial({color:0xfdf8ec,roughness:0.24,clearcoat:0.8,clearcoatRoughness:0.15});
  // folhas de manjericão ao lado
  const lf=new THREE.SphereGeometry(1,40,24);{const p=lf.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const w=0.55*(1-0.35*x);p.setXYZ(q,x*0.34,y*0.012+0.10*x*x+0.05*z*z-0.0,z*0.34*w);}lf.computeVertexNormals();}
  const lm=new THREE.MeshPhysicalMaterial({color:0x2f8a2a,roughness:0.4,clearcoat:0.5,side:THREE.DoubleSide});const L_=(x,z,ry,rz)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0,ry,rz)).setPosition(x,0.03,z);
  add(1,g,vc({roughness:0.2,clearcoat:0.9,clearcoatRoughness:0.12,sheen:0.4,sheenColor:new THREE.Color(0xffffff)}),[[1,'#fffaf0'],[0.93,'#f2e8d4'],[0.86,'#f3e6c8',0.02],[0.66,'#dcc794',0.03]],(g2,S,path)=>{g2.save();path(0.86);g2.clip();g2.lineCap='round';for(let i=0;i<150;i++){const x=rnd()*S,y=rnd()*S;g2.strokeStyle=i%2?'rgba(198,176,128,0.55)':'rgba(255,253,246,0.95)';g2.lineWidth=8+rnd()*16;g2.beginPath();g2.moveTo(x,y);g2.quadraticCurveTo(x+30+rnd()*60,y-30+rnd()*60,x+(rnd()-.5)*160,y+(rnd()-.2)*130);g2.stroke();}g2.restore();},
    [{geo:kn,mat:km,pos:new THREE.Vector3(0,top+0.085,0)},{geo:lf,mat:lm,mat4:L_(1.12,0.62,0.7,0.1)},{geo:lf,mat:lm,mat4:L_(1.22,0.2,-0.5,0.05)}],{cr:[0.42,0.52]});
  // o nó fica inteiro na metade da esquerda
  LV[1].halves[0].grp.children[1].visible=false;LV[1].halves[1].grp.children[1].material=km;}
// 3) BAO PRETO (carvão) com pregas e pó de ouro
{const P=[0.95,0.72,0.92];const g=body(...P,(x,y,z)=>{const a=Math.atan2(z,x),r=Math.hypot(x,z);const sw=y>0?sst(0.86,0.35,r)*sst(0.02,0.16,r):0;return 0.02*fbm(x*2,y*2,z*2+3,3)+sw*0.05*Math.sin(a*13+r*4.2)+(y>0?-0.05*sst(0.2,0.0,r):0)+0.004*fbm(x*22,y*22,z*22,2);},
    (x,y,z)=>{const a=Math.atan2(z,x),r=Math.hypot(x,z);let q=mix('#232428','#3d3f46',0.4+0.6*fbm(x*5,y*5,z*5,3));if(y>0)q=mix(q,'#141416',sst(0.86,0.4,r)*(0.5-0.5*Math.sin(a*13+r*4.2))*0.8);
      const gd=sst(0.62,0.70,vn(x*30,y*30,z*30))*sst(0.25,0.75,y+0.25*fbm(x*4,y*4,z*4,2));return q.lerp(new THREE.Color('#ffc23a'),gd);});
  add(2,g,vc({roughness:0.5,clearcoat:0.35,clearcoatRoughness:0.35,sheen:0.5,sheenColor:new THREE.Color(0x8a90a0)}),[[1,'#17181b'],[0.97,'#3c3e44'],[0.72,'#7a3c04',0.015],[0.69,'#ff9a0a',0.015],[0.5,'#ffb62e',0.03]],pores(['rgba(16,16,20,0.8)','rgba(98,102,112,0.7)'],1300,15),null,{cr:[0.42,0.52]});}
// 4) BOMBA DE FRAMBOESA: cúpula espelhada vermelha, folha de ouro, framboesa no topo não (a faca toca na cúpula)
{const P=[0.94,0.84,0.94];const g=body(...P,(x,y,z)=>0.004*fbm(x*2,y*2,z*2,2),(x,y,z)=>{let q=mix('#c40a30','#8c0420',0.35+0.6*fbm(x*1.7,y*1.7,z*1.7,3)+0.3*sst(0,-0.8,y));const gd=sst(0.655,0.69,fbm(x*3.1+4,y*3.1,z*3.1+8,4)*0.5+0.5)*sst(0.1,0.35,y);return q.lerp(new THREE.Color('#ffd36a'),gd*0.95);},0.6);
  add(3,g,vc({roughness:0.05,clearcoat:1,clearcoatRoughness:0.02,envMapIntensity:1.5}),[[1,'#b00a2c'],[0.95,'#f7c9d2'],[0.9,'#fff0f0',0.004],[0.66,'#5c8f16',0.012],[0.635,'#86c92c',0.012],[0.45,'#a4e048',0.03]],pores(['rgba(240,190,200,0.6)','rgba(255,255,255,0.8)'],700,12),
    null,{cr:[0.40,0.52]});}
// ---------- decalque da palavra (projeção a partir da câmara) ----------
const camPos=new THREE.Vector3(0,CAMY,CAMZ);
function makeDecal(lv,A){rig.updateMatrixWorld(true);lv.whole.updateMatrixWorld(true);const body=lv.body;
  // ponto da palavra: raio da câmara para o centro do objeto à altura wordY
  const tgt=new THREE.Vector3(0,lv.wordY,0).applyMatrix4(rig.matrixWorld);tgt.x+=lv.wordDX||0;const rc=new THREE.Raycaster(camPos.clone(),tgt.clone().sub(camPos).normalize());lv.whole.visible=true;
  const hit=rc.intersectObject(body,false)[0];const CC=hit?hit.point:tgt;const VD=camPos.clone().sub(CC).normalize();const RT=new THREE.Vector3(1,0,0);RT.addScaledVector(VD,-VD.x).normalize();const UP=new THREE.Vector3().crossVectors(VD,RT).negate();
  const S2=lv.S2||2.4;const geo=body.geometry.clone();const p=geo.attributes.position,uv=new Float32Array(p.count*2);const v=new THREE.Vector3();
  for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(body.matrixWorld).sub(CC);uv[q*2]=v.dot(RT)/S2+0.5;uv[q*2+1]=-v.dot(UP)/S2+0.5;}geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.clearGroups();
  const [cv,g]=mkcv(1024,1024);g.clearRect(0,0,1024,1024);let fpx=250;g.font=`400 ${fpx}px Anton`;const mw=1024*0.6,w0=g.measureText(A.word).width;if(w0>mw)fpx*=mw/w0;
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

// ---------- recheio líquido ----------
const MR=88,MS=0.98,MC0=[-0.52,0.80,0.02];
const lavaM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.16,clearcoat:1,clearcoatRoughness:0.05,envMapIntensity:0.9,side:THREE.DoubleSide});
const mc=new MarchingCubes(MR,lavaM,false,false,160000);mc.isolation=80;mc.scale.setScalar(MS);mc.position.set(...MC0);mc.castShadow=true;mc.receiveShadow=true;mc.frustumCulled=false;
const sm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*0.25;};
const sEl=(x,y,z,a,b,d)=>{const k0=Math.sqrt((x/a)**2+(y/b)**2+(z/d)**2),k1=Math.sqrt((x/a/a)**2+(y/b/b)**2+(z/d/d)**2);return k1<1e-6?-Math.min(a,b,d):k0*(k0-1)/k1;};
const sCap=(x,y,z,A0,B0,ra,rb)=>{const bx=B0[0]-A0[0],by=B0[1]-A0[1],bz=B0[2]-A0[2],px=x-A0[0],py=y-A0[1],pz=z-A0[2];const h=cl((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz+1e-9));return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-(ra+(rb-ra)*h);};
function ooze(lv,kf,seed){const t=Math.max(0,(kf-2)/30);const yc=lv.cy*0.98,[ry,rz]=lv.cr;const e1=K.ease(cl(t/0.28));
  const run=[[-0.24,0.09,0.07],[0.03,0.0,0.13],[0.27,0.05,0.085],[-0.07,0.14,0.06]].map(([z,dl,r],q)=>{const tt=Math.max(0,t-dl-0.03);const y=Math.max(0.03,yc-ry*0.55-(1.1*tt+3.2*tt*tt));return {a:[-0.05,yc-ry*0.3,z*1.0],b:[-0.10-0.05*cl(tt*3),y,z*1.08],r:r*(0.4+0.6*cl(tt*6)),on:tt>0};});
  const pt=Math.max(0,t-0.24);const PRd=0.02+0.70*(1-Math.exp(-pt*2.6)),PH=0.085*cl(pt*8);
  const F=mc.field,S=MR,hs=S/2;const cell=MS/hs;
  for(let k=0;k<S;k++){const z=MC0[2]+(k-hs)*cell;for(let j=0;j<S;j++){const y=MC0[1]+(j-hs)*cell;for(let i=0;i<S;i++){const id=S*S*k+S*j+i;
      if(i<2||j<2||k<2||i>S-3||j>S-3||k>S-3){F[id]=0;continue;}const x=MC0[0]+(i-hs)*cell;
      let d=sEl(x+0.0,y-yc+0.05*e1,z,0.03+0.12*e1,ry*(0.86+0.08*e1),rz*(0.86+0.06*e1));
      if(x>-0.4)for(const s of run)if(s.on)d=sm(d,sCap(x,y,z,s.a,s.b,s.r,s.r*1.1),0.12);
      if(PH>0.004&&y<0.35){const px=x+0.26+0.2*PRd,pz=z-0.06;const a=Math.atan2(pz,px);const rr=PRd*(1+0.10*Math.sin(a*3+seed)+0.07*Math.sin(a*5+seed*2.1)+0.04*Math.sin(a*8));d=sm(d,sEl(px,y,pz,rr,PH,rr*0.92),0.10);}
      F[id]=80-d*420;}}}
  mc.update();}
// fios esticados entre as metades: tubos que afinam ao meio até partir
const STR=[[0.16,0.17,0.0,0.055],[-0.10,-0.08,0.10,0.07],[0.03,-0.24,0.18,0.045]].map(q=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),lavaM);m.castShadow=true;m.frustumCulled=false;return {q,m};});
function strands(lv,kf,e){const t=Math.max(0,(kf-2)/30);const L=lv.halves[1].grp,Rg=lv.halves[0].grp;for(const {q:[dy,z,dl,r0],m} of STR){const p=cl(t/(0.42+dl));m.visible=p<1&&e>0.05;if(!m.visible)continue;
    const a=Rg.localToWorld(new THREE.Vector3(-0.02,lv.cy+dy,z)),b=L.localToWorld(new THREE.Vector3(-0.02,lv.cy+dy*0.8,z*0.8));rig.worldToLocal(a);rig.worldToLocal(b);
    const sag=0.04+0.55*p*p;const pts=[];for(let i=0;i<=10;i++){const u=i/10;const v=a.clone().lerp(b,u);v.y=Math.max(0.03,v.y-sag*4*u*(1-u));pts.push(v);}
    const cv=new THREE.CatmullRomCurve3(pts),NS=60,NR=14;const g=new THREE.TubeGeometry(cv,NS,1,NR,false);const P=g.attributes.position,N=g.attributes.normal;
    for(let i=0;i<=NS;i++){const u=i/NS,c0=cv.getPointAt(u);const w=2*Math.abs(u-0.5);const rr=Math.max(0.0004,r0*((1-p)*(1-p)*(0.55-0.25*p)+(w**3)*(1-0.55*p)*0.9+0.0*w));for(let j2=0;j2<=NR;j2++){const id=i*(NR+1)+j2;P.setXYZ(id,c0.x+N.getX(id)*rr,c0.y+N.getY(id)*rr,c0.z+N.getZ(id)*rr);}}
    m.geometry.dispose();m.geometry=g;}}
for(const s of STR)rig.add(s.m);
// ---------- salpicos ----------
const NP=30;const pmt=new THREE.MeshPhysicalMaterial({roughness:0.16,clearcoat:1});const parts=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,3),pmt,NP);parts.frustumCulled=false;parts.castShadow=true;rig.add(parts);
const PD=[];for(let q=0;q<NP;q++)PD.push({z:(rnd()-.5)*1.0,y:rnd(),vx:(rnd()-.62)*2.6,vy:0.8+rnd()*2.2,vz:(rnd()-.4)*1.8,td:1+rnd()*4,s:rnd()*rnd(),c:rnd()});
const DM=new THREE.Object3D(),col=new THREE.Color();
let cur=-1,lvCur=null,A=attempts[0];
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];LV.forEach((lv,q)=>{lv.whole.visible=q===i;for(const h of lv.halves)h.grp.visible=false;});lvCur=LV[i];lvCur.halves[0].grp.add(mc);
  lavaM.color.setHex(A.lava);lavaM.emissive.setHex(A.lava);lavaM.emissiveIntensity=i===1?0.05:0.13;for(let q=0;q<NP;q++){col.setHex(A.pal[PD[q].c<0.72?0:PD[q].c<0.88?1:2]);parts.setColorAt(q,col);}parts.instanceColor.needsUpdate=true;}
let handleOn=true;
function draw(st){const T=st.f/st.fps,i=st.i;setLevel(i);const lv=lvCur,YC=lv.YC;
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=0.6+Math.sin(T/10*2*PI)*0.35;
  let mode='whole',ky=0,kf=0;
  if(st.phase==='approach')ky=YC+D*(1-st.u);else if(st.phase==='contact')ky=YC;else if(st.phase==='next')ky=YC+D;
  else if(st.phase==='after'){mode='cut';kf=st.k;}
  else{const p=st.rw/0.7;const kfs=st.k-st.rw*11;if(p<0.5){kf=1+(Math.min(kfs,26)-1)*(1-p/0.5);mode='cut';}else ky=YC+D*K.inout((p-0.5)/0.5);}
  let e=0;const floorY=0.003-lv.KMIN;
  if(mode==='cut'){if(kf<=1)ky=YC-0.12*kf;else if(kf<=5)ky=YC-0.12-(YC-0.12-floorY)*K.ease((kf-1)/4);else if(kf<=6)ky=floorY;else ky=floorY+(YC+D-floorY)*K.inout(Math.min(1,(kf-6)/9));
    e=kf<=2?0:K.ease(Math.min(1,(kf-2)/10));}
  knife.position.set(0,ky,0);
  const split=mode==='cut'&&kf>2;lv.whole.visible=!split;lv.decal.visible=st.phase==='contact';
  for(const h of lv.halves){h.grp.visible=split;if(split){if(h.sg<0){h.grp.position.set(-0.58*e,0,-0.46*e);h.grp.rotation.set(0,-0.25*e,0);}else{h.grp.position.set(0.36*e,0,0.0*e);h.grp.rotation.set(0,0.5*e,0);}
      h.grp.updateMatrixWorld(true);h.plane.copy(h.local).applyMatrix4(h.grp.matrixWorld);}}
  if(split){rig.updateMatrixWorld(true);ooze(lv,kf,i*1.7+0.6);strands(lv,kf,e);}else for(const s of STR)s.m.visible=false;
  parts.visible=mode==='cut'&&kf>=1;
  if(parts.visible){PD.forEach((d,q)=>{const tt=Math.max(0,(kf-d.td)/30),born=kf>=d.td;const s=0.010+0.034*d.s;let y=lv.cy*(0.8+0.6*d.y)+d.vy*tt-4.9*tt*tt;let tl=tt;if(y<s*0.4){const y0=lv.cy*(0.8+0.6*d.y);tl=(d.vy+Math.sqrt(d.vy*d.vy+19.6*y0))/9.8;y=s*0.35;}const land=tl<tt;
      DM.position.set(-0.1+d.vx*tl*0.8,born?y:-5,d.z*0.6+d.vz*tl*0.8);DM.scale.set(s*(land?1.7:1),s*(land?0.45:1+Math.min(0.8,tt*2)),s*(land?1.7:1));DM.updateMatrix();parts.setMatrixAt(q,DM.matrix);});parts.instanceMatrix.needsUpdate=true;}
  const shk=mode==='cut'&&kf>=1&&kf<6?(6-kf)/5*0.02:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,0);
  lv.whole.scale.setScalar(st.phase==='next'?0.7+0.3*K.ease(st.w):1);
  R.render(scene,cam);paint();}
function LBL(){if(!handleOn)return;c.save();c.font='400 50px Anton';const t=A.name,w=c.measureText(t).width+52,x=(W-w)/2,y=1228,h=76;
  c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=16;c.fillStyle='#ffd23f';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;c.fillStyle='#111';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,10,14,0.55)');g.addColorStop(0.22,'rgba(0,10,14,0.08)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,6,8,0.6)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #87',tension:true,clean:true,h2:'BEFORE THE KNIFE TOUCHES IT',
  ask:'WHICH ONE WOULD YOU CUT FIRST? 1–4<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
