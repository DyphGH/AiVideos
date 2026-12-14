// Hit0Ms QUEDA 3D #03 (CHALLENGE #72, 16/12/2026; era dia RADICAL/skate mas sem Higgsfield → QUEDA 3D) — SNACK ATTACK: comidas do v01 recoloridas (chocolate duplo, donut de chocolate, Dubai de morango, boba de morango).
// Hit0Ms "queda 3D" #01 (CHALLENGE #65) — VIRAL FOODS · DROP TEST. Base: motor aprox + v17 (renderer, luzes, sombras, paint()).
// 4 comidas virais 3D caem de cima num chão de azulejos axadrezados (câmara baixa: vê-se a sombra a fechar por baixo da comida).
// Toque exato: em cada frame a comida é posta com o vértice mais baixo (mundo) a y = folga, folga = HD·(1−u²); no 0ms folga = 0.
// Nesse frame (e só nesse) a palavra secreta aparece impressa no chão à frente (autocolante amarelo + "★ 0 ms ★").
// Depois: 1 cookie Crumbl rosa parte em 5 fatias + migalhas · 2 donut glaceado rosa esmaga e parte ao meio + granulado a voar ·
// 3 tablete do Dubai parte em 3 (recheio verde de pistácio/kunafa à vista) + lascas · 4 bubble tea rebenta: pérolas pretas por todo o lado.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[{word:'SPLAT',name:'🍪 DOUBLE CHOC COOKIE',lc:'#a0603a'},{word:'MESSY',name:'🍩 CHOCO SPRINKLE DONUT',lc:'#ff8c2b'},{word:'CRASH',name:'🍓 STRAWBERRY DUBAI BAR',lc:'#ff7aa8'},{word:'ATTACK',name:'🍓 STRAWBERRY BOBA',lc:'#ff4f9e'}];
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
  let fs=330;g.font=`400 ${fs}px Anton`;const w0=g.measureText(word).width;if(w0>860)fs*=860/w0;g.font=`400 ${fs}px Anton`;g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#111';g.fillText(word,505,215);g.font='700 74px Mono';g.fillStyle='#d6141f';g.fillText('★ 0 ms ★',505,410);return tex(cv);}
