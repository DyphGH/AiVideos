// Hit0Ms "aprox" #31 (CHALLENGE #83, terça 22/12/2026 15:00, série FORK TEST) — GARFO: um garfo de inox enorme (sem mãos) desce
// na vertical sobre a comida num prato (creme com bordo terracota), em cima de uma bancada de mármore branco com luz do dia de uma
// janela atrás, guardanapo de linho terracota e vasos de ervas desfocados no parapeito. 0ms = o frame em que a ponta dos dentes
// toca a superfície (calibrado por raycast vertical a partir dos vértices dos dentes: folga mínima = 0). Nesse frame a palavra
// secreta aparece impressa na comida (decal projetada por raycast). Depois o garfo espeta e a comida reage; rewind; nível seguinte.
// Níveis: almôndega com molho de tomate (SAUCY, salta molho), palito de mozzarella panado (MELTY, parte ao meio e o queijo estica),
// crepe enrolado com chocolate (FOLD, o chocolate sai pelas pontas), rolo de canela com cobertura (SWEET, IMPOSSIBLE).
// Pergunta: ONE BITE OR TWO?  Motor: copiado do v28/v19 (renderer, decal, partículas, garfo); cena, comida e câmara novas.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'SAUCY',name:'🍝 MEATBALL',kind:'ball',ink:'#6a0f06',inkFill:'#ffffff',dw:0.62,dh:0.26,sink:0.34,sz:0.05},
  {word:'MELTY',name:'🧀 MOZZARELLA STICK',kind:'mozz',ink:'#5a2a00',inkFill:'#ffffff',dw:0.86,dh:0.25,sink:0.24,sz:-0.1},
  {word:'FOLD',name:'🥞 CHOCOLATE CREPE',kind:'crepe',ink:'#3a1606',inkFill:'#ffffff',dw:0.62,dh:0.27,sink:0.28,sz:-0.13},
  {word:'SWEET',name:'🌀 CINNAMON ROLL',kind:'roll',ink:'#5a2a00',inkFill:'#ffffff',dw:0.74,dh:0.24,sink:0.3,sz:-0.36}];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=0.86;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);{const env=new THREE.Scene();env.background=new THREE.Color(0xc9c3bb);const bm=(col,w,h,p,lk)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(...lk);env.add(m);};
  bm(new THREE.Color(6,6,5.6),5,4,[-3,3,-5],[0,0,0]);bm(new THREE.Color(2.2,2.1,2),6,3,[2,5,5],[0,0,0]);bm(new THREE.Color(1.6,1.6,1.6),8,4,[0,7,0],[0,0,0]);bm(new THREE.Color(0.45,0.42,0.4),20,20,[0,-3,0],[0,0,0]);bm(new THREE.Color(1.3,1.25,1.2),8,5,[0,2,8],[0,0,0]);
  scene.environment=pm.fromScene(env,0.03).texture;scene.environmentIntensity=0.55;}
const rnd=(()=>{let s=3131;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return cv;}
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
scene.background=new THREE.Color(0xf3efe8);
// ---------- ruído ----------
const hsh=(x,y,z)=>{const h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h);};
function vn(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);let a=x-xi,b=y-yi,d=z-zi;a=a*a*(3-2*a);b=b*b*(3-2*b);d=d*d*(3-2*d);const L=(p,q,t)=>p+(q-p)*t;
  return L(L(L(hsh(xi,yi,zi),hsh(xi+1,yi,zi),a),L(hsh(xi,yi+1,zi),hsh(xi+1,yi+1,zi),a),b),L(L(hsh(xi,yi,zi+1),hsh(xi+1,yi,zi+1),a),L(hsh(xi,yi+1,zi+1),hsh(xi+1,yi+1,zi+1),a),b),d);}
