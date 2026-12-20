// Hit0Ms "aprox" #27 (CHALLENGE #79, 20/12/2026 15:00, série PUMP TEST) — ENCHER (mecânica nova): uma bomba de pé (sozinha, sem
// pessoas) enche uma coisa pela mangueira; cada bombada vê-se (pega sobe/desce, manómetro a subir) e o objeto cresce, fica mais
// esticado, brilhante e com riscos de tensão. 0ms = o último frame antes de rebentar (fim da última bombada, ponteiro no vermelho):
// nesse frame a palavra secreta aparece impressa na superfície esticada. Depois: rebenta (pedaços de borracha, sopro de ar, tremor),
// rewind (a bomba "desbomba") e o nível seguinte é mais rápido.
// Cenário novo: deck de piscina ao sol (água turquesa, azulejos brancos/amarelos, guarda-sóis amarelos), mesa branca de plástico.
// Níveis: balão vermelho (GIANT), bola de pastilha elástica rosa num bico (CHEWY), boia às riscas (SPLASH), pneu de bicicleta com a
// câmara de ar a sair (SUPER, IMPOSSIBLE). Motor: renderer/decal/LBL/paint copiados do v26; cena, objetos, cores e câmara novos.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'GIANT',name:'🎈 BALLOON',lc:'#ff3b30',kind:'balloon',ink:'#4a0004',inkFill:'#ffffff',pw:0.56,ph:0.3},
  {word:'CHEWY',name:'🍬 BUBBLE GUM',lc:'#ff6fb5',kind:'gum',ink:'#7a0040',inkFill:'#ffffff',pw:0.62,ph:0.32},
  {word:'SPLASH',name:'🛟 POOL FLOAT',lc:'#ff3f78',kind:'ring',ink:'#06304a',inkFill:'#ffffff',pw:0.46,ph:0.22},
  {word:'SUPER',name:'🚲 BIKE TYRE',lc:'#ffd21a',kind:'tyre',ink:'#000000',inkFill:'#ffe34a',pw:0.38,ph:0.2}];
const STROKES=[4,3,3,2];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.7;
const rnd=(()=>{let s=2727;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const mkcv=(w,h=w)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')];};
scene.background=new THREE.Color(0x5fb8f0);
// ---------- fundo pintado: céu de verão, sol, nuvens, palmeiras, sebe, guarda-sóis amarelos, espreguiçadeiras (desfocado) ----------
const BZ=-15,BW=36,BH=20;
{const cw=2048,ch=Math.round(2048*BH/BW);const [cv,g]=mkcv(cw,ch);
  const sk=g.createLinearGradient(0,0,0,ch);sk.addColorStop(0,'#0f63c9');sk.addColorStop(0.35,'#2f93e6');sk.addColorStop(0.6,'#7cc9f7');sk.addColorStop(0.75,'#c4ecff');sk.addColorStop(1,'#e6f8ff');g.fillStyle=sk;g.fillRect(0,0,cw,ch);
  {const sx=cw*0.2,sy=ch*0.2;const rg=g.createRadialGradient(sx,sy,0,sx,sy,420);rg.addColorStop(0,'rgba(255,252,220,1)');rg.addColorStop(0.12,'rgba(255,244,180,0.95)');rg.addColorStop(0.4,'rgba(255,230,140,0.35)');rg.addColorStop(1,'rgba(255,230,140,0)');g.fillStyle=rg;g.fillRect(0,0,cw,ch);}
  for(let i=0;i<14;i++){const x=rnd()*cw,y=ch*(0.12+rnd()*0.35),w=120+rnd()*220;g.fillStyle='rgba(255,255,255,0.85)';for(let j=0;j<6;j++){g.beginPath();g.ellipse(x+(j-2.5)*w*0.35,y+(rnd()-0.5)*20,w*0.32,w*0.16,0,0,2*PI);g.fill();}}
  const hy=ch*0.7;
  // sebe e muro branco
  g.fillStyle='#f7f3ea';g.fillRect(0,hy-60,cw,ch);g.fillStyle='#e2dccd';g.fillRect(0,hy-60,cw,8);
  for(let i=0;i<120;i++){const x=rnd()*cw;const r=30+rnd()*45;g.fillStyle=['#2f8a3a','#3fa046','#257a33'][i%3];g.beginPath();g.arc(x,hy-70-rnd()*20,r,0,2*PI);g.fill();}
  // palmeiras
  for(const px of [cw*0.08,cw*0.3,cw*0.72,cw*0.93]){const h=380+rnd()*120;g.strokeStyle='#8a6a42';g.lineWidth=18;g.beginPath();g.moveTo(px,hy-60);g.quadraticCurveTo(px+40,hy-60-h*0.5,px+20,hy-60-h);g.stroke();
    const tx=px+20,ty=hy-60-h;for(let k=0;k<9;k++){const a=k/9*2*PI;g.strokeStyle=k%2?'#2c8c3c':'#3aa14a';g.lineWidth=22;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx+Math.cos(a)*120,ty+Math.sin(a)*60-60,tx+Math.cos(a)*220,ty+Math.sin(a)*110+40);g.stroke();}}
  // guarda-sóis amarelos/brancos e espreguiçadeiras
  for(const [px,s] of [[cw*0.15,1],[cw*0.45,0.9],[cw*0.62,1.05],[cw*0.86,0.95]]){const top=hy-200*s,wd=190*s;g.fillStyle='#ddd';g.fillRect(px-4,top,8,200*s+40);
    for(let k=0;k<6;k++){g.fillStyle=k%2?'#ffffff':'#ffd21a';g.beginPath();g.moveTo(px,top-70*s);g.lineTo(px-wd+k*wd/3,top);g.lineTo(px-wd+(k+1)*wd/3,top);g.closePath();g.fill();}
    g.fillStyle='#ffffff';g.fillRect(px+30*s,hy+30,170*s,18);g.fillStyle='#ffd21a';g.fillRect(px+30*s,hy+18,120*s,14);}
  const [cv2,g2]=mkcv(cw,ch);g2.filter='blur(5px)';g2.drawImage(cv,0,0);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(cv2),fog:false}));back.position.set(0,BH/2-BH*0.3+0.3,BZ);scene.add(back);}