const words=attempts.map(a=>wordTex(a.word));
// ======================= 1) COOKIE CRUMBL ROSA =======================
function foodCookie(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const CR=0.98,CH=0.22,CB=0.09;const rimR=a=>CR*(1+0.022*Math.sin(5*a+1)+0.016*Math.sin(11*a+2)+0.01*Math.sin(23*a+0.5));
  const FR=0.8;const frR=a=>FR*(1+0.03*Math.sin(7*a+0.3)+0.02*Math.sin(13*a+1.1));
  let cookT,frT;{const [cv,g]=canvas(512,512);g.fillStyle='#4a2814';g.fillRect(0,0,512,512);
    for(let i=0;i<2600;i++){const x=rnd()*512,y=rnd()*512,r=0.6+rnd()*2.8;g.fillStyle=rnd()<.55?`rgba(120,62,20,${0.15+rnd()*0.3})`:`rgba(235,180,110,${0.15+rnd()*0.3})`;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();}
    for(let i=0;i<40;i++){g.strokeStyle='rgba(130,75,30,0.35)';g.lineWidth=1+rnd()*2;g.beginPath();let x=rnd()*512,y=rnd()*512;g.moveTo(x,y);for(let s=0;s<4;s++){x+=rr(-25,25);y+=rr(-25,25);g.lineTo(x,y);}g.stroke();}
    cookT=tex(cv);cookT.repeat.set(0.5,0.5);cookT.offset.set(0.5,0.5);cookT.wrapS=cookT.wrapT=THREE.RepeatWrapping;}
  {const [cv,g]=canvas(512,512);g.fillStyle='#ff6aad';g.fillRect(0,0,512,512);for(let i=0;i<60;i++){const r=20+i*4;g.strokeStyle=`rgba(255,${190+rnd()*40},${220+rnd()*30},${0.05+rnd()*0.08})`;g.lineWidth=3+rnd()*6;g.beginPath();g.arc(256+rr(-8,8),256+rr(-8,8),r,rnd()*6,rnd()*6+2+rnd()*3);g.stroke();}
    frT=tex(cv);frT.repeat.set(0.5,0.5);frT.offset.set(0.5,0.5);}
  const cookM=new THREE.MeshPhysicalMaterial({map:cookT,bumpMap:cookT,bumpScale:1.5,roughness:0.85,color:0xffffff});
  const frM=new THREE.MeshPhysicalMaterial({map:frT,bumpMap:frT,bumpScale:1.2,roughness:0.42,clearcoat:0.35,clearcoatRoughness:0.4,sheen:0.6,sheenColor:0xffc0dd});
  const ext=(pts,depth,bt,bs,seg=5)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));
    const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelOffset:-bs,bevelSegments:seg,curveSegments:4});g.rotateX(-PI/2);g.translate(0,bt,0);g.computeVertexNormals();return g;};
  const circ=(f,n=140)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*2*PI;p.push([Math.cos(a)*f(a),Math.sin(a)*f(a)]);}return p;};
  const TOP=CH+2*CB;
  const whole=new THREE.Group();G.add(whole);whole.add(mesh(ext(circ(rimR),CH,CB,0.08),cookM));{const f=mesh(ext(circ(frR),0.03,0.1,0.13,16),frM);f.position.y=TOP-0.05;whole.add(f);}
  // sprinkles brancos/rosa por cima (poucos, estilo Crumbl) — fazem parte da cobertura
  // 5 fatias com rachas em zigue-zague partilhadas
  const NW=5,cc=[0.05,-0.04];const ang=[];for(let k=0;k<NW;k++)ang.push(0.4+k*2*PI/NW+rr(-0.25,0.25));
  const crack=ang.map(a=>{const pts=[];const ex=Math.cos(a)*rimR(a)*1.02,ey=Math.sin(a)*rimR(a)*1.02;for(let j=0;j<=8;j++){const t=j/8;const x=cc[0]+(ex-cc[0])*t,y=cc[1]+(ey-cc[1])*t;const j2=(j>0&&j<8)?rr(-0.05,0.05):0;pts.push([x-Math.sin(a)*j2,y+Math.cos(a)*j2]);}return pts;});
  const wedges=[];
  for(let k=0;k<NW;k++){const a0=ang[k],a1=k<NW-1?ang[k+1]:ang[0]+2*PI;const pts=[...crack[k]];for(let j=1;j<24;j++){const a=a0+(a1-a0)*j/24;pts.push([Math.cos(a)*rimR(a),Math.sin(a)*rimR(a)]);}
    const back=[...crack[(k+1)%NW]].reverse();pts.push(...back.slice(0,-1));
    const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length;
    const fpts=pts.map(([x,y])=>{const a=Math.atan2(y,x),r=Math.hypot(x,y);const k2=r>frR(a)?frR(a)/r:1;let X=x*k2,Y=y*k2;X+=(cx-X)*0.06;Y+=(cy-Y)*0.06;return [X,Y];});
    const wg=new THREE.Group();const inner=new THREE.Group();wg.add(inner);inner.add(mesh(ext(pts,CH,CB,0.025,3),cookM));const f=mesh(ext(fpts,0.03,0.1,0.1,12),frM);f.position.y=TOP-0.05;inner.add(f);
    const am=(a0+a1)/2;const C=new THREE.Vector3(cx,0,-cy);inner.position.copy(C).multiplyScalar(-1);wg.userData={C,dir:new THREE.Vector3(Math.cos(am),0,-Math.sin(am)),amp:rr(0.6,1.2),spin:rr(-0.25,0.25)};G.add(wg);wedges.push(wg);}
  // migalhas e bocados de cobertura
  const crumbs=[];for(let i=0;i<90;i++){const a=rnd()*2*PI,rad=rr(0.2,0.95),sp=rr(0.6,2.4);crumbs.push({p:new THREE.Vector3(Math.cos(a)*rad,rr(0.1,0.35),-Math.sin(a)*rad),v:new THREE.Vector3(Math.cos(a)*sp,rr(0.8,3.0),-Math.sin(a)*sp+0.25),
    s:0.018+Math.pow(rnd(),2.5)*0.07,col:rnd()<0.25?'#ff7cb6':(rnd()<.5?'#3a1e0e':'#5e3418'),e:0.25,f:0.6,g:10,t0:rr(0,0.03)});crumbs[i].r=crumbs[i].s*0.8;}
  const CP=parts(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:0.8,color:0xffffff}),crumbs,FX);
  const spl=decal(splatTex('rgba(255,140,190,0.95)','rgba(200,60,120,0.5)',3,{base:95,lobes:9,drops:30}),2.2,0.3,0.6);FX.add(spl);
  const dust=decal(splatTex('rgba(60,30,12,0.45)',null,7,{base:150,lobes:20,drops:90}),3.4,0.9,0);dust.position.y=0.0025;FX.add(dust);
  const rotC=new THREE.Euler(0.16,0.3,-0.1),rot0=new THREE.Euler(-0.5,-0.6,0.35);
  function reset(){whole.visible=true;wedges.forEach(w=>w.visible=false);FX.visible=false;G.scale.set(1,1,1);}
  function after(t,kf){FX.visible=true;G.position.set(0,0,0);
    if(kf<2){whole.visible=true;wedges.forEach(w=>w.visible=false);G.rotation.set(rotC.x*0.35,rotC.y,rotC.z*0.35);G.scale.set(1.07,0.8,1.07);toFloor(G);}
    else{whole.visible=false;G.rotation.set(0,rotC.y,0);G.scale.set(1,1,1);G.position.y=0;const tau=t-2/30;
      for(const w of wedges){w.visible=true;const u=w.userData;const e=K.ease(Math.min(1,tau/0.3)),hp=Math.sin(PI*Math.min(1,tau/0.3));
        w.position.copy(u.C).addScaledVector(u.dir,0.3*e*u.amp+0.04);w.rotation.set(0,0,0);const ax=new THREE.Vector3(-u.dir.z,0,u.dir.x);w.quaternion.setFromAxisAngle(ax,-0.45*hp*u.amp);
        w.quaternion.premultiply(_q.setFromAxisAngle(_up,u.spin*e));const sq=1-0.12*Math.exp(-9*tau)*Math.cos(2*PI*4*tau);w.scale.set(1,sq,1);w.position.y=0;toFloor(w,0.18*hp*u.amp);}}
    updParts(CP,t);const g=K.ease(Math.min(1,t/0.12));spl.scale.setScalar(Math.max(0.01,g));dust.scale.setScalar(Math.max(0.01,K.ease(Math.min(1,t/0.25))));}
  return {G,FX,rotC,rot0,reset,after,name:'cookie'};}