const fbm=(x,y,z,o=4)=>{let s=0,m=0.5;for(let i=0;i<o;i++){s+=m*(vn(x,y,z)*2-1);x=x*2.03+1.7;y=y*2.03+3.1;z=z*2.03+0.6;m*=0.5;}return s;};
const sst=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const cl=(x)=>Math.max(0,Math.min(1,x));
function prep(g){g.deleteAttribute('uv');g.deleteAttribute('normal');return mergeVertices(g);}
const _c1=new THREE.Color(),_c2=new THREE.Color();
function paintV(g,fn){const P=g.attributes.position;const col=new Float32Array(P.count*3);for(let q=0;q<P.count;q++){const r=fn(P.getX(q),P.getY(q),P.getZ(q));col[q*3]=r.r;col[q*3+1]=r.g;col[q*3+2]=r.b;}g.setAttribute('color',new THREE.BufferAttribute(col,3));}
const mix=(a,b,t)=>_c1.set(a).lerp(_c2.set(b),cl(t)).clone();
// ---------- parede ao fundo (pintada, desfocada): azulejo branco, parapeito com vasos de ervas, janela com luz do dia ----------
const BZ=-2.6,BW=16,BH=9;
{const cw=2048,ch=Math.round(2048*BH/BW),u=cw/BW;const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');
  const Y=(y)=>ch-y*u,X=(x)=>(x+BW/2)*u;
  g.fillStyle='#ece6dd';g.fillRect(0,0,cw,ch);
  // azulejos brancos (metro) até 1.15
  g.fillStyle='#f7f5f1';g.fillRect(0,Y(1.15),cw,1.15*u);g.strokeStyle='#d6d0c7';g.lineWidth=3;
  for(let r=0;r*0.16<1.15;r++){const y=Y(r*0.16);g.beginPath();g.moveTo(0,y);g.lineTo(cw,y);g.stroke();for(let x=(r%2)*0.17;x<BW;x+=0.34){g.beginPath();g.moveTo(x*u,y);g.lineTo(x*u,y-0.16*u);g.stroke();}}
  // janela grande com luz do dia
  const wx0=X(-3.4),wx1=X(2.8),wy0=Y(4.8),wy1=Y(1.3);
  const sky=g.createLinearGradient(0,wy0,0,wy1);sky.addColorStop(0,'#bcdcf2');sky.addColorStop(0.6,'#eef5fa');sky.addColorStop(1,'#ffffff');g.fillStyle=sky;g.fillRect(wx0,wy0,wx1-wx0,wy1-wy0);
  for(let i=0;i<70;i++){const x=wx0+rnd()*(wx1-wx0),y=wy1-rnd()*170,r=40+rnd()*90;g.fillStyle=`rgba(${100+rnd()*40|0},${145+rnd()*40|0},${90+rnd()*30|0},0.4)`;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();}
  const sun=g.createRadialGradient(X(-1.4),Y(3.6),10,X(-1.4),Y(3.6),700);sun.addColorStop(0,'rgba(255,255,250,0.95)');sun.addColorStop(1,'rgba(255,255,250,0)');g.fillStyle=sun;g.fillRect(wx0,wy0,wx1-wx0,wy1-wy0);
  g.fillStyle='#fbfaf7';const fw=0.14*u;g.fillRect(wx0-fw,wy0-fw,wx1-wx0+2*fw,fw);g.fillRect(wx0-fw,wy0,fw,wy1-wy0);g.fillRect(wx1,wy0,fw,wy1-wy0);
  g.fillRect((wx0+wx1)/2-fw*0.4,wy0,fw*0.8,wy1-wy0);g.fillRect(wx0,(wy0+wy1)/2-fw*0.35,wx1-wx0,fw*0.7);
  g.fillStyle='#f2efe9';g.fillRect(wx0-0.3*u,Y(1.3),wx1-wx0+0.6*u,0.16*u);g.fillStyle='rgba(0,0,0,0.12)';g.fillRect(wx0-0.3*u,Y(1.14),wx1-wx0+0.6*u,8);
  // luz da janela no azulejo
  const lg=g.createRadialGradient(X(-0.5),Y(0.5),10,X(-0.5),Y(0.5),900);lg.addColorStop(0,'rgba(255,252,240,0.55)');lg.addColorStop(1,'rgba(255,252,240,0)');g.fillStyle=lg;g.fillRect(0,0,cw,ch);
  // vasos de terracota com ervas, pousados na bancada encostados à parede
  const herbs=[['#3f8a2a','#6cbc40'],['#2f5a2a','#4f8240'],['#4c9a30','#8ccc52'],['#356f28','#5ea83c'],['#3a7d26','#74b848']];
  [[-1.25,0.44,0.36],[-0.55,0.36,0.3],[0.55,0.4,0.34],[1.3,0.46,0.38],[-2.2,0.5,0.4],[2.3,0.5,0.4]].forEach(([px,pw,ph],k)=>{const x=X(px),y=Y(0);
    const hc=herbs[k%5];const hh=0.42+0.18*(k%3);for(let i=0;i<420;i++){const a=-PI*rnd(),d=Math.sqrt(rnd());const lx=x+Math.cos(a)*d*pw*0.85*u,ly=y-ph*u-0.03*u+Math.sin(a)*d*hh*u;g.fillStyle=rnd()<0.5?hc[0]:hc[1];g.globalAlpha=0.9;g.beginPath();g.ellipse(lx,ly,7+rnd()*13,4+rnd()*8,rnd()*3,0,2*PI);g.fill();}g.globalAlpha=1;
    const pg=g.createLinearGradient(x-pw*u/2,0,x+pw*u/2,0);pg.addColorStop(0,'#a9482a');pg.addColorStop(0.4,'#d86c40');pg.addColorStop(1,'#8a3a20');g.fillStyle=pg;
    g.beginPath();g.moveTo(x-pw*u/2,y-ph*u);g.lineTo(x+pw*u/2,y-ph*u);g.lineTo(x+pw*u*0.38,y);g.lineTo(x-pw*u*0.38,y);g.fill();g.fillStyle='#c8603a';g.fillRect(x-pw*u/2-6,y-ph*u-4,pw*u+12,0.1*u);
    g.fillStyle='rgba(60,30,10,0.25)';g.beginPath();g.ellipse(x,y,pw*u*0.5,10,0,0,2*PI);g.fill();});
  const cv2=document.createElement('canvas');cv2.width=cw;cv2.height=ch;const g2=cv2.getContext('2d');g2.filter='blur(7px)';g2.drawImage(cv,0,0);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(cv2),fog:false,color:0xe8e4de}));back.position.set(0,BH/2,BZ);scene.add(back);}
// ---------- bancada de mármore branco ----------
const marble=tex(canvas(2048,2048,(g,w,h)=>{g.fillStyle='#f5f3ef';g.fillRect(0,0,w,h);
  for(let i=0;i<50;i++){const x=rnd()*w,y=rnd()*h,r=100+rnd()*400;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(200,196,190,0.12)');rg.addColorStop(1,'rgba(200,196,190,0)');g.fillStyle=rg;g.fillRect(0,0,w,h);}
  const vein=(blur,n,aMin,aMax,lw)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');x.lineCap='round';x.lineJoin='round';
    for(let v=0;v<n;v++){let px=rnd()*w,py=rnd()*h,a=0.5+(rnd()-0.5)*0.9;x.strokeStyle=`rgba(${110+rnd()*30|0},${108+rnd()*30|0},${106+rnd()*25|0},${aMin+rnd()*(aMax-aMin)})`;x.lineWidth=lw*(0.4+rnd());x.beginPath();x.moveTo(px,py);
      for(let k=0;k<160;k++){a+=(rnd()-0.5)*0.45;px+=Math.cos(a)*14;py+=Math.sin(a)*14;x.lineTo(px,py);if(rnd()<0.03){x.stroke();x.beginPath();x.moveTo(px,py);x.lineWidth=lw*(0.2+rnd()*0.8);}}x.stroke();}
    g.save();g.filter=`blur(${blur}px)`;g.drawImage(cv,0,0);g.restore();};
  vein(10,14,0.25,0.45,16);vein(2,22,0.4,0.75,4);vein(0,30,0.3,0.6,1.5);}));
const counter=new THREE.Mesh(new THREE.PlaneGeometry(14,7.2),new THREE.MeshPhysicalMaterial({map:marble,roughness:0.2,clearcoat:0.8,clearcoatRoughness:0.08,envMapIntensity:0.6}));
counter.rotation.x=-PI/2;counter.position.z=1.0;counter.receiveShadow=true;scene.add(counter);
// ---------- câmara e luzes (luz do dia da janela atrás + enchimento suave à frente) ----------
const CAMP=new THREE.Vector3(0,6.0,7.5),LOOK=new THREE.Vector3(0,0.6,0);const cam=new THREE.PerspectiveCamera(20.5,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
scene.add(new THREE.HemisphereLight(0xffffff,0xc8bcae,0.45));
const key=new THREE.DirectionalLight(0xfff6e8,3.6);key.position.set(-3,6.5,-5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:0.5,far:20});key.shadow.radius=5;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const fill=new THREE.DirectionalLight(0xfff0e4,0.9);fill.position.set(2.5,3,8);scene.add(fill);
const glint=new THREE.PointLight(0xffffff,18,12,2);glint.position.set(-1.5,2.8,3.2);scene.add(glint);
// ---------- guardanapo de linho terracota ----------
{const lt=tex(canvas(512,512,(g)=>{g.fillStyle='#c2603c';g.fillRect(0,0,512,512);for(let i=0;i<512;i+=3){g.fillStyle=`rgba(${i%6?255:80},${i%6?200:40},${i%6?170:20},0.07)`;g.fillRect(i,0,1.5,512);g.fillRect(0,i,512,1.5);}
    for(let i=0;i<5000;i++){g.fillStyle=rnd()<0.5?'rgba(120,40,20,0.12)':'rgba(240,160,120,0.12)';g.fillRect(rnd()*512,rnd()*512,2,1);}
    g.strokeStyle='rgba(110,40,20,0.5)';g.lineWidth=3;g.setLineDash([8,6]);g.strokeRect(26,26,460,460);}));
  const ng=new THREE.PlaneGeometry(2.4,1.7,80,60);const P=ng.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q);P.setZ(q,0.025*Math.sin(x*5+y*2)+0.015*Math.sin(y*9-x*3)+0.01);}ng.computeVertexNormals();
  const nap=mesh(ng,new THREE.MeshPhysicalMaterial({map:lt,roughness:0.95,sheen:0.6,sheenColor:0xffc0a0,sheenRoughness:0.6}),false);nap.rotation.set(-PI/2,0,0.32);nap.position.set(-1.45,0.004,0.55);scene.add(nap);}
