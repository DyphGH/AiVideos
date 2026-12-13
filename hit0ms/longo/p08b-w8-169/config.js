// Hit0Ms "aprox" #14 (CHALLENGE #59) — COLHER → HOT COCOA BOMB em 3D realista (three.js). Base: v10 (martelo → cocoa bomb: esfera,
// prato, cacos em grelha UV, marshmallows, nuvem de cacau) + v12 (colher de inox a descer na vertical, calibração do toque por vértices).
// Uma esfera de chocolate brilhante num prato de porcelana. A colher desce na vertical e a parte de baixo da concha toca na casca
// perto do topo. Toque exato: para cada vértice da colher, folga = y do vértice − altura da esfera nesse (x,z); YC = posição em que a
// folga mínima é 0. No frame do 0ms aparece a palavra secreta impressa na casca + covinha. Depois: k=1-2 rachas a partir do toque,
// k>=3 a metade de cima parte em lascas que caem para fora e para dentro (a colher afunda), aparecem mini marshmallows + cacau em pó.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// shell = cor base; inner = cor do corte/interior; met = metálico; drz = fio de chocolate por cima; spr = granulado; ml = cores dos marshmallows
const _A=[
  {word:'MELT', base:['#5a3018','#6a3a1e','#48250f'],inner:0x4a2410,rough:0.2,met:0,ink:'#fff4dc',inkE:'rgba(40,12,2,0.95)',drz:'#f4e8d0',drzH:'rgba(255,255,255,0.75)',ml:[0xfffaf0]},
  {word:'COZY', base:['#f2e4c6','#f8eed8','#e4d0a8'],inner:0xf4e6c8,rough:0.24,met:0,ink:'#4a1a08',inkE:'rgba(255,250,235,0.92)',goldDust:true,ml:[0xfffaf0,0xffd3de]},
  {word:'BOOM', base:['#24110a','#331a0e','#180904'],inner:0x2a1006,rough:0.18,met:0,ink:'#fff4dc',inkE:'rgba(30,6,0,0.95)',redSugar:true,ml:[0xfffaf0]},
  {word:'FLUFF',base:['#c94a68','#d9607c','#b23a58'],inner:0xd8708a,rough:0.22,met:0,ink:'#ffffff',inkE:'rgba(90,10,30,0.95)',spr:true,ml:[0xfffaf0,0xffc2d2,0xfff08a]}];const MAP=[1, 2, 0, 1, 3];const attempts=MAP.map((m,i)=>({..._A[m],word:i===MAP.length-1?'I':'PERFECT'}));
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
const rnd=(()=>{let s=29;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,960);gr.addColorStop(0,'#140d0a');gr.addColorStop(.5,'#2c2019');gr.addColorStop(1,'#0a0706');g.fillStyle=gr;g.fillRect(0,0,540,960);
  const cols=['255,190,110','255,160,80','255,225,170'];
  for(let i=0;i<40;i++){const x=rnd()*540,y=140+rnd()*420,r=10+rnd()*34,col=cols[Math.floor(rnd()*cols.length)];const a=0.06+rnd()*0.18;
    const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(.75,`rgba(${col},${a*0.7})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();}
  scene.background=tex(cv);}
const CAMP=new THREE.Vector3(0,6.6,13.2),LOOK=new THREE.Vector3(0,0.95,0);const cam=new THREE.PerspectiveCamera((W>H?24.5*0.84:24.5),W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
const key=new THREE.DirectionalLight(0xfff1de,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,1.8);rim.position.set(5,4,-5);scene.add(rim);
const glint=new THREE.PointLight(0xffe6c0,40,14,2);glint.position.set(-1.8,3.2,4.0);scene.add(glint);
const fill=new THREE.DirectionalLight(0xffd9b5,0.7);fill.position.set(3,1,7);scene.add(fill);
// ---------- mesa de madeira ----------
function woodTex(base,dark,light,rep){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,1024,512);
  for(let i=0;i<170;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?dark:light;g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}
const table=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:woodTex('#5a3a22','#2e1a0c','#8a5a36',3),color:0x4a3a30,roughness:0.5,clearcoat:0.4,clearcoatRoughness:0.3}));
table.rotation.x=-PI/2;table.receiveShadow=true;scene.add(table);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- prato de porcelana ----------
const PR=1.6,PY=0.07;
const plateM=new THREE.MeshPhysicalMaterial({color:0xf6f4f0,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05});
{const pr=[new THREE.Vector2(0.001,0),new THREE.Vector2(0.9,0),new THREE.Vector2(0.95,0.02),new THREE.Vector2(1.0,0.0),new THREE.Vector2(PR-0.05,0.1),new THREE.Vector2(PR,0.16),new THREE.Vector2(PR-0.03,0.19),
  new THREE.Vector2(PR-0.1,0.17),new THREE.Vector2(1.15,PY+0.005),new THREE.Vector2(1.05,PY),new THREE.Vector2(0.001,PY)];
  scene.add(mesh(new THREE.LatheGeometry(pr,200),plateM));}
// ---------- esfera de chocolate ----------
const RG=0.86,C=new THREE.Vector3(0,PY+RG*0.97,0),TH=0.055;   // raio, centro, espessura da casca
const shellM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.2,clearcoat:1,clearcoatRoughness:0.06,specularIntensity:1,envMapIntensity:1.3});
const innerM=new THREE.MeshStandardMaterial({color:0x3a1708,roughness:0.75,side:THREE.DoubleSide});
const ball=mesh(new THREE.SphereGeometry(RG,160,110),shellM);ball.position.copy(C);
const grp=new THREE.Group();scene.add(grp);grp.add(ball);
function shellCanvas(A,seed){const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;const g=cv.getContext('2d');let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  g.fillStyle=A.base[0];g.fillRect(0,0,2048,1024);
  for(let i=0;i<220;i++){const x=r()*2048,y=r()*1024,rr=30+r()*120;const col=r()<.5?A.base[1]:A.base[2];const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,col);gr.addColorStop(1,col+'00');g.globalAlpha=0.25+r()*0.3;g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  g.globalAlpha=1;const sx=y=>1/Math.max(0.2,Math.sin(y/1024*PI));
  if(A.drz){// fio de chocolate escuro em zigue-zague por cima (anéis à volta da esfera)
    for(let k=0;k<4;k++){const y0=105+k*44+r()*10,amp=26+r()*24,n=[18,22,26,30][k%4];const ph=r()*9;
      for(const [col,lw,dy] of [[A.drz,15,0],[A.drzH,3,-4]]){g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';g.beginPath();for(let x=0;x<=2048;x+=4){const y=y0+dy+amp*Math.sin(x/2048*2*PI*n+ph);x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}}}
  if(A.stripes){// riscas diagonais (chocolate de leite + rosa) a dar a volta
    for(let k=0;k<26;k++){const col=A.stripes[k%2];const x0=k/26*2048+r()*20;g.strokeStyle=col;g.lineWidth=k%2?9:13;g.lineCap='round';g.globalAlpha=0.95;
      for(const off of [-2048,0,2048]){g.beginPath();for(let y=90;y<=700;y+=6){const x=x0+off+(y-90)*0.55+14*Math.sin(y*0.03+k);y>90?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
      g.strokeStyle='rgba(255,255,255,0.3)';g.lineWidth=2.5;for(const off of [-2048,0,2048]){g.beginPath();for(let y=90;y<=700;y+=6){const x=x0+off+(y-90)*0.55+14*Math.sin(y*0.03+k)-3;y>90?g.lineTo(x,y-2):g.moveTo(x,y-2);}g.stroke();}}
    g.globalAlpha=1;}
  if(A.spr){// granulado colorido (corrigido para a distorção da esfera)
    const cols=['#ffffff','#ffd23f','#4fc3ff','#7cf07a','#ff7aa8','#b48cff','#ff9a3c'];
    for(let i=0;i<1500;i++){const y=60+r()*720,x=r()*2048,a=r()*PI,L=16,wd=6;g.save();g.translate(x,y);g.scale(sx(y),1);g.rotate(a);g.fillStyle=cols[Math.floor(r()*cols.length)];
      g.beginPath();g.moveTo(-L/2,-wd/2);g.lineTo(L/2,-wd/2);g.arc(L/2,0,wd/2,-PI/2,PI/2);g.lineTo(-L/2,wd/2);g.arc(-L/2,0,wd/2,PI/2,-PI/2);g.fill();
      g.fillStyle='rgba(255,255,255,0.45)';g.fillRect(-L/2,-wd/2+1,L,1.6);g.restore();}}
  if(A.goldDust){// pó dourado comestível (mais denso no topo) com brilhos
    for(let i=0;i<22000;i++){const y=Math.pow(r(),1.6)*620,x=r()*2048;g.save();g.translate(x,y);g.scale(sx(y),1);g.globalAlpha=0.5+r()*0.5;g.fillStyle=r()<.55?'#e8b838':r()<.6?'#a8741a':'#fff0b0';g.beginPath();g.arc(0,0,1+r()*2.4,0,2*PI);g.fill();g.restore();}
    for(let i=0;i<70;i++){const y=30+Math.pow(r(),1.5)*480,x=r()*2048;g.save();g.translate(x,y);g.scale(sx(y),1);g.rotate(r()*PI);const z=8+r()*18;   // folhas de ouro
      const gr=g.createLinearGradient(-z,-z,z,z);gr.addColorStop(0,'#fff0a0');gr.addColorStop(.5,'#e0a828');gr.addColorStop(1,'#a8741a');g.globalAlpha=0.95;g.fillStyle=gr;g.beginPath();
      for(let q=0;q<7;q++){const a=q/7*2*PI,rr=z*(0.5+r()*0.6);q?g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):g.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.closePath();g.fill();g.restore();}
    for(let i=0;i<90;i++){const y=Math.pow(r(),1.4)*520,x=r()*2048;g.save();g.translate(x,y);g.scale(sx(y),1);g.globalAlpha=0.9;g.fillStyle='#fffbe0';g.fillRect(-7,-1,14,2);g.fillRect(-1,-7,2,14);g.restore();}
    g.globalAlpha=1;}
  if(A.redSugar){// açúcar cristalizado vermelho (cristais com brilho), concentrado em cima
    for(let i=0;i<5200;i++){const y=Math.pow(r(),1.3)*560,x=r()*2048;g.save();g.translate(x,y);g.scale(sx(y),1);g.rotate(r()*PI);const z=2+r()*4;
      g.globalAlpha=0.85;g.fillStyle=r()<.7?'#d8141f':'#8a0610';g.fillRect(-z/2,-z/2,z,z);g.fillStyle='rgba(255,190,190,0.7)';g.fillRect(-z/2,-z/2,z,z*0.3);g.restore();}
    g.globalAlpha=1;}
  if(A.gold){// pó de ouro com brilhos + granulado de cor por cima
    for(let i=0;i<9000;i++){const x=r()*2048,y=r()*1024;g.globalAlpha=0.3+r()*0.6;g.fillStyle=r()<.5?'#fff6c8':'#8a5a10';g.beginPath();g.arc(x,y,0.6+r()*1.6,0,2*PI);g.fill();}
    g.globalAlpha=1;const cols=['#ff6fa8','#4fc3ff','#ffe95a','#7cf07a','#ffffff'];
    for(let i=0;i<260;i++){const y=40+r()*260,x=r()*2048;g.save();g.translate(x,y);g.scale(sx(y),1);g.fillStyle=cols[Math.floor(r()*cols.length)];g.beginPath();g.arc(0,0,6+r()*3,0,2*PI);g.fill();g.fillStyle='rgba(255,255,255,0.6)';g.beginPath();g.arc(-2,-2,2,0,2*PI);g.fill();g.restore();}}
  return cv;}
// ---------- casca: covinha (k=0), rachas (k=1,2), palavra (k=0) ----------
const crackM=new THREE.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:0.5});const crackShell=new THREE.Mesh(new THREE.SphereGeometry(RG*1.003,160,110),crackM);crackShell.renderOrder=8;crackShell.position.copy(C);grp.add(crackShell);
const wordM=new THREE.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:0.3,metalness:0});
const WPH=0.66,WTH0=0.8,WTH1=0.66;
const wordShell=new THREE.Mesh(new THREE.SphereGeometry(RG*1.005,96,48,PI/2-WPH,2*WPH,WTH0,WTH1),wordM);wordShell.renderOrder=9;wordShell.position.copy(C);grp.add(wordShell);
// ---------- colher de inox (igual à do v12) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.07,roughnessMap:brushed,envMapIntensity:3.6,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const BA=0.47,BC=0.17,BB=0.33,SPS=1.15;
const spoon=new THREE.Group();scene.add(spoon);spoon.rotation.y=0.5;spoon.scale.setScalar(SPS);
{const bg=new THREE.SphereGeometry(1,96,40,0,2*PI,PI/2,PI/2);
  const p=bg.attributes.position;for(let q=0;q<p.count;q++){let x=p.getX(q),y=p.getY(q),z=p.getZ(q);const wz=1-0.16*x;p.setXYZ(q,x*BA,y*BC+BC,z*BB*wz);}bg.computeVertexNormals();
  const bowlS=new THREE.Mesh(bg,steel);bowlS.castShadow=true;spoon.add(bowlS);
  const pts=[];for(let i=0;i<=128;i++){const t=i/128*2*PI;const x=Math.cos(t);pts.push(new THREE.Vector3(x*BA,BC,Math.sin(t)*BB*(1-0.16*x)));}
  const lip=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),160,0.013,10,true),steel);lip.castShadow=true;spoon.add(lip);
  const s=new THREE.Shape();const N=40,X0=0,X1=1.85;const wd=t=>t<0.14?0.05-0.018*(t/0.14):0.032+0.11*Math.pow((t-0.14)/0.86,1.6);
  for(let i=0;i<=N;i++){const t=i/N,x=X0+(X1-X0)*t;i?s.lineTo(x,wd(t)):s.moveTo(x,wd(t));}
  s.absarc(X1,0,wd(1),PI/2,-PI/2,true);for(let i=N;i>=0;i--){const t=i/N;s.lineTo(X0+(X1-X0)*t,-wd(t));}
  const hg=new THREE.ExtrudeGeometry(s,{depth:0.028,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:3,curveSegments:24});hg.rotateX(-PI/2);
  const handle=new THREE.Mesh(hg,steel);handle.castShadow=true;const hgp=new THREE.Group();hgp.position.set(BA-0.05,BC-0.02,0);hgp.rotation.z=0.34;hgp.add(handle);spoon.add(hgp);}
const SPX=0.12,SPZ=0.30,D=1.15,SINK=0.55;   // posição xz da colher (relativa ao centro da esfera) e distância que desce até tocar
// ---------- taça de baixo (fica no prato, bordo partido) ----------
const VB=0.55;   // fronteira (v=theta/pi) entre lascas que voam e a taça
const thRim=ph=>VB*PI+0.05*Math.sin(7*ph+1.3)+0.035*Math.sin(13*ph+0.4)+0.02*Math.sin(29*ph+2.1)+0.03*Math.abs(Math.sin(5*ph));
const bowl=new THREE.Mesh(new THREE.BufferGeometry(),[shellM,innerM]);bowl.castShadow=true;bowl.receiveShadow=true;grp.add(bowl);
{const NP=220,NT=18,pos=[],uv=[],io=[],ii=[],ie=[];
  for(const rad of [RG,RG-TH])for(let i=0;i<=NT;i++)for(let j=0;j<=NP;j++){const ph=j/NP*2*PI,t0=thRim(ph),th=t0+(PI-t0)*i/NT;
    pos.push(-Math.cos(ph)*Math.sin(th)*rad+C.x,Math.cos(th)*rad+C.y,Math.sin(ph)*Math.sin(th)*rad+C.z);uv.push(j/NP,1-th/PI);}
  const L=(NT+1)*(NP+1),id=(s,i,j)=>s*L+i*(NP+1)+j;
  for(let i=0;i<NT;i++)for(let j=0;j<NP;j++){ii.push(id(1,i,j),id(1,i,j+1),id(1,i+1,j),id(1,i,j+1),id(1,i+1,j+1),id(1,i+1,j));io.push(id(0,i,j),id(0,i+1,j),id(0,i,j+1),id(0,i,j+1),id(0,i+1,j),id(0,i+1,j+1));}
  for(let j=0;j<NP;j++){const a=id(0,0,j),b=id(0,0,j+1),a2=id(1,0,j),b2=id(1,0,j+1);ie.push(a,a2,b,b,a2,b2);}
  const g=bowl.geometry;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(io.concat(ii,ie));g.addGroup(0,io.length,0);g.addGroup(io.length,ii.length+ie.length,1);g.computeVertexNormals();}
// cacau em pó lá dentro (monte) — só visível depois de partir
const cocoaT=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d');g.fillStyle='#4a2210';g.fillRect(0,0,512,512);
  for(let i=0;i<16000;i++){g.fillStyle=rnd()<.5?'rgba(30,12,4,0.6)':'rgba(120,64,34,0.5)';g.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1+rnd()*2);}return tex(cv);})();
const cocoaM=new THREE.MeshStandardMaterial({map:cocoaT,roughness:1});
const MY=C.y-RG*0.42;
const mound=(()=>{const rr=Math.sqrt((RG-TH)**2-(RG*0.42)**2)-0.01;const g=new THREE.CircleGeometry(rr,64,0,2*PI);g.rotateX(-PI/2);const p=g.attributes.position;
  for(let q=0;q<p.count;q++){const x=p.getX(q),z=p.getZ(q),d=Math.hypot(x,z)/rr;p.setY(q,0.12*(1-d*d)+0.012*Math.sin(x*23)*Math.cos(z*19));}g.computeVertexNormals();
  const m=mesh(g,cocoaM);m.position.set(C.x,MY,C.z);grp.add(m);return m;})();
// ---------- lascas de chocolate (metade de cima) ----------
const shardG=new THREE.Group();scene.add(shardG);let shards=[];
const N=new THREE.Vector3(),IMP=new THREE.Vector3();
function fragGrid(){const out=[];const NU=16,NV=6;const iu=(Math.atan2(N.z,-N.x)/(2*PI)+1)%1,iv=Math.acos(N.y)/PI;
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const u0=i/NU,u1=(i+1)/NU,v0=j/NV*VB,v1=(j+1)/NV*VB;const du=Math.min(Math.abs(u0+.5/NU-iu),1-Math.abs(u0+.5/NU-iu)),dv=Math.abs((v0+v1)/2-iv);
    const near=Math.hypot(du*2,dv)<0.12;const sub=near?2:1;
    for(let a=0;a<sub;a++)for(let b=0;b<sub;b++){const ua=u0+(u1-u0)*a/sub,ub=u0+(u1-u0)*(a+1)/sub,va=v0+(v1-v0)*b/sub,vb=v0+(v1-v0)*(b+1)/sub;const flip=((i*13+j*7+a+b)%2)===0;
      if(!near&&(i*7+j*3)%3===0)out.push({ua,ub,va,vb,tri:0});else{out.push({ua,ub,va,vb,tri:flip?1:3});out.push({ua,ub,va,vb,tri:flip?2:4});}}}
  return out;}
function fragGeo(f){const n=4;const pos=[],uv=[],io=[],ii=[];
  const Pt=(u,v,inset)=>{const r=RG-inset;const ph=u*2*PI,th=v*PI;return [-Math.cos(ph)*Math.sin(th)*r,Math.cos(th)*r,Math.sin(ph)*Math.sin(th)*r];};
  const jitU=(u,v)=>u+Math.sin(u*91.7+v*47.3)*0.18*(f.ub-f.ua),jitV=(u,v)=>v+Math.sin(u*63.1+v*29.9)*0.22*(f.vb-f.va);
  const map=(x,y)=>{let s=x/n,t=y/n;if(f.tri===1){t=t*s;}else if(f.tri===2){s=s*t;}else if(f.tri===3){t=t*(1-s);}else if(f.tri===4){s=Math.max(1-(1-s)*t,1-t);}return [f.ua+(f.ub-f.ua)*s,f.va+(f.vb-f.va)*t];};
  for(const inset of [0,TH])for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){let [u,v]=map(x,y);if(x===0||x===n||y===0||y===n){u=jitU(u,v);v=Math.max(0.001,jitV(u,v));}pos.push(...Pt(u,v,inset));uv.push(u,1-v);}
  const L=(n+1)*(n+1);for(let s=0;s<2;s++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=s*L+y*(n+1)+x,b=a+1,c2=a+n+1,d=c2+1;if(s)ii.push(a,b,c2,b,d,c2);else io.push(a,c2,b,b,c2,d);}
  const edge=[];for(let x=0;x<n;x++)edge.push([x,0]);for(let y=0;y<n;y++)edge.push([n,y]);for(let x=n;x>0;x--)edge.push([x,n]);for(let y=n;y>0;y--)edge.push([0,y]);
  for(let k=0;k<edge.length;k++){const [x0,y0]=edge[k],[x1,y1]=edge[(k+1)%edge.length];const a=y0*(n+1)+x0,b=y1*(n+1)+x1;ii.push(a,b,a+L,b,b+L,a+L);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(io.concat(ii));g.addGroup(0,io.length,0);g.addGroup(io.length,ii.length,1);g.computeVertexNormals();
  g.computeBoundingBox();const ctr=new THREE.Vector3();g.boundingBox.getCenter(ctr);g.translate(-ctr.x,-ctr.y,-ctr.z);return {g,ctr};}
// chão: dentro da taça (monte de cacau / casca), no prato ou na mesa
function floorY(x,z,h){const r=Math.hypot(x-C.x,z-C.z);if(r<RG-TH-0.02){const b=C.y-Math.sqrt(Math.max(0,(RG-TH)**2-r*r));const rr=Math.sqrt((RG-TH)**2-(RG*0.42)**2);const m=r<rr?MY+0.12*(1-(r/rr)**2):-9;return Math.max(b,m)+h;}
  if(r<RG+0.02)return C.y-RG*Math.cos(VB*PI)*-1+h;   // em cima do bordo
  return (r<1.12?PY:r<PR-0.04?PY+0.1*(r-1.12)/(PR-1.16):0)+h;}
function buildShards(){for(const s of shards)s.mesh.geometry.dispose();shardG.clear();shards=[];K.setSeed(4321+cur);const imp=N.clone().multiplyScalar(RG);
  for(const f of fragGrid()){const {g,ctr}=fragGeo(f);const m=new THREE.Mesh(g,[shellM,innerM]);m.castShadow=true;m.receiveShadow=true;shardG.add(m);
    const out=ctr.clone().normalize();const toImp=ctr.clone().sub(imp);const dI=toImp.length();const push=Math.max(0,1.3-dI)*1.5;
    const vel=toImp.normalize().multiplyScalar(push*0.45*(0.6+K.rnd()*0.8)).add(out.multiplyScalar(0.45+K.rnd()*0.6)).add(new THREE.Vector3((K.rnd()-.5)*.3,0.15+K.rnd()*0.5,(K.rnd()-.5)*.3+0.15));
    shards.push({mesh:m,p0:ctr.clone().add(C),vel,rv:new THREE.Vector3(K.rnd()-.5,K.rnd()-.5,K.rnd()-.5).multiplyScalar(1.6+push*1.4)});}}
function sim(p0,v0,t,h,bounce=0.25){let x=p0.x,y=p0.y,z=p0.z,vx=v0.x,vy=v0.y,vz=v0.z;const dt=1/120;let st=0;
  for(let k=0;k<t;k+=dt){vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fy=floorY(x,z,h);if(y<fy){y=fy;vy=Math.abs(vy)*bounce;vx*=0.5;vz*=0.5;st+=dt;}}
  return [x,y,z,st];}
function simShards(t){for(const s of shards){const [x,y,z,st]=sim(s.p0,s.vel,t,0.03);s.mesh.position.set(x,y,z);const k=Math.max(0,t-st*0.8);s.mesh.rotation.set(s.rv.x*k,s.rv.y*k,s.rv.z*k);}}
// ---------- mini marshmallows ----------
const NM=58;const mallowM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.75,sheen:0.5,sheenColor:new THREE.Color(0xffffff),clearcoat:0.1});
const mg=new THREE.CylinderGeometry(0.075,0.075,0.1,24,1);{const p=mg.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q),r=Math.hypot(x,z);if(Math.abs(y)>0.04&&r>0.05){const k=0.9;p.setXYZ(q,x*k,y*0.96,z*k);}}mg.computeVertexNormals();}
const mallows=new THREE.InstancedMesh(mg,mallowM,NM);mallows.castShadow=true;mallows.receiveShadow=true;scene.add(mallows);
const ML=[];for(let i=0;i<NM;i++){let x,y,z;do{x=rnd()*2-1;y=rnd()*2-1;z=rnd()*2-1;}while(x*x+y*y+z*z>1);const fly=i<NM*0.62;
  const a=rnd()*2*PI;ML.push({p0:new THREE.Vector3(x*RG*0.55,MY-C.y+0.2+(y+1)*0.22,z*RG*0.55),fly,v:new THREE.Vector3(Math.cos(a)*(fly?0.6+rnd()*1.0:0.1),fly?1.5+rnd()*1.3:0.5+rnd()*0.5,Math.sin(a)*(fly?0.6+rnd()*1.0:0.1)+(fly?0.5:0)),
    rx:rnd()*6,ry:rnd()*6,rz:rnd()*6,rv:(rnd()-.5)*14,td:rnd()*0.08});}
// ---------- nuvem de cacau ----------
const ND=260;const dustM=new THREE.MeshStandardMaterial({color:0x3a1c0c,roughness:1});const dust=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),dustM,ND);scene.add(dust);
const DL=[];for(let i=0;i<ND;i++){const a=rnd()*2*PI,el=rnd()*1.3;DL.push({d:new THREE.Vector3(Math.cos(a)*Math.cos(el),Math.sin(el)*1.2+0.3,Math.sin(a)*Math.cos(el)),sp:0.8+rnd()*2.8,s:0.005+rnd()*0.012});}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_col=new THREE.Color();
// ---------- nível ----------
let A=attempts[0],cur=-1,YC=0,dentT=null,crackT1=null,crackT2=null,wordT=null,shellT=null;
const _v=new THREE.Vector3();function scr(p){_v.copy(p).project(cam);return [(_v.x+1)/2*W,(1-_v.y)/2*H];}
// folga mínima colher↔esfera com a colher na altura y (descida vertical)
function gapAt(y){spoon.position.set(C.x+SPX,y,C.z+SPZ);spoon.updateMatrixWorld(true);let g=1e9;const v=new THREE.Vector3();
  spoon.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);const r=Math.hypot(v.x-C.x,v.z-C.z);if(r>=RG)continue;g=Math.min(g,v.y-(C.y+Math.sqrt(RG*RG-r*r)));}});return g;}
function crackCanvas(stage){const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;const g=cv.getContext('2d');
  const th=Math.acos(N.y),phi=Math.atan2(N.z,-N.x);const u0=((phi/(2*PI))%1+1)%1;const X0=u0*2048,Y0=th/PI*1024;
  const sx=1/Math.max(0.25,Math.sin(th));let s=stage*31+7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const light=A.met||A.base[0]<'#8'?'rgba(255,225,190,0.55)':'rgba(255,255,255,0.7)';
  // covinha: sombra côncava + reflexo no bordo de baixo
  g.save();g.translate(X0,Y0);g.scale(sx,1);
  {const rg=g.createRadialGradient(-4,-6,0,0,0,40);rg.addColorStop(0,'rgba(10,3,0,0.75)');rg.addColorStop(0.6,'rgba(10,3,0,0.35)');rg.addColorStop(1,'rgba(10,3,0,0)');g.fillStyle=rg;g.beginPath();g.arc(0,0,40,0,2*PI);g.fill();
   g.strokeStyle=light;g.lineWidth=4;g.beginPath();g.arc(0,0,27,0.2,PI-0.2);g.stroke();g.strokeStyle='rgba(0,0,0,0.5)';g.lineWidth=3;g.beginPath();g.arc(0,0,27,PI+0.3,2*PI-0.3);g.stroke();}
  g.restore();if(stage===0)return tex(cv);
  g.lineCap='round';g.lineJoin='round';
  const walk=(x,y,a,len,w,dep)=>{const ps=[[x,y]];let L=0;while(L<len){const st=10+r()*18;a+=(r()-.5)*0.8;x+=Math.cos(a)*st*sx;y+=Math.sin(a)*st;L+=st;ps.push([x,y]);
      if(dep<2&&r()<0.1)walk(x,y,a+(r()<.5?1:-1)*(0.5+r()*0.7),(len-L)*0.55,w*0.7,dep+1);}
    for(const [col,ww,dx] of [['rgba(8,2,0,0.95)',w,0],[light,w*0.35,-w*0.6]]){g.strokeStyle=col;g.lineWidth=ww;g.beginPath();ps.forEach(([px,py],q)=>q?g.lineTo(px+dx,py+dx):g.moveTo(px+dx,py+dx));g.stroke();}};
  const NR=stage===1?12:16,len=stage===1?420:620;
  for(let k=0;k<NR;k++)walk(X0,Y0,k/NR*2*PI+r()*0.3,len*(0.5+r()*0.7),stage===1?5:7,0);
  return tex(cv);}
function wordCanvas(word){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');
  const ky=(1024/(2*WPH))/(512/WTH1);g.save();g.translate(512,280);g.scale(1,1/ky);
  let fs=320;g.font=`400 ${fs}px Anton`;const mw=800;const w0=g.measureText(word).width;if(w0>mw)fs*=mw/w0;g.font=`400 ${fs}px Anton`;g.textAlign='center';g.textBaseline='middle';
  g.lineJoin='round';g.lineWidth=fs*0.11;g.strokeStyle=A.inkE;g.strokeText(word,0,0);g.fillStyle=A.ink;g.fillText(word,0,0);g.restore();
  g.font='700 44px Mono';g.textAlign='center';g.fillStyle=A.ink;g.strokeStyle=A.inkE;g.lineWidth=8;g.strokeText('★ 0 ms ★',512,70);g.fillText('★ 0 ms ★',512,70);
  return tex(cv);}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  if(shellT)shellT.dispose();shellT=tex(shellCanvas(A,1000+i*777));shellM.map=shellT;shellM.metalness=A.met;shellM.roughness=A.rough;shellM.envMapIntensity=A.met?2.2:1.3;shellM.needsUpdate=true;
  innerM.color.set(A.inner);
  ML.forEach((m,q)=>{mallows.setColorAt(q,_col.set(A.ml[q%A.ml.length]));});mallows.instanceColor.needsUpdate=true;
  cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);grp.scale.setScalar(1);grp.position.set(0,0,0);
  // calibrar: com a colher em y=0, need = topo da esfera sob cada vértice − y do vértice; YC = max → a colher fica tangente à casca
  spoon.position.set(C.x+SPX,0,C.z+SPZ);spoon.updateMatrixWorld(true);let best=-1e9,bp=null;const v=new THREE.Vector3();
  spoon.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);const r=Math.hypot(v.x-C.x,v.z-C.z);if(r>=RG)continue;
    const need=C.y+Math.sqrt(RG*RG-r*r)-v.y;if(need>best){best=need;bp=v.clone();}}});
  YC=best;IMP.set(bp.x,bp.y+YC,bp.z);N.copy(IMP).sub(C).normalize();
  const [ix,iy]=scr(IMP);console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(5),gap0:+gapAt(YC).toFixed(5),gapPrev:[60,44,31,22].map(n=>+gapAt(YC+D/n).toFixed(4)),N:[N.x,N.y,N.z].map(x=>+x.toFixed(3)),imp:[Math.round(ix),Math.round(iy)],C:scr(C).map(Math.round)}));
  for(const t of [dentT,crackT1,crackT2,wordT])if(t)t.dispose();dentT=crackCanvas(0);crackT1=crackCanvas(1);crackT2=crackCanvas(2);wordT=wordCanvas(A.word);wordM.map=wordT;wordM.needsUpdate=true;
  buildShards();}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let mode='whole',sy=YC+D,kf=0;
  if(st.phase==='approach'||st.phase==='contact')sy=YC+D*(1-st.u);
  else if(st.phase==='next')sy=YC+D;
  else if(st.phase==='after'){kf=st.k;mode=kf<3?'crack':'broken';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(25-1)*(1-p/0.5);mode=kf<3?'crack':'broken';}else sy=YC+D*K.inout((p-0.5)/0.5);}
  if(mode!=='whole'){if(kf<3)sy=YC+0.004;else sy=YC-0.03-SINK*K.ease(Math.min(1,(kf-3)/7))+0.05*K.inout(Math.min(1,Math.max(0,(kf-12)/14)));}
  spoon.position.set(C.x+SPX,sy,C.z+SPZ);
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;grp.scale.setScalar(sc);
  // escala a partir da base (o ponto de apoio no prato fica no sítio)
  const base=new THREE.Vector3(C.x,PY,C.z);grp.position.copy(base).multiplyScalar(1-sc);
  const broken=mode==='broken';
  ball.visible=!broken;crackShell.visible=mode==='crack';wordShell.visible=st.phase==='contact';
  crackM.map=st.phase==='contact'?dentT:kf<2?crackT1:crackT2;crackM.needsUpdate=true;
  bowl.visible=broken;mound.visible=broken;shardG.visible=broken;mallows.visible=broken;dust.visible=broken;
  const tb=broken?(kf-2)/30:0;
  if(broken){simShards(tb);
    for(let q=0;q<NM;q++){const m=ML[q];const t=Math.max(0,tb-m.td);const p0=_p.copy(m.p0).add(C);const [x,y,z,stt]=sim(p0,m.v,t,0.05,0.3);const k=Math.max(0,t-stt*0.9);
      _e.set(m.rx+m.rv*k,m.ry,m.rz+m.rv*0.6*k);_q.setFromEuler(_e);_s.set(1,1,1);_m.compose(new THREE.Vector3(x,y,z),_q,_s);mallows.setMatrixAt(q,_m);}
    mallows.instanceMatrix.needsUpdate=true;
    for(let q=0;q<ND;q++){const d=DL[q];const dr=1-Math.exp(-tb*3.5);const x=IMP.x*0.6+C.x*0.4+d.d.x*d.sp*dr/3.5,z=IMP.z*0.6+C.z*0.4+d.d.z*d.sp*dr/3.5;let y=IMP.y*0.6+C.y*0.4+d.d.y*d.sp*dr/3.5-0.6*tb*tb;
      const fy=floorY(x,z,0.004);let s=d.s*(1-0.5*Math.min(1,tb/0.8));if(y<fy){y=fy;}
      _p.set(x,y,z);_q.identity();_s.set(s,y<=fy+0.001?s*0.3:s,s);_m.compose(_p,_q,_s);dust.setMatrixAt(q,_m);}
    dust.instanceMatrix.needsUpdate=true;}
  const shk=mode!=='whole'&&kf<8?(8-kf)/8*0.026:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=T*0.25;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,236,210,${0.16*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 8 · THE MELT',tension:true,h2:'BEFORE THE SPOON CRACKS IT 🥄',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