// chão: azulejos brancos e amarelos
{const [cv,g]=mkcv(1024);const n=8,s=1024/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const y=(i+j)%2===0;g.fillStyle=y?'#ffd84a':'#fbf8ef';g.fillRect(i*s,j*s,s,s);
    const lg=g.createLinearGradient(i*s,j*s,i*s+s,j*s+s);lg.addColorStop(0,'rgba(255,255,255,0.18)');lg.addColorStop(1,'rgba(0,0,0,0.05)');g.fillStyle=lg;g.fillRect(i*s,j*s,s,s);}
  g.strokeStyle='#cfc6ad';g.lineWidth=6;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s,1024);g.stroke();g.beginPath();g.moveTo(0,i*s);g.lineTo(1024,i*s);g.stroke();}
  const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,10);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({map:t,roughness:0.35,envMapIntensity:0.6}));fl.rotation.x=-PI/2;fl.position.z=-5;fl.receiveShadow=true;scene.add(fl);}
// piscina: água turquesa com cáusticas (animada) e bordo branco
const PZ0=-1.6,PZ1=-13;
const waterT=(()=>{const [cv,g]=mkcv(1024);const bg=g.createLinearGradient(0,0,1024,1024);bg.addColorStop(0,'#00b9d2');bg.addColorStop(1,'#0099c0');g.fillStyle=bg;g.fillRect(0,0,1024,1024);
  for(let i=0;i<420;i++){const x=rnd()*1024,y=rnd()*1024;g.strokeStyle=`rgba(210,255,255,${0.25+rnd()*0.4})`;g.lineWidth=2+rnd()*4;g.beginPath();g.moveTo(x,y);
    for(let k=0;k<3;k++)g.quadraticCurveTo(x+(rnd()-0.5)*90,y+(rnd()-0.5)*90,x+(rnd()-0.5)*120,y+(rnd()-0.5)*120);g.stroke();}
  const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,3);return t;})();
{const w=new THREE.Mesh(new THREE.PlaneGeometry(30,PZ0-PZ1),new THREE.MeshPhysicalMaterial({map:waterT,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:1.4}));
  w.rotation.x=-PI/2;w.position.set(0,0.012,(PZ0+PZ1)/2);w.receiveShadow=true;scene.add(w);
  const cop=new THREE.Mesh(new THREE.BoxGeometry(30,0.06,0.35),new THREE.MeshStandardMaterial({color:0xfbfaf4,roughness:0.5}));cop.position.set(0,0.03,PZ0+0.17);cop.receiveShadow=true;scene.add(cop);}
scene.fog=new THREE.Fog(0xbfe6fb,20,40);
// ---------- câmara e luzes ----------
const CAMP=new THREE.Vector3(0.75,3.55,7.0),LOOK=new THREE.Vector3(0.12,1.72,0);const cam=new THREE.PerspectiveCamera(37,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
scene.add(new THREE.HemisphereLight(0xcdeeff,0xf3dc9a,1.15));
const sun=new THREE.DirectionalLight(0xfff0d0,3.0);sun.position.set(-5,9,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5});sun.shadow.radius=4;sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.01;scene.add(sun);
const rim=new THREE.DirectionalLight(0xbff4ff,1.3);rim.position.set(5,4,-7);scene.add(rim);
const glint=new THREE.PointLight(0xffffff,16,14,2);glint.position.set(-2.2,4.0,5.0);scene.add(glint);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- mesa branca ----------
const TY=0.95;
{const wm=new THREE.MeshStandardMaterial({color:0xfdfcf8,roughness:0.42,envMapIntensity:0.7});const top=mesh(new THREE.BoxGeometry(3.4,0.06,1.7),wm);top.position.set(-0.1,TY-0.03,0.05);scene.add(top);
  for(const [x,z] of [[-1.65,-0.7],[1.45,-0.7],[-1.65,0.8],[1.45,0.8]]){const l=mesh(new THREE.CylinderGeometry(0.04,0.035,TY-0.06,14),wm);l.position.set(x,(TY-0.06)/2,z);scene.add(l);}}