// ---------- prato (creme com bordo terracota) ----------
const PR=1.45,PY=0.07,PF=1.0;
const plateY=r=>r<PF-0.08?PY:r<PR-0.08?PY+(0.15-PY)*(r-(PF-0.08))/(PR-0.08-(PF-0.08)):0.15;
{const pr=[[0.001,0],[0.78,0],[0.82,0.02],[0.86,0],[PR-0.05,0.09],[PR,0.14],[PR-0.03,0.17],[PR-0.09,0.155],[PR-0.17,0.14],[PR-0.2,0.134],[PR-0.25,0.124],[PF+0.1,PY+0.02],[PF,PY+0.005],[PF-0.08,PY],[0.5,PY],[0.001,PY]].map(([a,b])=>new THREE.Vector2(a,b));
  let g=new THREE.LatheGeometry(pr,200);g=prep(g);g.computeVertexNormals();
  paintV(g,(x,y,z)=>{const r=Math.hypot(x,z);const sp=vn(x*60,y*60,z*60)>0.86?0.25:0;const inC=mix('#f6f0e6','#e2d8ca',0.15*vn(x*5,1,z*5)+sp*0.5),rim=mix('#c9653d','#a84c2c',vn(x*8,0,z*8)*0.7);return y<0.03?rim:mix(inC,rim,sst(PR-0.24,PR-0.2,r));});
  const plate=mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.18,clearcoat:1,clearcoatRoughness:0.06}));scene.add(plate);}
// algumas folhas de manjericão na bancada
function leafGeo(L,Wd){const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(Wd,L*0.2,Wd*0.9,L*0.75,0,L);s.bezierCurveTo(-Wd*0.9,L*0.75,-Wd,L*0.2,0,0);const g=new THREE.ShapeGeometry(s,16);
  const P=g.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q);P.setZ(q,-0.9*x*x/L+0.08*Math.sin(y/L*PI)*L);}g.computeVertexNormals();return g;}
const leafM=new THREE.MeshPhysicalMaterial({color:0x2f7d22,roughness:0.35,clearcoat:0.5,side:THREE.DoubleSide});
[[1.9,0.02,-0.6,0.4],[2.15,0.02,-0.35,2.2],[1.75,0.02,0.1,4.1]].forEach(([x,y,z,r])=>{const l=mesh(leafGeo(0.36,0.17),leafM);l.rotation.set(-PI/2,0,r);l.position.set(x,y+0.02,z);scene.add(l);});
// ---------- garfo de inox (modelo do v13/v19, maior e quase vertical) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe9ecf0,metalness:1,roughness:0.12,roughnessMap:brushed,envMapIntensity:5.5,clearcoat:0.4,clearcoatRoughness:0.05});
const fork=new THREE.Group();scene.add(fork);const FS=1.65;
const FD=new THREE.Vector3(0.07,0.96,-0.27).normalize();   // direção ponta → cabo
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
  g.deleteAttribute('uv');g.deleteAttribute('normal');const gm=mergeVertices(g,1e-4);gm.computeVertexNormals();const m=new THREE.Mesh(gm,steel);m.castShadow=true;m.scale.setScalar(FS);fork.add(m);
  const sz=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),FD).normalize();const ny=new THREE.Vector3().crossVectors(sz,FD);
  fork.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(FD,ny,sz));}
