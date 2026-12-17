// Hit0Ms QUEDA 3D #04 (CHALLENGE #74, 17/12/2026) — FROZEN DROP TEST: rocket pop, sanduíche de gelado, cone de 2 bolas, slushie azul. Base: v03; comidas 1–3 novas com o ajudante pieceFood() (peças + partículas + mancha).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[{word:'ICY',name:'🚀 ROCKET POP',lc:'#ff4b4b'},{word:'MELTED',name:'🍫 ICE CREAM SANDWICH',lc:'#c8864a'},{word:'SCOOP',name:'🍦 DOUBLE SCOOP CONE',lc:'#ff8fc4'},{word:'FREEZE',name:'🥤 BLUE SLUSHIE',lc:'#3fb8ff'}];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=0.95;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0e3c44);const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.85;
const rnd=(()=>{let s=65;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
const rr=(a,b)=>a+(b-a)*rnd();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')];}
const CAMP=new THREE.Vector3(0,3.4,12.5),LOOK=new THREE.Vector3(0,0.0,0);const cam=new THREE.PerspectiveCamera(27,W/H,0.1,120);cam.position.copy(CAMP);cam.lookAt(LOOK);
const key=new THREE.DirectionalLight(0xfff4e6,3.0);key.position.set(-1.6,10,2.2);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,far:30});key.shadow.radius=3;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbfe0ff,2.0);rim.position.set(4,4,-6);scene.add(rim);
const fill=new THREE.DirectionalLight(0xffe6d0,0.9);fill.position.set(3,2,8);scene.add(fill);
const glint=new THREE.PointLight(0xffffff,30,14,2);glint.position.set(-2.2,3.6,4.2);scene.add(glint);
// ---------- chão de azulejos axadrezados (creme / azul-céu) + parede de azulejo metro verde-água ----------
{const [cv,g]=canvas(1024,1024);const T=256;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const dark=(i+j)%2===1;g.fillStyle=dark?'#3f8fd0':'#ece6da';g.fillRect(i*T,j*T,T,T);
    for(let q=0;q<9;q++){g.strokeStyle=dark?'rgba(255,255,255,0.10)':'rgba(120,110,100,0.10)';g.lineWidth=0.6+rnd()*1.6;g.beginPath();let x=i*T+rnd()*T,y=j*T+rnd()*T;g.moveTo(x,y);
      for(let s=0;s<8;s++){x+=rr(-30,30);y+=rr(-30,30);g.lineTo(Math.max(i*T,Math.min(i*T+T,x)),Math.max(j*T,Math.min(j*T+T,y)));}g.stroke();}
    const sh=g.createLinearGradient(i*T,j*T,i*T+T,j*T+T);sh.addColorStop(0,'rgba(255,255,255,0.08)');sh.addColorStop(1,'rgba(0,0,0,0.05)');g.fillStyle=sh;g.fillRect(i*T,j*T,T,T);}
  g.strokeStyle='#b9b2a8';g.lineWidth=5;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*T,0);g.lineTo(i*T,1024);g.stroke();g.beginPath();g.moveTo(0,i*T);g.lineTo(1024,i*T);g.stroke();}
  const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;const TS=0.95;t.repeat.set(60/(4*TS),60/(4*TS));t.offset.set(0.5/(4*TS)*0+0.125,0.125);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:t,roughness:0.3,clearcoat:0.7,clearcoatRoughness:0.1,envMapIntensity:0.55}));
  floor.rotation.x=-PI/2;floor.receiveShadow=true;scene.add(floor);}
{const [cv,g]=canvas(1024,1024);g.fillStyle='#d8e4df';g.fillRect(0,0,1024,1024);const tw=128,th=64;
  for(let j=0;j<16;j++)for(let i=-1;i<9;i++){const x=i*tw+(j%2?tw/2:0),y=j*th;const v=rr(-8,8);
    const gr=g.createLinearGradient(x,y,x,y+th);gr.addColorStop(0,`rgb(${48+v},${170+v},${160+v})`);gr.addColorStop(1,`rgb(${30+v},${132+v},${126+v})`);g.fillStyle=gr;
    g.beginPath();g.roundRect(x+3,y+3,tw-6,th-6,8);g.fill();g.fillStyle='rgba(255,255,255,0.22)';g.fillRect(x+8,y+7,tw-16,5);}
  const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(9,4.5);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(40,20),new THREE.MeshPhysicalMaterial({map:t,roughness:0.35,clearcoat:0.6,clearcoatRoughness:0.15,color:0xbfd8d4}));wall.position.set(0,10,-8);wall.receiveShadow=true;scene.add(wall);}
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- utilitários ----------
const _v=new THREE.Vector3(),_m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_col=new THREE.Color(),_up=new THREE.Vector3(0,1,0),_e=new THREE.Euler();
// vértice mais baixo (mundo) de tudo o que está visível dentro de obj (ignora InstancedMesh e userData.nohull)
function minY(obj){let rt=obj;while(rt.parent&&rt.parent!==scene)rt=rt.parent;rt.updateMatrixWorld(true);let m=1e9;obj.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.nohull)return;const p=o.geometry.attributes.position;
  for(let q=0;q<p.count;q++){_v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);if(_v.y<m)m=_v.y;}});return m;}
