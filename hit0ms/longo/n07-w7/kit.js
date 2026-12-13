// Kit comum das cenas novas do vídeo longo (mundos 6–9). Copiado para cada pasta (o render serve a pasta como raiz).
// - setup(): renderer/cena/câmara (16:9 ou 9:16), luzes; paint() com @hit0ms
// - heightmap(obj)+gap(): folga exata entre os vértices de uma malha em movimento e o topo de um objeto (para o 0ms ser exato)
// - bisect(): encontra o parâmetro (ângulo/posição) em que a folga é 0
// - Parts: partículas com gravidade e ressalto; decal(): mancha; sticker(): palavra/letra no 0ms
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export {THREE};
export const PI=Math.PI;
export function rng(seed){let s=seed;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};}
export function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
export function canvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return cv;}
export function mesh(g,m,cast=true){const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;}
export function setup(K,o){const {W,H}=K;const LAND=W>H;
  const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
  R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=o.exposure||1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=o.env??0.8;
  const v=LAND?o.land:o.port;const CAMP=new THREE.Vector3(...v.pos),LOOK=new THREE.Vector3(...v.look);
  const cam=new THREE.PerspectiveCamera(v.fov,W/H,0.05,300);cam.position.copy(CAMP);cam.lookAt(LOOK);if(v.up)cam.up.set(...v.up),cam.lookAt(LOOK);
  return {R,scene,cam,CAMP,LOOK,LAND};}
export function keyLight(scene,{pos=[-4,9,6],int=3,col=0xfff0dc,box=6}={}){const k=new THREE.DirectionalLight(col,int);k.position.set(...pos);k.castShadow=true;k.shadow.mapSize.set(2048,2048);
  Object.assign(k.shadow.camera,{left:-box,right:box,top:box,bottom:-box,near:0.5,far:60});k.shadow.radius=3;k.shadow.bias=-0.0004;scene.add(k);return k;}
// ---- folga exata ----
export function heightmap(obj,N=72){obj.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(obj);const hm={x0:b.min.x,z0:b.min.z,sx:(b.max.x-b.min.x)/N||1e-3,sz:(b.max.z-b.min.z)/N||1e-3,N,h:new Float32Array(N*N).fill(-1e9),top:b.max.y,box:b};
  const v=new THREE.Vector3();obj.traverse(m=>{if(!m.isMesh||!m.visible)return;const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);
    const i=Math.min(N-1,Math.max(0,Math.floor((v.x-hm.x0)/hm.sx))),j=Math.min(N-1,Math.max(0,Math.floor((v.z-hm.z0)/hm.sz)));const k=j*N+i;if(v.y>hm.h[k])hm.h[k]=v.y;}});
  // preenche células vazias com o máximo dos vizinhos (malhas pouco densas)
  for(let it=0;it<2;it++)for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(hm.h[k]>-1e8)continue;let m=-1e9;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const a=i+di,c=j+dj;if(a<0||c<0||a>=N||c>=N)continue;m=Math.max(m,hm.h[c*N+a]);}hm.h[k]=m;}
  return hm;}
const _v=new THREE.Vector3();
export function gap(moving,hm){moving.updateMatrixWorld(true);let g=1e9;moving.traverse(m=>{if(!m.isMesh||!m.visible||m.userData.noHit)return;const p=m.geometry.attributes.position;
  for(let q=0;q<p.count;q++){_v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);const i=Math.floor((_v.x-hm.x0)/hm.sx),j=Math.floor((_v.z-hm.z0)/hm.sz);if(i<0||j<0||i>=hm.N||j>=hm.N)continue;
    const h=hm.h[j*hm.N+i];if(h<-1e8)continue;const d=_v.y-h;if(d<g)g=d;}});return g;}
