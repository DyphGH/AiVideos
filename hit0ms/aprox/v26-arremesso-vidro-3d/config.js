// Hit0Ms "aprox" #26 (CHALLENGE #78, 19/12/2026 18:00, série SPLAT TEST) — ARREMESSO contra um vidro: um objeto vem a voar em arco
// (de fora do ecrã, frente-esquerda) contra um painel de vidro num suporte de madeira, no quintal ao anoitecer (céu roxo/azul,
// cerca, árvores e luzinhas desfocadas, relva). Câmara a 45° do vidro, do lado de quem atira. 0ms = o frame em que a frente do
// objeto (bounding box ao longo da normal) toca exatamente na face do vidro; nesse frame a palavra secreta aparece impressa no
// objeto (projetada por raycast na superfície virada para a câmara). Depois: SPLAT a espalhar-se no vidro (dedos, gotas presas,
// escorridos a descer), salpicos para a relva, rewind (vidro limpo) e o nível seguinte é mais rápido.
// Níveis: tomate (JUICY), balão de tinta amarela (PAINT), bola de neve (FROSTY), copo de iogurte de mirtilo (MESS).
// Motor: código copiado do v24 (renderer, decal, paint/LBL); cena, objetos, cores e câmara novos.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'JUICY',name:'🍅 TOMATO',lc:'#ff3b30',kind:'tomato',cu:-0.12,cv:0.12,R0:0.62,nf:9,famp:0.38,th:0.04,rough:0.18,nd:5,drip:0.9,ink:'#4a0400',inkFill:'#ffffff',pw:1.6,ph:0.62},
  {word:'PAINT',name:'🎈 PAINT BALLOON',lc:'#ffd21a',kind:'balloon',cu:0.02,cv:0.2,R0:0.8,nf:14,famp:0.55,th:0.028,rough:0.08,nd:7,drip:1.4,ink:'#3a2a00',inkFill:'#ffffff',pw:1.6,ph:0.6},
  {word:'FROSTY',name:'❄️ SNOWBALL',lc:'#a9dcff',kind:'snow',cu:-0.16,cv:0.08,R0:0.55,nf:7,famp:0.26,th:0.07,rough:0.85,nd:3,drip:0.35,ink:'#0b2a5a',inkFill:'#ffffff',pw:1.6,ph:0.6},
  {word:'MESS',name:'🫐 YOGURT CUP',lc:'#b48cff',kind:'yogurt',cu:0.0,cv:0.18,R0:0.72,nf:10,famp:0.42,th:0.05,rough:0.3,nd:6,drip:0.7,ink:'#2a0a55',inkFill:'#ffffff',pw:1.05,ph:0.42}];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.55;
const rnd=(()=>{let s=2619;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
scene.background=new THREE.Color(0x2a2460);
// ---------- fundo pintado: céu do anoitecer roxo/azul, lua, estrelas, árvores, cerca, luzinhas (desfocado) ----------
const BZ=-14,BW=34,BH=20;
{const cw=2048,ch=Math.round(2048*BH/BW);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');
  const sk=g.createLinearGradient(0,0,0,ch);sk.addColorStop(0,'#0d0b2e');sk.addColorStop(0.35,'#2a1f6b');sk.addColorStop(0.62,'#5a46b0');sk.addColorStop(0.8,'#8f8ee6');sk.addColorStop(0.9,'#b4b8f4');sk.addColorStop(1,'#c9c2ef');g.fillStyle=sk;g.fillRect(0,0,cw,ch);
  for(let i=0;i<260;i++){const x=rnd()*cw,y=rnd()*ch*0.55;g.fillStyle=`rgba(255,255,255,${0.25+rnd()*0.6})`;g.beginPath();g.arc(x,y,0.6+rnd()*1.6,0,2*PI);g.fill();}
  {const mx=cw*0.33,my=ch*0.3;const rg=g.createRadialGradient(mx,my,0,mx,my,120);rg.addColorStop(0,'rgba(230,230,255,0.5)');rg.addColorStop(1,'rgba(230,230,255,0)');g.fillStyle=rg;g.fillRect(mx-130,my-130,260,260);
    g.fillStyle='#f4f2ff';g.beginPath();g.arc(mx,my,34,0,2*PI);g.fill();g.fillStyle='#2f2575';g.beginPath();g.arc(mx+14,my-8,30,0,2*PI);g.fill();}
  // nuvens finas lilás
  g.globalAlpha=0.35;for(let i=0;i<9;i++){const x=rnd()*cw,y=ch*(0.48+rnd()*0.22),w=200+rnd()*400;g.fillStyle=rnd()<0.5?'#c7a8f0':'#9fb4f5';g.beginPath();g.ellipse(x,y,w,10+rnd()*14,0,0,2*PI);g.fill();}g.globalAlpha=1;
  // árvores (silhuetas azul-escuras)
  const ty=ch*0.9;for(let i=0;i<70;i++){const x=rnd()*cw,r=50+rnd()*120,y=ty-r*(0.8+rnd()*1.6);g.fillStyle=['#14123a','#1a1748','#101030'][i%3];g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();g.fillRect(x-r*0.5,y,r,ty-y+40);}
  // cerca de madeira
  const fy=ch*0.86;g.fillStyle='#2b2450';g.fillRect(0,fy+30,cw,14);g.fillRect(0,fy+110,cw,14);
  for(let x=0;x<cw;x+=46){g.fillStyle=(x/46)%2?'#35295c':'#3b2e66';g.beginPath();g.moveTo(x+3,ch);g.lineTo(x+3,fy+8);g.lineTo(x+21,fy-6);g.lineTo(x+40,fy+8);g.lineTo(x+40,ch);g.fill();
    g.fillStyle='rgba(190,180,255,0.18)';g.fillRect(x+3,fy+8,4,ch-fy);}
  // luzinhas (fio em catenária) quentes
  for(const [y0,sag] of [[ch*0.62,ch*0.05],[ch*0.7,ch*0.04]]){g.strokeStyle='rgba(20,15,40,0.8)';g.lineWidth=2;g.beginPath();for(let x=0;x<=cw;x+=8){const t=(x%700)/700;const y=y0+sag*4*t*(1-t);x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
    for(let x=20;x<cw;x+=48){const t=(x%700)/700;const y=y0+sag*4*t*(1-t)+10;const rg=g.createRadialGradient(x,y,0,x,y,26);rg.addColorStop(0,'rgba(255,236,170,1)');rg.addColorStop(0.25,'rgba(255,210,120,0.7)');rg.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=rg;g.fillRect(x-26,y-26,52,52);}}
  const cv2=document.createElement('canvas');cv2.width=cw;cv2.height=ch;const g2=cv2.getContext('2d');g2.filter='blur(5px)';g2.drawImage(cv,0,0);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(cv2),fog:false}));back.position.set(0,BH/2-0.6,BZ);scene.add(back);}