function toFloor(obj,lift=0){obj.position.y+=lift-minY(obj);obj.updateMatrixWorld(true);}
// partículas: queda com gravidade, ressalto (e), atrito no chão (g), r = meia-altura
function sim(d,t){let x=d.p.x,y=d.p.y,z=d.p.z,vx=d.v.x,vy=d.v.y,vz=d.v.z;const dt=1/240;let land=-1,rest=false;
  for(let k=0;k<t;k+=dt){if(!rest)vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;
    if(y<d.r){y=d.r;if(vy<0){if(land<0)land=k;if(-vy*d.e<0.45){vy=0;rest=true;}else vy=-vy*d.e;vx*=d.f;vz*=d.f;}}
    if(rest){const fr=Math.exp(-d.g*dt);vx*=fr;vz*=fr;}}
  return {x,y,z,land,rest};}
function parts(geo,mat,list,grp){const im=new THREE.InstancedMesh(geo,mat,list.length);im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;
  list.forEach((d,i)=>{if(!d.ax)d.ax=new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize();if(d.w===undefined)d.w=rr(6,16);if(d.col)im.setColorAt(i,_col.set(d.col));});
  if(im.instanceColor)im.instanceColor.needsUpdate=true;grp.add(im);return {im,list};}
function updParts(P,t){const {im,list}=P;for(let q=0;q<list.length;q++){const d=list[q];const tt=t-(d.t0||0);
    if(tt<=0){_m.makeScale(1e-4,1e-4,1e-4);im.setMatrixAt(q,_m);continue;}
    const r=sim(d,tt);const S=d.sc||[1,1,1];let sx=d.s*S[0],sy=d.s*S[1],sz=d.s*S[2];_p.set(r.x,r.y,r.z);
    if(d.liq&&r.land>=0){const k=Math.min(1,(tt-r.land)/0.07);sy*=1-0.72*k;sx*=1+0.8*k;sz*=1+0.8*k;_q.identity();_p.y=Math.max(sy*0.5,r.y-(d.r-sy*0.5)*k);}
    else{let a=d.w*(r.land>=0?r.land:tt);if(d.roll&&r.land>=0)a+=Math.min(tt-r.land,1.2)*d.w*0.35;_q.setFromAxisAngle(d.ax,a);if(d.q0)_q.multiply(d.q0);}
    _s.set(sx,sy,sz);_m.compose(_p,_q,_s);im.setMatrixAt(q,_m);}
  im.instanceMatrix.needsUpdate=true;}
// mancha no chão (canvas com alfa)
function splatTex(fill,shade,seed,opt={}){const [cv,g]=canvas(512,512);let s=seed;const r1=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
  const C=256;g.fillStyle=fill;g.beginPath();const n=60,base=opt.base||120;for(let i=0;i<=n;i++){const a=i/n*2*PI;const rad=base*(1+0.22*Math.sin(3*a+seed)+0.12*Math.sin(7*a+seed*2)+0.08*Math.sin(13*a));i?g.lineTo(C+Math.cos(a)*rad,C+Math.sin(a)*rad):g.moveTo(C+Math.cos(a)*rad,C+Math.sin(a)*rad);}g.fill();
  for(let i=0;i<(opt.lobes||14);i++){const a=r1()*2*PI,d=base*(0.8+r1()*0.6),rad=base*(0.12+r1()*0.22);g.beginPath();g.arc(C+Math.cos(a)*d,C+Math.sin(a)*d,rad,0,2*PI);g.fill();
    const d2=d+rad+10+r1()*50;g.beginPath();g.arc(C+Math.cos(a)*d2,C+Math.sin(a)*d2,rad*0.35,0,2*PI);g.fill();}
  for(let i=0;i<(opt.drops||40);i++){const a=r1()*2*PI,d=base*(1.2+r1()*0.9),rad=2+r1()*9;g.beginPath();g.arc(C+Math.cos(a)*d,C+Math.sin(a)*d,rad,0,2*PI);g.fill();}
  if(shade){g.globalCompositeOperation='source-atop';const rg=g.createRadialGradient(C-40,C-50,10,C,C,base*1.6);rg.addColorStop(0,'rgba(255,255,255,0.35)');rg.addColorStop(0.4,'rgba(255,255,255,0)');rg.addColorStop(1,shade);g.fillStyle=rg;g.fillRect(0,0,512,512);g.globalCompositeOperation='source-over';}
  return tex(cv);}
