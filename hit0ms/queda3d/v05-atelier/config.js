// Hit0Ms QUEDA 3D #05 (CHALLENGE #86, quarta 23/12/2026 18:00) — DROP TEST no atelier de arte (branco + verde-lima):
// prato de cerâmica (cacos), relógio de areia (vidro parte + areia), pote de tinta (splash amarelo/laranja), frasco de berlindes (saltam e rolam).
// Base do motor: v04 (utilitários, pieceFood, pose/setLevel/draw); cena, objetos e câmara novos.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[{word:'DISH',name:'🍽️ CERAMIC PLATE',lc:'#2f6bff'},{word:'TIME',name:'⏳ HOURGLASS',lc:'#c98a4b'},{word:'COLOR',name:'🎨 PAINT CAN',lc:'#ff9a1f'},{word:'HUG',name:'🔮 MARBLE JAR',lc:'#b8ff2e'}];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=0.88;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xf1f3ec);const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.9;
const rnd=(()=>{let s=86;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
const rr=(a,b)=>a+(b-a)*rnd();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')];}
const CAMP=new THREE.Vector3(0,3.2,12.6),LOOK=new THREE.Vector3(0,0.05,0);const cam=new THREE.PerspectiveCamera(27,W/H,0.1,120);cam.position.copy(CAMP);cam.lookAt(LOOK);
// luz de atelier: claraboia branca por cima, enchimento quente pela frente, contraluz verde-lima suave
const key=new THREE.DirectionalLight(0xffffff,3.4);key.position.set(1.8,10,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,far:30});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xe4ffb0,1.6);rim.position.set(-4,4,-6);scene.add(rim);
const fill=new THREE.DirectionalLight(0xfff0dc,1.0);fill.position.set(-3,2.5,8);scene.add(fill);
const glint=new THREE.PointLight(0xffffff,26,14,2);glint.position.set(2.4,3.4,4.4);scene.add(glint);
// ---------- chão de cimento claro com pingos de tinta antigos ----------
{const S=2048;const [cv,g]=canvas(S,S);g.fillStyle='#bfbbb2';g.fillRect(0,0,S,S);
  for(let i=0;i<26000;i++){const v=rnd();g.fillStyle=v<.5?`rgba(255,255,255,${0.05+rnd()*0.12})`:`rgba(90,85,75,${0.04+rnd()*0.10})`;g.fillRect(rnd()*S,rnd()*S,1+rnd()*4,1+rnd()*4);}
  for(let i=0;i<40;i++){const x=rnd()*S,y=rnd()*S,r=60+rnd()*220;const rg=g.createRadialGradient(x,y,0,x,y,r);const d=rnd()<.5;rg.addColorStop(0,d?'rgba(120,115,100,0.10)':'rgba(255,255,255,0.12)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r);}
  g.strokeStyle='rgba(110,105,95,0.35)';g.lineWidth=3;for(const y of [S*0.5]){g.beginPath();g.moveTo(0,y);g.lineTo(S,y);g.stroke();}   // junta do betão
  const PC=['#b8ff2e','#9be21a','#ffffff','#ff7a3d','#3e7bff','#ff4f8b','#ffd23f','#7a7a7a'];
  for(let i=0;i<70;i++){const x=rnd()*S,y=rnd()*S;const col=PC[Math.floor(rnd()*PC.length)];g.globalAlpha=0.35+rnd()*0.35;g.fillStyle=col;const big=rr(6,30);
    g.beginPath();g.arc(x,y,big,0,2*PI);g.fill();for(let k=0;k<6+rnd()*10;k++){const a=rnd()*2*PI,d=big*(1+rnd()*2.4);g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,1+rnd()*big*0.3,0,2*PI);g.fill();}}
  g.globalAlpha=1;
  const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,4);t.offset.set(0.31,0.12);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:t,roughness:0.62,clearcoat:0.25,clearcoatRoughness:0.4,envMapIntensity:0.5}));
  floor.rotation.x=-PI/2;floor.receiveShadow=true;scene.add(floor);}
// ---------- parede branca + rodapé verde-lima ----------
{const [cv,g]=canvas(1024,1024);g.fillStyle='#e4e5de';g.fillRect(0,0,1024,1024);for(let i=0;i<9000;i++){g.fillStyle=rnd()<.5?'rgba(255,255,255,0.18)':'rgba(150,150,140,0.06)';g.fillRect(rnd()*1024,rnd()*1024,1+rnd()*3,1+rnd()*3);}
  const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,2);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(40,20),new THREE.MeshStandardMaterial({map:t,roughness:0.9}));wall.position.set(0,10,-8);wall.receiveShadow=true;scene.add(wall);
  const lime=new THREE.MeshStandardMaterial({color:0xa8f020,roughness:0.5});const base=new THREE.Mesh(new THREE.BoxGeometry(40,0.38,0.08),lime);base.position.set(0,0.19,-7.95);scene.add(base);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(40,0.12,0.04),lime);stripe.position.set(0,3.4,-7.97);scene.add(stripe);}