// relva
function grassTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#2c5a2e';g.fillRect(0,0,1024,1024);
  for(let i=0;i<26000;i++){const x=rnd()*1024,y=rnd()*1024,l=4+rnd()*12,a=-PI/2+(rnd()-0.5)*0.9;g.strokeStyle=['#3f7a3a','#24502a','#4e8a44','#1c4222','#5c9a50'][i%5];g.globalAlpha=0.5+rnd()*0.5;g.lineWidth=1+rnd()*1.5;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(9,9);return t;}
const gt=grassTex();
const ground=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({map:gt,bumpMap:gt,bumpScale:1.5,roughness:0.95}));ground.rotation.x=-PI/2;ground.position.z=BZ+20;ground.receiveShadow=true;scene.add(ground);
scene.fog=new THREE.Fog(0x37306e,13,27);
// ---------- câmara e luzes ----------
const CAMP=new THREE.Vector3(1.35,2.4,9.15),LOOK=new THREE.Vector3(0.02,1.72,0);const cam=new THREE.PerspectiveCamera(37,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
scene.add(new THREE.HemisphereLight(0x9b8cff,0x1e3a22,1.1));
const key=new THREE.DirectionalLight(0xeee8ff,2.6);key.position.set(-6,8,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6});key.shadow.radius=5;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0x8fb0ff,1.6);rim.position.set(5,4,-7);scene.add(rim);
const warm=new THREE.PointLight(0xffc98a,10,12,2);warm.position.set(3.5,3.2,2.5);scene.add(warm);
const glint=new THREE.PointLight(0xffffff,18,14,2);glint.position.set(-2.5,4.0,5.0);scene.add(glint);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- painel de vidro num suporte de madeira ----------
const UP=new THREE.Vector3(0,1,0),NRM=new THREE.Vector3(-Math.SQRT1_2,0,Math.SQRT1_2),E1=new THREE.Vector3(Math.SQRT1_2,0,Math.SQRT1_2);
const C=new THREE.Vector3(0.55,1.85,0),GW=2.2,GH=2.0,GT=0.04;
const pane=new THREE.Group();pane.position.copy(C);pane.rotation.y=-PI/4;scene.add(pane);
const glassM=new THREE.MeshPhysicalMaterial({color:0xd4ecff,metalness:0,roughness:0.03,transparent:true,opacity:0.16,depthWrite:false,specularIntensity:1,envMapIntensity:2.2,clearcoat:1,clearcoatRoughness:0.02});
{const gl=new THREE.Mesh(new THREE.BoxGeometry(GW,GH,GT),glassM);gl.renderOrder=1;pane.add(gl);
  // reflexos (riscos diagonais suaves) para se perceber que é vidro
  const cv=document.createElement('canvas');cv.width=512;cv.height=420;const g=cv.getContext('2d');
  for(const [x,w,a] of [[110,70,0.16],[200,22,0.12],[350,120,0.09],[455,18,0.12]]){const lg=g.createLinearGradient(x-w,0,x+w,0);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(0.5,`rgba(255,255,255,${a})`);lg.addColorStop(1,'rgba(255,255,255,0)');
    g.save();g.translate(x,210);g.rotate(0.5);g.fillStyle=lg;g.fillRect(-w-x,-400,2*w+2*x,800);g.restore();}
  const st=new THREE.Mesh(new THREE.PlaneGeometry(GW,GH),new THREE.MeshBasicMaterial({map:tex(cv),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));st.position.z=GT/2+0.0015;st.renderOrder=3;pane.add(st);
  const woodM=new THREE.MeshStandardMaterial({color:0x6b4428,roughness:0.55,envMapIntensity:0.6});const FW=0.11,FD=0.13;
  for(const [x,y,w,h] of [[0,GH/2+FW/2,GW+2*FW,FW],[0,-GH/2-FW/2,GW+2*FW,FW],[-GW/2-FW/2,0,FW,GH],[GW/2+FW/2,0,FW,GH]]){const b=mesh(new THREE.BoxGeometry(w,h,FD),woodM);b.position.set(x,y,0);pane.add(b);}
  const yb=-C.y,legH=C.y-GH/2-FW;for(const x of [-GW/2-FW/2,GW/2+FW/2]){const l=mesh(new THREE.BoxGeometry(FW,legH,FD),woodM);l.position.set(x,yb+legH/2,0);pane.add(l);
    const f=mesh(new THREE.BoxGeometry(FW*1.1,0.09,1.1),woodM);f.position.set(x,yb+0.045,0);pane.add(f);}}
const gp=(x,y,z)=>C.clone().addScaledVector(E1,x).addScaledVector(UP,y).addScaledVector(NRM,z);   // ponto do vidro (local) → mundo
// ---------- objetos ----------
const F=new THREE.Group();F.rotation.y=3*PI/4;scene.add(F);   // local +z = em direção ao vidro
const OBJ={};
function lumpy(geo,amp,fn){const P=geo.attributes.position;for(let q=0;q<P.count;q++){const v=new THREE.Vector3(P.getX(q),P.getY(q),P.getZ(q));const d=1+amp*fn(v);P.setXYZ(q,v.x*d,v.y*d,v.z*d);}geo.computeVertexNormals();return geo;}
const nz=v=>0.5*Math.sin(v.x*9.1+1.3)*Math.sin(v.y*8.3+0.4)*Math.sin(v.z*7.7+2.1)+0.3*Math.sin(v.x*19+v.z*13)*Math.sin(v.y*17+0.8)+0.2*Math.sin(v.x*37+v.y*29+v.z*31);
{// tomate: esfera achatada com gomos, sépalas verdes e pé
  const r=0.42,o=new THREE.Group();const g=new THREE.SphereGeometry(r,96,64);const P=g.attributes.position;
  for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);const ph=Math.atan2(z,x),la=y/r;const d=1+0.035*Math.cos(5*ph)*Math.pow(1-la*la,0.5)*(0.5+0.5*la)-0.18*Math.exp(-Math.pow((1-la)/0.12,2));P.setXYZ(q,x*d,y*0.84*d,z*d);}
  g.computeVertexNormals();{const col=new Float32Array(P.count*3);for(let q=0;q<P.count;q++){const y=P.getY(q)/(r*0.84);const cc=new THREE.Color('#d8190c').lerp(new THREE.Color('#ff5a1e'),Math.max(0,y)*0.35).lerp(new THREE.Color('#a01008'),Math.max(0,-y)*0.3);col.set([cc.r,cc.g,cc.b],3*q);}g.setAttribute('color',new THREE.BufferAttribute(col,3));}
  o.add(mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.22,clearcoat:1,clearcoatRoughness:0.08,sheen:0.2})));
  const leafM=new THREE.MeshStandardMaterial({color:0x2f7a22,roughness:0.6,side:THREE.DoubleSide});
  for(let i=0;i<6;i++){const a=i/6*2*PI+0.2;const l=mesh(new THREE.SphereGeometry(1,16,8),leafM);l.scale.set(0.16,0.018,0.045);l.position.set(Math.cos(a)*0.1,r*0.84-0.035,-Math.sin(a)*0.1);l.rotation.y=a;l.rotation.z=-0.25;o.add(l);}
  const st=mesh(new THREE.CylinderGeometry(0.018,0.026,0.13,10),leafM);st.position.set(0,r*0.84+0.03,0);st.rotation.z=0.25;o.add(st);
  OBJ.tomato=o;}
{// balão de água cheio de tinta amarela: gota com nó atrás
  const o=new THREE.Group();const pr=[];const L=0.88;for(let i=0;i<=90;i++){const y=i/90*L;const e=(y-0.5)/0.38;const body=Math.abs(e)<1?0.38*Math.sqrt(1-e*e):0;const rr=y<0.13?0.035:Math.max(body,y<0.16?0.035:0);pr.push(new THREE.Vector2(Math.max(0.0005,rr),y));}
  const g=new THREE.LatheGeometry(pr,96);g.translate(0,-0.5,0);g.rotateX(PI/2);   // eixo ao longo de z: ponta redonda (+z) para o vidro
  const bm=new THREE.MeshPhysicalMaterial({color:0xffcc10,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05,sheen:0.5,sheenColor:new THREE.Color(0xfff2a0),envMapIntensity:1.2});
  o.add(mesh(g,bm));const kn=mesh(new THREE.TorusGeometry(0.035,0.018,10,20),bm);kn.position.set(0,0,-0.5);o.add(kn);
  const tail=mesh(new THREE.ConeGeometry(0.045,0.1,12),bm);tail.rotation.x=-PI/2;tail.position.set(0,0,-0.57);o.add(tail);
  o.rotation.order='YXZ';OBJ.balloon=o;}
{// bola de neve: icosaedro com relevo, branco azulado, áspero
  const o=new THREE.Group();const g=lumpy(new THREE.IcosahedronGeometry(0.4,6),0.07,nz);
  const cv=document.createElement('canvas');cv.width=512;cv.height=512;const x=cv.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,512,512);
  for(let i=0;i<9000;i++){x.fillStyle=rnd()<0.5?'#5a5a5a':'#b8b8b8';const s=1+rnd()*3;x.fillRect(rnd()*512,rnd()*512,s,s);}const bt=tex(cv,false);
  o.add(mesh(g,new THREE.MeshPhysicalMaterial({color:0xf3f7ff,roughness:0.82,bumpMap:bt,bumpScale:2.2,sheen:0.6,sheenColor:new THREE.Color(0xcfe6ff),envMapIntensity:0.8})));OBJ.snow=o;}
{// copo de iogurte de mirtilo (sem marca): plástico branco com faixa de mirtilos, tampa de alumínio; voa com a tampa para o vidro
  const o=new THREE.Group();const h=0.62,rb=0.2,rt=0.27;const pr=[[0.001,-h/2],[rb-0.02,-h/2],[rb,-h/2+0.02]];for(let i=1;i<=20;i++){const t=i/20;pr.push([rb+(rt-rb)*t,-h/2+0.02+(h-0.05)*t]);}pr.push([rt+0.025,h/2-0.02],[rt+0.025,h/2],[0.001,h/2]);
  const g=new THREE.LatheGeometry(pr.map(([a,b])=>new THREE.Vector2(a,b)),96);
  const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const x=cv.getContext('2d');x.fillStyle='#f7f4ee';x.fillRect(0,0,1024,512);
  x.fillStyle='#6b3fc0';x.fillRect(0,120,1024,250);x.fillStyle='#8a5ae0';x.fillRect(0,120,1024,18);x.fillRect(0,352,1024,18);
  for(let i=0;i<34;i++){const bx=(i*31)%1024,by=160+((i*53)%170);const rg=x.createRadialGradient(bx-6,by-6,2,bx,by,22);rg.addColorStop(0,'#8fa6ff');rg.addColorStop(0.5,'#3a3fa8');rg.addColorStop(1,'#1c1d5c');x.fillStyle=rg;x.beginPath();x.arc(bx,by,20,0,2*PI);x.fill();
    x.fillStyle='#14143e';x.beginPath();x.arc(bx,by-14,4,0,2*PI);x.fill();}
  x.fillStyle='#ffffff';x.globalAlpha=0.9;for(let i=0;i<6;i++){x.beginPath();x.ellipse(80+i*170,250,50,22,0.3,0,2*PI);x.fill();}x.globalAlpha=1;
  const cm=new THREE.MeshPhysicalMaterial({map:tex(cv),roughness:0.35,clearcoat:0.6,envMapIntensity:0.7});const cup=mesh(g,cm);
  const lid=mesh(new THREE.CircleGeometry(rt+0.03,64),new THREE.MeshStandardMaterial({color:0xd8dbe6,metalness:0.9,roughness:0.32}));lid.rotation.x=-PI/2;lid.position.y=h/2+0.002;
  const inner=new THREE.Group();inner.add(cup,lid);inner.rotation.x=PI/2;o.add(inner);OBJ.yogurt=o;}