// ---------- bomba de pé (amarela) com manómetro ----------
const PX=-0.92,PZ=0.12;const pump=new THREE.Group();pump.position.set(PX,TY,PZ);pump.rotation.y=0.25;scene.add(pump);
const blackM=new THREE.MeshPhysicalMaterial({color:0x151518,roughness:0.35,clearcoat:0.6});const chromeM=new THREE.MeshStandardMaterial({color:0xe8ecf0,metalness:1,roughness:0.16});
const yelM=new THREE.MeshPhysicalMaterial({color:0xffc400,roughness:0.28,clearcoat:1,clearcoatRoughness:0.1});
let handle,needle;
{const foot=mesh(new THREE.BoxGeometry(0.46,0.035,0.12),blackM);foot.position.y=0.018;pump.add(foot);
  for(const x of [-0.2,0.2]){const p=mesh(new THREE.BoxGeometry(0.1,0.04,0.16),blackM);p.position.set(x,0.02,0);pump.add(p);}
  const bar=mesh(new THREE.CylinderGeometry(0.07,0.07,0.72,40),yelM);bar.position.y=0.04+0.36;pump.add(bar);
  const col=mesh(new THREE.CylinderGeometry(0.082,0.085,0.07,40),blackM);col.position.y=0.07;pump.add(col);
  const cap=mesh(new THREE.CylinderGeometry(0.06,0.078,0.06,40),blackM);cap.position.y=0.79;pump.add(cap);
  // manómetro no topo da frente
  const [cv,g]=mkcv(256);g.fillStyle='#ffffff';g.beginPath();g.arc(128,128,124,0,2*PI);g.fill();
  const arc=(a0,a1,col)=>{g.strokeStyle=col;g.lineWidth=22;g.beginPath();g.arc(128,128,96,(135+270*a0)*PI/180,(135+270*a1)*PI/180);g.stroke();};
  arc(0,0.6,'#22c55e');arc(0.6,0.85,'#ffcc00');arc(0.85,1,'#ff2a2a');
  g.strokeStyle='#111';g.lineWidth=4;for(let i=0;i<=10;i++){const a=(135+27*i)*PI/180;g.beginPath();g.moveTo(128+Math.cos(a)*70,128+Math.sin(a)*70);g.lineTo(128+Math.cos(a)*84,128+Math.sin(a)*84);g.stroke();}
  g.fillStyle='#111';g.font='700 34px Mono';g.textAlign='center';g.fillText('PSI',128,200);
  const gh=mesh(new THREE.CylinderGeometry(0.075,0.075,0.03,40),blackM);gh.rotation.x=PI/2;gh.position.set(0,0.64,0.075);pump.add(gh);
  const face=new THREE.Mesh(new THREE.CircleGeometry(0.066,48),new THREE.MeshStandardMaterial({map:tex(cv),roughness:0.3}));face.position.set(0,0.64,0.0905);pump.add(face);
  const glass=new THREE.Mesh(new THREE.CircleGeometry(0.068,48),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:0.12,roughness:0.02,clearcoat:1}));glass.position.set(0,0.64,0.094);pump.add(glass);
  needle=new THREE.Group();needle.position.set(0,0.64,0.092);pump.add(needle);
  const nd=new THREE.Mesh(new THREE.BoxGeometry(0.055,0.006,0.002),new THREE.MeshBasicMaterial({color:0xe00000}));nd.position.x=0.022;needle.add(nd);
  const hub=new THREE.Mesh(new THREE.CircleGeometry(0.008,16),new THREE.MeshBasicMaterial({color:0x111111}));hub.position.z=0.001;needle.add(hub);
  // pega em T + haste cromada
  handle=new THREE.Group();pump.add(handle);
  const rod=mesh(new THREE.CylinderGeometry(0.012,0.012,0.6,14),chromeM);rod.position.y=-0.3;handle.add(rod);
  const tb=mesh(new THREE.CylinderGeometry(0.024,0.024,0.24,20),blackM);tb.rotation.z=PI/2;handle.add(tb);
  for(const x of [-0.17,0.17]){const gr=mesh(new THREE.CapsuleGeometry(0.032,0.12,6,16),blackM);gr.rotation.z=PI/2;gr.position.x=x;handle.add(gr);}}
// ---------- poste com bico (latão) e mangueira ----------
const N=new THREE.Vector3(0.38,TY+0.3,0);
{const base=mesh(new THREE.CylinderGeometry(0.11,0.12,0.025,32),chromeM);base.position.set(N.x,TY+0.012,N.z);scene.add(base);
  const post=mesh(new THREE.CylinderGeometry(0.022,0.026,N.y-TY-0.04,20),chromeM);post.position.set(N.x,TY+(N.y-TY-0.04)/2,N.z);scene.add(post);
  const brass=new THREE.MeshStandardMaterial({color:0xd9a441,metalness:1,roughness:0.25});const tip=mesh(new THREE.CylinderGeometry(0.014,0.03,0.06,20),brass);tip.position.set(N.x,N.y-0.03,N.z);scene.add(tip);
  const pts=[[PX+0.09,TY+0.07,PZ+0.02],[PX+0.28,TY+0.03,PZ+0.3],[-0.25,TY+0.026,0.5],[0.15,TY+0.026,0.42],[0.32,TY+0.04,0.14],[N.x-0.03,TY+0.1,N.z+0.03],[N.x-0.02,TY+0.16,N.z+0.02]].map(p=>new THREE.Vector3(...p));
  const hose=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,0.018,14),blackM);scene.add(hose);
  const cl=mesh(new THREE.CylinderGeometry(0.03,0.03,0.05,16),brass);cl.position.set(N.x-0.005,TY+0.17,N.z+0.01);scene.add(cl);}