const ray=new THREE.Raycaster();const DOWN=new THREE.Vector3(0,-1,0);
// ---------- comida (cada uma num grupo com a base em y=PY, centrada em x=z=0) ----------
const OBJ={};const U={};
const sauceM=new THREE.MeshPhysicalMaterial({color:0x8f1705,roughness:0.14,clearcoat:1,clearcoatRoughness:0.05,envMapIntensity:1.2});
const chocoM=new THREE.MeshPhysicalMaterial({color:0x3a190a,roughness:0.16,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.3});
const cheeseM=new THREE.MeshPhysicalMaterial({color:0xffdf96,roughness:0.28,clearcoat:0.6,clearcoatRoughness:0.2,sheen:0.6,sheenColor:0xfff4d8,emissive:0x4a3006,side:THREE.DoubleSide});
const icingM=new THREE.MeshPhysicalMaterial({color:0xfbf6ec,roughness:0.24,clearcoat:0.7,clearcoatRoughness:0.12,sheen:0.4,emissive:0x15120c});
{// L1 almôndega com molho de tomate (num lago de molho), manjericão em cima
  const o=new THREE.Group();const MB=0.46;const inner=new THREE.Group();inner.position.y=MB*0.92;o.add(inner);
  let g=prep(new THREE.IcosahedronGeometry(MB,44));const P=g.attributes.position;const v=new THREE.Vector3();const DL=new Float32Array(P.count);
  for(let q=0;q<P.count;q++){v.fromBufferAttribute(P,q).normalize();const dl=0.035*fbm(v.x*2.2+3,v.y*2.2,v.z*2.2,3);DL[q]=dl;const d=dl+0.012*fbm(v.x*9,v.y*9+5,v.z*9,2)+0.007*(vn(v.x*34,v.y*34,v.z*34)-0.5);
    v.multiplyScalar(MB+d);if(v.y<-MB*0.92)v.y=-MB*0.92-0.004*(1+v.y/MB);P.setXYZ(q,v.x,v.y,v.z);}
  g.computeVertexNormals();
  paintV(g,(x,y,z)=>{const n=vn(x*14,y*14,z*14),k=vn(x*40+7,y*40,z*40);let col=mix('#74401f','#3e1d0c',n*1.1);if(k>0.82)col=mix(col,'#a8683a',0.7);if(vn(x*55,y*55+9,z*55)>0.9)col=mix(col,'#3d6a26',0.8);if(y>0.1)col=mix(col,'#7a2410',0.4);return col;});
  const ball=mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.6,clearcoat:0.35,clearcoatRoughness:0.3}));inner.add(ball);
  // molho por cima com escorridos (mesma malha, só os triângulos tapados)
  const sg=g.clone();const SP=sg.attributes.position;const M=new Float32Array(SP.count);
  for(let q=0;q<SP.count;q++){v.fromBufferAttribute(SP,q);const n=v.clone().normalize();const ph=Math.atan2(n.z,n.x);const drip=0.42*Math.pow(Math.max(0,Math.sin(5*ph+1)),6)+0.3*Math.pow(Math.max(0,Math.sin(3*ph-2)),8)+0.05*fbm(ph*3,0,1,2);
    const m=sst(-0.08,0.1,n.y-(0.42-drip));M[q]=m;n.multiplyScalar(MB+DL[q]+0.011+0.024*m);if(n.y<-MB*0.92)n.y=-MB*0.92;SP.setXYZ(q,n.x,n.y,n.z);}
  const id=sg.index.array,ni=[];for(let t=0;t<id.length;t+=3)if(M[id[t]]>0.02&&M[id[t+1]]>0.02&&M[id[t+2]]>0.02)ni.push(id[t],id[t+1],id[t+2]);sg.setIndex(ni);sg.deleteAttribute('color');sg.computeVertexNormals();
  const sauce=mesh(sg,sauceM);inner.add(sauce);
  // lago de molho no prato
  {const s=new THREE.Shape();const N=90;for(let i=0;i<=N;i++){const a=i/N*2*PI;const r=0.78+0.06*Math.sin(a*5+1)+0.04*Math.sin(a*11)+0.03*Math.sin(a*3+2);i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
    const pg=new THREE.ExtrudeGeometry(s,{depth:0.004,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.045,bevelSegments:8,curveSegments:2});pg.rotateX(-PI/2);const pg2=prep(pg);pg2.computeVertexNormals();
    const pool=mesh(pg2,sauceM,false);pool.position.y=0.02;pool.userData.noHit=true;o.add(pool);
    const bits=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshPhysicalMaterial({color:0xc0301a,roughness:0.2,clearcoat:1}),34);const m4=new THREE.Matrix4();
    for(let i=0;i<34;i++){const a=rnd()*2*PI,r=0.52+rnd()*0.26,s2=0.018+rnd()*0.025;m4.compose(new THREE.Vector3(Math.cos(a)*r,0.03,Math.sin(a)*r),new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd()*3,rnd()*3,0)),new THREE.Vector3(s2*1.4,s2*0.6,s2));bits.setMatrixAt(i,m4);}
    bits.userData.noHit=true;bits.castShadow=true;o.add(bits);}
  o.userData.inner=inner;OBJ.ball=o;U.ball={MB};}
{// L2 palito de mozzarella panado (duas metades encostadas; ao espetar abrem e o queijo estica)
  const o=new THREE.Group();const RR=0.2,LC=1.0;const inner=new THREE.Group();inner.position.y=RR*0.93;inner.rotation.y=0.5;o.add(inner);
  const crust=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.62,clearcoat:0.25,clearcoatRoughness:0.35});
  const halves=[];
  for(const sgn of [-1,1]){const pr=[];const E=LC/2+RR;
    const side=[];for(let i=0;i<=26;i++){const a=-PI/2+PI/2*i/26;side.push([RR*Math.cos(a),-LC/2+RR*Math.sin(a)]);}for(let i=1;i<=70;i++)side.push([RR,-LC/2+(LC/2-0.01)*i/70]);
    side.push([RR-0.008,-0.002]);const face=[];for(let i=1;i<=14;i++)face.push([(RR-0.008)*(1-i/14)+0.0005,0]);
    let L=[...side,...face];if(sgn>0)L=L.map(([r,y])=>[r,-y]).reverse();
    let g=prep(new THREE.LatheGeometry(L.map(([r,y])=>new THREE.Vector2(Math.max(0.0005,r),y)),200));g.rotateZ(-PI/2);g.computeVertexNormals();
    const P=g.attributes.position,N=g.attributes.normal;
    for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);if(Math.abs(x)<0.003)continue;const k=sst(0.002,0.006,Math.abs(x));
      const d=k*(0.011*fbm(x*14,y*14,z*14,3)+0.007*(vn(x*42,y*42,z*42)-0.5)+0.005*(vn(x*95+3,y*95,z*95)-0.5));P.setXYZ(q,x+N.getX(q)*d,y+N.getY(q)*d,z+N.getZ(q)*d);
      if(y<-RR*0.93)P.setY(q,-RR*0.93);}
    g.computeVertexNormals();
    paintV(g,(x,y,z)=>{const r=Math.hypot(y,z);if(Math.abs(x)<0.004&&r<RR-0.035)return mix('#fff2d2','#f3dfae',vn(y*20,z*20,0));
      let col=mix('#dc9a3e','#a5581c',sst(-0.1,0.5,fbm(x*6,y*6,z*6,3))+0.25*(1-cl((y+0.05)/0.25)));const k=vn(x*48,y*48,z*48);if(k>0.75)col=mix(col,'#f2c873',0.8);if(k<0.18)col=mix(col,'#8a4512',0.6);return col;});
    const m=mesh(g,crust);inner.add(m);halves.push(m);}
  // queijo: ponte central (ampulheta) + fios
  function tube(nS,nR,mat){const pos=new Float32Array((nS+1)*(nR+1)*3);const idx=[];for(let i=0;i<nS;i++)for(let j=0;j<nR;j++){const a=i*(nR+1)+j,b=a+nR+1;idx.push(a,b,a+1,a+1,b,b+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(idx);const m=mesh(g,mat);m.frustumCulled=false;
    m.upd=(C,Rf)=>{for(let i=0;i<=nS;i++){const s=i/nS;const cc=C(s),r=Rf(s);for(let j=0;j<=nR;j++){const a=j/nR*2*PI;const k=(i*(nR+1)+j)*3;pos[k]=cc[0];pos[k+1]=cc[1]+r*Math.cos(a);pos[k+2]=cc[2]+r*Math.sin(a);}}
      g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();};return m;}
  const bridge=tube(40,28,cheeseM);bridge.userData.noHit=true;inner.add(bridge);
  const strands=[];for(let i=0;i<7;i++){const t=tube(30,10,cheeseM);t.userData.noHit=true;const a=i/7*2*PI+0.4;t.userData.o=[Math.cos(a)*0.11*(0.6+0.4*(i%2)),Math.sin(a)*0.13*(0.6+0.4*((i+1)%2))];t.userData.r=0.018+0.01*((i*5)%3)/2;inner.add(t);strands.push(t);}
  o.userData.inner=inner;OBJ.mozz=o;U.mozz={RR,LC,halves,bridge,strands};}
{// L3 crepe enrolado (espiral de massa + espiral de chocolate), fio de chocolate e açúcar em pó por cima
  const o=new THREE.Group();const CR=0.3,CL=1.5;const inner=new THREE.Group();inner.position.y=CR*0.9;inner.rotation.y=-0.42;o.add(inner);
  function spiral(r0,r1,turns,th,a0,N){const out=[],inn=[];for(let i=0;i<=N;i++){const t=i/N;const a=a0+t*turns*2*PI;const r=r0+(r1-r0)*t;let w=th;if(t>0.94)w*=Math.max(0.12,(1-t)/0.06);if(t<0.02)w*=0.5+t/0.04;
      out.push(new THREE.Vector2(Math.cos(a)*(r+w/2),Math.sin(a)*(r+w/2)));inn.push(new THREE.Vector2(Math.cos(a)*Math.max(0.003,r-w/2),Math.sin(a)*Math.max(0.003,r-w/2)));}
    return new THREE.Shape([...out,...inn.reverse()]);}
  const r0=0.05,r1=CR-0.016,TU=3,pitch=(r1-r0)/TU,A0=-PI/2+0.9;   // a ponta de fora da massa fica atrás/em baixo
  const cg=new THREE.ExtrudeGeometry(spiral(r0,r1,TU,0.032,A0,540),{depth:CL,steps:40,bevelEnabled:false});cg.translate(0,0,-CL/2);cg.rotateY(PI/2);
  {// UV própria: u ao longo do crepe, v = ângulo desenrolado da espiral (textura contínua)
    const P=cg.attributes.position;const uv=new Float32Array(P.count*2);for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);const r=Math.hypot(y,z);const ph=((Math.atan2(y,-z)-A0)%(2*PI)+2*PI)%(2*PI);
      let best=0,bd=1e9;for(let k=0;k<=TU;k++){const th=ph+2*PI*k;const rr=r0+(r1-r0)*th/(TU*2*PI);if(Math.abs(rr-r)<bd){bd=Math.abs(rr-r);best=th;}}uv[q*2]=(x+CL/2)/CL;uv[q*2+1]=best/(TU*2*PI);}
    cg.setAttribute('uv',new THREE.BufferAttribute(uv,2));}
  const crT=tex(canvas(1024,2048,(g,w,h)=>{g.fillStyle='#ecc27c';g.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){const x=rnd()*w,y=rnd()*h,r=8+rnd()*40;const rg=g.createRadialGradient(x,y,r*0.3,x,y,r);rg.addColorStop(0,'rgba(200,130,60,0.18)');rg.addColorStop(0.65,'rgba(190,115,45,0.32)');rg.addColorStop(1,'rgba(190,115,45,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();}
    for(let i=0;i<260;i++){const x=rnd()*w,y=rnd()*h,r=4+rnd()*14;g.fillStyle=`rgba(${140+rnd()*30|0},${70+rnd()*20|0},${25},${0.35+rnd()*0.3})`;g.beginPath();g.ellipse(x,y,r,r*(0.5+rnd()*0.5),rnd()*3,0,2*PI);g.fill();}
    for(let i=0;i<4000;i++){g.fillStyle=rnd()<0.5?'rgba(255,235,190,0.25)':'rgba(170,100,40,0.18)';g.fillRect(rnd()*w,rnd()*h,2,2);}}));
  const crepe=mesh(cg,new THREE.MeshPhysicalMaterial({map:crT,roughness:0.55,sheen:0.4,sheenColor:0xffe8c0}));
  {// ondula ligeiramente a superfície (massa fina)
    const P=cg.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);const r=Math.hypot(y,z);if(r<r1-0.03)continue;const k=1+0.012*fbm(x*5,y*5,z*5,2)/r;P.setXYZ(q,x,y*k,z*k);if(P.getY(q)<-CR*0.9)P.setY(q,-CR*0.9);}
    cg.computeVertexNormals();}
  inner.add(crepe);
  const chg=new THREE.ExtrudeGeometry(spiral(r0+pitch/2,r1-pitch/2,TU-0.5,0.04,A0+PI,500),{depth:CL-0.05,steps:4,bevelEnabled:false});chg.translate(0,0,-(CL-0.05)/2);chg.rotateY(PI/2);const ch=mesh(chg,chocoM);ch.userData.noHit=true;inner.add(ch);
  const core=mesh(new THREE.CylinderGeometry(r0,r0,CL-0.05,24),chocoM);core.rotation.z=PI/2;core.userData.noHit=true;inner.add(core);
  // fio de chocolate em zigue-zague por cima (assente na massa: raycast)
  {const tmp=new THREE.Mesh(cg);tmp.updateMatrixWorld(true);const pts=[];for(let k=0;k<=40;k++){const x=-0.66+1.32*k/40;const zz=0.19*Math.sin(k*1.5);ray.set(new THREE.Vector3(x,2,zz),DOWN);const h=ray.intersectObject(tmp,false)[0];const yy=(h?h.point.y:CR)+0.01;pts.push(new THREE.Vector3(x,yy,zz));}
    const dg=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,0.016,10);const dr=mesh(dg,chocoM);inner.add(dr);U.drizzle=dr;}
  // açúcar em pó
  {const N=520;const sg=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.8}),N);const m4=new THREE.Matrix4();
    for(let i=0;i<N;i++){const x=-0.72+1.44*rnd(),a=PI/2+(rnd()-0.5)*1.5*(rnd()<0.6?0.6:1),s=0.005+rnd()*0.007;m4.compose(new THREE.Vector3(x,Math.sin(a)*(CR+0.004),Math.cos(a)*(CR+0.004)),new THREE.Quaternion(),new THREE.Vector3(s,s*0.6,s));sg.setMatrixAt(i,m4);}
    sg.userData.noHit=true;inner.add(sg);}
  // morangos? não — só um pouco de chocolate no prato
  const blobs=[];for(const sgn of [-1,1]){const b=mesh(new THREE.SphereGeometry(1,32,20),chocoM);b.userData.noHit=true;b.visible=false;inner.add(b);blobs.push({b,sgn});}
  o.userData.inner=inner;OBJ.crepe=o;U.crepe={CR,CL,blobs};}
{// L4 rolo de canela (espiral de massa com bisel + canela no sulco) com cobertura branca e escorridos
  const o=new THREE.Group();const RC=0.56,HH=0.46,BT=0.05;const inner=new THREE.Group();inner.position.z=-0.3;o.add(inner);
  function spiral(r0,r1,turns,th,a0,N){const out=[],inn=[];for(let i=0;i<=N;i++){const t=i/N;const a=a0+t*turns*2*PI;const r=r0+(r1-r0)*t;let w=th;if(t>0.9)w*=Math.max(0.15,(1-t)/0.1);
      out.push(new THREE.Vector2(Math.cos(a)*(r+w/2),Math.sin(a)*(r+w/2)));inn.push(new THREE.Vector2(Math.cos(a)*Math.max(0.004,r-w/2),Math.sin(a)*Math.max(0.004,r-w/2)));}
    return new THREE.Shape([...out,...inn.reverse()]);}
  const r0=0.07,r1=RC-0.07,TU=3,pitch=(r1-r0)/TU,A0=PI*0.5;   // ponta exterior atrás
  const dome=(x,y,z)=>{const rr=Math.hypot(x,z)/RC;return y*(1-0.24*rr*rr)*(1+0.03*fbm(x*4,1,z*4,2));};
  let dg=new THREE.ExtrudeGeometry(spiral(r0,r1,TU,0.088,A0,520),{depth:HH,steps:6,bevelEnabled:true,bevelThickness:BT,bevelSize:0.022,bevelSegments:5,curveSegments:1});
  dg.rotateX(-PI/2);dg.translate(0,BT,0);dg=prep(dg);
  {const P=dg.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);P.setY(q,dome(x,y,z));}dg.computeVertexNormals();}
  paintV(dg,(x,y,z)=>{const t=cl(y/((HH+2*BT)*(1-0.24*(Math.hypot(x,z)/RC)**2)));let col=mix('#d8984e','#7e3c12',sst(0.55,1,t)+0.3*fbm(x*6,y*6,z*6,3));if(vn(x*40,y*40,z*40)>0.8)col=mix(col,'#e8b874',0.4);return col;});
  const dough=mesh(dg,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.5,clearcoat:0.35,clearcoatRoughness:0.3,sheen:0.3}));inner.add(dough);
  let cn=new THREE.ExtrudeGeometry(spiral(r0+pitch/2,r1-pitch/2,TU-0.4,0.06,A0+PI,480),{depth:HH+BT*0.9,steps:2,bevelEnabled:false});cn.rotateX(-PI/2);
  {const P=cn.attributes.position;for(let q=0;q<P.count;q++){P.setY(q,dome(P.getX(q),P.getY(q),P.getZ(q)));}cn.computeVertexNormals();}
  const cin=mesh(cn,new THREE.MeshPhysicalMaterial({color:0x4a1e08,roughness:0.3,clearcoat:0.7}));cin.userData.noHit=true;inner.add(cin);
  const topY=(rr)=>(HH+2*BT)*(1-0.24*(rr/RC)**2);
  const tmpD=new THREE.Mesh(dg);tmpD.updateMatrixWorld(true);const surf=(x,z)=>{ray.set(new THREE.Vector3(x,2,z),DOWN);const h=ray.intersectObject(tmpD,false)[0];return h?h.point.y:topY(Math.hypot(x,z));};
  const rOut=(a)=>{let best=0;for(let k=0;k<TU+1;k++){const t=(((-a-A0)%(2*PI)+4*PI)%(2*PI)+2*PI*k)/(TU*2*PI);if(t<=0.88)best=Math.max(best,r0+(r1-r0)*t+0.044+0.022);}return best;};
  // cobertura: poça no centro + fio em zigue-zague
  {let g=new THREE.RingGeometry(0.0001,1,120,16);const P=g.attributes.position;
    for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q);const rn=Math.hypot(x,y),a=Math.atan2(y,x);const Rb=0.27+0.05*Math.sin(3*a+0.4)+0.02*Math.sin(7*a);
      const rr=rn*Rb;const th=0.035*Math.pow(Math.max(0,1-Math.pow(Math.min(1,rn),3)),0.6)+0.004;P.setXYZ(q,Math.cos(a)*rr,Math.sin(a)*rr,topY(rr)+th+0.004);}
    g.rotateX(-PI/2);g=prep(g);g.computeVertexNormals();const ic=mesh(g,icingM);inner.add(ic);}
  {const pts=[];for(let k=0;k<=44;k++){const s=k/44;let x=-0.4+0.8*s;let zz=0.4*Math.sin(s*PI*5.5)*Math.sqrt(Math.max(0,1-(x/0.45)**2));{const a=Math.atan2(zz,x),rm=rOut(a)-0.08,rr=Math.hypot(x,zz);if(rr>rm){x*=rm/rr;zz*=rm/rr;}}pts.push(new THREE.Vector3(x,surf(x,zz)+0.016,zz));}
    const ig=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),360,0.024,10);const iz=mesh(ig,icingM);inner.add(iz);}
  // escorridos (não à frente, onde fica a palavra)
  for(const a of [0.25,0.75,2.45,2.95,3.9,5.3]){const len=0.06+0.1*vn(a*3,0,0);const dgm=new THREE.CapsuleGeometry(0.026,len,6,14);const d=mesh(dgm,icingM);d.userData.noHit=true;
    const rr=rOut(a)-0.006;d.position.set(Math.cos(a)*rr,topY(rr)-len/2+0.02,Math.sin(a)*rr);d.scale.set(0.7,1,1);d.rotation.y=-a;inner.add(d);}
  o.userData.inner=inner;OBJ.roll=o;U.roll={RC,HH,BT,topY};}