for(const k in OBJ){OBJ[k].visible=false;F.add(OBJ[k]);}
// reflexo do objeto no vidro (cópia espelhada, translúcida, atrás do vidro): o objeto e o reflexo encontram-se no 0ms
R.localClippingEnabled=true;const CLIP=[];{const cn=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>gp(a*GW/2,b*GH/2,GT/2));
  for(let i=0;i<4;i++){const P1=cn[i],P2=cn[(i+1)%4];const nn=new THREE.Vector3().crossVectors(P2.clone().sub(P1),CAMP.clone().sub(P1)).normalize();const pl=new THREE.Plane().setFromNormalAndCoplanarPoint(nn,P1);
    if(pl.distanceToPoint(C.clone().addScaledVector(NRM,-1))<0)pl.negate();CLIP.push(pl);}}
const MF=new THREE.Group();MF.matrixAutoUpdate=false;scene.add(MF);const MIR={};
for(const k in OBJ){const m=OBJ[k].clone(true);m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=0.42;o.material.depthWrite=false;if(o.material.color)o.material.color.multiplyScalar(0.8);o.castShadow=false;o.renderOrder=0;o.material.clippingPlanes=CLIP;}});m.visible=false;MF.add(m);MIR[k]=m;}
const REF=new THREE.Matrix4();{const n=NRM,P0=C.clone().addScaledVector(NRM,GT/2),d=2*n.dot(P0);
  REF.set(1-2*n.x*n.x,-2*n.x*n.y,-2*n.x*n.z,d*n.x, -2*n.y*n.x,1-2*n.y*n.y,-2*n.y*n.z,d*n.y, -2*n.z*n.x,-2*n.z*n.y,1-2*n.z*n.z,d*n.z, 0,0,0,1);}
