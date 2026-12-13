// Mundo 5 "THE THROW" do vídeo longo (níveis 41–50) — ATIRAR COISAS A UM ALVO em 3D (three.js). Cena nova.
// Quintal ao sol: um painel de madeira com uma cara de desenho animado ("PIE ME!") em cima de dois postes, relva, cerca, céu.
// Vem a voar em arco (da frente-esquerda) uma tarte de natas / um balão de água / um balão de tinta. 0ms = o frame em que a frente
// do projétil (bounding box, z mínimo) toca exatamente na face do painel. Nesse frame aparece a palavra/letra pintada no painel.
// Depois: tarte espalma-se na cara (natas a escorrer, a forma cai), balões rebentam (salpicos + mancha molhada/tinta).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;const LAND=W>H;
const LEVELS=['pie','water','paint','pie','water','paint','pie','water','paint','gold'];
const LETTER='S';
const attempts=LEVELS.map((k,i)=>({kind:k,word:i===LEVELS.length-1?LETTER:'PERFECT'}));
const PAINT=['#ff2d95','#7a3cff','#ff8a00','#00c2ff'];
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.7;
const rnd=(()=>{let s=41;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#3a8cff');gr.addColorStop(.6,'#9fd2ff');gr.addColorStop(1,'#e8f6ff');g.fillStyle=gr;g.fillRect(0,0,512,512);
  for(let i=0;i<9;i++){const x=rnd()*512,y=40+rnd()*200;for(let j=0;j<7;j++){const r=14+rnd()*26;g.fillStyle='rgba(255,255,255,0.85)';g.beginPath();g.arc(x+j*16-50,y+Math.sin(j)*8,r,0,PI*2);g.fill();}}
  scene.background=tex(cv);}
const sun=new THREE.DirectionalLight(0xfff4e0,3.4);sun.position.set(-5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-3});sun.shadow.radius=3;sun.shadow.bias=-0.0004;scene.add(sun);
scene.add(new THREE.HemisphereLight(0xbfe0ff,0x5a8a3a,1.0));
const CAMP=LAND?new THREE.Vector3(4.4,2.0,7.4):new THREE.Vector3(3.2,2.2,9.8),LOOK=LAND?new THREE.Vector3(0.55,1.5,0.4):new THREE.Vector3(-0.1,1.25,0.4);
const cam=new THREE.PerspectiveCamera(LAND?31:32,W/H,0.1,200);cam.position.copy(CAMP);cam.lookAt(LOOK);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// relva + cerca
let grass;{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#4f9a2e';g.fillRect(0,0,512,512);
  for(let i=0;i<9000;i++){const v=rnd();g.fillStyle=v<.5?'rgba(40,110,20,.5)':'rgba(140,200,80,.45)';g.fillRect(rnd()*512,rnd()*512,1,3+rnd()*5);}grass=tex(cv);grass.wrapS=grass.wrapT=THREE.RepeatWrapping;grass.repeat.set(14,14);}
const ground=mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({map:grass,roughness:0.95}),false);ground.rotation.x=-PI/2;scene.add(ground);
const fenceM=new THREE.MeshStandardMaterial({color:0xf4efe6,roughness:0.7});
for(let i=-12;i<=12;i++){const p=mesh(new THREE.BoxGeometry(0.22,1.5,0.08),fenceM);p.position.set(i*0.42,0.75,-4.2);scene.add(p);}
for(const y of [0.45,1.15]){const r=mesh(new THREE.BoxGeometry(10.5,0.12,0.06),fenceM);r.position.set(0,y,-4.26);scene.add(r);}
// painel com cara
const BWd=2.7,BH=2.5,BT=0.12,BY0=0.35;const BZ=BT/2;   // face da frente em z=BZ
let faceT;{const cv=document.createElement('canvas');cv.width=1024;cv.height=948;const g=cv.getContext('2d');g.fillStyle='#c98a4a';g.fillRect(0,0,1024,948);
  for(let k=0;k<6;k++){g.fillStyle=k%2?'#bd7f40':'#cf9150';g.fillRect(0,k*158,1024,156);g.strokeStyle='rgba(60,30,10,.35)';g.lineWidth=3;g.beginPath();g.moveTo(0,k*158);g.lineTo(1024,k*158);g.stroke();}
  for(let i=0;i<120;i++){g.strokeStyle=`rgba(90,50,20,${0.08+rnd()*0.15})`;g.lineWidth=1+rnd()*2;g.beginPath();const y=rnd()*948;g.moveTo(0,y);for(let x=0;x<=1024;x+=32)g.lineTo(x,y+Math.sin(x*0.01+i)*4);g.stroke();}
  g.fillStyle='#ffd23f';g.strokeStyle='#1a1a1a';g.lineWidth=14;g.beginPath();g.arc(512,470,300,0,PI*2);g.fill();g.stroke();
  g.fillStyle='#fff';for(const ex of [400,624]){g.beginPath();g.ellipse(ex,400,58,72,0,0,PI*2);g.fill();g.stroke();g.fillStyle='#1a1a1a';g.beginPath();g.arc(ex+10,412,26,0,PI*2);g.fill();g.fillStyle='#fff';}
  g.fillStyle='#d6141f';g.beginPath();g.ellipse(512,600,90,70,0,0,PI*2);g.fill();g.stroke();g.fillStyle='#ff8aa0';g.beginPath();g.ellipse(512,630,50,28,0,0,PI*2);g.fill();
  g.fillStyle='#ff9a7a';g.globalAlpha=0.6;for(const cx of [330,694]){g.beginPath();g.arc(cx,540,42,0,PI*2);g.fill();}g.globalAlpha=1;
  g.font='400 110px Anton';g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='#1a1a1a';g.lineWidth=12;g.strokeText('PIE ME!',512,120);g.fillText('PIE ME!',512,120);faceT=tex(cv);}