for(const k in OBJ){OBJ[k].visible=false;OBJ[k].position.y=PY;scene.add(OBJ[k]);}
// ---------- partículas (do v28, chão = prato/bancada) ----------
function floorY(x,z){const r=Math.hypot(x,z);if(r<PF)return PY;if(r<PR)return plateY(r);return 0.002;}
class Parts{constructor(N,geo,mat,seed=5){this.N=N;this.m=new THREE.InstancedMesh(geo,mat,N);this.m.castShadow=true;this.m.visible=false;this.m.frustumCulled=false;scene.add(this.m);let s=seed*7919;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
    this.L=[];for(let i=0;i<N;i++)this.L.push({a:r()*PI*2,sp:r(),up:r(),s:r(),ci:Math.floor(r()*6),td:r()*0.04,spin:2+r()*12,ph:r()});
    this._m=new THREE.Matrix4();this._q=new THREE.Quaternion();this._e=new THREE.Euler();this._p=new THREE.Vector3();this._s=new THREE.Vector3();}
  colors(cols){const cc=new THREE.Color();for(let i=0;i<this.N;i++){cc.set(cols[this.L[i].ci%cols.length]);this.m.setColorAt(i,cc);}this.m.instanceColor.needsUpdate=true;}
  update(o){const n=Math.min(this.N,o.n??this.N);this.m.visible=o.t>0;if(o.t<=0)return;
    for(let i=0;i<this.N;i++){const d=this.L[i];const tt=Math.max(0,o.t-d.td);if(i>=n||tt<=0){this._m.makeScale(1e-4,1e-4,1e-4);this.m.setMatrixAt(i,this._m);continue;}
      const sp=o.speed[0]+(o.speed[1]-o.speed[0])*d.sp,vu=o.up[0]+(o.up[1]-o.up[0])*d.up,s=o.size[0]+(o.size[1]-o.size[0])*d.s*d.s;
      let x=o.origin[0]+(o.spread?Math.cos(d.a)*o.spread:0),y=o.origin[1],z=o.origin[2]+(o.spread?Math.sin(d.a)*o.spread*0.6:0),vx=Math.cos(d.a)*sp,vy=vu,vz=Math.sin(d.a)*sp*(o.zk??1)+(o.zb??0);const dt=1/120;let landed=false;
      for(let k=0;k<tt;k+=dt){vy-=(o.g??9.8)*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fl=floorY(x,z)+s*(o.flat?0.2:0.5);if(y<fl&&vy<0){y=fl;vy=-vy*(o.bounce??0.2);vx*=0.5;vz*=0.5;landed=true;}}
      const sc=o.shrink?Math.max(0,1-tt*o.shrink):1;
      this._e.set(landed&&o.flat?0:d.spin*tt,d.spin*tt*0.7,landed&&o.flat?0:d.ph*6);this._q.setFromEuler(this._e);const fx=o.flat&&landed?[1.3,0.3,1.1]:[1,1,1];this._s.set(s*fx[0]*sc,s*fx[1]*sc,s*fx[2]*sc);this._m.compose(this._p.set(x,y,z),this._q,this._s);this.m.setMatrixAt(i,this._m);}
    this.m.instanceMatrix.needsUpdate=true;}}