function syncMirror(){const O=OBJ[A.kind];F.updateMatrix();MF.matrix.multiplyMatrices(REF,F.matrix);MF.matrixWorldNeedsUpdate=true;
  for(const k in MIR){const m=MIR[k];m.visible=k===A.kind&&O.visible;if(m.visible){m.position.copy(O.position);m.rotation.copy(O.rotation);m.scale.copy(O.scale);}}}
// palavra secreta (decal projetada no objeto por raycast, só no 0ms)
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.35,metalness:0,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=5;
// ---------- splat no vidro ----------
const splM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.2,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.0});
const spl=mesh(new THREE.BufferGeometry(),splM,false);spl.renderOrder=4;pane.add(spl);const NA=160,NR=18;
{const pos=new Float32Array((1+NR*NA)*3),idx=[];for(let j=0;j<NA;j++)idx.push(0,1+j,1+(j+1)%NA);
  for(let i=1;i<NR;i++)for(let j=0;j<NA;j++){const a=1+(i-1)*NA+j,b=1+(i-1)*NA+(j+1)%NA,cc=1+i*NA+j,d=1+i*NA+(j+1)%NA;idx.push(a,cc,b,b,cc,d);}
  spl.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));spl.geometry.setIndex(idx);spl.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.length),3));}
const dripM=new THREE.MeshPhysicalMaterial({roughness:0.2,clearcoat:1,clearcoatRoughness:0.06});
const drips=[];for(let i=0;i<8;i++){const b=mesh(new THREE.CapsuleGeometry(1,1,6,14),dripM,false);const bd=mesh(new THREE.SphereGeometry(1,16,12),dripM,false);pane.add(b,bd);drips.push({b,bd});}
const sats=[];for(let i=0;i<22;i++){const m=mesh(new THREE.SphereGeometry(1,14,10),dripM,false);pane.add(m);sats.push(m);}
const flyM=new THREE.MeshPhysicalMaterial({roughness:0.2,clearcoat:1});const flys=[];for(let i=0;i<34;i++){const m=mesh(new THREE.IcosahedronGeometry(1,1),flyM,true);pane.add(m);flys.push(m);}
const seedM=new THREE.MeshStandardMaterial({color:0xf0e08a,roughness:0.4});const seeds=[];for(let i=0;i<26;i++){const m=mesh(new THREE.SphereGeometry(1,10,8),seedM,false);pane.add(m);seeds.push(m);}
const shredM=new THREE.MeshPhysicalMaterial({color:0xffcc10,roughness:0.2,clearcoat:1,side:THREE.DoubleSide});const shreds=[];for(let i=0;i<7;i++){const m=mesh(new THREE.SphereGeometry(1,16,8,0,1.3,0.4,1.0),shredM,true);pane.add(m);shreds.push(m);}
// parâmetros aleatórios fixos por nível (dedos, escorridos, gotas, pedaços)
const LV=attempts.map((a,li)=>{const fing=[];for(let i=0;i<a.nf;i++)fing.push({a:i/a.nf*2*PI+(rnd()-0.5)*0.5,amp:a.famp*(0.35+rnd()*0.9),w:0.11+rnd()*0.14});
  const dr=[];for(let i=0;i<a.nd;i++){const ang=-PI/2+(i/(a.nd-1||1)-0.5)*2.0+(rnd()-0.5)*0.25;dr.push({ang,t0:3+rnd()*7,rate:a.drip*(0.5+rnd()*0.8),w:0.028+rnd()*0.03});}
  const st=[];for(let i=0;i<22;i++)st.push({ang:rnd()*2*PI,d:1.15+rnd()*0.9,s:0.012+rnd()*0.035});
  const fl=[];for(let i=0;i<34;i++){const ang=rnd()*2*PI;fl.push({ang,v:1.2+rnd()*2.6,vz:0.6+rnd()*2.2,vy:0.5+rnd()*2.4,s:0.02+rnd()*0.045});}
  const sd=[];for(let i=0;i<26;i++)sd.push({ang:rnd()*2*PI,rho:0.15+rnd()*0.6,rot:rnd()*PI});
  return {fing,dr,st,fl,sd,p1:rnd()*6,p2:rnd()*6};});