function decal(t,size,rough=0.15,cc=1){const m=new THREE.MeshPhysicalMaterial({map:t,transparent:true,depthWrite:false,roughness:rough,clearcoat:cc,clearcoatRoughness:0.05,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const o=new THREE.Mesh(new THREE.PlaneGeometry(size,size),m);o.rotation.x=-PI/2;o.position.y=0.003;o.receiveShadow=true;o.userData.nohull=true;return o;}
// palavra secreta impressa no chão (autocolante amarelo à frente da comida)
const wordM=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
const WD=new THREE.Mesh(new THREE.PlaneGeometry(2.7,1.35),wordM);WD.rotation.x=-PI/2;WD.position.set(0,0.004,1.82);WD.receiveShadow=true;scene.add(WD);
function wordTex(word){const [cv,g]=canvas(1024,512);g.fillStyle='rgba(0,0,0,0.25)';g.beginPath();g.roundRect(28,30,972,462,60);g.fill();
  g.fillStyle='#ffd23f';g.strokeStyle='#111';g.lineWidth=14;g.beginPath();g.roundRect(20,18,970,462,60);g.fill();g.stroke();
  let fs=285;g.font=`400 ${fs}px Anton`;const w0=g.measureText(word).width;if(w0>860)fs*=860/w0;g.font=`400 ${fs}px Anton`;g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#111';g.fillText(word,505,222);g.font='700 74px Mono';g.fillStyle='#d6141f';g.fillText('★ 0 ms ★',505,410);return tex(cv);}
const words=attempts.map(a=>wordTex(a.word));
// ======================= ajudante: comida feita de peças =======================
// P: [{g:Group (geometria centrada na origem), C:Vector3, dir:[dx,dz], yaw, hop, tilt:[x,z] (deitar no fim), sq (achatar 0-1)}]
function pieceFood({G,FX,P,fx,spl,rotC,rot0,name,crush=0.15,k=1}){
  P.forEach(p=>{const n=new THREE.Group();n.scale.setScalar(k);[...p.g.children].forEach(o=>n.add(o));p.g.add(n);p.C.multiplyScalar(k);});   // k = escala da comida
  P.forEach(p=>{G.add(p.g);p.q1=new THREE.Quaternion().setFromEuler(new THREE.Euler(p.tilt?p.tilt[0]:0,p.yaw||0,p.tilt?p.tilt[1]:0,'YXZ'));});
  const home=()=>P.forEach(p=>{p.g.position.copy(p.C);p.g.quaternion.identity();p.g.scale.set(1,1,1);});
  function reset(){FX.visible=false;G.scale.set(1,1,1);home();}
  const qh=new THREE.Quaternion().setFromEuler(rotC);
  function after(t,kf){FX.visible=true;G.position.set(0,0,0);
    if(kf<2){home();G.quaternion.copy(qh);G.scale.set(1+crush*0.5,1-crush,1+crush*0.5);toFloor(G);}
    else{G.quaternion.identity();G.scale.set(1,1,1);const tau=t-2/30;
      for(const p of P){const e=K.ease(Math.min(1,tau/0.32)),hp=Math.sin(PI*Math.min(1,tau/0.34));const p0=p.C.clone().applyQuaternion(qh);
        const q0=qh.clone();p.g.quaternion.slerpQuaternions(q0,p.q1,e);
        const w=Math.exp(-6*tau)*Math.cos(2*PI*3.5*tau);const sq=(p.sq||0)*Math.min(1,tau/0.12)+0.12*w*(p.sq?1:0);
        // achatar no eixo vertical do mundo: só peças com sq usam rotação final sem inclinação
        p.g.scale.set(1+sq*0.75,1-sq,1+sq*0.75);
        p.g.position.set(p0.x+(p.dir[0]-p0.x)*e,p0.y*(1-e),p0.z+(p.dir[1]-p0.z)*e);toFloor(p.g,(p.hop||0)*hp+(p.lift||0)*1);}}
    fx.forEach(q=>updParts(q,t));const g=K.ease(Math.min(1,t/0.14));spl.scale.setScalar(Math.max(0.01,g));}
  return {G,FX,rotC,rot0,reset,after,name};}
const burst=(n,f)=>{const L=[];for(let i=0;i<n;i++){const a=rnd()*2*PI,sp=rr(0.7,2.9);const s=f(i);L.push({p:new THREE.Vector3(Math.cos(a)*rr(0.05,0.5),rr(0.1,0.45),-Math.sin(a)*rr(0.05,0.4)),v:new THREE.Vector3(Math.cos(a)*sp,rr(1,3.6),-Math.sin(a)*sp*0.85+0.3),e:0.3,f:0.6,g:8,t0:rr(0,0.04),r:s.s*0.7,...s});}return L;};
function frostTex(base,hi,lo,n=1800){const [cv,g]=canvas(512,512);g.fillStyle=base;g.fillRect(0,0,512,512);for(let i=0;i<n;i++){g.fillStyle=rnd()<.5?hi:lo;g.globalAlpha=0.08+rnd()*0.25;g.beginPath();g.ellipse(rnd()*512,rnd()*512,1+rnd()*9,1+rnd()*4,rnd()*3,0,2*PI);g.fill();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
const grp=(...o)=>{const g=new THREE.Group();g.add(...o);return g;};
// ======================= 1) ROCKET POP (gelado de gelo vermelho/branco/azul) =======================
function foodPop(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const ice=(c,e)=>new THREE.MeshPhysicalMaterial({color:c,roughness:0.16,clearcoat:1,clearcoatRoughness:0.08,emissive:e,emissiveIntensity:0.25,bumpMap:frostTex('#808080','#ffffff','#202020',900),bumpScale:0.8});
  const M=[ice(0x1456e0,0x0a2a90),ice(0xf4f8ff,0x8090a0),ice(0xee1526,0x900010)];
  // perfil estrelado (6 lóbulos) do foguete; seg = altura; topo afunila
  const R0=0.44;const prof=(yb,yt,cap)=>{const NA=120,NY=28,pos=[],idx=[];const HT=2.0;
    const rad=y=>{const u=y/HT;return R0*(u>0.62?Math.sqrt(Math.max(0.0,1-Math.pow((u-0.62)/0.385,2)))*0.98+0.02:1)*(u<0.05?0.86+0.14*Math.sqrt(u/0.05):1);};
    for(let j=0;j<=NY;j++){const y=yb+(yt-yb)*j/NY;for(let i=0;i<=NA;i++){const a=i/NA*2*PI;const jit=(j===0&&yb>0)||(j===NY&&!cap)?0.035*Math.sin(5*a+yb*7)+0.02*Math.sin(11*a):0;const rr0=rad(y)*(1-0.16*Math.pow(Math.abs(Math.sin(3*a)),6));pos.push(rr0*Math.cos(a),y+jit-(yb+yt)/2,rr0*Math.sin(a));}}
    for(let j=0;j<NY;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;idx.push(a,a+NA+1,a+1,a+1,a+NA+1,a+NA+2);}
    for(const [j,up] of [[0,0],[NY,1]]){const cI=pos.length/3;pos.push(0,(j?yt:yb)-(yb+yt)/2,0);const st=j*(NA+1);const b=pos.length/3;for(let i=0;i<=NA;i++)pos.push(pos[3*(st+i)],pos[3*(st+i)+1],pos[3*(st+i)+2]);for(let i=0;i<NA;i++)up?idx.push(cI,b+i+1,b+i):idx.push(cI,b+i,b+i+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(pos.filter((_,q)=>q%3<2),2));g.setIndex(idx);g.computeVertexNormals();return g;};
  const ys=[[0,0.66],[0.66,1.3],[1.3,2.0]];const P=ys.map(([a,b],k)=>({g:grp(mesh(prof(a,b,k===2),M[k])),C:new THREE.Vector3(0,(a+b)/2+0.55,0),
    dir:[[-0.62,0.2],[0.06,-0.1],[0.72,0.25]][k],yaw:[0.5,-0.3,0.5][k],tilt:[[0,1.45],[0.12,0.1],[0,-1.2]][k],hop:[0.16,0.1,0.42][k]}));
  const stM=new THREE.MeshStandardMaterial({color:0xe3bd82,roughness:0.75});const stick=mesh(new RoundedBoxGeometry(0.2,0.9,0.07,4,0.034),stM);P.push({g:grp(stick),C:new THREE.Vector3(0,0.3,0),dir:[0.1,0.6],yaw:0.3,tilt:[0,1.571],hop:0.3});
  const cols=['#ee1526','#f4f8ff','#1456e0','#cfe8ff'];
  const fx=[parts(new THREE.IcosahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({roughness:0.1,clearcoat:1}),burst(120,i=>({s:0.015+Math.pow(rnd(),2)*0.07,col:cols[i%4]})),FX)];
  const spl=decal(splatTex('rgba(120,90,220,0.55)','rgba(20,30,140,0.5)',5,{base:105,lobes:12,drops:60}),2.9,0.05,1);FX.add(spl);
  return pieceFood({G,FX,P,fx,spl,rotC:new THREE.Euler(0.12,0.3,-0.28),rot0:new THREE.Euler(-0.4,-0.5,0.5),name:'pop',crush:0.07,k:0.74});}
// ======================= 2) SANDUÍCHE DE GELADO =======================
function foodSand(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const wT=(()=>{const [cv,g]=canvas(512,256);g.fillStyle='#3c1f10';g.fillRect(0,0,512,256);for(let i=0;i<1500;i++){g.fillStyle=rnd()<.5?'rgba(110,62,32,0.35)':'rgba(20,8,2,0.35)';g.fillRect(rnd()*512,rnd()*256,1+rnd()*5,1+rnd()*3);}
    g.fillStyle='#140802';for(let i=0;i<9;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(32+i*56,32+j*64,8,0,2*PI);g.fill();}return tex(cv);})();
  const wM=new THREE.MeshPhysicalMaterial({map:wT,bumpMap:wT,bumpScale:2,roughness:0.7,clearcoat:0.15});
  const vM=new THREE.MeshPhysicalMaterial({color:0xfff3dc,roughness:0.3,clearcoat:0.7,clearcoatRoughness:0.15,sheen:0.4});
  const BW=2.1,BD=1.05;const wafer=(w)=>{const g=new RoundedBoxGeometry(w,0.14,BD,4,0.05);const p=g.attributes.position,u=g.attributes.uv;for(let q=0;q<p.count;q++)u.setXY(q,p.getX(q)/BW+0.5,p.getZ(q)/BD+0.5);return mesh(g,wM);};
  const ICEH=0.42;const block=(w,s)=>{const g=new THREE.BoxGeometry(w,ICEH,BD-0.05,30,12,24);const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const ey=1-Math.pow(Math.abs(y)/(ICEH/2),4)*0.0;const b=0.018*Math.sin(x*9+s)+0.014*Math.sin(z*13+y*9+s);
      const m=Math.pow(Math.cos(y/ICEH*PI),0.5)||0;p.setXYZ(q,x+Math.sign(x)*(Math.abs(x)>w/2-1e-4?(0.03*m+b):0),y,z+Math.sign(z)*(Math.abs(z)>(BD-0.05)/2-1e-4?(0.03*m+b):0));}g.computeVertexNormals();return mesh(g,vM);};
  const SPR=['#ff3b5c','#ffe14d','#4dc3ff','#7dff6a','#b06bff','#ff8c2b'];
  const spr=(w)=>{const n=70,L=new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.018,0.06,3,8),new THREE.MeshPhysicalMaterial({roughness:0.3,clearcoat:0.6}),n);for(let i=0;i<n;i++){const s=rnd()<.5?1:-1;_e.set(0,0,rnd()*3);_m.compose(_p.set(rr(-w/2+0.06,w/2-0.06),rr(-0.16,0.16),s*(BD/2+0.015)),_q.setFromEuler(_e),_s.set(1,1,1));L.setMatrixAt(i,_m);L.setColorAt(i,_col.set(SPR[i%6]));}return L;};
  const y1=0.07,y2=0.14+ICEH/2,y3=0.14+ICEH+0.07;const HW=BW/2;
  const P=[{g:grp(wafer(HW-0.003)),C:new THREE.Vector3(-HW/2,y1,0),dir:[-1.0,0.25],yaw:0.5,hop:0.05},{g:grp(wafer(HW-0.003)),C:new THREE.Vector3(HW/2,y1,0),dir:[0.98,0.35],yaw:-0.45,hop:0.08},
    {g:grp(block(HW-0.003,1),spr(HW)),C:new THREE.Vector3(-HW/2,y2,0),dir:[-0.52,-0.05],yaw:0.2,hop:0.04,sq:0.42},{g:grp(block(HW-0.003,4),spr(HW)),C:new THREE.Vector3(HW/2,y2,0),dir:[0.55,-0.1],yaw:-0.22,hop:0.06,sq:0.36},
    {g:grp(wafer(HW-0.003)),C:new THREE.Vector3(-HW/2,y3,0),dir:[-0.5,0.0],yaw:0.42,tilt:[0.22,0.1],hop:0.3,lift:0.24},{g:grp(wafer(HW-0.003)),C:new THREE.Vector3(HW/2,y3,0),dir:[0.62,0.72],yaw:-0.9,tilt:[0.1,-0.04],hop:0.55}];
  const fx=[parts(new THREE.IcosahedronGeometry(1,2),vM,burst(46,()=>({s:rr(0.025,0.08),liq:true,e:0,f:0,g:20})),FX),
    parts(new THREE.CapsuleGeometry(0.018,0.06,3,8),new THREE.MeshPhysicalMaterial({roughness:0.3}),burst(70,i=>({s:1,r:0.02,col:SPR[i%6]})),FX),
    parts(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:0.8}),burst(60,i=>({s:0.015+Math.pow(rnd(),2)*0.05,col:i%2?'#3c1f10':'#241006'})),FX)];
  const spl=decal(splatTex('#fff0d4','rgba(200,160,100,0.5)',13,{base:125,lobes:16,drops:70}),3.4,0.12,1);FX.add(spl);
  return pieceFood({G,FX,P,fx,spl,rotC:new THREE.Euler(0.3,0.3,0.2),rot0:new THREE.Euler(-0.5,-0.4,-0.5),name:'sandwich',crush:0.2,k:0.9});}
// ======================= 3) CONE COM 2 BOLAS (cai de cabeça para baixo) =======================
function foodCone(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const coT=(()=>{const [cv,g]=canvas(512,512);g.fillStyle='#d9913f';g.fillRect(0,0,512,512);g.lineWidth=12;for(let i=-16;i<32;i++){g.strokeStyle='#9c5a1c';g.beginPath();g.moveTo(i*42.67,0);g.lineTo(i*42.67+256,512);g.stroke();g.beginPath();g.moveTo(i*42.67,0);g.lineTo(i*42.67-256,512);g.stroke();}return tex(cv);})();
  const coM=new THREE.MeshPhysicalMaterial({map:coT,bumpMap:coT,bumpScale:4,roughness:0.65,side:THREE.DoubleSide});
  const scoop=(R0,m,s)=>{const g=new THREE.SphereGeometry(R0,96,64);const p=g.attributes.position;for(let q=0;q<p.count;q++){_v.fromBufferAttribute(p,q);const n=_v.clone().normalize();const a=Math.atan2(n.z,n.x);
      let d=0.018*Math.sin(n.x*11+s)*Math.sin(n.y*13+s*2)+0.012*Math.sin(n.z*23+n.y*17+s);d+=0.075*Math.exp(-Math.pow((n.y-0.55)/0.16,2))*(1+0.5*Math.sin(9*a+s));_v.addScaledVector(n,d);p.setXYZ(q,_v.x,_v.y,_v.z);}g.computeVertexNormals();return mesh(g,m);};
  const im=(b,h,l)=>{const t=frostTex(b,h,l,900);return new THREE.MeshPhysicalMaterial({map:t,bumpMap:t,bumpScale:1.5,roughness:0.42,clearcoat:0.5,clearcoatRoughness:0.25});};
  const pk=im('#ff8fc0','#ffd0e6','#e0457f'),mt=im('#8fe6c0','#d4fff0','#4a2a18');
  // cabeça para baixo: bola rosa no chão, menta por cima, cone a apontar para cima
  const ch=1.25;const cone=mesh(new THREE.CylinderGeometry(0.03,0.46,ch,64,8,true),coM);const rimT=mesh(new THREE.TorusGeometry(0.46,0.045,12,64),coM);rimT.rotation.x=PI/2;rimT.position.y=-ch/2;
  const P=[{g:grp(scoop(0.56,pk,1)),C:new THREE.Vector3(0,0.56,0),dir:[-0.36,0.2],yaw:0.2,sq:0.5,hop:0.02},{g:grp(scoop(0.52,mt,3)),C:new THREE.Vector3(0,1.28,0),dir:[0.44,-0.05],yaw:0.6,sq:0.38,hop:0.22},
    {g:grp(cone,rimT),C:new THREE.Vector3(0,1.45+ch/2,0),dir:[-0.1,-0.12],yaw:0.2,tilt:[0.1,0.42],hop:0.35,lift:0.26}];
  const fx=[parts(new THREE.IcosahedronGeometry(1,2),pk,burst(46,()=>({s:rr(0.03,0.09),liq:true,e:0,f:0,g:20})),FX),parts(new THREE.IcosahedronGeometry(1,2),mt,burst(34,()=>({s:rr(0.03,0.08),liq:true,e:0,f:0,g:20})),FX),
    parts(new THREE.TetrahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:0.7}),burst(50,i=>({s:0.02+rnd()*0.06,col:i%2?'#d9913f':'#b8702a'})),FX)];
  const spl=decal(splatTex('#ff9fca','rgba(210,60,120,0.5)',17,{base:125,lobes:18,drops:80}),3.5,0.12,1);FX.add(spl);
  return pieceFood({G,FX,P,fx,spl,rotC:new THREE.Euler(0.06,0.2,0.14),rot0:new THREE.Euler(0.5,-0.3,-0.7),name:'cone',crush:0.16,k:0.72});}