const sauceP=new Parts(70,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.1,clearcoat:1}),3);
const crumbP=new Parts(70,new THREE.TetrahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.75}),7);
const chocoP=new Parts(44,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.12,clearcoat:1}),9);
const sugarP=new Parts(90,new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.8}),11);
const icingP=new Parts(46,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.22,clearcoat:0.8}),13);
const cheeseP=new Parts(30,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.3,clearcoat:0.5}),17);
sauceP.colors(['#b81e0c','#d0361a','#8f1406','#c42a12']);crumbP.colors(['#d99a3a','#b8741e','#f0c060','#c98a46','#a8642a']);chocoP.colors(['#3a190a','#4e2412','#2e1206']);
sugarP.colors(['#ffffff','#f6f2ea']);icingP.colors(['#fbf6ec','#ffffff','#f3ece0']);cheeseP.colors(['#fff1cf','#fbe6b0']);
const ALLP=[sauceP,crumbP,chocoP,sugarP,icingP,cheeseP];
// salpicos no prato
function blob(col,seed,{n=30,spread=140,drops=true}={}){let s=seed;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};return tex(canvas(512,512,(g)=>{
  g.fillStyle=col;for(let i=0;i<n;i++){const a=r()*PI*2,d=r()*spread,rr=10+r()*40*(1-d/(spread+50));g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,rr,0,2*PI);g.fill();}
  if(drops)for(let i=0;i<50;i++){const a=r()*PI*2,d=spread*0.6+r()*(256-spread*0.6-12);g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,3+r()*8,0,2*PI);g.fill();}}));}