// ---------- fundo desfocado: cavaletes, telas e banco verde-lima (cartões com blur) ----------
function card(w,h,blur,draw,size,pos,tint=0xffffff){const [c0,g0]=canvas(w,h);draw(g0,w,h);const [cv,g]=canvas(w,h);g.filter=`blur(${blur}px)`;g.drawImage(c0,0,0);
  const m=new THREE.MeshStandardMaterial({map:tex(cv),transparent:true,alphaTest:0.02,roughness:0.9,color:tint,depthWrite:false});const o=new THREE.Mesh(new THREE.PlaneGeometry(size[0],size[1]),m);o.position.set(pos[0],pos[1]+size[1]/2,pos[2]);o.renderOrder=-1;scene.add(o);return o;}
function painting(g,x,y,w,h,pal,seed){g.fillStyle='#fbfbf7';g.fillRect(x,y,w,h);let s=seed;const r1=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
  for(let i=0;i<9;i++){g.fillStyle=pal[i%pal.length];g.globalAlpha=0.85;g.beginPath();g.ellipse(x+r1()*w,y+r1()*h,w*(0.08+r1()*0.25),h*(0.05+r1()*0.18),r1()*3,0,2*PI);g.fill();}
  g.globalAlpha=1;g.strokeStyle='#cfcfc6';g.lineWidth=6;g.strokeRect(x,y,w,h);}
function easel(g,w,h,pal,seed){const wood='#b98b58';g.strokeStyle=wood;g.lineCap='round';g.lineWidth=w*0.05;
  g.beginPath();g.moveTo(w*0.5,h*0.02);g.lineTo(w*0.14,h*0.99);g.moveTo(w*0.5,h*0.02);g.lineTo(w*0.86,h*0.99);g.moveTo(w*0.5,h*0.05);g.lineTo(w*0.5,h*0.97);g.stroke();
  g.fillStyle=wood;g.fillRect(w*0.12,h*0.6,w*0.76,h*0.03);painting(g,w*0.1,h*0.14,w*0.8,h*0.45,pal,seed);}
card(512,768,7,(g,w,h)=>easel(g,w,h,['#b8ff2e','#e8e8e0','#8fd41a','#ffffff'],7),[2.6,3.9],[-3.0,0,-5.0]);
card(512,768,8,(g,w,h)=>easel(g,w,h,['#ffffff','#b8ff2e','#ffb21a','#d8f7a0'],19),[2.5,3.75],[3.1,0,-5.6]);
card(512,768,10,(g,w,h)=>easel(g,w,h,['#9be21a','#ffffff','#c8f56a'],31),[2.3,3.4],[0.4,0,-7.2],0xf0f0f0);
card(512,640,9,(g,w,h)=>{painting(g,0,0,w,h,['#b8ff2e','#ffffff','#eaeae0'],43);},[2.0,2.5],[-1.9,0,-7.85],0xf6f6f6);
card(512,640,9,(g,w,h)=>{painting(g,0,0,w,h,['#ffffff','#9be21a','#ff9a1f'],57);},[1.6,2.0],[1.9,0.02,-7.85],0xf6f6f6);
card(400,400,9,(g,w,h)=>{g.fillStyle='#a8f020';g.fillRect(w*0.15,h*0.2,w*0.7,h*0.1);g.fillRect(w*0.2,h*0.3,w*0.07,h*0.7);g.fillRect(w*0.73,h*0.3,w*0.07,h*0.7);g.fillRect(w*0.3,h*0.62,w*0.4,h*0.05);},[1.2,1.2],[-4.6,0,-3.8]);
card(256,512,8,(g,w,h)=>{g.fillStyle='#f2f2ec';g.fillRect(w*0.2,h*0.25,w*0.6,h*0.75);for(let i=0;i<6;i++){g.fillStyle=['#b8ff2e','#ff9a1f','#3e7bff','#ff4f8b','#ffffff','#9be21a'][i];g.fillRect(w*(0.27+0.09*i),h*0.05+i*8,w*0.05,h*0.25);}},[0.7,1.4],[4.2,0,-3.5]);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- utilitários (motor v04) ----------
const _v=new THREE.Vector3(),_m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_col=new THREE.Color(),_up=new THREE.Vector3(0,1,0),_e=new THREE.Euler();
function minY(obj){let rt=obj;while(rt.parent&&rt.parent!==scene)rt=rt.parent;rt.updateMatrixWorld(true);let m=1e9;obj.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh||o.userData.nohull)return;const p=o.geometry.attributes.position;
  for(let q=0;q<p.count;q++){_v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);if(_v.y<m)m=_v.y;}});return m;}