// gap(p) decrescente de pFar (folga>0) para pNear (folga<0): devolve p com folga 0
export function bisect(fn,pFar,pNear,it=40){let a=pFar,b=pNear;for(let k=0;k<it;k++){const m=(a+b)/2;if(fn(m)>0)a=m;else b=m;}return a;}
// ---- partículas ----
export class Parts{constructor(scene,N,geo,mat,seed=5){this.N=N;this.m=new THREE.InstancedMesh(geo||new THREE.IcosahedronGeometry(1,1),mat||new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.25,clearcoat:1}),N);
    this.m.castShadow=true;this.m.visible=false;scene.add(this.m);const r=rng(seed);this.L=[];for(let i=0;i<N;i++){const a=r()*PI*2;this.L.push({a,sp:r(),up:r(),s:r(),ci:Math.floor(r()*4),td:r()*0.05,spin:r()*10,ph:r()});}
    this._m=new THREE.Matrix4();this._q=new THREE.Quaternion();this._e=new THREE.Euler();this._p=new THREE.Vector3();this._s=new THREE.Vector3();}
  colors(cols){const c=new THREE.Color();for(let i=0;i<this.N;i++){c.set(cols[this.L[i].ci%cols.length]);this.m.setColorAt(i,c);}this.m.instanceColor.needsUpdate=true;}
  // o: {origin:[x,y,z], t, speed:[min,max], up:[min,max], size:[min,max], n, floor(x,z)->y, bounce, bias:[bx,bz], flat, slow}
  update(o){const n=Math.min(this.N,o.n??this.N);this.m.visible=o.t>0;if(o.t<=0)return;const fl=o.floor||(()=>0);
    for(let i=0;i<this.N;i++){const d=this.L[i];const tt=Math.max(0,o.t-d.td);if(i>=n||tt<=0){this._m.makeScale(1e-4,1e-4,1e-4);this.m.setMatrixAt(i,this._m);continue;}
      const sp=o.speed[0]+(o.speed[1]-o.speed[0])*d.sp,vu=o.up[0]+(o.up[1]-o.up[0])*d.up,s=o.size[0]+(o.size[1]-o.size[0])*d.s*d.s;
      let x=o.origin[0],y=o.origin[1],z=o.origin[2],vx=Math.cos(d.a)*sp+(o.bias?o.bias[0]:0),vy=vu,vz=Math.sin(d.a)*sp*(o.zk??1)+(o.bias?o.bias[1]:0);const dt=1/120;
      for(let k=0;k<tt;k+=dt){vy-=9.8*(o.g??1)*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const f=fl(x,z);if(y<f+s*0.5&&vy<0){y=f+s*0.5;vy=-vy*(o.bounce??0.25);vx*=0.55;vz*=0.55;}}
      this._e.set(d.spin*tt,d.spin*tt*0.7,d.ph*6);this._q.setFromEuler(this._e);const fx=o.flat?[1,0.3,0.8]:[1,1,1];this._s.set(s*fx[0],s*fx[1],s*fx[2]);this._m.compose(this._p.set(x,y,z),this._q,this._s);this.m.setMatrixAt(i,this._m);}
    this.m.instanceMatrix.needsUpdate=true;}}
// ---- mancha ----
export function splatTex(col,seed=3,{alpha=1,drips=false}={}){const r=rng(seed);return tex(canvas(512,512,(g)=>{g.fillStyle=col;g.globalAlpha=alpha;
  for(let i=0;i<34;i++){const a=r()*PI*2,d=r()*140,rr=22+r()*70*(1-d/190);g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,rr,0,PI*2);g.fill();}
  if(drips)for(let i=0;i<14;i++){const x=150+r()*212,l=60+r()*150,w=8+r()*16;g.fillRect(x-w/2,256,w,l+60);g.beginPath();g.arc(x,256+l+60,w*0.8,0,PI*2);g.fill();}
  for(let i=0;i<46;i++){const a=r()*PI*2,d=170+r()*75;g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,3+r()*10,0,PI*2);g.fill();}}));}
export function decal(scene,{y=0.004,vertical=false}={}){const m=new THREE.MeshPhysicalMaterial({transparent:true,roughness:0.2,clearcoat:0.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const d=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);if(!vertical){d.rotation.x=-PI/2;d.position.y=y;}d.renderOrder=4;d.visible=false;scene.add(d);return d;}
// ---- palavra / letra ----
export function wordTex(w){return tex(canvas(1024,330,(g)=>{g.fillStyle='#ffd23f';g.strokeStyle='#111';g.lineWidth=14;g.beginPath();g.roundRect(10,10,1004,310,44);g.fill();g.stroke();
  let fs=w.length<=1?230:180;g.font=`400 ${fs}px Anton`;const ww=g.measureText(w).width;if(ww>880){fs*=880/ww;g.font=`400 ${fs}px Anton`;}g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(w,512,142);
  g.font='700 42px Mono';g.fillStyle='#d6141f';g.fillText('★  0 ms  ★',512,278);}));}
export function sticker(scene,w=2.6,h=0.84){const m=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false});const s=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);s.renderOrder=6;s.visible=false;scene.add(s);return s;}
// ---- pintura final no canvas 2D ----
export function painter(K,R,{vignette=0.5}={}){const {c,W,H}=K;const LAND=W>H;let on=true;
  if(!window.__hpatch){window.__hpatch=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();window.__noHandle=true;};}
  return ()=>{c.drawImage(R.domElement,0,0);const g=c.createRadialGradient(W/2,H/2,Math.min(W,H)*0.28,W/2,H/2,Math.max(W,H)*0.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${vignette})`);c.fillStyle=g;c.fillRect(0,0,W,H);
    if(!window.__noHandle){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=12;c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,LAND?H-62:1790);
      c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,LAND?H-24:1834);c.restore();}};}
export function flash(K,st,col='255,255,255',a=0.15){if(st.phase==='after'&&st.k>=1&&st.k<=2){K.c.fillStyle=`rgba(${col},${a*(1-(st.k-1)/2)})`;K.c.fillRect(0,0,K.W,K.H);}}
// fases → parâmetro u da aproximação (0..1) e kf (frames depois do toque, ou −1)
export function phase(st,K){let u=0,kf=-1;if(st.phase==='approach')u=st.u;else if(st.phase==='contact')u=1;else if(st.phase==='after')kf=st.k;
  else if(st.phase==='rewind'){const p=st.rw/0.7;if(p<0.5)kf=1+24*(1-p/0.5);else u=1-K.inout((p-0.5)/0.5);}else u=0;return {u,kf};}