const COLS={tomato:['#c4140a','#e8402a','#8e0c06'],balloon:['#ffcc0a','#fff07a','#e9a800'],snow:['#f2f6ff','#ffffff','#b8c8e8'],yogurt:['#f6efe2','#ffffff','#6a3fc0']};
let L=LV[0];
function splR(th,kf){const g=1-Math.exp(-kf/1.5),g2=1-Math.exp(-Math.max(0,kf-0.5)/2.6);let f=0;
  for(const q of L.fing){let d=Math.abs(th-q.a)%(2*PI);d=Math.min(d,2*PI-d);f+=q.amp*Math.exp(-((d/q.w)**2));}
  return A.R0*(g*(1+0.07*Math.sin(3*th+L.p1)+0.05*Math.sin(7*th+L.p2)+0.04*Math.sin(13*th+L.p1*2))+g2*f)+Math.max(0,kf-5)*0.004*Math.max(0,-Math.sin(th));}
const clampX=x=>Math.max(-GW/2+0.02,Math.min(GW/2-0.02,x)),clampY=y=>Math.max(-GH/2+0.02,Math.min(GH/2-0.02,y));
function buildSplat(kf){const on=kf>0;spl.visible=on;for(const d of drips){d.b.visible=d.bd.visible=on;}for(const s of sats)s.visible=on;for(const s of seeds)s.visible=on&&A.kind==='tomato';
  if(!on)return;const pos=spl.geometry.attributes.position.array,col=spl.geometry.attributes.color.array;const [c0,c1,c2]=COLS[A.kind].map(h=>new THREE.Color(h));
  const g=1-Math.exp(-kf/1.5);const thk=A.th*(1.6-0.6*g)*Math.min(1,kf/1.2);const slide=Math.max(0,kf-6)*0.0025;
  const z0=GT/2+0.002;const set=(k,x,y,z,cc)=>{pos[3*k]=x;pos[3*k+1]=y;pos[3*k+2]=z;col[3*k]=cc.r;col[3*k+1]=cc.g;col[3*k+2]=cc.b;};
  const colF=(rho,th)=>{if(A.kind==='yogurt'){const s=Math.sin(5*th+9*rho+L.p1)+0.6*Math.sin(11*th-6*rho);return c0.clone().lerp(c2,s>0.9?0.85:s>0.55?0.45:0).lerp(c1,rho<0.2?0.3:0);}
    if(A.kind==='snow'){return c0.clone().lerp(c2,Math.max(0,0.5+0.5*Math.sin(17*th+23*rho))*0.35*rho);}
    return c0.clone().lerp(c1,Math.max(0,0.35-rho)*1.6).lerp(c2,Math.pow(rho,3)*0.6);};
  const hz=(rho,th)=>{let h=thk*Math.sqrt(Math.max(0,1-Math.pow(rho,4)));if(A.kind==='snow')h*=1+0.6*Math.sin(21*th+L.p2)*Math.sin(15*rho+1);if(A.kind==='tomato')h*=1+0.25*Math.sin(9*th)*rho;return h+0.0015;};
  set(0,clampX(A.cu),clampY(A.cv-slide),z0+hz(0,0),colF(0,0));
  for(let i=1;i<=NR;i++){const rho=i/NR;for(let j=0;j<NA;j++){const th=j/NA*2*PI;const r=rho*splR(th,kf);set(1+(i-1)*NA+j,clampX(A.cu+r*Math.cos(th)),clampY(A.cv+r*Math.sin(th)-slide*(1-rho*0.5)),z0+hz(rho,th),colF(rho,th));}}
  spl.geometry.attributes.position.needsUpdate=true;spl.geometry.attributes.color.needsUpdate=true;spl.geometry.computeVertexNormals();
  // escorridos: saem do bordo de baixo, aceleram, gota na ponta
  drips.forEach((d,i)=>{const q=L.dr[i];if(!q){d.b.visible=d.bd.visible=false;return;}const r0=splR(q.ang,kf)*0.92;const x=clampX(A.cu+r0*Math.cos(q.ang)),y0=A.cv+r0*Math.sin(q.ang)-slide;
    const tt=Math.max(0,kf-q.t0)/30;let len=Math.min(y0+GH/2-0.04,q.rate*tt*tt*1.6+0.03*Math.min(1,tt*8));if(len<0.02){d.b.visible=d.bd.visible=false;return;}
    const w=q.w*(A.kind==='snow'?1.4:1)*Math.min(1,kf/3);d.b.scale.set(w*0.8,len/3,0.012+w*0.25);d.b.position.set(x,y0-len/2,z0+0.004);d.bd.scale.set(w*1.15,w*1.4,0.018+w*0.35);d.bd.position.set(x,y0-len-w*0.4,z0+0.006);});
  // gotas presas à volta
  sats.forEach((m,i)=>{const q=L.st[i];const tt=Math.min(1,kf/2.5);const r=A.R0*q.d*tt;m.scale.set(q.s,q.s,q.s*0.35);m.position.set(clampX(A.cu+r*Math.cos(q.ang)),clampY(A.cv+r*Math.sin(q.ang)-slide*0.3),z0+q.s*0.25);});
  seeds.forEach((m,i)=>{const q=L.sd[i];const r=q.rho*splR(q.ang,kf)*0.9;m.scale.set(0.018,0.011,0.008);m.rotation.z=q.rot;m.position.set(clampX(A.cu+r*Math.cos(q.ang)),clampY(A.cv+r*Math.sin(q.ang)-slide),z0+hz(q.rho,q.ang)+0.003);});}