// ======================= 2) DONUT GLACEADO ROSA COM GRANULADO =======================
function foodDonut(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const DR=0.66,Dr=0.35,SY=0.82;
  let doughT,crumbT;{const [cv,g]=canvas(512,512);for(let y=0;y<512;y++){const v=y/512;const s=Math.abs(Math.cos(2*PI*v));const l=Math.pow(s,6);g.fillStyle=`rgb(${Math.round(196+48*l)},${Math.round(128+86*l)},${Math.round(62+92*l)})`;g.fillRect(0,y,512,1);}
    for(let i=0;i<1500;i++){g.fillStyle=`rgba(${rnd()<.5?'120,70,30':'255,230,190'},${0.08+rnd()*0.15})`;g.fillRect(rnd()*512,rnd()*512,1+rnd()*4,1+rnd()*3);}doughT=tex(cv);}
  {const [cv,g]=canvas(256,256);g.fillStyle='#f4dcae';g.fillRect(0,0,256,256);for(let i=0;i<160;i++){g.fillStyle=`rgba(190,140,80,${0.2+rnd()*0.3})`;g.beginPath();g.ellipse(rnd()*256,rnd()*256,2+rnd()*8,1+rnd()*4,rnd()*3,0,2*PI);g.fill();}crumbT=tex(cv);}
  const doughM=new THREE.MeshPhysicalMaterial({map:doughT,bumpMap:doughT,bumpScale:0.6,roughness:0.7,sheen:0.5,sheenColor:0xffd8a0});
  const glazeM=new THREE.MeshPhysicalMaterial({color:0x5a2e14,roughness:0.12,clearcoat:1,clearcoatRoughness:0.04,sheen:0.3,sheenColor:0xffb0d0});
  const crumbM=new THREE.MeshStandardMaterial({map:crumbT,roughness:0.9});
  const thr=(phi,cv)=>cv>0?0.12-0.62*Math.pow(Math.max(0,0.6*Math.sin(5*phi+1)+0.45*Math.sin(9*phi+2.3)+0.2*Math.sin(17*phi)),2):0.42-0.25*Math.max(0,Math.sin(4*phi+0.7));
  const SPR=['#ffffff','#ffe14d','#4dc3ff','#7dff6a','#ff8c2b','#b06bff','#ff3b5c'];
  const halves=[];const sprAll=[];
  for(const hs of [0,1]){const hg=new THREE.Group();G.add(hg);const inner0=new THREE.Group();hg.add(inner0);const inner=new THREE.Group();inner.rotation.y=PI/2;inner0.add(inner);
    const mk=(rad)=>{const g=new THREE.TorusGeometry(DR,rad,56,110,PI);g.rotateX(-PI/2);if(hs)g.rotateY(PI);return g;};
    const dg=mk(Dr);const gg=mk(Dr);{const p=gg.attributes.position,n=gg.attributes.normal;
      for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const phi=Math.atan2(-z,x);const rx=Math.hypot(x,z)-DR;const sv=y/Dr,cv=rx/Dr;
        const th=thr(phi,cv);const m=Math.min(1,Math.max(0,(sv-(th-0.05))/0.07));const off=0.035*m-0.06*(1-m);p.setXYZ(q,x+n.getX(q)*off,y+n.getY(q)*off,z+n.getZ(q)*off);}}
    for(const g of [dg,gg]){g.scale(1,SY,1);g.translate(0,Dr*SY,0);g.computeVertexNormals();}
    inner.add(mesh(dg,doughM));inner.add(mesh(gg,glazeM));
    for(const ea of [0,PI]){const cap=mesh(new THREE.CircleGeometry(Dr*0.995,40),crumbM);const a=ea+(hs?PI:0);cap.scale.set(1,SY,1);
      cap.position.set(Math.cos(a)*DR,Dr*SY,-Math.sin(a)*DR);cap.rotation.y=a+(ea===0?0:PI);cap.rotateY(0);cap.userData.cap=true;inner.add(cap);}
    // granulado colado à cobertura
    const p=gg.attributes.position,n=gg.attributes.normal;const loc=[];let tries=0;
    while(loc.length<85&&tries<20000){tries++;const q=Math.floor(rnd()*p.count);const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const nn=new THREE.Vector3(n.getX(q),n.getY(q),n.getZ(q));
      const phi=Math.atan2(-z,x);const rx=Math.hypot(x,z)-DR;if(nn.y<0.25)continue;if((y-Dr*SY)/(Dr*SY)<thr(phi,rx)+0.25)continue;
      const tg=new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).cross(nn).normalize();const qq=new THREE.Quaternion().setFromUnitVectors(_up,tg);
      loc.push({pos:new THREE.Vector3(x,y,z).addScaledVector(nn,0.012),q:qq,col:SPR[Math.floor(rnd()*SPR.length)]});}
    const im=new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.018,0.06,3,8),new THREE.MeshPhysicalMaterial({roughness:0.3,clearcoat:0.6}),loc.length);im.castShadow=true;
    loc.forEach((l,i)=>{_m.compose(l.pos,l.q,_s.set(1,1,1));im.setMatrixAt(i,_m);im.setColorAt(i,_col.set(l.col));});inner.add(im);sprAll.push(...loc);
    const C=new THREE.Vector3(hs?DR*0.5:-DR*0.5,0,0);inner0.position.copy(C).multiplyScalar(-1);hg.position.copy(C);hg.userData={C,sg:hs?1:-1};halves.push(hg);}
  // granulado a voar
  const fly=[];for(let i=0;i<110;i++){const L=sprAll[Math.floor(rnd()*sprAll.length)];const d=new THREE.Vector3(L.pos.z,0,-L.pos.x).normalize();const sp=rr(1.0,3.2);
    fly.push({p:new THREE.Vector3(L.pos.z,L.pos.y*0.7,-L.pos.x),v:new THREE.Vector3(d.x*sp+rr(-.4,.4),rr(1.2,3.6),d.z*sp+rr(-.4,.4)+0.3),s:1,r:0.02,col:L.col,e:0.35,f:0.6,g:9,t0:rr(0,0.04),w:rr(10,25)});}
  const FP=parts(new THREE.CapsuleGeometry(0.018,0.06,3,8),new THREE.MeshPhysicalMaterial({roughness:0.3,clearcoat:0.6}),fly,FX);
  const gl=[];for(let i=0;i<34;i++){const a=rnd()*2*PI,sp=rr(0.8,2.4);gl.push({p:new THREE.Vector3(Math.cos(a)*0.6,0.4,-Math.sin(a)*0.6),v:new THREE.Vector3(Math.cos(a)*sp,rr(0.8,2.6),-Math.sin(a)*sp+0.2),s:rr(0.03,0.07),liq:true,e:0,f:0,g:20,t0:rr(0,0.03)});gl[i].r=gl[i].s;}
  const GP=parts(new THREE.IcosahedronGeometry(1,2),glazeM,gl,FX);
  const spl=decal(splatTex('#5a2e14','rgba(30,10,0,0.55)',11,{base:120,lobes:16,drops:60}),3.0,0.12,1);FX.add(spl);
  const rotC=new THREE.Euler(0.28,0.4,0.1),rot0=new THREE.Euler(0.9,-0.4,-0.3);
  function reset(){FX.visible=false;G.scale.set(1,1,1);halves.forEach(h=>{h.position.copy(h.userData.C);h.rotation.set(0,0,0);h.scale.set(1,1,1);});}
  function after(t,kf){FX.visible=true;G.position.set(0,0,0);
    if(kf<3){const s=[0,0.75,1][kf];G.rotation.set(rotC.x*(1-s*0.8),rotC.y,rotC.z*(1-s*0.8));G.scale.set(1+0.22*s,1-0.42*s,1+0.22*s);halves.forEach(h=>{h.position.copy(h.userData.C);h.rotation.set(0,0,0);h.scale.set(1,1,1);});toFloor(G);}
    else{G.rotation.set(0,rotC.y,0);G.scale.set(1,1,1);G.position.y=0;const tau=t-3/30;
      for(const h of halves){const u=h.userData;const e=K.ease(Math.min(1,tau/0.28)),hp=Math.sin(PI*Math.min(1,tau/0.3));
        h.position.copy(u.C).add(new THREE.Vector3(u.sg*(0.06+0.3*e),0,u.sg*0.08*e));h.rotation.set(0,u.sg*0.35*e,-u.sg*0.5*hp);
        const w=Math.exp(-6*tau)*Math.cos(2*PI*3.5*tau);h.scale.set(1+0.2*w,1-0.32*w,1+0.2*w);h.position.y=0;toFloor(h,0.12*hp);}}
    updParts(FP,t);updParts(GP,t);spl.scale.setScalar(Math.max(0.01,K.ease(Math.min(1,t/0.12))));}
  return {G,FX,rotC,rot0,reset,after,name:'donut'};}