function toFloor(obj,lift=0){obj.position.y+=lift-minY(obj);obj.updateMatrixWorld(true);}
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
function splatTex(fill,shade,seed,opt={}){const [cv,g]=canvas(512,512);let s=seed;const r1=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
  const C=256;g.fillStyle=fill;g.beginPath();const n=60,base=opt.base||120;for(let i=0;i<=n;i++){const a=i/n*2*PI;const rad=base*(1+0.22*Math.sin(3*a+seed)+0.12*Math.sin(7*a+seed*2)+0.08*Math.sin(13*a));i?g.lineTo(C+Math.cos(a)*rad,C+Math.sin(a)*rad):g.moveTo(C+Math.cos(a)*rad,C+Math.sin(a)*rad);}g.fill();
  for(let i=0;i<(opt.lobes||14);i++){const a=r1()*2*PI,d=base*(0.8+r1()*0.6),rad=base*(0.12+r1()*0.22);g.beginPath();g.arc(C+Math.cos(a)*d,C+Math.sin(a)*d,rad,0,2*PI);g.fill();
    const d2=d+rad+10+r1()*50;g.beginPath();g.arc(C+Math.cos(a)*d2,C+Math.sin(a)*d2,rad*0.35,0,2*PI);g.fill();}
  for(let i=0;i<(opt.drops||40);i++){const a=r1()*2*PI,d=base*(1.2+r1()*0.9),rad=2+r1()*9;g.beginPath();g.arc(C+Math.cos(a)*d,C+Math.sin(a)*d,rad,0,2*PI);g.fill();}
  if(shade){g.globalCompositeOperation='source-atop';const rg=g.createRadialGradient(C-40,C-50,10,C,C,base*1.6);rg.addColorStop(0,'rgba(255,255,255,0.35)');rg.addColorStop(0.4,'rgba(255,255,255,0)');rg.addColorStop(1,shade);g.fillStyle=rg;g.fillRect(0,0,512,512);g.globalCompositeOperation='source-over';}
  return tex(cv);}