const YG=-C.y;   // chão no referencial do vidro
function ball(m,x,y,z,vx,vy,vz,t,s,flat){const G=-11;let px=x+vx*t,pz=z+vz*t,py=y+vy*t+0.5*G*t*t;if(py<YG+s*0.3){const tl=(vy+Math.sqrt(vy*vy+2*-G*(y-YG)))/-G;px=x+vx*tl;pz=z+vz*tl;py=YG+0.006;const sp=Math.min(1,(t-tl)*14);m.scale.set(s*(1+flat*sp),s*0.22,s*(1+flat*sp));}else m.scale.setScalar(s);m.position.set(px,py,pz);}
function buildFly(kf){const on=kf>0;const t=kf/30;flyM.color.set(COLS[A.kind][A.kind==='yogurt'?0:0]);flyM.roughness=A.rough;
  const n=A.kind==='snow'?34:A.kind==='balloon'?30:24;
  flys.forEach((m,i)=>{const q=L.fl[i];if(!on||i>=n){m.visible=false;return;}m.visible=true;const s=q.s*(A.kind==='snow'?1.5:1);
    ball(m,A.cu+Math.cos(q.ang)*0.12,A.cv+Math.sin(q.ang)*0.12,GT/2+0.05,Math.cos(q.ang)*q.v*0.8,Math.sin(q.ang)*q.v*0.6+q.vy*0.5,q.vz,t,s,A.kind==='snow'?0.3:1.4);m.rotation.set(q.ang*3+t*6,q.ang,0);});
  shreds.forEach((m,i)=>{if(!on||A.kind!=='balloon'){m.visible=false;return;}m.visible=true;const q=L.fl[i];const s=0.16;
    ball(m,A.cu,A.cv,GT/2+0.06,Math.cos(q.ang)*1.4,Math.sin(q.ang)*1.2+1.2,1.6+q.vz*0.6,t,s,0);m.scale.setScalar(s);m.rotation.set(t*9+i,t*7-i,i);});}