// ======================= 3) TABLETE DE CHOCOLATE DO DUBAI (pistácio + kunafa) =======================
function foodDubai(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const BW=2.1,BD=1.05,BH=0.17,NX=6,NZ=3,SQ=0.3;
  const chocM=new THREE.MeshPhysicalMaterial({color:0x6a3519,roughness:0.32,clearcoat:0.45,clearcoatRoughness:0.25,sheen:0.3,sheenColor:0xa0603a});
  const sqM=new THREE.MeshPhysicalMaterial({color:0x7a3e1d,roughness:0.28,clearcoat:0.55,clearcoatRoughness:0.2});
  const drzM=new THREE.MeshPhysicalMaterial({color:0xff7aa8,roughness:0.35,clearcoat:0.4});
  let kunT;{const [cv,g]=canvas(512,256);g.fillStyle='#e0507e';g.fillRect(0,0,512,256);
    for(let i=0;i<260;i++){g.strokeStyle=rnd()<.55?`rgba(226,184,104,${0.5+rnd()*0.5})`:`rgba(160,210,80,${0.4+rnd()*0.5})`;g.lineWidth=2+rnd()*3;g.beginPath();let x=rnd()*512,y=rnd()*256;g.moveTo(x,y);for(let s=0;s<5;s++){x+=rr(-30,30);y+=rr(-12,12);g.lineTo(x,y);}g.stroke();}
    for(let i=0;i<120;i++){g.fillStyle=`rgba(70,120,20,${0.3+rnd()*0.4})`;g.beginPath();g.arc(rnd()*512,rnd()*256,2+rnd()*5,0,2*PI);g.fill();}
    g.fillStyle='#4a2410';g.fillRect(0,0,512,30);g.fillRect(0,226,512,30);kunT=tex(cv);}
  const kunM=new THREE.MeshStandardMaterial({map:kunT,roughness:0.75,bumpMap:kunT,bumpScale:2});
  const chunks=[];const CW=BW/3;
  for(let k=0;k<3;k++){const cg=new THREE.Group();G.add(cg);const inner=new THREE.Group();cg.add(inner);const cx=-BW/2+CW*(k+0.5);
    const b=mesh(new RoundedBoxGeometry(CW-0.006,BH,BD,3,0.035),chocM);b.position.set(0,BH/2,0);inner.add(b);
    for(let i=0;i<2;i++)for(let j=0;j<NZ;j++){const s=mesh(new RoundedBoxGeometry(SQ,0.11,SQ,3,0.04),sqM);s.position.set((i-0.5)*(CW/2),BH+0.02,(j-1)*(BD/NZ));inner.add(s);}
    // fio de pistácio em zigue-zague por cima
    const pts=[];for(let q=0;q<=8;q++){pts.push(new THREE.Vector3(-CW/2+0.06+(CW-0.12)*q/8,BH+0.085+0.012*Math.sin(q*2.1),(q%2?0.38:-0.38)+rr(-0.05,0.05)));}
    const dz=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,0.022,8),drzM);inner.add(dz);
    for(const sd of [-1,1]){if((k===0&&sd<0)||(k===2&&sd>0))continue;const f=mesh(new THREE.PlaneGeometry(BD-0.07,BH-0.03),kunM,false);f.position.set(sd*(CW/2-0.001),BH/2,0);f.rotation.y=sd*PI/2;f.userData.nohull=true;inner.add(f);}
    const C=new THREE.Vector3(cx,0,0);cg.position.copy(C);chunks.push(cg);
    cg.userData={C,dx:[-0.42,0.02,0.42][k],dz:[0.12,-0.12,0.18][k],yaw:[-0.62,0.12,0.6][k],hop:[0.10,0.32,0.14][k],roll:[0,0.5,0][k]};}
  const shards=[];for(let i=0;i<46;i++){const a=rnd()*2*PI,sp=rr(0.7,2.6);const x=rr(-1,1);shards.push({p:new THREE.Vector3(x,0.15,rr(-0.4,0.4)),v:new THREE.Vector3(Math.cos(a)*sp,rr(1,3.2),-Math.sin(a)*sp*0.7+0.4),s:rr(0.03,0.08),e:0.3,f:0.6,g:12,t0:rr(0,0.03),col:rnd()<.5?'#6a3519':'#7a3e1d'});shards[i].r=shards[i].s*0.4;}
  const SP=parts(new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({roughness:0.3,clearcoat:0.5}),shards,FX);
  const kun=[];for(let i=0;i<80;i++){const a=rnd()*2*PI,sp=rr(0.6,2.6);kun.push({p:new THREE.Vector3(rr(-0.4,0.4),0.1,rr(-0.3,0.3)),v:new THREE.Vector3(Math.cos(a)*sp,rr(1,3.4),-Math.sin(a)*sp*0.8+0.3),s:rr(0.02,0.05),sc:rnd()<.5?[1,0.5,2.2]:[1,1,1],e:0.25,f:0.5,g:12,t0:rr(0,0.04),col:rnd()<.55?'#ff7aa8':'#e0b46a'});kun[i].r=kun[i].s*0.5;}
  const KP=parts(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:0.7}),kun,FX);
  const spl=decal(splatTex('rgba(255,120,160,0.85)','rgba(40,70,10,0.5)',21,{base:70,lobes:10,drops:70}),2.8,0.4,0.3);FX.add(spl);
  const rotC=new THREE.Euler(0.2,-0.25,0.22),rot0=new THREE.Euler(-0.4,0.3,-0.45);const qC=new THREE.Quaternion().setFromEuler(rotC);
  function reset(){FX.visible=false;G.scale.set(1,1,1);chunks.forEach(ch=>{ch.position.copy(ch.userData.C);ch.rotation.set(0,0,0);});}
  function after(t,kf){FX.visible=true;
    if(kf<2){G.rotation.set(rotC.x*0.5,rotC.y,rotC.z*0.5);G.position.set(0,0,0);chunks.forEach(ch=>{ch.position.copy(ch.userData.C);ch.rotation.set(0,0,0);});toFloor(G);}
    else{G.rotation.set(0,0,0);G.position.set(0,0,0);const tau=t-2/30;const qy=new THREE.Quaternion().setFromAxisAngle(_up,rotC.y);
      const qh=new THREE.Quaternion().setFromEuler(new THREE.Euler(rotC.x*0.5,rotC.y,rotC.z*0.5));
      for(const ch of chunks){const u=ch.userData;const e=K.ease(Math.min(1,tau/0.3)),hp=Math.sin(PI*Math.min(1,tau/0.32));
        const p0=u.C.clone().applyQuaternion(qh),p1=new THREE.Vector3(u.C.x+u.dx,0,u.dz).applyQuaternion(qy);ch.position.lerpVectors(p0,p1,e);
        const q1=qy.clone().multiply(_q.setFromAxisAngle(_up,u.yaw));ch.quaternion.slerpQuaternions(qh,q1,e);ch.quaternion.multiply(_q.setFromAxisAngle(new THREE.Vector3(1,0,0),u.roll*hp));
        ch.position.y=0;toFloor(ch,u.hop*hp);}}
    updParts(SP,t);updParts(KP,t);spl.scale.setScalar(Math.max(0.01,K.ease(Math.min(1,t/0.2))));}
  return {G,FX,rotC,rot0,reset,after,name:'dubai'};}