// ---------- textura de riscos de tensão (meridianos) ----------
const streakT=(()=>{const [cv,g]=mkcv(1024,512);for(let i=0;i<150;i++){const x=rnd()*1024,w=1+rnd()*2.5;const lg=g.createLinearGradient(0,0,0,512);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(0.15+rnd()*0.2,`rgba(255,255,255,${0.3+rnd()*0.5})`);lg.addColorStop(0.85,`rgba(255,255,255,${0.2+rnd()*0.3})`);lg.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=lg;g.fillRect(x,0,w,512);}return tex(cv);})();
const streakM=()=>new THREE.MeshBasicMaterial({map:streakT,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
const noiseT=(()=>{const [cv,g]=mkcv(512);g.fillStyle='#808080';g.fillRect(0,0,512,512);for(let i=0;i<7000;i++){g.fillStyle=rnd()<0.5?'#6a6a6a':'#9a9a9a';const s=1+rnd()*3;g.fillRect(rnd()*512,rnd()*512,s,s);}return tex(cv,false);})();
// ---------- objetos ----------
const OBJ={};
// L1 balão: corpo (lathe, cresce) + pescoço/nó fixos no bico
const BAL={};{const o=new THREE.Group();const pr=[];const Hb=0.98,Rb=0.42,TM=0.56;for(let i=0;i<=100;i++){const t=i/100;let r;if(t>TM){const e=(t-TM)/(1-TM);r=Rb*Math.sqrt(Math.max(0,1-e*e));}else{const e=(TM-t)/TM;r=Rb*Math.pow(Math.max(0,1-Math.pow(e,1.7)),0.62);}
    r=Math.max(r,0.026*Math.max(0,1-t*6));pr.push(new THREE.Vector2(Math.max(0.0008,r),Hb*t));}
  const g=new THREE.LatheGeometry(pr,96);BAL.m=new THREE.MeshPhysicalMaterial({color:0xc4101a,roughness:0.3,clearcoat:1,clearcoatRoughness:0.06,sheen:0.4,sheenColor:new THREE.Color(0xff9a8a),envMapIntensity:1.1});
  BAL.body=mesh(g,BAL.m);BAL.body.position.y=0.085;o.add(BAL.body);BAL.st=new THREE.Mesh(g,streakM());BAL.st.scale.setScalar(1.004);BAL.body.add(BAL.st);
  const neck=mesh(new THREE.CylinderGeometry(0.03,0.024,0.1,20),BAL.m);neck.position.y=0.05;o.add(neck);
  const knot=mesh(new THREE.TorusGeometry(0.03,0.016,10,24),BAL.m);knot.rotation.x=PI/2;knot.position.y=0.012;o.add(knot);BAL.neck=[neck,knot];
  o.position.copy(N);OBJ.balloon=o;}
// L2 pastilha elástica: bola rosa num bico, com "colarinho" de pastilha
const GUM={};{const o=new THREE.Group();const g=new THREE.SphereGeometry(1,96,64);const P=g.attributes.position;for(let q=0;q<P.count;q++){const v=new THREE.Vector3().fromBufferAttribute(P,q);const d=1+0.012*Math.sin(v.x*7+1)*Math.sin(v.y*6)*Math.sin(v.z*8+2);P.setXYZ(q,v.x*d,v.y*d*1.04,v.z*d);}g.computeVertexNormals();
  GUM.m=new THREE.MeshPhysicalMaterial({color:0xff6fae,roughness:0.38,clearcoat:0.7,clearcoatRoughness:0.2,sheen:0.15,sheenColor:new THREE.Color(0xff9fca),transparent:true,opacity:0.97,bumpMap:noiseT,bumpScale:0.4,envMapIntensity:0.9});
  GUM.b=mesh(g,GUM.m);o.add(GUM.b);GUM.st=new THREE.Mesh(g,streakM());GUM.st.scale.setScalar(1.004);GUM.b.add(GUM.st);
  const solidM=GUM.m.clone();solidM.transparent=false;solidM.opacity=1;GUM.sm=solidM;
  const col=mesh(new THREE.TorusGeometry(0.038,0.022,12,28),solidM);col.rotation.x=PI/2;col.position.y=0.02;o.add(col);
  GUM.blob=mesh(new THREE.IcosahedronGeometry(1,4),solidM);GUM.blob.visible=false;o.add(GUM.blob);
  {const P2=GUM.blob.geometry.attributes.position;for(let q=0;q<P2.count;q++){const v=new THREE.Vector3().fromBufferAttribute(P2,q);const d=1+0.25*Math.sin(v.x*9)*Math.sin(v.y*7+1)*Math.sin(v.z*8)+0.1*Math.sin(v.x*23+v.z*17);P2.setXYZ(q,v.x*d,v.y*d,v.z*d);}GUM.blob.geometry.computeVertexNormals();}
  o.position.copy(N);OBJ.gum=o;}
// L3 boia: toro com secção elíptica (achatado quando vazio), rugas, riscas rosa/brancas (geometria atualizada por frame)
const RING={R:0.5,NU:120,NV:36};{const o=new THREE.Group();const {NU,NV}=RING;const pos=new Float32Array((NU+1)*(NV+1)*3),col=new Float32Array(pos.length),uv=[],idx=[];
  const cA=new THREE.Color('#ff3f78'),cB=new THREE.Color('#fffaf2');
  for(let i=0;i<=NU;i++)for(let j=0;j<=NV;j++){const cc=Math.floor(i/NU*8)%2?cB:cA;col.set([cc.r,cc.g,cc.b],3*(i*(NV+1)+j));uv.push(i/NU,j/NV);}
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+NV+1;idx.push(a,b,a+1,b,b+1,a+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
  RING.m=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.3,clearcoat:1,clearcoatRoughness:0.08,envMapIntensity:1.0});RING.g=g;RING.mesh=mesh(g,RING.m);o.add(RING.mesh);
  const valve=mesh(new THREE.CylinderGeometry(0.03,0.034,0.06,16),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.4}));RING.valve=valve;o.add(valve);
  o.position.copy(N);OBJ.ring=o;}