const SPL0={ball:blob('rgba(170,26,10,0.95)',3,{n:0,spread:200}),crepe:blob('rgba(58,25,10,0.95)',5,{n:0,spread:190}),roll:blob('rgba(252,248,240,0.95)',7,{n:0,spread:190}),mozz:blob('rgba(220,150,60,0.9)',9,{n:0,spread:200})};const SPL=SPL0;
const splM=new THREE.MeshPhysicalMaterial({transparent:true,roughness:0.15,clearcoat:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
const spl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),splM);spl.rotation.x=-PI/2;spl.position.y=PY+0.004;spl.receiveShadow=true;spl.renderOrder=1;spl.visible=false;scene.add(spl);
// ---------- palavra secreta (decal por raycast, só no 0ms) ----------
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.35,metalness:0,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=6;
const DCEN={ball:new THREE.Vector3(0,PY+0.66,0.36),mozz:new THREE.Vector3(0.0,PY+0.3,0.18),crepe:new THREE.Vector3(0.0,PY+0.43,0.25),roll:new THREE.Vector3(0,PY+0.44,0.26)};
// ---------- níveis / calibração do toque ----------
let cur=-1,YC=1,SX=0,SZ=0.05;const CPT=new THREE.Vector3();
function hitMeshes(O){const L=[];O.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.visible&&!m.userData.noHit)L.push(m);});return L;}
function calib(O){const Y0=3;fork.position.set(SX,Y0,SZ);fork.updateMatrixWorld(true);O.updateMatrixWorld(true);const hm=hitMeshes(O);const V=[];const v=new THREE.Vector3();let mn=1e9;
  fork.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);V.push(v.clone());mn=Math.min(mn,v.y);}});
  let g=1e9,bp=null;for(const p of V){if(p.y>mn+0.2)continue;ray.set(p,DOWN);const h=ray.intersectObjects(hm,false)[0];if(h){const d=p.y-h.point.y;if(d<g){g=d;bp=h.point.clone();}}}
  return {YC:Y0-g,bp};}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];SZ=A.sz;for(const k in OBJ)OBJ[k].visible=k===A.kind;const O=OBJ[A.kind];O.scale.setScalar(1);resetFood();O.updateMatrixWorld(true);
  const cb=calib(O);YC=cb.YC;CPT.copy(cb.bp);
  // decal
  if(decal.parent)decal.parent.remove(decal);const C0=DCEN[A.kind].clone();const d=CAMP.clone().sub(C0).normalize();const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),d).normalize();const upv=new THREE.Vector3().crossVectors(d,right);
  const NX=48,NY=18,pw=A.dw,ph=A.dh;const meshes=hitMeshes(O);
  const pos=[],uv=[],idx=[];const inv=new THREE.Matrix4().copy(O.matrixWorld).invert();let miss=0;
  for(let a2=0;a2<=NX;a2++)for(let b2=0;b2<=NY;b2++){const o=C0.clone().addScaledVector(right,(a2/NX-0.5)*pw).addScaledVector(upv,(b2/NY-0.5)*ph).addScaledVector(d,4);ray.set(o,d.clone().negate());
    const hit=ray.intersectObjects(meshes,false)[0];if(!hit)miss++;const p=hit?hit.point.clone().addScaledVector(d,0.004):o.clone().addScaledVector(d,-4);p.applyMatrix4(inv);pos.push(p.x,p.y,p.z);uv.push(a2/NX,b2/NY);}
  for(let a2=0;a2<NX;a2++)for(let b2=0;b2<NY;b2++){const p=a2*(NY+1)+b2,q=p+1,r2=p+NY+1,s=r2+1;idx.push(p,r2,q,q,r2,s);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();decal.geometry.dispose();decal.geometry=geo;O.add(decal);
  const cw=1024,ch=Math.round(1024*ph/pw);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const x=cv.getContext('2d');
  x.textAlign='center';x.textBaseline='middle';let fu=ch*0.62;x.font=`400 ${fu}px Anton`;const w0=x.measureText(A.word).width;if(w0>cw*0.86)fu*=cw*0.86/w0;x.font=`400 ${fu}px Anton`;
  x.lineJoin='round';x.lineWidth=fu*0.14;x.strokeStyle=A.ink;x.strokeText(A.word,cw/2,ch*0.6);x.fillStyle=A.inkFill;x.fillText(A.word,cw/2,ch*0.6);
  x.font=`700 ${Math.round(fu*0.2)}px Mono`;x.lineWidth=fu*0.05;x.strokeText('★ 0 ms ★',cw/2,ch*0.13);x.fillText('★ 0 ms ★',cw/2,ch*0.13);
  if(decalM.map)decalM.map.dispose();decalM.map=tex(cv);decalM.needsUpdate=true;
  splM.map=SPL[A.kind];splM.needsUpdate=true;
  fork.position.set(SX,YC,SZ);fork.updateMatrixWorld(true);
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,YC:+YC.toFixed(5),cpt:[+CPT.x.toFixed(3),+CPT.y.toFixed(3),+CPT.z.toFixed(3)],miss}));}
function resetFood(){const O=OBJ[A.kind];const inn=O.userData.inner;inn.scale.set(1,1,1);
  if(A.kind==='mozz'){U.mozz.halves.forEach(h=>h.position.set(0,0,0));U.mozz.bridge.visible=false;U.mozz.strands.forEach(s=>s.visible=false);}
  if(A.kind==='crepe')U.crepe.blobs.forEach(b=>b.b.visible=false);}