// ---------- níveis ----------
let cur=-1;const ray=new THREE.Raycaster();let FRONT=0.4,PC=new THREE.Vector3();
function frontOf(o){const b=new THREE.Box3();o.updateMatrixWorld(true);o.traverse(m=>{if(m.isMesh&&m!==decal){m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().copy(o.matrixWorld).invert().multiply(m.matrixWorld));b.union(bb);}});return b.max.z;}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];L=LV[i];for(const k in OBJ)OBJ[k].visible=k===A.kind;const O=OBJ[A.kind];
  O.rotation.set(0,0,0);O.scale.setScalar(1);O.position.set(0,0,0);F.scale.setScalar(1);FRONT=frontOf(O);
  PC=gp(A.cu,A.cv,GT/2+FRONT);F.position.copy(PC);F.updateMatrixWorld(true);
  splM.roughness=A.rough;splM.clearcoat=A.kind==='snow'?0.1:1;dripM.color.set(COLS[A.kind][0]);dripM.roughness=A.rough;
  // decal: grelha num plano perpendicular à direção da câmara, projetada na superfície do objeto
  if(decal.parent)decal.parent.remove(decal);const d=CAMP.clone().sub(PC).normalize();const right=new THREE.Vector3().crossVectors(UP,d).normalize();const upv=new THREE.Vector3().crossVectors(d,right);
  const NX=44,NY=16,pw=A.pw*0.42,ph=A.ph*0.42;const meshes=[];O.traverse(m=>{if(m.isMesh)meshes.push(m);});const pos=[],uv=[],idx=[];const inv=new THREE.Matrix4().copy(O.matrixWorld).invert();
  const cen=PC.clone().addScaledVector(upv,A.kind==='yogurt'?0.0:0.02);
  for(let a=0;a<=NX;a++)for(let b=0;b<=NY;b++){const o=cen.clone().addScaledVector(right,(a/NX-0.5)*pw).addScaledVector(upv,(b/NY-0.5)*ph).addScaledVector(d,5);ray.set(o,d.clone().negate());const hit=ray.intersectObjects(meshes,false)[0];
    const p=hit?hit.point.clone().addScaledVector(d,0.006):o.clone().addScaledVector(d,-5);p.applyMatrix4(inv);pos.push(p.x,p.y,p.z);uv.push(a/NX,b/NY);}
  for(let a=0;a<NX;a++)for(let b=0;b<NY;b++){const p=a*(NY+1)+b,q=p+1,r2=p+NY+1,s=r2+1;idx.push(p,r2,q,q,r2,s);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();decal.geometry.dispose();decal.geometry=g;O.add(decal);
  const cw=1024,ch=Math.round(1024*ph/pw);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const x=cv.getContext('2d');
  x.textAlign='center';x.textBaseline='middle';let fu=ch*0.6;x.font=`400 ${fu}px Anton`;const w0=x.measureText(A.word).width;if(w0>cw*0.84)fu*=cw*0.84/w0;x.font=`400 ${fu}px Anton`;
  x.lineJoin='round';x.lineWidth=fu*0.13;x.strokeStyle=A.ink;x.strokeText(A.word,cw/2,ch*0.6);x.fillStyle=A.inkFill;x.fillText(A.word,cw/2,ch*0.6);
  x.font=`700 ${Math.round(fu*0.2)}px Mono`;x.lineWidth=fu*0.05;x.strokeText('★ 0 ms ★',cw/2,ch*0.12);x.fillText('★ 0 ms ★',cw/2,ch*0.12);
  if(decalM.map)decalM.map.dispose();decalM.map=tex(cv);decalM.needsUpdate=true;
  console.error('LVL '+i+' front='+FRONT.toFixed(3));}