// ======================= 4) BUBBLE TEA (brown sugar boba) =======================
function foodBoba(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const HC=1.4,RB=0.5,RT=0.66;const rc=y=>RB+(RT-RB)*y/HC;
  const cupM=new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:1,thickness:0.04,ior:1.45,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,side:THREE.DoubleSide,envMapIntensity:1.4,specularIntensity:1});
  const cupPts=[[0.001,0],[RB-0.04,0],[RB,0.03],[rc(HC),HC],[RT+0.03,HC+0.02],[RT+0.02,HC+0.045],[RT-0.01,HC+0.04]].map(p=>new THREE.Vector2(p[0],p[1]));
  const cupG=new THREE.Group();G.add(cupG);const cup=mesh(new THREE.LatheGeometry(cupPts,96),cupM);cupG.add(cup);
  let teaT;{const [cv,g]=canvas(256,512);const gr=g.createLinearGradient(0,512,0,0);gr.addColorStop(0,'#04209a');gr.addColorStop(0.28,'#0a48d0');gr.addColorStop(0.42,'#1268e8');gr.addColorStop(0.6,'#2088ff');gr.addColorStop(1,'#5ab8ff');g.fillStyle=gr;g.fillRect(0,0,256,512);
    for(let i=0;i<22;i++){const x=rnd()*256,w=6+rnd()*18,top=40+rnd()*220;const lg=g.createLinearGradient(0,512,0,top);lg.addColorStop(0,'rgba(255,30,90,0.75)');lg.addColorStop(1,'rgba(255,60,120,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x,512);
      for(let y=512;y>top;y-=16)g.lineTo(x+Math.sin(y*0.03+i)*10,y);for(let y=top;y<=512;y+=16)g.lineTo(x+w+Math.sin(y*0.03+i)*10,y);g.fill();}teaT=tex(cv);}
  const teaM=new THREE.MeshPhysicalMaterial({map:teaT,roughness:0.25,clearcoat:0.6,sheen:0});
  const TT=HC-0.2;const teaPts=[];teaPts.push(new THREE.Vector2(0.001,0.04));for(let i=0;i<=20;i++){const y=0.04+(TT-0.04)*i/20;const inset=y<0.5?0.17:y<0.62?0.17-(y-0.5)/0.12*0.145:0.025;teaPts.push(new THREE.Vector2(rc(y)-inset,y));}teaPts.push(new THREE.Vector2(0.001,TT));
  const tea=mesh(new THREE.LatheGeometry(teaPts,72),teaM,false);tea.userData.nohull=true;cupG.add(tea);
  const pearlM=new THREE.MeshPhysicalMaterial({color:0x58bcff,roughness:0.08,clearcoat:1,clearcoatRoughness:0.03,emissive:0x1a70c0,emissiveIntensity:0.18});
  const PRr=0.075;const pin=[];for(let l=0;l<4;l++){const y=0.045+PRr+l*PRr*1.75;const r=rc(y)-PRr-0.02;const n=Math.floor(2*PI*r/(PRr*2.05));for(let i=0;i<n;i++){const a=i/n*2*PI+l*0.4;pin.push(new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r));}}
  const pearlIn=new THREE.InstancedMesh(new RoundedBoxGeometry(PRr*1.7,PRr*1.7,PRr*1.7,3,0.025),pearlM,pin.length);pin.forEach((p,i)=>{_m.compose(p,_q.identity(),_s.set(1,1,1));pearlIn.setMatrixAt(i,_m);});pearlIn.castShadow=true;cupG.add(pearlIn);
  let filmT;{const [cv,g]=canvas(512,512);g.fillStyle='#f2fbff';g.fillRect(0,0,512,512);g.strokeStyle='#1f8fff';g.lineWidth=26;g.beginPath();g.arc(256,256,226,0,2*PI);g.stroke();
    for(let i=0;i<14;i++){const a=i/14*2*PI;g.fillStyle=i%2?'#8fd4ff':'#ff5a7a';g.beginPath();g.arc(256+Math.cos(a)*170,256+Math.sin(a)*170,20,0,2*PI);g.fill();}
    g.fillStyle='#1470e8';g.font='400 120px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('SLUSH',256,262);filmT=tex(cv);}
  const film=mesh(new THREE.CircleGeometry(RT+0.02,64),new THREE.MeshPhysicalMaterial({map:filmT,roughness:0.2,clearcoat:1,transparent:true,opacity:0.95}),false);film.rotation.x=-PI/2;film.position.y=HC+0.04;film.userData.nohull=true;cupG.add(film);
  const strawM=new THREE.MeshPhysicalMaterial({color:0xff2a3a,roughness:0.15,clearcoat:1,transmission:0.2,thickness:0.1});
  const strawG=new THREE.Group();const straw=mesh(new THREE.CylinderGeometry(0.075,0.075,2.3,24,1,true),strawM);straw.position.y=1.15;strawG.add(straw);
  const SB=new THREE.Vector3(0.12,0.35,0.05);strawG.position.copy(SB);strawG.rotation.set(0.08,0,-0.24);strawG.userData.nohull=true;straw.userData.nohull=true;cupG.add(strawG);
  // pérolas a voar + gotas de chá
  const pf=[];for(let i=0;i<75;i++){const a=rnd()*2*PI,sp=rr(1.3,3.8);const r0=rr(0.1,0.5);pf.push({p:new THREE.Vector3(Math.cos(a)*r0,rr(0.12,0.4),-Math.sin(a)*r0),v:new THREE.Vector3(Math.cos(a)*sp,rr(1.4,4.2),-Math.sin(a)*sp*0.85+0.35),s:1,r:PRr,e:0.55,f:0.85,g:1.6,t0:rr(0,0.04),roll:true,w:rr(4,12)});}
  const PP=parts(new RoundedBoxGeometry(PRr*1.9,PRr*1.9,PRr*1.9,3,0.028),pearlM,pf,FX);
  const td=[];for(let i=0;i<40;i++){const a=rnd()*2*PI,sp=rr(1.0,3.4);td.push({p:new THREE.Vector3(Math.cos(a)*0.4,rr(0.3,1.0),-Math.sin(a)*0.4),v:new THREE.Vector3(Math.cos(a)*sp,rr(1.2,3.8),-Math.sin(a)*sp*0.8+0.3),s:rr(0.022,0.05),sc:[1,1.3,1],liq:true,e:0,f:0,g:20,t0:rr(0,0.05)});td[i].r=td[i].s;}
  const TP=parts(new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0x2f9cff,roughness:0.1,clearcoat:1,transmission:0.3,thickness:0.05}),td,FX);
  const spl=decal(splatTex('#4db2ff','rgba(10,50,190,0.6)',31,{base:130,lobes:18,drops:80}),4.0,0.06,1);FX.add(spl);
  const rotC=new THREE.Euler(0.1,0,-0.12),rot0=new THREE.Euler(-0.35,0.5,0.4);
  function reset(){FX.visible=false;G.scale.set(1,1,1);cupG.scale.set(1,1,1);cupG.position.set(0,0,0);cupG.rotation.set(0,0,0);tea.visible=true;tea.scale.set(1,1,1);pearlIn.visible=true;film.visible=true;
    strawG.position.copy(SB);strawG.rotation.set(0.08,0,-0.24);strawG.scale.set(1,1,1);}
  function after(t,kf){FX.visible=true;G.position.set(0,0,0);G.scale.set(1,1,1);
    const s=kf<4?[0,0.45,0.85,1][kf]:1+0.12*Math.exp(-7*(t-0.1))*Math.cos(2*PI*3*(t-0.1));
    G.rotation.set(rotC.x*Math.max(0,1-kf/2),0,rotC.z*Math.max(0,1-kf/2));cupG.scale.set(1+0.3*s,1-0.5*s,1+0.3*s);
    tea.visible=kf<3;pearlIn.visible=kf<2;film.visible=kf<2;toFloor(G);
    // palhinha salta, roda e cai deitada
    const st=Math.max(0,t-0.02);const sx=0.12+1.1*st,syy=0.6+3.6*st-4.9*st*st;
    if(kf>=2){const land=syy<0.08;strawG.scale.set(1/(1+0.3*s),1/(1-0.5*s),1/(1+0.3*s));
      const T0=0.83;const tt=Math.min(st,T0);strawG.position.set((0.12+1.1*tt)/(1+0.3*s),Math.max(0.08,0.6+3.6*tt-4.9*tt*tt)/(1-0.5*s),(0.05+0.5*tt)/(1+0.3*s));
      strawG.rotation.set(0.08+1.2*tt,0,-0.24-4.2*tt);}
    updParts(PP,t);updParts(TP,t);spl.scale.setScalar(Math.max(0.01,K.ease(Math.min(1,t/0.16))));}
  return {G,FX,rotC,rot0,reset,after,name:'slushie'};}