function decal(t,size,rough=0.15,cc=1){const m=new THREE.MeshPhysicalMaterial({map:t,transparent:true,depthWrite:false,roughness:rough,clearcoat:cc,clearcoatRoughness:0.05,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const o=new THREE.Mesh(new THREE.PlaneGeometry(size,size),m);o.rotation.x=-PI/2;o.position.y=0.003;o.receiveShadow=true;o.userData.nohull=true;return o;}
// palavra secreta impressa no chão (autocolante verde-lima à frente do objeto) — só no frame do 0ms
const wordM=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
const WD=new THREE.Mesh(new THREE.PlaneGeometry(2.7,1.35),wordM);WD.rotation.x=-PI/2;WD.position.set(0,0.004,1.82);WD.receiveShadow=true;scene.add(WD);
function wordTex(word){const [cv,g]=canvas(1024,512);g.fillStyle='rgba(0,0,0,0.25)';g.beginPath();g.roundRect(28,30,972,462,60);g.fill();
  g.fillStyle='#c4ff3a';g.strokeStyle='#111';g.lineWidth=14;g.beginPath();g.roundRect(20,18,970,462,60);g.fill();g.stroke();
  let fs=285;g.font=`400 ${fs}px Anton`;const w0=g.measureText(word).width;if(w0>860)fs*=860/w0;g.font=`400 ${fs}px Anton`;g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#111';g.fillText(word,505,222);g.font='700 74px Mono';g.fillStyle='#d6141f';g.fillText('★ 0 ms ★',505,410);return tex(cv);}
const words=attempts.map(a=>wordTex(a.word));
// ======================= ajudante: objeto feito de peças (motor v04) =======================
function pieceFood({G,FX,P,fx,spl,rotC,rot0,name,crush=0.15,k=1}){
  P.forEach(p=>{const n=new THREE.Group();n.scale.setScalar(k);[...p.g.children].forEach(o=>n.add(o));p.g.add(n);p.C.multiplyScalar(k);});
  P.forEach(p=>{G.add(p.g);p.q1=new THREE.Quaternion().setFromEuler(new THREE.Euler(p.tilt?p.tilt[0]:0,p.yaw||0,p.tilt?p.tilt[1]:0,'YXZ'));});
  const home=()=>P.forEach(p=>{p.g.position.copy(p.C);p.g.quaternion.identity();p.g.scale.set(1,1,1);});
  function reset(){FX.visible=false;G.scale.set(1,1,1);home();}
  const qh=new THREE.Quaternion().setFromEuler(rotC);
  function after(t,kf){FX.visible=true;G.position.set(0,0,0);
    if(kf<2){home();G.quaternion.copy(qh);G.scale.set(1+crush*0.5,1-crush,1+crush*0.5);toFloor(G);}
    else{G.quaternion.identity();G.scale.set(1,1,1);const tau=t-2/30;
      for(const p of P){const e=K.ease(Math.min(1,tau/(p.dur||0.32))),hp=Math.sin(PI*Math.min(1,tau/((p.dur||0.32)+0.02)));const p0=p.C.clone().applyQuaternion(qh);
        const q0=qh.clone();p.g.quaternion.slerpQuaternions(q0,p.q1,e);
        const w=Math.exp(-6*tau)*Math.cos(2*PI*3.5*tau);const sq=(p.sq||0)*Math.min(1,tau/0.12)+0.12*w*(p.sq?1:0);
        p.g.scale.set(1+sq*0.75,1-sq,1+sq*0.75);
        p.g.position.set(p0.x+(p.dir[0]-p0.x)*e,p0.y*(1-e),p0.z+(p.dir[1]-p0.z)*e);toFloor(p.g,(p.hop||0)*hp+(p.lift||0)*1);}}
    fx.forEach(q=>updParts(q,t));const g=K.ease(Math.min(1,t/(spl.userData.grow||0.14)));spl.scale.setScalar(Math.max(0.01,g));}
  return {G,FX,rotC,rot0,reset,after,name};}
const burst=(n,f,o={})=>{const L=[];const sp0=o.sp||[0.7,2.9],vy=o.vy||[1,3.6];for(let i=0;i<n;i++){const a=rnd()*2*PI,sp=rr(sp0[0],sp0[1]);const s=f(i);L.push({p:new THREE.Vector3(Math.cos(a)*rr(0.05,0.5),rr(0.1,0.45),-Math.sin(a)*rr(0.05,0.4)),v:new THREE.Vector3(Math.cos(a)*sp,rr(vy[0],vy[1]),-Math.sin(a)*sp*0.85+0.3),e:0.3,f:0.6,g:8,t0:rr(0,0.04),r:s.s*0.7,...s});}return L;};
const grp=(...o)=>{const g=new THREE.Group();g.add(...o);return g;};
// peça: centra os objetos na origem e devolve {g,C}
function piece(objs,extra={}){const g=grp(...objs);g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g);const C=b.getCenter(new THREE.Vector3());g.children.forEach(o=>o.position.sub(C));return {g,C,...extra};}
const glassM=new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:1,thickness:0.05,ior:1.5,roughness:0.04,clearcoat:1,clearcoatRoughness:0.03,side:THREE.DoubleSide,envMapIntensity:1.5,specularIntensity:1});
const shardM=new THREE.MeshPhysicalMaterial({color:0xeaf6ff,roughness:0.04,metalness:0,clearcoat:1,transparent:true,opacity:0.55,envMapIntensity:2});
function woodTex(){const [cv,g]=canvas(512,512);g.fillStyle='#a8703c';g.fillRect(0,0,512,512);for(let i=0;i<90;i++){g.strokeStyle=rnd()<.5?'rgba(80,40,10,0.35)':'rgba(220,170,110,0.3)';g.lineWidth=1+rnd()*4;g.beginPath();const y=rnd()*512;g.moveTo(0,y);for(let x=0;x<=512;x+=32)g.lineTo(x,y+Math.sin(x*0.02+i)*6);g.stroke();}const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
const woodT=woodTex();const woodM=new THREE.MeshPhysicalMaterial({map:woodT,bumpMap:woodT,bumpScale:1.2,roughness:0.45,clearcoat:0.6,clearcoatRoughness:0.2});
// ======================= 1) PRATO DE CERÂMICA BRANCO COM BORDO AZUL (parte em cacos) =======================
function plateGeo(r0,r1,phiS,phiL){const yb=r=>r<0.4?0.035:r<0.5?0.0:0.03+(r-0.5)/0.5*0.15,yt=r=>r<0.5?0.085:0.085+Math.pow((r-0.5)/0.5,1.4)*0.16;
  const pts=[];const N=Math.max(3,Math.round((r1-r0)/0.02));if(r0<0.01)pts.push(new THREE.Vector2(0.001,yb(0)));
  for(let i=0;i<=N;i++){const r=Math.max(0.001,r0+(r1-r0)*i/N);pts.push(new THREE.Vector2(r,yb(r)));}
  if(r1>0.99){pts.push(new THREE.Vector2(1.03,0.24));pts.push(new THREE.Vector2(1.02,0.265));}
  for(let i=N;i>=0;i--){const r=Math.max(0.001,r0+(r1-r0)*i/N);pts.push(new THREE.Vector2(r,yt(r)));}
  if(r0>0.01)pts.push(new THREE.Vector2(r0,yb(r0)));
  const geo=new THREE.LatheGeometry(pts,Math.max(6,Math.round(64*phiL/(2*PI))),phiS,phiL);const p=geo.attributes.position;const col=[];
  for(let q=0;q<p.count;q++){const r=Math.hypot(p.getX(q),p.getZ(q));const blue=r>0.9||(r>0.52&&r<0.565);_col.set(blue?0x1d4fc4:0xffffff);col.push(_col.r,_col.g,_col.b);}
  geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));geo.computeVertexNormals();return geo;}