const woodM=new THREE.MeshStandardMaterial({color:0xa86a32,roughness:0.75});
const board=new THREE.Group();scene.add(board);
{const b=mesh(new THREE.BoxGeometry(BWd,BH,BT),[woodM,woodM,woodM,woodM,new THREE.MeshStandardMaterial({map:faceT,roughness:0.7}),woodM]);b.position.set(0,BY0+BH/2,0);board.add(b);
  for(const sx of [-1,1]){const p=mesh(new THREE.BoxGeometry(0.16,BY0+0.6,0.16),woodM);p.position.set(sx*1.05,(BY0+0.6)/2,-0.14);board.add(p);}}
const IMPY=BY0+BH*(1-470/948);   // centro da cara
// ---------- projéteis ----------
const P={};
{const G=new THREE.Group();const tin=mesh(new THREE.CylinderGeometry(0.6,0.46,0.2,64,1,true),new THREE.MeshPhysicalMaterial({color:0xd8dde4,metalness:1,roughness:0.25,side:THREE.DoubleSide}));
  const tinB=mesh(new THREE.CircleGeometry(0.46,48),tin.material);tinB.rotation.x=PI/2;tinB.position.y=-0.1;
  const crust=mesh(new THREE.TorusGeometry(0.56,0.07,12,64),new THREE.MeshStandardMaterial({color:0xd89a50,roughness:0.8}));crust.rotation.x=PI/2;crust.position.y=0.1;
  const cg=new THREE.SphereGeometry(0.64,64,32,0,PI*2,0,PI/2);{const p=cg.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const a=Math.atan2(z,x);p.setXYZ(q,x,y*0.85*(1+0.08*Math.sin(a*9)),z);}cg.computeVertexNormals();}
  const creamM=new THREE.MeshPhysicalMaterial({color:0xfffaf0,roughness:0.35,clearcoat:0.6,sheen:0.5});const cream=mesh(cg,creamM);cream.position.y=0.1;
  const cherry=mesh(new THREE.SphereGeometry(0.1,24,16),new THREE.MeshPhysicalMaterial({color:0xd0001a,roughness:0.1,clearcoat:1}));cherry.position.y=0.44;
  const inner=new THREE.Group();inner.add(tin,tinB,crust,cream,cherry);inner.rotation.x=-PI/2;G.add(inner);   // natas viradas para o painel (−z), inclinada para se ver as natas
  P.pie={G,inner,tin,tinB,crust,cream,creamM,cherry,splat:'#fffaf0',drop:['#ffffff','#fff2d8','#ffe8c0']};}