const jig=t=>Math.exp(-3*t)*Math.sin(2*PI*4.5*t);
let handleOn=true;const D=1.5;
function draw(st){const T=st.f/st.fps;setLevel(st.i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let kf=0,sy=YC+D;
  if(st.phase==='approach'||st.phase==='contact')sy=YC+D*(1-st.u);
  else if(st.phase==='next')sy=YC+D;
  else if(st.phase==='after')kf=st.k;
  else{const p=st.rw/0.7;if(p<0.5)kf=1+24*(1-p/0.5);else sy=YC+D*K.inout((p-0.5)/0.5);}
  if(st.phase==='contact')sy=YC;
  const O=OBJ[A.kind];O.visible=true;O.scale.setScalar(1);resetFood();const inn=O.userData.inner;
  for(const p of ALLP)p.m.visible=false;spl.visible=false;
  if(st.phase==='next')O.scale.setScalar(Math.max(0.001,K.ease(Math.min(1,st.w*1.3))));
  if(kf>0){const t=kf/30;const e1=K.ease(Math.min(1,kf/4));sy=YC-A.sink*e1;const tj=Math.max(0,(kf-1)/30);
    const org=[CPT.x,CPT.y,CPT.z];
    if(A.kind==='ball'){inn.scale.set(1+0.05*e1-0.03*jig(tj),1-0.1*e1+0.06*jig(tj),1+0.05*e1-0.03*jig(tj));
      sauceP.update({origin:[org[0],org[1]-0.02,org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.4,2.2],up:[0.8,2.8],size:[0.012,0.04],n:70,spread:0.14,zb:0.35,bounce:0.05,flat:true});
      spl.visible=true;const sc=1.2+1.1*cl(t*2.5);spl.scale.set(sc*1.3,sc,1);spl.position.set(0,PY+0.03,0.1);}
    if(A.kind==='mozz'){const M=U.mozz;const e=K.ease(cl((kf-2)/12));const sep=0.36*e;M.halves[0].position.x=-sep;M.halves[1].position.x=sep;
      inn.scale.set(1,1-0.06*e1+0.04*jig(tj),1);M.halves.forEach((h,k)=>{h.position.y=0.01*jig(tj+k*0.05);});
      if(sep>0.003){const rc=0.15,sag=0.03+0.05*e;M.bridge.visible=true;M.bridge.upd(s=>[-sep+2*sep*s,-sag*Math.sin(PI*s),0],s=>rc*(1-0.55*e*Math.pow(Math.sin(PI*s),1.4)));
        M.strands.forEach((S,k)=>{S.visible=e>0.05;const [oy,oz]=S.userData.o;const sg2=sag*1.6+0.02*k%3;S.upd(s=>[-sep+2*sep*s,oy*(1-0.5*Math.sin(PI*s))-sg2*Math.sin(PI*s),oz*(1-0.3*Math.sin(PI*s))],s=>S.userData.r*(1-0.6*e*Math.sin(PI*s)));});}
      crumbP.update({origin:[org[0],org[1]-0.03,org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.5,2.4],up:[0.8,2.6],size:[0.008,0.022],n:70,spread:0.1,zb:0.3,bounce:0.25});
      spl.visible=true;const sc=1.3+0.6*cl(t*3);spl.scale.set(sc*1.5,sc,1);spl.position.set(0,PY+0.003,0.15);}
    if(A.kind==='crepe'){const C=U.crepe;inn.scale.set(1+0.05*e1,1-0.15*e1+0.05*jig(tj),1+0.1*e1);const e2=K.ease(cl((kf-1)/12));
      C.blobs.forEach(({b,sgn})=>{b.visible=e2>0.01;const L=0.05+0.17*e2;b.scale.set(L,0.11+0.04*e2,0.15);b.position.set(sgn*(C.CL/2-0.04+L*0.55),-0.07-0.1*e2,0.02);});
      chocoP.update({origin:[org[0],org[1]-0.02,org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.3,1.8],up:[0.8,2.4],size:[0.012,0.032],n:44,spread:0.12,zb:0.3,bounce:0.05,flat:true});
      sugarP.update({origin:[org[0],org[1]+0.02,org[2]],t:Math.max(0,kf/30),speed:[0.3,1.5],up:[0.8,2.2],size:[0.006,0.012],n:90,spread:0.25,g:3.0,bounce:0.1});
      spl.visible=true;const sc=0.9+1.0*cl(t*2.2);spl.scale.set(sc*1.8,sc,1);spl.position.set(0,PY+0.003,0.05);}
    if(A.kind==='roll'){inn.scale.set(1+0.06*e1-0.03*jig(tj),1-0.13*e1+0.07*jig(tj),1+0.06*e1-0.03*jig(tj));
      icingP.update({origin:[org[0],org[1]-0.01,org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.4,2.2],up:[0.9,2.8],size:[0.014,0.036],n:46,spread:0.12,zb:0.35,bounce:0.05,flat:true});
      crumbP.update({origin:[org[0],org[1]-0.05,org[2]],t:Math.max(0,(kf-1)/30),speed:[0.4,2.0],up:[0.6,2.2],size:[0.008,0.02],n:40,spread:0.15,zb:0.3,bounce:0.25});
      spl.visible=true;const sc=1.2+0.9*cl(t*2.5);spl.scale.set(sc*1.3,sc,1);spl.position.set(0,PY+0.003,0.1);}}
  fork.position.set(SX,sy,SZ);
  decal.visible=st.phase==='contact';
  const shk=kf>=1&&kf<9?(9-kf)/8*0.03:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=0.6+T*0.05;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,250,240,${0.12*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 50px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=612,h=76;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#2a1610';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle='#d9623b';c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(60,24,10,0.62)');g.addColorStop(0.2,'rgba(60,24,10,0.2)');g.addColorStop(0.3,'rgba(0,0,0,0)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,16,6,0.62)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #83',series:'FORK TEST',tension:true,h2:'BEFORE THE FORK TOUCHES IT 🍴',ask:'ONE BITE OR TWO? 🍴<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