function objPlate(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const M=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05,side:THREE.DoubleSide,sheen:0.2});
  const P=[];P.push(piece([mesh(plateGeo(0,0.55,0,2*PI),M)],{dir:[0.08,0.05],yaw:0.4,hop:0.08,dur:0.22}));
  let a=0.3;const cuts=[];while(a<2*PI+0.3-0.5){const L=Math.min(rr(0.7,1.25),2*PI+0.3-a);cuts.push([a,L]);a+=L;}
  cuts.forEach(([s,L],k)=>{const pc=piece([mesh(plateGeo(0.55,1.0,s,L),M)]);const m=s+L/2;const d=rr(1.1,1.45);
    pc.dir=[Math.sin(m)*d,Math.cos(m)*d*0.75+0.05];pc.yaw=rr(-0.8,0.8);pc.tilt=k%3===1?[PI,0]:[rr(-0.08,0.08),rr(-0.08,0.08)];pc.hop=rr(0.12,0.4);pc.dur=rr(0.28,0.4);P.push(pc);});
  const fx=[parts(new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({roughness:0.15,clearcoat:1}),burst(110,i=>({s:0.015+Math.pow(rnd(),2)*0.07,col:i%5===0?'#1d4fc4':'#ffffff',e:0.4,f:0.7,g:6}),{sp:[1,3.4],vy:[1.2,3.2]}),FX)];
  const spl=decal(splatTex('rgba(255,255,255,0.55)','rgba(170,170,160,0.4)',3,{base:95,lobes:10,drops:90}),2.6,0.6,0);FX.add(spl);
  return pieceFood({G,FX,P,fx,spl,rotC:new THREE.Euler(0.42,0.2,0.22),rot0:new THREE.Euler(1.0,-0.5,-0.4),name:'plate',crush:0.04,k:1.0});}