function updRing(r,flat,wr,ph){const {R,NU,NV}=RING;const P=RING.g.attributes.position.array;
  for(let i=0;i<=NU;i++){const phi=-PI/2+i/NU*2*PI;const ex=Math.cos(phi),ey=Math.sin(phi);
    for(let j=0;j<=NV;j++){const th=j/NV*2*PI;const dr=wr*(Math.sin(9*phi+3*th+ph)*Math.sin(4*th+1)+0.5*Math.sin(17*phi-5*th));const a=r*Math.cos(th)*(1+dr),b=r*flat*Math.sin(th)*(1+dr*1.5);
      const k=3*(i*(NV+1)+j);P[k]=ex*(R+a);P[k+1]=ey*(R+a);P[k+2]=b;}}
  RING.g.attributes.position.needsUpdate=true;RING.g.computeVertexNormals();RING.g.computeBoundingSphere();RING.g.computeBoundingBox();
  RING.mesh.position.y=R+r+0.05;RING.valve.position.y=0.03+Math.max(0,0.05-0.0)*0+0.0;RING.valve.position.y=0.035;}
// L4 roda de bicicleta: pneu, aro, raios, cubo; a câmara de ar sai pelo lado (hérnia) e incha
const TYRE={};{const o=new THREE.Group();const w=new THREE.Group();o.add(w);TYRE.w=w;const RT=0.62;TYRE.RT=RT;
  const tread=(()=>{const [cv,g]=mkcv(1024,64);g.fillStyle='#808080';g.fillRect(0,0,1024,64);g.fillStyle='#4a4a4a';for(let x=0;x<1024;x+=16){g.fillRect(x,8,8,20);g.fillRect(x+8,36,8,20);}return tex(cv,false);})();
  tread.wrapS=THREE.RepeatWrapping;tread.repeat.set(6,1);
  const rub=new THREE.MeshPhysicalMaterial({color:0x1c1c1f,roughness:0.62,bumpMap:tread,bumpScale:2,clearcoat:0.15});
  const ty=mesh(new THREE.TorusGeometry(RT,0.075,24,140),rub);ty.scale.z=0.85;w.add(ty);
  const sidewall=mesh(new THREE.TorusGeometry(RT-0.035,0.05,16,140),new THREE.MeshStandardMaterial({color:0xa57a45,roughness:0.7}));sidewall.scale.z=1.05;w.add(sidewall);   // flanco cor de pele
  const rimM=new THREE.MeshStandardMaterial({color:0xdfe3ea,metalness:1,roughness:0.2});
  const rim=mesh(new THREE.CylinderGeometry(RT-0.06,RT-0.06,0.05,120,1,true),new THREE.MeshStandardMaterial({color:0xdfe3ea,metalness:1,roughness:0.2,side:THREE.DoubleSide}));rim.rotation.x=PI/2;w.add(rim);
  const rim2=mesh(new THREE.TorusGeometry(RT-0.08,0.016,10,120),rimM);w.add(rim2);
  const hub=mesh(new THREE.CylinderGeometry(0.035,0.035,0.14,20),rimM);hub.rotation.x=PI/2;w.add(hub);
  for(const z of [-0.045,0.045]){const f=mesh(new THREE.CylinderGeometry(0.055,0.055,0.012,24),rimM);f.rotation.x=PI/2;f.position.z=z;w.add(f);}
  const spM=new THREE.MeshStandardMaterial({color:0xcfd4da,metalness:1,roughness:0.25});
  for(let i=0;i<24;i++){const a=i/24*2*PI;const z=i%2?0.045:-0.045;const p0=new THREE.Vector3(Math.cos(a+0.25)*0.05,Math.sin(a+0.25)*0.05,z),p1=new THREE.Vector3(Math.cos(a)*(RT-0.08),Math.sin(a)*(RT-0.08),0);
    const s=new THREE.Mesh(new THREE.CylinderGeometry(0.0035,0.0035,p0.distanceTo(p1),6),spM);s.position.copy(p0).add(p1).multiplyScalar(0.5);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),p1.clone().sub(p0).normalize());w.add(s);}
  const valve=mesh(new THREE.CylinderGeometry(0.012,0.012,0.12,12),rimM);valve.position.y=-(RT-0.02);w.add(valve);
  // hérnia: câmara de ar (borracha preta acinzentada) a sair entre o pneu e o aro, a cima-direita
  TYRE.ang=PI*0.3;TYRE.dir=new THREE.Vector3(Math.cos(TYRE.ang),Math.sin(TYRE.ang),0);
  const g=new THREE.SphereGeometry(1,96,64);TYRE.m=new THREE.MeshPhysicalMaterial({color:0x2c2a2e,roughness:0.45,clearcoat:0.8,clearcoatRoughness:0.1,sheen:0.3,sheenColor:new THREE.Color(0x9a90a0),envMapIntensity:1.0});
  TYRE.b=mesh(g,TYRE.m);w.add(TYRE.b);TYRE.st=new THREE.Mesh(g,streakM());TYRE.st.scale.setScalar(1.004);TYRE.b.add(TYRE.st);
  TYRE.flap=mesh(new THREE.SphereGeometry(1,20,12,0,2.0,0.3,1.2),new THREE.MeshPhysicalMaterial({color:0x2c2a2e,roughness:0.5,side:THREE.DoubleSide}));TYRE.flap.visible=false;w.add(TYRE.flap);
  w.position.y=RT+0.075+0.02;w.rotation.y=-0.32;o.position.copy(N);OBJ.tyre=o;}