// ======================= 4) BUBBLE TEA (brown sugar boba) =======================
function foodBoba(){const G=new THREE.Group(),FX=new THREE.Group();scene.add(G,FX);
  const HC=1.78,RB=0.5,RT=0.66;const rc=y=>RB+(RT-RB)*y/HC;
  const cupM=new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:1,thickness:0.04,ior:1.45,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,side:THREE.DoubleSide,envMapIntensity:1.4,specularIntensity:1});
  const cupPts=[[0.001,0],[RB-0.04,0],[RB,0.03],[rc(HC),HC],[RT+0.03,HC+0.02],[RT+0.02,HC+0.045],[RT-0.01,HC+0.04]].map(p=>new THREE.Vector2(p[0],p[1]));
  const cupG=new THREE.Group();G.add(cupG);const cup=mesh(new THREE.LatheGeometry(cupPts,96),cupM);cupG.add(cup);
  let teaT;{const [cv,g]=canvas(256,512);const gr=g.createLinearGradient(0,512,0,0);gr.addColorStop(0,'#b0406a');gr.addColorStop(0.28,'#e07a9e');gr.addColorStop(0.42,'#ffb0c8');gr.addColorStop(0.6,'#ffd0de');gr.addColorStop(1,'#ffe2ea');g.fillStyle=gr;g.fillRect(0,0,256,512);
    for(let i=0;i<22;i++){const x=rnd()*256,w=6+rnd()*18,top=40+rnd()*220;const lg=g.createLinearGradient(0,512,0,top);lg.addColorStop(0,'rgba(80,30,8,0.9)');lg.addColorStop(1,'rgba(110,50,15,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x,512);
      for(let y=512;y>top;y-=16)g.lineTo(x+Math.sin(y*0.03+i)*10,y);for(let y=top;y<=512;y+=16)g.lineTo(x+w+Math.sin(y*0.03+i)*10,y);g.fill();}teaT=tex(cv);}
  const teaM=new THREE.MeshPhysicalMaterial({map:teaT,roughness:0.25,clearcoat:0.6,sheen:0.4,sheenColor:0xfff0dd});
  const TT=HC-0.2;const teaPts=[];teaPts.push(new THREE.Vector2(0.001,0.04));for(let i=0;i<=20;i++){const y=0.04+(TT-0.04)*i/20;const inset=y<0.5?0.17:y<0.62?0.17-(y-0.5)/0.12*0.145:0.025;teaPts.push(new THREE.Vector2(rc(y)-inset,y));}teaPts.push(new THREE.Vector2(0.001,TT));
  const tea=mesh(new THREE.LatheGeometry(teaPts,72),teaM,false);tea.userData.nohull=true;cupG.add(tea);
  const pearlM=new THREE.MeshPhysicalMaterial({color:0x1a0b05,roughness:0.12,clearcoat:1,clearcoatRoughness:0.03,sheen:0.3,sheenColor:0x553322});
  const PRr=0.075;const pin=[];for(let l=0;l<4;l++){const y=0.045+PRr+l*PRr*1.75;const r=rc(y)-PRr-0.02;const n=Math.floor(2*PI*r/(PRr*2.05));for(let i=0;i<n;i++){const a=i/n*2*PI+l*0.4;pin.push(new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r));}}
  const pearlIn=new THREE.InstancedMesh(new THREE.SphereGeometry(PRr,20,14),pearlM,pin.length);pin.forEach((p,i)=>{_m.compose(p,_q.identity(),_s.set(1,1,1));pearlIn.setMatrixAt(i,_m);});pearlIn.castShadow=true;cupG.add(pearlIn);
  let filmT;{const [cv,g]=canvas(512,512);g.fillStyle='#fff7fb';g.fillRect(0,0,512,512);g.strokeStyle='#ff5fa8';g.lineWidth=26;g.beginPath();g.arc(256,256,226,0,2*PI);g.stroke();
    for(let i=0;i<14;i++){const a=i/14*2*PI;g.fillStyle=i%2?'#ffb3d6':'#ff7ab8';g.beginPath();g.arc(256+Math.cos(a)*170,256+Math.sin(a)*170,20,0,2*PI);g.fill();}
    g.fillStyle='#ff4f9e';g.font='400 120px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('BOBA',256,262);filmT=tex(cv);}
  const film=mesh(new THREE.CircleGeometry(RT+0.02,64),new THREE.MeshPhysicalMaterial({map:filmT,roughness:0.2,clearcoat:1,transparent:true,opacity:0.95}),false);film.rotation.x=-PI/2;film.position.y=HC+0.04;film.userData.nohull=true;cupG.add(film);
  const strawM=new THREE.MeshPhysicalMaterial({color:0xff3f8f,roughness:0.15,clearcoat:1,transmission:0.2,thickness:0.1});
  const strawG=new THREE.Group();const straw=mesh(new THREE.CylinderGeometry(0.075,0.075,2.3,24,1,true),strawM);straw.position.y=1.15;strawG.add(straw);
  const SB=new THREE.Vector3(0.12,0.35,0.05);strawG.position.copy(SB);strawG.rotation.set(0.08,0,-0.24);strawG.userData.nohull=true;straw.userData.nohull=true;cupG.add(strawG);
  // pérolas a voar + gotas de chá
  const pf=[];for(let i=0;i<75;i++){const a=rnd()*2*PI,sp=rr(1.3,3.8);const r0=rr(0.1,0.5);pf.push({p:new THREE.Vector3(Math.cos(a)*r0,rr(0.12,0.4),-Math.sin(a)*r0),v:new THREE.Vector3(Math.cos(a)*sp,rr(1.4,4.2),-Math.sin(a)*sp*0.85+0.35),s:1,r:PRr,e:0.55,f:0.85,g:1.6,t0:rr(0,0.04),roll:true,w:rr(4,12)});}
  const PP=parts(new THREE.SphereGeometry(PRr,20,14),pearlM,pf,FX);
  const td=[];for(let i=0;i<40;i++){const a=rnd()*2*PI,sp=rr(1.0,3.4);td.push({p:new THREE.Vector3(Math.cos(a)*0.4,rr(0.3,1.0),-Math.sin(a)*0.4),v:new THREE.Vector3(Math.cos(a)*sp,rr(1.2,3.8),-Math.sin(a)*sp*0.8+0.3),s:rr(0.022,0.05),sc:[1,1.3,1],liq:true,e:0,f:0,g:20,t0:rr(0,0.05)});td[i].r=td[i].s;}
  const TP=parts(new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xb88050,roughness:0.1,clearcoat:1,transmission:0.3,thickness:0.05}),td,FX);
  const spl=decal(splatTex('#d9ad7c','rgba(110,50,15,0.55)',31,{base:130,lobes:18,drops:80}),4.0,0.06,1);FX.add(spl);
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
  return {G,FX,rotC,rot0,reset,after,name:'boba'};}