// ======================= 2) RELÓGIO DE AREIA (madeira + vidro; o vidro parte e a areia espalha) =======================
function objHourglass(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const CH=0.12,H0=CH,H1=1.62,MID=(H0+H1)/2,HB=(H1-H0)/2;
  const rg=y=>{const v=Math.min(1,Math.abs(y-MID)/HB);return 0.065+0.37*Math.pow(Math.sin(PI*Math.min(0.999,0.08+0.92*v)),0.7);};
  const gp=[];for(let i=0;i<=64;i++){const y=H0+(H1-H0)*i/64;gp.push(new THREE.Vector2(rg(y),y));}
  const glass=mesh(new THREE.LatheGeometry(gp,64),glassM);glass.castShadow=false;
  const sandM=new THREE.MeshStandardMaterial({color:0xe9c27a,roughness:0.95});
  const sb=[new THREE.Vector2(0.001,H0+0.005)];for(let i=0;i<=14;i++){const y=H0+0.005+0.28*i/14;sb.push(new THREE.Vector2(Math.max(0.02,rg(y)-0.02),y));}sb.push(new THREE.Vector2(0.001,H0+0.5));
  const sandB=mesh(new THREE.LatheGeometry(sb,48),sandM);
  const st=[new THREE.Vector2(0.001,MID+0.07)];for(let i=0;i<=14;i++){const y=MID+0.09+0.34*i/14;st.push(new THREE.Vector2(Math.max(0.02,rg(y)-0.02),y));}st.push(new THREE.Vector2(0.001,MID+0.43));
  const sandT=mesh(new THREE.LatheGeometry(st,48),sandM);sandT.userData.nohull=true;
  const stream=mesh(new THREE.CylinderGeometry(0.012,0.012,MID-H0-0.45,8),sandM,false);stream.position.y=(MID+H0+0.5)/2;stream.userData.nohull=true;
  const cap=y=>{const o=mesh(new THREE.CylinderGeometry(0.6,0.6,CH,48),woodM);o.position.y=y;const lip=mesh(new THREE.TorusGeometry(0.585,0.035,10,48),woodM);lip.rotation.x=PI/2;lip.position.y=y;return [o,lip];};
  const capB=piece(cap(CH/2),{dir:[-0.05,0.0],yaw:0.2,hop:0.04,dur:0.2}),capT=piece(cap(H1+CH/2),{dir:[0.98,0.42],yaw:-0.6,hop:0.42,dur:0.42});
  const posts=[0,1,2].map(k=>{const a=k/3*2*PI+0.6;const o=mesh(new THREE.CylinderGeometry(0.045,0.045,H1-H0,16),woodM);o.position.set(Math.cos(a)*0.5,MID,Math.sin(a)*0.5);
    const b1=mesh(new THREE.TorusGeometry(0.05,0.02,8,16),woodM);b1.rotation.x=PI/2;b1.position.set(o.position.x,MID,o.position.z);
    return piece([o,b1],{dir:[[-1.05,0.25],[0.4,-0.55],[-0.35,0.85]][k],yaw:[0.7,-0.3,1.6][k],tilt:[PI/2,0],hop:0.3,dur:0.36});});
  const gl=piece([glass,sandT,stream]);gl.dir=[0,0];
  const sd=piece([sandB],{dir:[0.1,0.1],sq:0.7,hop:0,dur:0.25});
  const P=[capB,sd,gl,capT,...posts];
  const SC=['#e9c27a','#d9a85a','#f3d79b','#c9944a'];
  const fx=[parts(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:0.95}),burst(260,i=>({s:0.012+rnd()*0.022,col:SC[i%4],e:0.15,f:0.4,g:14}),{sp:[0.4,2.6],vy:[0.6,2.6]}),FX),
    parts(new THREE.TetrahedronGeometry(1,0),shardM,burst(70,()=>({s:0.03+Math.pow(rnd(),1.5)*0.08,sc:[1.3,0.25,1],e:0.35,f:0.6,g:7}),{sp:[0.8,3.0],vy:[1.2,3.4]}),FX)];
  const spl=decal(splatTex('#e3b96c','rgba(160,110,40,0.5)',11,{base:110,lobes:16,drops:140}),3.0,0.95,0);spl.userData.grow=0.35;FX.add(spl);
  const F=pieceFood({G,FX,P,fx,spl,rotC:new THREE.Euler(0.16,0.4,-0.2),rot0:new THREE.Euler(-0.5,-0.3,0.6),name:'hourglass',crush:0.05,k:0.82});
  const r0=F.reset,a0=F.after;F.reset=()=>{r0();gl.g.visible=true;};F.after=(t,kf)=>{gl.g.visible=kf<2;a0(t,kf);};return F;}