const balloonG=(()=>{const g=new THREE.SphereGeometry(0.46,64,40);const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const k=y<0?1-0.18*(-y/0.46)**2:1;p.setXYZ(q,x*k,y*1.12,z*k);}g.computeVertexNormals();return g;})();
for(const k of ['water','paint']){const G=new THREE.Group();const m=k==='water'?new THREE.MeshPhysicalMaterial({color:0x5ac8ff,transmission:0.7,thickness:0.8,roughness:0.05,clearcoat:1,ior:1.33,emissive:0x0a3a6a})
    :new THREE.MeshPhysicalMaterial({color:0xff2d95,roughness:0.18,clearcoat:1});
  const b=mesh(balloonG,m);const knot=mesh(new THREE.ConeGeometry(0.07,0.12,12),m);knot.position.y=-0.56;knot.rotation.x=PI;const inner=new THREE.Group();inner.add(b,knot);inner.rotation.x=-PI/2+0.3;G.add(inner);
  P[k]={G,inner,mat:m,splat:k==='water'?'#1a4a7a':'#ff2d95',drop:k==='water'?['#9fe0ff','#5ac8ff','#e0f6ff']:['#ff2d95']};}
{const G=new THREE.Group();const src=P.pie;const inner=src.inner.clone(true);inner.traverse(o=>{if(o.isMesh){o.material=o.material.clone();}});
  inner.children[0].material.color.set(0xffc83a);inner.children[3].material.color.set(0xffe27a);inner.children[3].material.metalness=0.6;inner.children[2].material.color.set(0xffb000);
  G.add(inner);P.gold={G,inner,tin:inner.children[0],tinB:inner.children[1],crust:inner.children[2],cream:inner.children[3],cherry:inner.children[4],splat:'#ffd23f',drop:['#ffe27a','#ffc83a','#fff4c0']};}
for(const k in P){scene.add(P[k].G);P[k].G.visible=false;}
// forma da tarte que cai depois do impacto
const tinFall=new THREE.Group();scene.add(tinFall);
// palavra/letra pintada no painel (só no 0ms)
const wordM=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false});const wordP=new THREE.Mesh(new THREE.PlaneGeometry(2.2,0.62),wordM);wordP.position.set(0,BY0+0.42,BZ+0.004);scene.add(wordP);
const wordTex=w=>{const cv=document.createElement('canvas');cv.width=1024;cv.height=290;const g=cv.getContext('2d');g.fillStyle='#ffd23f';g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.roundRect(8,8,1008,274,40);g.fill();g.stroke();
  let fs=w.length<=1?220:170;g.font=`400 ${fs}px Anton`;const ww=g.measureText(w).width;if(ww>860){fs*=860/ww;g.font=`400 ${fs}px Anton`;}g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(w,512,128);
  g.font='700 40px Mono';g.fillStyle='#d6141f';g.fillText('★  0 ms  ★',512,248);return tex(cv);};
const words=attempts.map(a=>wordTex(a.word));
// mancha no painel
const splatTex=(col,wet)=>{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');g.fillStyle=col;g.globalAlpha=wet?0.55:1;
  for(let i=0;i<30;i++){const a=rnd()*PI*2,d=rnd()*120,r=26+rnd()*70*(1-d/180);g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,r,0,PI*2);g.fill();}
  for(let i=0;i<14;i++){const x=150+rnd()*212,l=60+rnd()*150,w2=8+rnd()*16;g.fillRect(x-w2/2,256,w2,l+60);g.beginPath();g.arc(x,256+l+60,w2*0.8,0,PI*2);g.fill();}   // escorridos
  for(let i=0;i<40;i++){const a=rnd()*PI*2,d=170+rnd()*70;g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,3+rnd()*9,0,PI*2);g.fill();}return tex(cv);};