const foods=[foodCookie(),foodDonut(),foodDubai(),foodBoba()];
// ---------- nível ----------
const HD=1.7;   // altura da queda (folga máxima)
let cur=-1;const _v2=new THREE.Vector3();function scr(p){_v2.copy(p).project(cam);return [Math.round((_v2.x+1)/2*W),Math.round((1-_v2.y)/2*H)];}
function pose(F,u,sc=1){F.reset();const q0=new THREE.Quaternion().setFromEuler(F.rot0),q1=new THREE.Quaternion().setFromEuler(F.rotC);
  const e=1-Math.pow(1-u,2);F.G.quaternion.slerpQuaternions(q0,q1,e);F.G.scale.setScalar(sc);F.G.position.set(0,0,0);toFloor(F.G,HD*(1-u*u));}
function setLevel(i){if(cur===i)return;cur=i;cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);foods.forEach((F,j)=>{F.G.visible=j===i;F.FX.visible=false;});wordM.map=words[i];wordM.needsUpdate=true;
  const F=foods[i];pose(F,1);const g0=minY(F.G);pose(F,(Math.sqrt(1-2/22)));const g1=minY(F.G);
  const b=new THREE.Box3().setFromObject(F.G);console.error('CAL '+JSON.stringify({lvl:i,food:F.name,gap0:+g0.toFixed(6),gapPrev:+g1.toFixed(3),top:scr(new THREE.Vector3(0,b.max.y,0)),floor:scr(new THREE.Vector3(0,0,0)),wordNear:scr(new THREE.Vector3(0,0,2.55)),wordFar:scr(new THREE.Vector3(0,0,0.9))}));}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;CUR=i;setLevel(i);const F=foods[i];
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
function LBL(){if(!handleOn)return;const A=attempts[CUR];c.save();c.font='400 54px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=600,h=78;
  c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=18;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);LBL();
  {const g=c.createRadialGradient(W/2,H*0.52,H*0.25,W/2,H*0.52,H*0.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #72',series:'SNACK ATTACK · DROP TEST',tension:true,h2:'BEFORE IT HITS THE FLOOR 💥',
  ask:'WHICH DROP HURTS THE MOST? 💔<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