// ======================= 3) POTE DE TINTA ABERTO (tinta amarela/laranja — splash grande) =======================
function objPaint(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const RC=0.55,HC=0.86;const metM=new THREE.MeshPhysicalMaterial({color:0xd3d7da,metalness:1,roughness:0.28,clearcoat:0.4});
  const paintT=(()=>{const [cv,g]=canvas(512,512);g.fillStyle='#ffb000';g.fillRect(0,0,512,512);for(let i=0;i<26;i++){g.strokeStyle=i%2?'rgba(255,120,0,0.55)':'rgba(255,225,80,0.6)';g.lineWidth=6+rnd()*18;g.beginPath();const r0=20+i*9;for(let a=0;a<2*PI*1.4;a+=0.1)g.lineTo(256+Math.cos(a+i)*r0*(1+a*0.05),256+Math.sin(a+i)*r0*(1+a*0.05));g.stroke();}return tex(cv);})();
  const paintM=new THREE.MeshPhysicalMaterial({map:paintT,roughness:0.08,clearcoat:1,clearcoatRoughness:0.03});
  const paintIn=new THREE.MeshPhysicalMaterial({color:0xffa412,roughness:0.12,clearcoat:1,side:THREE.BackSide});
  const labelT=(()=>{const [cv,g]=canvas(1024,256);g.fillStyle='#fbfbf6';g.fillRect(0,0,1024,256);g.fillStyle='#a8f020';g.fillRect(0,0,1024,46);g.fillRect(0,210,1024,46);
    const sw=['#ffb000','#ff7a00','#ffd23f','#ff9a1f'];for(let i=0;i<4;i++){g.fillStyle=sw[i];g.beginPath();g.arc(70+i*256,128,46,0,2*PI);g.fill();}
    g.fillStyle='#222';g.font='400 58px Anton';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<4;i++)g.fillText('PAINT',192+i*256,130);return tex(cv);})();
  const can=[];const body=mesh(new THREE.CylinderGeometry(RC,RC,HC,64,1,true),metM);can.push(body);
  const inner=mesh(new THREE.CylinderGeometry(RC-0.012,RC-0.012,HC-0.01,64,1,true),paintIn,false);inner.userData.nohull=true;can.push(inner);
  const lab=mesh(new THREE.CylinderGeometry(RC+0.004,RC+0.004,HC*0.56,64,1,true),new THREE.MeshPhysicalMaterial({map:labelT,roughness:0.35,clearcoat:0.5}));lab.position.y=-0.04;lab.userData.nohull=true;can.push(lab);
  const bot=mesh(new THREE.CircleGeometry(RC,64),metM);bot.rotation.x=PI/2;bot.position.y=-HC/2+0.03;bot.userData.nohull=true;can.push(bot);
  for(const y of [HC/2,-HC/2+0.015]){const t=mesh(new THREE.TorusGeometry(RC,0.022,10,64),metM);t.rotation.x=PI/2;t.position.y=y;can.push(t);}
  for(let i=0;i<3;i++){const a=PI/2+[-0.7,0.1,0.8][i],L=rr(0.1,0.22);const d=mesh(new THREE.CapsuleGeometry(0.035,L,4,10),paintM);d.position.set(Math.cos(a)*(RC+0.012),HC/2-L/2-0.01,Math.sin(a)*(RC+0.012));d.userData.nohull=true;can.push(d);}
  const surf=mesh(new THREE.CircleGeometry(RC-0.012,64),paintM,false);surf.rotation.x=-PI/2;surf.position.y=HC/2-0.07;surf.userData.nohull=true;can.push(surf);
  const cp=piece(can,{dir:[-0.42,-0.4],yaw:0.55,tilt:[PI/2,0],hop:0.28,dur:0.42});cp.C.y+=HC/2;
  const handle=mesh(new THREE.TorusGeometry(RC+0.03,0.016,8,40,PI),metM);handle.position.y=HC/2-0.12;handle.rotation.y=0.3;
  const hp=piece([handle],{dir:[0.85,0.5],yaw:-0.4,tilt:[PI/2,0],hop:0.5,dur:0.4});hp.C.y+=HC/2;
  const P=[cp,hp];
  const PCOL=['#ffc21a','#ff9a1f','#ff7a00','#ffd84a','#ffb000'];
  const drops=burst(150,i=>({s:rr(0.03,0.1),col:PCOL[i%5],liq:true,e:0,f:0,g:20}),{sp:[1.2,4.2],vy:[1.6,4.6]});drops.forEach(d=>{d.r=d.s;d.p.y+=0.3;});
  const fx=[parts(new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({roughness:0.08,clearcoat:1,clearcoatRoughness:0.03}),drops,FX)];
  const spl=decal(splatTex('#ffb000','rgba(235,90,0,0.6)',23,{base:140,lobes:24,drops:130}),5.4,0.08,1);spl.userData.grow=0.24;FX.add(spl);
  const F=pieceFood({G,FX,P,fx,spl,rotC:new THREE.Euler(0.3,0.5,-0.42),rot0:new THREE.Euler(-0.4,-0.6,0.7),name:'paint',crush:0.12,k:1.0});
  const r0=F.reset,a0=F.after;F.reset=()=>{r0();surf.visible=true;};F.after=(t,kf)=>{surf.visible=kf<2;a0(t,kf);};return F;}