for(const k in OBJ){OBJ[k].visible=false;scene.add(OBJ[k]);}
// ---------- pedaços e sopro de ar ----------
const shM=[];const shreds=[];for(let i=0;i<18;i++){const m=new THREE.MeshPhysicalMaterial({color:0xff0000,roughness:0.3,clearcoat:1,side:THREE.DoubleSide});shM.push(m);
  const s=mesh(new THREE.SphereGeometry(1,14,8,0,1.1+rnd()*0.6,0.5,0.7+rnd()*0.5),m);s.visible=false;scene.add(s);shreds.push(s);}
const puffT=(()=>{const [cv,g]=mkcv(256);const rg=g.createRadialGradient(128,128,0,128,128,128);rg.addColorStop(0,'rgba(255,255,255,0.9)');rg.addColorStop(0.45,'rgba(255,255,255,0.45)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(0,0,256,256);return tex(cv);})();
const puffM=[];const puffs=[];for(let i=0;i<9;i++){const m=new THREE.SpriteMaterial({map:puffT,color:0xffffff,transparent:true,opacity:0,depthWrite:false,fog:false});puffM.push(m);const s=new THREE.Sprite(m);s.visible=false;s.renderOrder=6;scene.add(s);puffs.push(s);}
const SH=attempts.map(()=>{const a=[];for(let i=0;i<18;i++){const th=rnd()*2*PI,ph=Math.acos(2*rnd()-1);a.push({d:new THREE.Vector3(Math.sin(ph)*Math.cos(th),Math.cos(ph)*0.8+0.25,Math.sin(ph)*Math.sin(th)*0.7+0.3).normalize(),v:1.6+rnd()*2.6,s:0.6+rnd()*0.7,r:new THREE.Vector3(rnd()*6,rnd()*6,rnd()*6),w:new THREE.Vector3((rnd()-0.5)*20,(rnd()-0.5)*20,(rnd()-0.5)*20),alt:i%2});}
  const p=[];for(let i=0;i<9;i++)p.push({o:new THREE.Vector3((rnd()-0.5),(rnd()-0.5),(rnd()-0.5)).multiplyScalar(0.6),s:0.5+rnd()*0.6});return {a,p};});
// ---------- estado por nível ----------
// tamanho → raio ∝ volume^(1/3): cada bombada mete o mesmo ar, por isso o objeto cresce cada vez menos mas fica cada vez mais esticado
const S0={balloon:0.42,gum:0.22,ring:0,tyre:0.12};
const sizeOf=p=>{const v0=Math.pow(S0[A.kind],3);return Math.cbrt(v0+(1-v0)*p);};
let tension=0;const center=new THREE.Vector3();let rad=0.4;
const BS={balloon:1,gum:1,ring:0.8,tyre:0.8};
function setObj(p,tq,jit,kf,T){const O=OBJ[A.kind];O.visible=true;O.scale.setScalar(BS[A.kind]);const s=sizeOf(p)*(1+jit);
  const burst=kf>0;
  if(A.kind==='balloon'){BAL.body.visible=!burst;BAL.body.scale.set(s,s*(1.0+0.04*(1-p)),s);BAL.m.color.set('#a8060e').lerp(new THREE.Color('#e8141c'),tq);BAL.m.roughness=0.34-0.26*tq;BAL.m.sheen=0.2+0.4*tq;
    BAL.st.material.opacity=0.16*Math.pow(tq,1.5);center.set(N.x,N.y+0.085+0.98*0.6*s,N.z);rad=0.42*s;}
  if(A.kind==='gum'){const rg=0.5*s;GUM.b.visible=!burst;GUM.b.scale.setScalar(rg);GUM.b.position.y=0.03+rg*0.97;GUM.m.color.set('#f0307f').lerp(new THREE.Color('#ff6fb0'),tq);GUM.m.opacity=0.98-0.1*tq;GUM.m.roughness=0.42-0.27*tq;
    GUM.st.material.opacity=0.16*Math.pow(tq,1.5);center.set(N.x,N.y+0.03+rg*0.97,N.z);rad=rg;
    GUM.blob.visible=burst;if(burst){const q=Math.min(1,kf/3);GUM.blob.scale.set(0.09+0.05*(1-q),0.07+0.08*(1-q),0.09);GUM.blob.position.y=0.06;}}
  if(A.kind==='ring'){const p2=burst?Math.max(0,1-Math.min(1,kf/9)*1.0):p;const r=0.07+0.15*Math.pow(p2,0.7)*(1+jit*2);const flat=0.25+0.75*Math.pow(p2,0.6);const wr=0.11*Math.pow(1-p2,1.3)+(burst?0.05*Math.min(1,kf/4):0);
    updRing(r,flat,wr,kf*0.3);RING.m.roughness=0.36-0.26*tq;center.set(N.x,N.y+RING.mesh.position.y*BS.ring,N.z);rad=r*BS.ring;}
  if(A.kind==='tyre'){const rb=0.33*s;TYRE.b.visible=!burst;const d=TYRE.dir;TYRE.b.position.copy(d).multiplyScalar(TYRE.RT+0.02+rb*0.5);TYRE.b.scale.set(rb*1.0,rb*1.0,rb*0.8);TYRE.b.rotation.z=TYRE.ang;TYRE.b.scale.x=rb*0.92;TYRE.b.scale.y=rb*1.12;
    TYRE.m.color.set('#1e1c20').lerp(new THREE.Color('#403b44'),tq);TYRE.m.roughness=0.5-0.32*tq;TYRE.st.material.opacity=0.22*Math.pow(tq,1.5);
    TYRE.flap.visible=burst;if(burst){const q=Math.min(1,kf/4);TYRE.flap.position.copy(d).multiplyScalar(TYRE.RT+0.06);TYRE.flap.scale.setScalar(0.13);TYRE.flap.rotation.set(0.3,-0.4,TYRE.ang-PI/2-0.9*q);}
    OBJ.tyre.updateMatrixWorld(true);center.copy(TYRE.b.position).applyMatrix4(TYRE.w.matrixWorld);rad=rb*BS.tyre;}}
// palavra secreta (decalque projetado da câmara na superfície esticada, só no 0ms)
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.3,metalness:0,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=5;decal.visible=false;scene.add(decal);
const ray=new THREE.Raycaster();const UP=new THREE.Vector3(0,1,0);
let cur=-1;const COL={balloon:['#c80a12','#e8261e'],gum:['#ff6fae','#ffb3d6'],ring:['#ff3f78','#fffaf2'],tyre:['#2a282c','#4a464e']};
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in OBJ)OBJ[k].visible=k===A.kind;
  setObj(1,1,0,0,0);scene.updateMatrixWorld(true);
  const meshes=[];OBJ[A.kind].traverse(m=>{if(m.isMesh&&m.visible&&!(m.material.blending===THREE.AdditiveBlending))meshes.push(m);});
  const cen=center.clone();if(A.kind==='ring')cen.y+=RING.R*BS.ring;
  const d=CAMP.clone().sub(cen).normalize();const right=new THREE.Vector3().crossVectors(UP,d).normalize();const upv=new THREE.Vector3().crossVectors(d,right);
  const NX=44,NY=18,pw=A.pw,ph=A.ph;const pos=[],uv=[],idx=[];
  for(let a=0;a<=NX;a++)for(let b=0;b<=NY;b++){const o=cen.clone().addScaledVector(right,(a/NX-0.5)*pw).addScaledVector(upv,(b/NY-0.5)*ph).addScaledVector(d,5);ray.set(o,d.clone().negate());const hit=ray.intersectObjects(meshes,false)[0];
    const p=hit?hit.point.clone().addScaledVector(d,0.006):o.clone().addScaledVector(d,-5);pos.push(p.x,p.y,p.z);uv.push(a/NX,b/NY);}
  for(let a=0;a<NX;a++)for(let b=0;b<NY;b++){const p=a*(NY+1)+b,q=p+1,r2=p+NY+1,s=r2+1;idx.push(p,r2,q,q,r2,s);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();decal.geometry.dispose();decal.geometry=g;
  const cw=1024,ch=Math.round(1024*ph/pw);const [cv,x]=mkcv(cw,ch);
  x.textAlign='center';x.textBaseline='middle';let fu=ch*0.66;x.font=`400 ${fu}px Anton`;const w0=x.measureText(A.word).width;if(w0>cw*0.86)fu*=cw*0.86/w0;x.font=`400 ${fu}px Anton`;
  x.lineJoin='round';x.lineWidth=fu*0.14;x.strokeStyle=A.ink;x.strokeText(A.word,cw/2,ch*0.6);x.fillStyle=A.inkFill;x.fillText(A.word,cw/2,ch*0.6);
  x.font=`700 ${Math.round(fu*0.2)}px Mono`;x.lineWidth=fu*0.05;x.strokeText('★ 0 ms ★',cw/2,ch*0.12);x.fillText('★ 0 ms ★',cw/2,ch*0.12);
  if(decalM.map)decalM.map.dispose();decalM.map=tex(cv);decalM.needsUpdate=true;
  const [c0,c1]=COL[A.kind];shM.forEach((m,j)=>{m.color.set(A.kind==='ring'?(j%2?c1:c0):(j%3?c0:c1));m.roughness=A.kind==='tyre'?0.5:0.3;});
  puffM.forEach(m=>m.color.set(A.kind==='tyre'?0xcfc8c0:0xffffff));}
// pedaços: saem da superfície, voam com gravidade, ficam na mesa (ou no chão fora dela)
function buildBurst(kf){const on=kf>0;const t=Math.max(0,kf-1)/30;const L=SH[cur];const n=A.kind==='ring'?7:A.kind==='gum'?14:18;
  const sz=A.kind==='tyre'?0.075:A.kind==='gum'?0.12:A.kind==='ring'?0.09:0.13;
  const sp=A.kind==='ring'?0.6:A.kind==='gum'?0.75:A.kind==='tyre'?1.25:1;
  const org=A.kind==='ring'?center.clone().add(new THREE.Vector3(Math.cos(0.6)*RING.R*BS.ring,Math.sin(0.6)*RING.R*BS.ring,0.1)):center;const r0=A.kind==='ring'?0.12:rad;
  shreds.forEach((m,i)=>{const q=L.a[i];if(!on||i>=n){m.visible=false;return;}m.visible=true;const G=-9.8;
    const x0=org.clone().addScaledVector(q.d,r0*0.95);const v=q.d.clone().multiplyScalar(q.v*sp);let p=x0.clone().addScaledVector(v,t);p.y+=0.5*G*t*t;
    const onT=Math.abs(p.x+0.1)<1.7&&Math.abs(p.z-0.05)<0.85;const fy=onT?TY:0;let s=sz*q.s*(1+0.8*Math.exp(-kf/2));
    if(p.y<fy+0.01){p.y=fy+0.006;m.scale.set(s,s*0.25,s);m.rotation.set(0,q.r.y,0);}else{m.scale.setScalar(s);m.rotation.set(q.r.x+q.w.x*t,q.r.y+q.w.y*t,q.r.z+q.w.z*t);}
    m.position.copy(p);});
  puffs.forEach((m,i)=>{const q=L.p[i];if(!on||kf>16){m.visible=false;return;}m.visible=true;const e=1-Math.exp(-kf/3);const base=A.kind==='ring'?0.1:rad*0.6;
    m.position.copy(org).addScaledVector(q.o,rad*(0.4+1.4*e));m.scale.setScalar(2*base*q.s*(0.6+1.6*e));puffM[i].opacity=(A.kind==='tyre'?0.6:0.45)*Math.pow(1-kf/16,1.5);});}
// ---------- bomba: bombadas por nível ----------
function strokes(u){const n=STROKES[cur];if(u>=1)return {p:1,h:0};const s=n*Math.max(0,u),k=Math.floor(s),fr=s-k;
  const h=fr<0.42?K.inout(fr/0.42):1-K.inout((fr-0.42)/0.58);const dn=fr<0.42?0:K.inout((fr-0.42)/0.58);return {p:(k+dn)/n,h};}
let handleOn=true;
function draw(st){const T=st.f/st.fps;setLevel(st.i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let u=0,kf=0;
  if(st.phase==='approach'||st.phase==='contact')u=st.u;
  else if(st.phase==='next')u=0;
  else if(st.phase==='after'){u=1;kf=st.k;}
  else{const p=st.rw/0.7;if(p<0.5){u=1;kf=1+24*(1-p/0.5);}else u=1-K.inout((p-0.5)/0.5);}
  const {p,h}=strokes(u);const tq=Math.pow(p,2.2);
  const jit=st.phase==='approach'&&p>0.7?0.006*((p-0.7)/0.3)*Math.sin(st.f*7.3):0;
  setObj(p,tq,jit,kf,T);
  if(st.phase==='next'){const w=K.ease(Math.min(1,st.w*1.3));OBJ[A.kind].scale.setScalar(Math.max(0.01,w)*BS[A.kind]);}
  handle.position.y=0.8+0.46*h;
  const nv=Math.min(1.02,p*1.0)+(kf>0?-Math.min(1,kf/5):0);needle.rotation.z=-(135+270*Math.max(0,nv))*PI/180+(p>0.85&&kf===0&&st.phase!=='contact'?0.03*Math.sin(st.f*5):0);
  buildBurst(kf);decal.visible=st.phase==='contact';
  waterT.offset.set(T*0.02,T*0.012);
  const big=A.kind==='tyre'?0.07:0.045;const shk=kf>0&&kf<9?(9-kf)/9*big:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,255,255,${0.18*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=50,y=605,h=70;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,30,70,0.55)');g.addColorStop(0.22,'rgba(0,30,70,0.12)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,20,40,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #79',series:'PUMP TEST',tension:true,h2:'BEFORE IT POPS 🎈',askStyle:{background:'#19c9d8',color:'#062a33'},
  ask:'HOW MANY PUMPS LEFT?<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