const DMAX=4.6,HH=1.25;
function placeObj(st,u,kf){const O=OBJ[A.kind];const s=1-u;const T=st.f/st.fps;O.visible=true;F.scale.setScalar(1);O.scale.setScalar(1);O.rotation.set(0,0,0);O.position.set(0,0,0);
  if(kf<=0){const sq=st.phase==='contact'?0.95:1;F.scale.set(1,1,sq);F.scale.x=F.scale.y=st.phase==='contact'?1.02:1;
    F.position.copy(gp(A.cu,A.cv,GT/2+FRONT*sq)).addScaledVector(NRM,DMAX*s).addScaledVector(UP,HH*(2*s-s*s)).addScaledVector(E1,-0.35*s);
    if(A.kind==='tomato')O.rotation.set(-6.5*s,0,2.2*s);
    if(A.kind==='snow')O.rotation.set(-7*s,1.5*s,3*s);
    if(A.kind==='balloon'){O.rotation.set(-0.5*s+0.15*Math.sin(T*9)*s,0.3*s,0);const j=0.07*Math.sin(T*26)*Math.min(1,s*3);O.scale.set(1+j,1-j,1-j*0.5);}
    if(A.kind==='yogurt')O.rotation.set(0.25*Math.sin(T*7)*s,0.2*s,9*s);
    return;}
  const t=kf/30;
  if(A.kind==='tomato'||A.kind==='snow'){   // fica espalmado no vidro e escorrega
    const p=Math.min(1,kf/2.2);const sz=A.kind==='tomato'?1-0.8*p:1-0.55*p;const sx=A.kind==='tomato'?1-0.3*p:1+0.15*p;F.scale.set(sx,sx*(1-0.08*p),sz);
    const slide=Math.max(0,kf-6)*(A.kind==='tomato'?0.006:0.004);F.position.copy(gp(A.cu,A.cv-slide,GT/2+FRONT*sz*0.92));
    if(A.kind==='snow'&&kf>14){const tt=(kf-14)/30;F.position.addScaledVector(NRM,0.6*tt).addScaledVector(UP,-5.5*tt*tt);O.rotation.x=-tt*4;}
    return;}
  if(A.kind==='yogurt'){   // copo amachucado ressalta para trás e cai
    const p=Math.min(1,kf/2);F.scale.set(1+0.12*p,1+0.12*p,1-0.3*p);const G=-11,vy=1.4,vz=1.5;let y=A.cv+vy*t+0.5*G*t*t;const yMin=YG+0.24;let tl=t;
    if(y<yMin){tl=(vy+Math.sqrt(vy*vy+2*-G*(A.cv-yMin)))/-G;y=yMin;}
    F.position.copy(gp(A.cu+0.25*tl,y,GT/2+FRONT*(1-0.3*p)+vz*tl));O.rotation.set(-5*tl,0,2*tl);return;}
  O.visible=false;}   // balão rebenta
let handleOn=true;
function draw(st){const T=st.f/st.fps;setLevel(st.i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let u=0,kf=0;
  if(st.phase==='approach'||st.phase==='contact')u=st.u;
  else if(st.phase==='next')u=0;
  else if(st.phase==='after'){u=1;kf=st.k;}
  else{const p=st.rw/0.7;if(p<0.5){u=1;kf=1+25*(1-p/0.5);}else u=1-K.inout((p-0.5)/0.5);}
  placeObj(st,u,kf);syncMirror();buildSplat(kf);buildFly(kf);
  decal.visible=st.phase==='contact';
  const shk=kf>0&&kf<8?(8-kf)/8*0.05:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=0.6;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,255,255,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=W-50-w,y=605,h=70;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(8,4,30,0.55)');g.addColorStop(0.22,'rgba(8,4,30,0.1)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(4,2,16,0.6)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #78',series:'SPLAT TEST',tension:true,h2:'BEFORE IT HITS THE GLASS 💥',ask:'WHICH ONE LEAVES THE BIGGEST MESS?<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