// ======================= 4) FRASCO DE VIDRO CHEIO DE BERLINDES (saltam e rolam) =======================
function objJar(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const prof=[[0.001,0],[0.52,0],[0.58,0.05],[0.585,0.2],[0.585,0.95],[0.53,1.08],[0.45,1.14],[0.44,1.27]];
  const lat=(a,b)=>{const pts=[];for(let i=0;i<prof.length-1;i++){const [r0,y0]=prof[i],[r1,y1]=prof[i+1];for(let s=0;s<6;s++){const u=s/6,y=y0+(y1-y0)*u;if(y>=a-1e-6&&y<=b+1e-6)pts.push(new THREE.Vector2(r0+(r1-r0)*u,y));}}const [rl,yl]=prof.at(-1);if(yl<=b+1e-6)pts.push(new THREE.Vector2(rl,yl));
    if(a>0)pts.unshift(new THREE.Vector2(0.585,a));if(b<1.27)pts.push(new THREE.Vector2(0.585,b));return new THREE.LatheGeometry(pts,64);};
  const jarB=mesh(lat(0,0.2),glassM);jarB.castShadow=false;const jarT=mesh(lat(0.2,1.27),glassM);jarT.castShadow=false;
  const MC=['#ff3b5c','#2f8cff','#b8ff2e','#ffd23f','#ff8a1f','#9a5bff','#18d6c4','#ffffff','#ff5fd2'];
  const marbM=new THREE.MeshPhysicalMaterial({roughness:0.04,clearcoat:1,clearcoatRoughness:0.02,envMapIntensity:1.6,sheen:0.3});
  const MR=0.085;const inP=[];for(let tries=0;tries<6000&&inP.length<75;tries++){const a=rnd()*2*PI,r=Math.sqrt(rnd())*0.47,y=MR+0.03+Math.floor(rnd()*6)*0.15+rr(-0.01,0.01);if(y>1.0)continue;const v=new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r);if(inP.every(q=>q.distanceTo(v)>2*MR+0.005))inP.push(v);}
  const mIn=new THREE.InstancedMesh(new THREE.SphereGeometry(MR,24,16),marbM,inP.length);inP.forEach((p,i)=>{_m.compose(p,_q.identity(),_s.set(1,1,1));mIn.setMatrixAt(i,_m);mIn.setColorAt(i,_col.set(MC[i%MC.length]));});mIn.castShadow=true;
  const lidM=new THREE.MeshPhysicalMaterial({color:0xa8f020,metalness:0.5,roughness:0.3,clearcoat:1});
  const lid=mesh(new THREE.CylinderGeometry(0.47,0.47,0.17,48),lidM);lid.position.y=1.32;const lidT=[0,1,2].map(k=>{const t=mesh(new THREE.TorusGeometry(0.472,0.012,6,48),lidM);t.rotation.x=PI/2;t.position.y=1.27+k*0.05;return t;});
  const bodyP=piece([jarT,mIn]);bodyP.dir=[0,0];const baseP=piece([jarB],{dir:[0.05,0.05],yaw:0.3,hop:0.03,dur:0.2});
  const lidP=piece([lid,...lidT],{dir:[-0.95,0.5],yaw:0.5,tilt:[PI/2,0],hop:0.55,dur:0.45});
  const P=[baseP,bodyP,lidP];
  const ml=[];for(let i=0;i<85;i++){const a=rnd()*2*PI,sp=rr(1.0,3.4);const r0=rr(0.05,0.45);ml.push({p:new THREE.Vector3(Math.cos(a)*r0,rr(0.12,0.6),-Math.sin(a)*r0),v:new THREE.Vector3(Math.cos(a)*sp,rr(1.2,3.8),-Math.sin(a)*sp*0.85+0.35),s:MR,r:MR,e:0.62,f:0.9,g:1.2,t0:rr(0,0.05),roll:true,w:rr(5,14),col:MC[i%MC.length]});}
  const fx=[parts(new THREE.SphereGeometry(1,20,14),marbM,ml,FX),parts(new THREE.TetrahedronGeometry(1,0),shardM,burst(80,()=>({s:0.03+Math.pow(rnd(),1.5)*0.09,sc:[1.3,0.25,1],e:0.35,f:0.6,g:7}),{sp:[0.8,3.2],vy:[1.2,3.6]}),FX)];
  const spl=decal(splatTex('rgba(220,240,255,0.35)','rgba(150,190,220,0.4)',41,{base:100,lobes:12,drops:120}),2.8,0.05,1);FX.add(spl);
  const F=pieceFood({G,FX,P,fx,spl,rotC:new THREE.Euler(0.22,0.3,0.28),rot0:new THREE.Euler(0.6,-0.4,-0.6),name:'jar',crush:0.04,k:0.86});
  const r0=F.reset,a0=F.after;F.reset=()=>{r0();bodyP.g.visible=true;};F.after=(t,kf)=>{bodyP.g.visible=kf<2;a0(t,kf);};return F;}
const foods=[objPlate(),objHourglass(),objPaint(),objJar()];
// ---------- nível (motor v04) ----------
const HD=1.7;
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
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,255,245,${0.16*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
let CUR=0;
let LBLOFF=false;function LBL(){if(!handleOn||LBLOFF)return;const A=attempts[CUR];c.save();c.font='400 54px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=1112,h=78;
  c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=18;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);LBL();
  {const g=c.createRadialGradient(W/2,H*0.52,H*0.25,W/2,H*0.52,H*0.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.42)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  {const g=c.createLinearGradient(0,0,0,520);g.addColorStop(0,'rgba(10,18,4,0.78)');g.addColorStop(0.55,'rgba(10,18,4,0.45)');g.addColorStop(1,'rgba(10,18,4,0)');c.fillStyle=g;c.fillRect(0,0,W,520);
   const b=c.createLinearGradient(0,1600,0,1920);b.addColorStop(0,'rgba(10,18,4,0)');b.addColorStop(1,'rgba(10,18,4,0.75)');c.fillStyle=b;c.fillRect(0,1600,W,320);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=12;
    c.font='800 34px Inter';c.fillStyle='#b8ff2e';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #86',series:'DROP TEST',tension:true,h2:'BEFORE IT HITS THE FLOOR 💥',
  ask:'WHAT WOULD YOU CATCH FIRST?<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