const foods=[foodPop(),foodSand(),foodCone(),foodBoba()];
// ---------- nível ----------
const HD=1.7;   // altura da queda (folga máxima)
let cur=-1;const _v2=new THREE.Vector3();function scr(p){_v2.copy(p).project(cam);return [Math.round((_v2.x+1)/2*W),Math.round((1-_v2.y)/2*H)];}
function pose(F,u,sc=1){F.reset();const q0=new THREE.Quaternion().setFromEuler(F.rot0),q1=new THREE.Quaternion().setFromEuler(F.rotC);
  const e=1-Math.pow(1-u,2);F.G.quaternion.slerpQuaternions(q0,q1,e);F.G.scale.setScalar(sc);F.G.position.set(0,0,0);toFloor(F.G,HD*(1-u*u));}
function setLevel(i){if(cur===i)return;cur=i;cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);foods.forEach((F,j)=>{F.G.visible=j===i;F.FX.visible=false;});wordM.map=words[i];wordM.needsUpdate=true;
  const F=foods[i];pose(F,1);const g0=minY(F.G);pose(F,(Math.sqrt(1-2/22)));const g1=minY(F.G);
  const b=new THREE.Box3().setFromObject(F.G);console.error('CAL '+JSON.stringify({lvl:i,food:F.name,gap0:+g0.toFixed(6),gapPrev:+g1.toFixed(3),top:scr(new THREE.Vector3(0,b.max.y,0)),floor:scr(new THREE.Vector3(0,0,0)),wordNear:scr(new THREE.Vector3(0,0,2.55)),wordFar:scr(new THREE.Vector3(0,0,0.9))}));}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;CUR=i;LBLOFF=st.phase==='contact';setLevel(i);const F=foods[i];
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let kf=0,u=0,sc=1;
  if(st.phase==='approach')u=st.u;else if(st.phase==='contact')u=1;else if(st.phase==='after')kf=st.k;
  else if(st.phase==='rewind'){const p=st.rw/0.7;if(p<0.5)kf=Math.max(1,Math.round(1+(24-1)*(1-p/0.5)));else u=1-K.inout((p-0.5)/0.5);}
  else{u=0;sc=0.55+0.45*K.ease(Math.min(1,st.w*1.4));}
  if(kf>0){F.reset();F.G.quaternion.setFromEuler(F.rotC);F.after(kf/30,kf);}
  else{pose(F,u,sc);F.FX.visible=false;}
  WD.visible=st.phase==='contact';
  const shk=kf>=1&&kf<9?(9-kf)/8*(i===3?0.07:0.045):0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=T*0.2;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,250,240,${0.16*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
let CUR=0;
let LBLOFF=false;function LBL(){if(!handleOn||LBLOFF)return;const A=attempts[CUR];c.save();c.font='400 54px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=1112,h=78;
  c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=18;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);LBL();
  {const g=c.createRadialGradient(W/2,H*0.52,H*0.25,W/2,H*0.52,H*0.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #74',series:'FROZEN DROP TEST',tension:true,h2:'BEFORE IT HITS THE FLOOR 💥',
  ask:'WHICH ONE WOULD YOU SAVE? 1–4<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