const splatM=new THREE.MeshPhysicalMaterial({transparent:true,roughness:0.25,clearcoat:0.8,depthWrite:false});const splat=new THREE.Mesh(new THREE.PlaneGeometry(1,1),splatM);splat.position.set(0,IMPY,BZ+0.006);splat.renderOrder=4;scene.add(splat);
const ST={pie:splatTex('#fffaf0',false),water:splatTex('#1a4a7a',true),gold:splatTex('#ffd23f',false)};const SP=PAINT.map(cl=>splatTex(cl,false));
// partículas
const NP=90;const parts=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.2,clearcoat:1}),NP);parts.castShadow=true;scene.add(parts);
const PL=[];for(let i=0;i<NP;i++){const a=rnd()*PI*2,sp=1.2+rnd()*3.4;PL.push({vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*0.9+0.8,vz:0.6+rnd()*2.4,s:0.035+Math.pow(rnd(),2)*0.09,ci:Math.floor(rnd()*3),td:rnd()*0.05});}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_e=new THREE.Euler();
function fly(d,t){let x=0,y=IMPY,z=BZ+0.1,vx=d.vx,vy=d.vy,vz=d.vz;const dt=1/120;for(let k=0;k<t;k+=dt){vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;if(y<d.s*0.5&&vy<0){y=d.s*0.5;vy=-vy*0.2;vx*=0.5;vz*=0.5;}}return [x,y,z];}
// ---------- trajetória ----------
const P1=new THREE.Vector3(0,IMPY,0),P0=LAND?new THREE.Vector3(-3.4,0.8,4.6):new THREE.Vector3(-2.6,0.6,5.2);
let cur=-1,O=null,kind='pie',zOff=0;
function place(u,spin){const x=P0.x+(P1.x-P0.x)*u,y=P0.y+(P1.y-P0.y)*u+1.3*4*u*(1-u),z=P0.z+(P1.z-P0.z)*u;O.G.position.set(x,y,z+zOff);if(kind==='water'||kind==='paint')O.inner.rotation.z=spin*(1-u)*3;}
function setLevel(i){if(cur===i)return;cur=i;kind=attempts[i].kind;for(const k in P)P[k].G.visible=false;O=P[kind];O.G.visible=true;O.G.scale.set(1,1,1);O.G.rotation.set(0,(kind==='pie'||kind==='gold')?-0.45:0,0);
  if(kind==='paint'){O.mat.color.set(PAINT[i%PAINT.length]);O.drop=[PAINT[i%PAINT.length]];}
  O.G.position.set(0,0,0);O.G.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(O.G);zOff=BZ-b.min.z;   // no 0ms: min z = face do painel
  const cols=O.drop;for(let q=0;q<NP;q++)parts.setColorAt(q,new THREE.Color(cols[PL[q].ci%cols.length]));parts.instanceColor.needsUpdate=true;
  splatM.map=kind==='paint'?SP[i%PAINT.length]:ST[kind];splatM.needsUpdate=true;wordM.map=words[i];wordM.needsUpdate=true;
  place(1,0);O.G.updateMatrixWorld(true);const b2=new THREE.Box3().setFromObject(O.G);console.error('CAL '+JSON.stringify({lvl:i,kind,gap0:+(b2.min.z-BZ).toFixed(6)}));}
let handleOn=true;
function draw(st){const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let u=0,kf=-1;
  if(st.phase==='approach')u=st.u;else if(st.phase==='contact')u=1;else if(st.phase==='after')kf=st.k;
  else if(st.phase==='rewind'){const p=st.rw/0.7;if(p<0.5)kf=1+24*(1-p/0.5);else u=1-K.inout((p-0.5)/0.5);}
  O.G.visible=true;O.G.scale.set(1,1,1);O.inner.scale.set(1,1,1);O.G.rotation.set(0,(kind==='pie'||kind==='gold')?-0.45:0,0);tinFall.visible=false;splat.visible=false;parts.visible=false;
  const pie=kind==='pie'||kind==='gold';
  if(kf<0){place(u,0.6);if(st.phase==='next'){const w=st.w;const s=0.3+0.7*K.ease(Math.min(1,w*1.4));O.G.scale.setScalar(s);place(0,0.6);}}
  else{place(1,0);const t=kf/30;
    if(pie){const e=K.ease(Math.min(1,kf/3));O.G.scale.set(1+0.35*e,1+0.35*e,1-0.7*e);O.G.position.z=BZ+(zOff-BZ)*(1-0.7*e);
      if(kf>8){const tf=(kf-8)/30;O.G.position.y=IMPY-0.5*9.8*tf*tf*0.6;O.G.rotation.x=tf*2.5;O.G.position.z=BZ+0.12+tf*0.8;if(O.G.position.y<0.15){O.G.position.y=0.15;}}}
    else{O.G.visible=kf<1;}
    splat.visible=true;const r=(pie?1.55:1.9)*Math.min(1,0.3+t*5);splat.scale.set(r,r*1.05,1);splat.position.y=IMPY-(pie?0:0.05)-Math.min(0.25,t*0.3);
    parts.visible=true;const n=pie?50:NP;
    for(let q=0;q<NP;q++){const d=PL[q];const tt=Math.max(0,t-d.td);if(q>=n||tt<=0){_m.makeScale(1e-4,1e-4,1e-4);parts.setMatrixAt(q,_m);continue;}
      const [x,y,z]=fly(d,tt);const s=d.s*(pie?1.3:1);_e.set(tt*4,tt*3,0);_q.setFromEuler(_e);_s.set(s,s*(y<=s*0.6?0.5:1.1),s);_m.compose(_p.set(x,y,z),_q,_s);parts.setMatrixAt(q,_m);}
    parts.instanceMatrix.needsUpdate=true;}
  wordP.visible=st.phase==='contact';
  const shk=kf>=1&&kf<7?(7-kf)/6*0.04:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,255,255,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,Math.min(W,H)*0.3,W/2,H*0.5,Math.max(W,H)*0.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.4)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=12;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,LAND?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,LAND?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 5 · THE THROW',tension:true,h2:'BEFORE IT HITS THE FACE 🥧',
  ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
