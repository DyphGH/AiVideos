// Hit0Ms "aprox" #30 (CHALLENGE #82, 21/12/2026 18:00, série TOAST CATCH) — SALTO (mecânica nova): uma torradeira retro cromada
// dispara o pão para o ar; ele sobe, dá uma cambalhota e cai num arco até um prato no balcão de um diner retro (rosa pastel +
// verde-menta, chão xadrez desfocado ao fundo). 0ms = o frame em que a face de baixo do pão (bounding box exata, já deitado)
// toca no fundo do prato. Nesse frame a palavra secreta aparece impressa no pão (decal projetada por raycast a partir da câmara).
// Depois ressalta no prato com migalhas e salpicos de manteiga / xarope / compota; rewind (volta para a torradeira) e o nível
// seguinte salta mais depressa. A câmara acompanha o voo e aproxima-se do prato.
// Níveis: torrada dourada (CRISPY), waffle (SYRUP), bagel (ROUND), torrada queimada a fumegar (MORNING, IMPOSSIBLE).
// Pergunta: BUTTER OR JAM?
// Motor: renderer/decal/paint copiados do v26; cena, objetos, cores e câmara novos.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'CRISPY',name:'🍞 GOLDEN TOAST',lc:'#ff8fb8',kind:'toast',ink:'#5a2a00',inkFill:'#ffffff',splash:'butter',pw:0.62,ph:0.26,dz:0},
  {word:'SYRUP',name:'🧇 WAFFLE',lc:'#ff8fb8',kind:'waffle',ink:'#4a1f00',inkFill:'#ffffff',splash:'syrup',pw:0.62,ph:0.26,dz:0},
  {word:'ROUND',name:'🥯 BAGEL',lc:'#ff8fb8',kind:'bagel',ink:'#4a1f00',inkFill:'#ffffff',splash:'jam',pw:0.56,ph:0.2,dz:0.29},
  {word:'MORNING',name:'🔥 BURNT TOAST',lc:'#ff8fb8',kind:'burnt',ink:'#000000',inkFill:'#ffd23f',splash:'butter',pw:0.66,ph:0.25,dz:0}];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const rnd=(()=>{let s=3021;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return cv;}
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ambiente para os reflexos do cromado: o próprio diner (teto com luzes, paredes rosa com faixa menta, chão xadrez)
{const pm=new THREE.PMREMGenerator(R);const et=tex(canvas(1024,512,(g,w,h)=>{
    const sk=g.createLinearGradient(0,0,0,h*0.5);sk.addColorStop(0,'#fff6fa');sk.addColorStop(1,'#ffc6da');g.fillStyle=sk;g.fillRect(0,0,w,h*0.5);
    for(let i=0;i<8;i++){const x=i*w/8+40,y=h*0.12;const rg=g.createRadialGradient(x,y,0,x,y,40);rg.addColorStop(0,'#ffffff');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(x-40,y-40,80,80);}
    g.fillStyle='#ffb1cc';g.fillRect(0,h*0.38,w,h*0.12);g.fillStyle='#9fe8cf';g.fillRect(0,h*0.47,w,h*0.06);g.fillStyle='#ff9cc0';g.fillRect(0,h*0.53,w,h*0.04);
    for(let y=h*0.57;y<h;y+=64)for(let x=0;x<w;x+=64){g.fillStyle=((x+y)/64|0)%2?'#8a7a88':'#f4eef0';g.fillRect(x,y,64,64);}
    const c2=document.createElement('canvas');c2.width=w;c2.height=h;const h2=c2.getContext('2d');h2.filter='blur(10px)';h2.drawImage(g.canvas,0,0);g.drawImage(c2,0,0);}));
  et.mapping=THREE.EquirectangularReflectionMapping;scene.environment=pm.fromEquirectangular(et).texture;scene.environmentIntensity=0.75;}
scene.background=new THREE.Color(0xffc3d6);
// ---------- fundo pintado: interior do diner (parede rosa, faixa menta, bancos rosa, janelas redondas, candeeiros) desfocado ----------
const BZ=-7.5,BW=24,BH=13,FY=-1.25;
{const cw=2048,ch=Math.round(2048*BH/BW);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');
  const wl=g.createLinearGradient(0,0,0,ch);wl.addColorStop(0,'#ffd7e4');wl.addColorStop(0.6,'#ffc0d5');wl.addColorStop(1,'#ffb0c9');g.fillStyle=wl;g.fillRect(0,0,cw,ch);
  // azulejos menta em baixo (lambrim) com faixa cromada
  const wy=ch*0.66;g.fillStyle='#a6ecd5';g.fillRect(0,wy,cw,ch-wy);g.strokeStyle='rgba(60,140,115,0.35)';g.lineWidth=2;
  for(let y=wy;y<ch;y+=34){g.beginPath();g.moveTo(0,y);g.lineTo(cw,y);g.stroke();}for(let x=0;x<cw;x+=34){g.beginPath();g.moveTo(x,wy);g.lineTo(x,ch);g.stroke();}
  {const lg=g.createLinearGradient(0,wy-16,0,wy+6);lg.addColorStop(0,'#ffffff');lg.addColorStop(0.5,'#b9c0cc');lg.addColorStop(1,'#eef2f6');g.fillStyle=lg;g.fillRect(0,wy-16,cw,22);}
  // faixa menta alta
  g.fillStyle='#8fe3c8';g.fillRect(0,ch*0.12,cw,26);g.fillStyle='#ff9fc2';g.fillRect(0,ch*0.12+30,cw,10);
  // janelas redondas com céu
  for(let i=0;i<5;i++){const x=180+i*430,y=ch*0.33,r=92;g.fillStyle='#d9dee6';g.beginPath();g.arc(x,y,r+14,0,2*PI);g.fill();
    const sg=g.createLinearGradient(0,y-r,0,y+r);sg.addColorStop(0,'#8fd3ff');sg.addColorStop(1,'#e8f7ff');g.fillStyle=sg;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();
    g.fillStyle='rgba(255,255,255,0.55)';g.beginPath();g.ellipse(x-30,y-35,30,14,-0.6,0,2*PI);g.fill();}
  // bancos corridos rosa (tufados) e mesas menta
  for(let i=0;i<6;i++){const x=40+i*360,y=ch*0.56;g.fillStyle='#ff7fae';g.beginPath();g.roundRect(x,y,150,ch*0.3,26);g.fill();g.fillStyle='#ff96bd';g.beginPath();g.roundRect(x+12,y+12,126,ch*0.17,20);g.fill();
    g.strokeStyle='rgba(180,40,90,0.35)';g.lineWidth=3;for(let k=1;k<4;k++){g.beginPath();g.moveTo(x+12+k*31,y+16);g.lineTo(x+12+k*31,y+ch*0.17);g.stroke();}
    g.fillStyle='#7fe0c4';g.fillRect(x+175,y+40,170,22);g.fillStyle='#c8ccd4';g.fillRect(x+254,y+62,12,ch*0.25);}
  // candeeiros pendurados
  for(let i=0;i<6;i++){const x=120+i*380,y=ch*0.2;g.strokeStyle='#555';g.lineWidth=3;g.beginPath();g.moveTo(x,0);g.lineTo(x,y);g.stroke();
    g.fillStyle='#7fe0c4';g.beginPath();g.moveTo(x-60,y+50);g.quadraticCurveTo(x,y-30,x+60,y+50);g.fill();
    const rg=g.createRadialGradient(x,y+56,0,x,y+56,120);rg.addColorStop(0,'rgba(255,250,220,0.95)');rg.addColorStop(0.3,'rgba(255,240,200,0.5)');rg.addColorStop(1,'rgba(255,230,200,0)');g.fillStyle=rg;g.fillRect(x-120,y-64,240,240);}
  const cv2=document.createElement('canvas');cv2.width=cw;cv2.height=ch;const g2=cv2.getContext('2d');g2.filter='blur(6px)';g2.drawImage(cv,0,0);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(cv2),fog:false}));back.position.set(0,FY+BH/2,BZ);scene.add(back);}
// chão xadrez preto/branco (textura já desfocada)
{const t=tex(canvas(512,512,(g)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#4a3a48':'#f6e8ee';g.fillRect(x*128,y*128,128,128);}
    const cv=g.canvas;const c2=document.createElement('canvas');c2.width=c2.height=512;const h2=c2.getContext('2d');h2.filter='blur(16px)';h2.drawImage(cv,0,0);h2.drawImage(cv,0,0);g.drawImage(c2,0,0);}));
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,3.5);
  const fl=mesh(new THREE.PlaneGeometry(24,7),new THREE.MeshStandardMaterial({map:t,roughness:0.35,envMapIntensity:0.6}),false);fl.rotation.x=-PI/2;fl.position.set(0,FY,(BZ-1.3)/2);scene.add(fl);}
scene.fog=new THREE.Fog(0xffc8da,11,22);
// ---------- balcão: fórmica rosa com confettis, friso cromado ----------
{const t=tex(canvas(1024,1024,(g)=>{g.fillStyle='#ffc2d6';g.fillRect(0,0,1024,1024);
    for(let i=0;i<2600;i++){g.fillStyle=['#ffffff','#8fe3c8','#ff8fb8','#f7a6c4','#ffe1ea'][i%5];g.globalAlpha=0.55+rnd()*0.4;g.save();g.translate(rnd()*1024,rnd()*1024);g.rotate(rnd()*PI);g.fillRect(-5,-1.5,6+rnd()*8,3);g.restore();}g.globalAlpha=1;}));
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,1.7);
  const top=mesh(new THREE.BoxGeometry(16,0.12,5.3),new THREE.MeshPhysicalMaterial({map:t,roughness:0.28,clearcoat:0.7,clearcoatRoughness:0.12,envMapIntensity:0.6}),false);top.position.set(0,-0.06,1.35);scene.add(top);
  const chrome=new THREE.MeshStandardMaterial({color:0xf4f6fa,metalness:1,roughness:0.12});
  const trim=mesh(new THREE.CylinderGeometry(0.06,0.06,16,24),chrome,false);trim.rotation.z=PI/2;trim.position.set(0,-0.04,-1.3);scene.add(trim);
  const side=mesh(new THREE.BoxGeometry(16,1.2,0.1),new THREE.MeshStandardMaterial({color:0x8fe3c8,roughness:0.5}),false);side.position.set(0,FY+0.6,-1.36);scene.add(side);}
// ---------- câmara e luzes ----------
const CAMW=new THREE.Vector3(-0.1,4.5,10.4),LOOKW=new THREE.Vector3(-0.1,0.42,0);   // largo (torradeira + prato)
const CAMC=new THREE.Vector3(1.25,3.2,6.0),LOOKC=new THREE.Vector3(0.95,0.32,0.25); // perto do prato (no 0ms)
const cam=new THREE.PerspectiveCamera(37,W/H,0.1,100);cam.position.copy(CAMW);cam.lookAt(LOOKW);
scene.add(new THREE.HemisphereLight(0xfff0f6,0xd98aa8,1.0));
const key=new THREE.DirectionalLight(0xfff3e6,2.8);key.position.set(-4,9,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:0.5,far:30});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0x9fffe0,1.3);rim.position.set(5,4,-6);scene.add(rim);
const fill=new THREE.PointLight(0xffd0e0,12,14,2);fill.position.set(2.5,3,5);scene.add(fill);
// ---------- torradeira retro cromada (sem marca) ----------
const TX=-1.05,TZ=-0.1,TH=0.86,SZ=TZ+0.13;   // centro, altura do topo, ranhura da frente
const lever=new THREE.Group();
{const chrome=new THREE.MeshStandardMaterial({color:0xf6f7fb,metalness:1,roughness:0.16});
  const pink=new THREE.MeshPhysicalMaterial({color:0xff8fb8,roughness:0.3,clearcoat:0.8});const mint=new THREE.MeshPhysicalMaterial({color:0x7fe0c4,roughness:0.3,clearcoat:0.8});
  const b=mesh(new RoundedBoxGeometry(1.2,0.78,0.86,6,0.17),chrome);b.position.set(TX,0.08+0.39,TZ);scene.add(b);
  const base=mesh(new RoundedBoxGeometry(1.3,0.1,0.94,4,0.045),pink);base.position.set(TX,0.05,TZ);scene.add(base);
  for(const [x,z] of [[-0.5,-0.33],[0.5,-0.33],[-0.5,0.33],[0.5,0.33]]){const f=mesh(new THREE.CylinderGeometry(0.05,0.06,0.03,16),pink);f.position.set(TX+x,0.015,TZ+z);scene.add(f);}
  const slotM=new THREE.MeshStandardMaterial({color:0x140a08,roughness:0.9,emissive:0x5a1800,emissiveIntensity:0.6});
  for(const z of [-0.13,0.13]){const s=mesh(new RoundedBoxGeometry(0.88,0.02,0.2,2,0.008),slotM,false);s.position.set(TX,TH-0.005,TZ+z);scene.add(s);}
  // ranhura e alavanca na frente (lado direito), botão menta à esquerda, placa rosa ao centro
  const gr=mesh(new THREE.BoxGeometry(0.05,0.42,0.02),slotM,false);gr.position.set(TX+0.42,0.46,TZ+0.432);scene.add(gr);
  const lv=mesh(new RoundedBoxGeometry(0.16,0.07,0.14,3,0.03),pink);lv.position.set(0,0,0.06);lever.add(lv);lever.position.set(TX+0.42,0.62,TZ+0.43);scene.add(lever);
  const kn=mesh(new THREE.CylinderGeometry(0.085,0.09,0.07,28),mint);kn.rotation.x=PI/2;kn.position.set(TX-0.38,0.4,TZ+0.46);scene.add(kn);
  const kp=mesh(new THREE.BoxGeometry(0.02,0.1,0.02),new THREE.MeshStandardMaterial({color:0xffffff}),false);kp.position.set(TX-0.38,0.42,TZ+0.5);scene.add(kp);
  const pl=mesh(new RoundedBoxGeometry(0.42,0.12,0.03,3,0.012),pink);pl.position.set(TX,0.62,TZ+0.43);scene.add(pl);
  for(const y of [0.2,0.27]){const ln=mesh(new THREE.BoxGeometry(0.5,0.012,0.012),pink,false);ln.position.set(TX,y,TZ+0.432);scene.add(ln);}}
// ---------- prato de loiça branca com aro rosa ----------
const PX=1.0,PZ=0.25,PT=0.035,PR0=0.62,PR1=0.86;
{const pr=[[0.001,0.0],[0.5,0.0],[0.54,0.012],[0.56,0.012],[0.58,0.0],[PR0,0.0],[PR0+0.01,PT-0.012]];
  const top=[[0.001,PT],[PR0-0.04,PT],[PR0,PT+0.006],[0.72,0.06],[0.8,0.085],[PR1,0.098],[PR1+0.012,0.09],[PR1+0.006,0.078],[0.8,0.07],[0.7,0.048],[PR0+0.02,0.022],[PR0+0.01,PT-0.012]];
  const prof=top.map(([a,b])=>new THREE.Vector2(a,b));
  const g=new THREE.LatheGeometry(prof,128);const P=g.attributes.position;const col=new Float32Array(P.count*3);
  for(let q=0;q<P.count;q++){const r=Math.hypot(P.getX(q),P.getZ(q));const cc=r>0.73&&r<0.84&&P.getY(q)>0.065?new THREE.Color('#ff7fae'):new THREE.Color('#fbfbfd');col.set([cc.r,cc.g,cc.b],3*q);}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const m=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.12,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:0.9,side:THREE.DoubleSide});
  const plate=mesh(g,m);plate.position.set(PX,0,PZ);scene.add(plate);
  const foot=mesh(new THREE.CylinderGeometry(PR0-0.02,PR0-0.05,PT,96),new THREE.MeshPhysicalMaterial({color:0xfbfbfd,roughness:0.2,clearcoat:1}));foot.position.set(PX,PT/2,PZ);scene.add(foot);}
// ---------- os pães ----------
const OBJ={};
function sliceShape(){const s=new THREE.Shape();s.moveTo(-0.36,-0.42);s.lineTo(0.36,-0.42);s.quadraticCurveTo(0.4,-0.42,0.4,-0.38);s.lineTo(0.38,0.16);
  s.bezierCurveTo(0.5,0.24,0.5,0.47,0.3,0.48);s.quadraticCurveTo(0,0.54,-0.3,0.48);s.bezierCurveTo(-0.5,0.47,-0.5,0.24,-0.38,0.16);s.lineTo(-0.4,-0.38);s.quadraticCurveTo(-0.4,-0.42,-0.36,-0.42);return s;}
function sliceFace(burnt){return tex(canvas(1024,1024,(g,w,h)=>{const S=w;const X=x=>(x+0.5)*S,Y=y=>(1-(y+0.42)/0.97)*S;
    g.fillStyle=burnt?'#120a06':'#8a4a1c';g.fillRect(0,0,w,h);
    const pts=sliceShape().getPoints(60);const cx=0,cy=0.04;
    const path=(k)=>{g.beginPath();pts.forEach((p,i)=>{const x=X(cx+(p.x-cx)*k),y=Y(cy+(p.y-cy)*k);i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();};
    if(burnt){path(0.93);const rg=g.createRadialGradient(X(0.05),Y(0.1),20,X(0),Y(0.04),S*0.5);rg.addColorStop(0,'#3a2418');rg.addColorStop(0.5,'#22140c');rg.addColorStop(1,'#0c0604');g.fillStyle=rg;g.fill();
      g.save();path(0.93);g.clip();for(let i=0;i<5000;i++){const v=rnd();g.fillStyle=v<0.6?'rgba(0,0,0,0.6)':v<0.9?'rgba(70,45,30,0.5)':'rgba(140,60,20,0.45)';g.fillRect(rnd()*w,rnd()*h,1+rnd()*5,1+rnd()*4);}
        for(let i=0;i<40;i++){const x=rnd()*w,y=rnd()*h,r=10+rnd()*40;const r2=g.createRadialGradient(x,y,0,x,y,r);r2.addColorStop(0,'rgba(120,112,108,0.45)');r2.addColorStop(1,'rgba(120,112,108,0)');g.fillStyle=r2;g.fillRect(x-r,y-r,2*r,2*r);}
        g.strokeStyle='rgba(0,0,0,0.8)';g.lineWidth=3;for(let i=0;i<14;i++){let x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd()-0.5)*80;y+=(rnd()-0.5)*80;g.lineTo(x,y);}g.stroke();}g.restore();}
    else{path(0.95);g.fillStyle='#b8651f';g.fill();path(0.9);const rg=g.createRadialGradient(X(0),Y(0.06),30,X(0),Y(0.04),S*0.46);rg.addColorStop(0,'#f2c46a');rg.addColorStop(0.55,'#e6a645');rg.addColorStop(0.85,'#cf8530');rg.addColorStop(1,'#b86a22');g.fillStyle=rg;g.fill();
      g.save();path(0.9);g.clip();for(let i=0;i<3200;i++){const x=rnd()*w,y=rnd()*h;g.fillStyle=rnd()<0.5?'rgba(120,60,10,0.35)':'rgba(255,230,160,0.35)';g.beginPath();g.ellipse(x,y,1+rnd()*5,1+rnd()*3,rnd()*PI,0,2*PI);g.fill();}
        for(let i=0;i<10;i++){const x=rnd()*w,y=rnd()*h;const r2=g.createRadialGradient(x,y,0,x,y,60+rnd()*70);r2.addColorStop(0,'rgba(150,75,15,0.35)');r2.addColorStop(1,'rgba(150,75,15,0)');g.fillStyle=r2;g.fillRect(x-130,y-130,260,260);}g.restore();}}));}
function makeSlice(burnt){const g=new THREE.ExtrudeGeometry(sliceShape(),{depth:0.09,bevelEnabled:true,bevelThickness:0.022,bevelSize:0.02,bevelSegments:3,curveSegments:40});g.translate(0,-0.04,-0.045);
  const ft=sliceFace(burnt);ft.repeat.set(1,1/0.97);ft.offset.set(0.5,0.42/0.97);
  const faceM=new THREE.MeshPhysicalMaterial({map:ft,bumpMap:ft,bumpScale:burnt?3:2,roughness:burnt?0.8:0.75,sheen:0.3,sheenColor:new THREE.Color(burnt?0x332222:0xffe0a0)});
  const sideM=new THREE.MeshStandardMaterial({color:burnt?0x0c0705:0x7a3d14,roughness:0.85});
  const o=new THREE.Group();o.add(mesh(g,[faceM,sideM]));return o;}
OBJ.toast=makeSlice(false);OBJ.burnt=makeSlice(true);
{// waffle quadrado com grelha de quadrados nas duas faces
  const o=new THREE.Group();const m=new THREE.MeshPhysicalMaterial({color:0xdc9a3e,roughness:0.55,sheen:0.4,sheenColor:new THREE.Color(0xffd590),clearcoat:0.25});
  const m2=new THREE.MeshPhysicalMaterial({color:0xc47f2a,roughness:0.6});
  const S=0.8,T=0.07,n=6,bw=0.05,bh=0.045;o.add(mesh(new RoundedBoxGeometry(S,S,T,3,0.02),m2));
  for(const sz of [1,-1])for(let i=0;i<n;i++){const p=-S/2+bw/2+i*(S-bw)/(n-1);
    const a=mesh(new RoundedBoxGeometry(bw,S,bh,2,0.018),m);a.position.set(p,0,sz*(T/2+bh/2-0.01));o.add(a);
    const b=mesh(new RoundedBoxGeometry(S,bw,bh,2,0.018),m);b.position.set(0,p,sz*(T/2+bh/2-0.01));o.add(b);}
  OBJ.waffle=o;}
{// bagel brilhante com sésamo
  const o=new THREE.Group();const Rr=0.28,rr=0.16;const g=new THREE.TorusGeometry(Rr,rr,48,96);const P=g.attributes.position;
  for(let q=0;q<P.count;q++){const z=P.getZ(q);P.setZ(q,z*0.85);}g.computeVertexNormals();
  const col=new Float32Array(P.count*3);for(let q=0;q<P.count;q++){const z=P.getZ(q)/(rr*0.85);const cc=new THREE.Color('#b8722e').lerp(new THREE.Color('#7a3c12'),Math.max(0,z)*0.55).lerp(new THREE.Color('#e9c48a'),Math.pow(Math.max(0,1-Math.abs(z)),8)*0.7);col.set([cc.r,cc.g,cc.b],3*q);}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const bt=tex(canvas(512,256,(x)=>{x.fillStyle='#808080';x.fillRect(0,0,512,256);for(let i=0;i<5000;i++){x.fillStyle=rnd()<0.5?'#6a6a6a':'#9a9a9a';x.fillRect(rnd()*512,rnd()*256,1+rnd()*3,1+rnd()*2);}}),false);bt.wrapS=bt.wrapT=THREE.RepeatWrapping;bt.repeat.set(4,2);
  o.add(mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.5,bumpMap:bt,bumpScale:1.2,clearcoat:0.35,clearcoatRoughness:0.35})));
  const sm=new THREE.MeshStandardMaterial({color:0xf6ead0,roughness:0.5});
  for(let i=0;i<150;i++){const u=rnd()*2*PI,v=0.3+rnd()*2.5;const n=new THREE.Vector3(Math.cos(v)*Math.cos(u),Math.cos(v)*Math.sin(u),Math.sin(v)*0.85).normalize();
    const p=new THREE.Vector3((Rr+rr*Math.cos(v))*Math.cos(u),(Rr+rr*Math.cos(v))*Math.sin(u),rr*Math.sin(v)*0.85);
    const s=mesh(new THREE.SphereGeometry(1,8,6),sm,false);s.scale.set(0.016,0.009,0.006);s.position.copy(p);s.lookAt(p.clone().add(n));s.rotateZ(rnd()*PI);o.add(s);}
  OBJ.bagel=o;}
// sombra de contacto suave por baixo do pão (fica mais escura e pequena quando ele se aproxima do prato)
const shT=tex(canvas(256,256,(g)=>{const rg=g.createRadialGradient(128,128,0,128,128,128);rg.addColorStop(0,'rgba(60,20,30,1)');rg.addColorStop(0.55,'rgba(60,20,30,0.55)');rg.addColorStop(1,'rgba(60,20,30,0)');g.fillStyle=rg;g.fillRect(0,0,256,256);}));
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false,opacity:0}));shadow.rotation.x=-PI/2;shadow.renderOrder=2;scene.add(shadow);
const F=new THREE.Group();scene.add(F);for(const k in OBJ){OBJ[k].visible=false;OBJ[k].rotation.order='XYZ';F.add(OBJ[k]);}
// palavra secreta (decal projetada no pão por raycast, só no 0ms)
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.4,metalness:0,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=5;
// ---------- efeitos: migalhas, salpicos, fumo ----------
const crumbM=new THREE.MeshStandardMaterial({color:0xc98a3a,roughness:0.85});const crumbs=[];for(let i=0;i<44;i++){const m=mesh(new THREE.IcosahedronGeometry(1,0),crumbM,true);scene.add(m);crumbs.push(m);}
const seedM=new THREE.MeshStandardMaterial({color:0xf6ead0,roughness:0.5});
const dropM=new THREE.MeshPhysicalMaterial({roughness:0.15,clearcoat:1,clearcoatRoughness:0.05});const drops=[];for(let i=0;i<14;i++){const m=mesh(new THREE.SphereGeometry(1,18,12),dropM,false);scene.add(m);drops.push(m);}
const SPL={butter:{c:0xffcc2e,r:0.3},syrup:{c:0xb5600f,r:0.12},jam:{c:0xd0103a,r:0.15}};
const smokeT=tex(canvas(128,128,(g)=>{const rg=g.createRadialGradient(64,64,0,64,64,64);rg.addColorStop(0,'rgba(255,255,255,0.9)');rg.addColorStop(0.5,'rgba(255,255,255,0.35)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(0,0,128,128);}));
const smokes=[];for(let i=0;i<26;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,color:0x2a2228,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);smokes.push(s);}
const LV=attempts.map(()=>{const cr=[];for(let i=0;i<44;i++){const a=rnd()*2*PI;cr.push({a,r:0.25+rnd()*0.2,v:0.5+rnd()*1.6,vy:0.8+rnd()*2.2,s:0.012+rnd()*0.022,rot:rnd()*6,seed:rnd()<0.3});}
  const dr=[];for(let i=0;i<14;i++){const a=rnd()*2*PI;dr.push({a,v:0.7+rnd()*1.3,vy:0.6+rnd()*1.6,s:0.025+rnd()*0.035});}
  const sm=[];for(let i=0;i<12;i++)sm.push({a:rnd()*2*PI,v:0.4+rnd()*0.8,vy:0.3+rnd()*0.7,s:0.3+rnd()*0.3});return {cr,dr,sm};});
let L=LV[0];
// ---------- níveis: pose inicial (na torradeira) e pose do 0ms (deitado no prato) ----------
let cur=-1;const ray=new THREE.Raycaster();const S0=new THREE.Vector3(),E0=new THREE.Vector3();const ROTF={x:-2.5*PI,z:PI+0.35};const HPK=1.8;
function boxOf(O){F.updateMatrixWorld(true);const b=new THREE.Box3();O.traverse(m=>{if(m.isMesh&&m!==decal){b.expandByObject(m,true);}});return b;}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];L=LV[i];for(const k in OBJ)OBJ[k].visible=k===A.kind;const O=OBJ[A.kind];if(decal.parent)decal.parent.remove(decal);
  F.position.set(0,0,0);F.scale.setScalar(1);O.position.set(0,0,0);O.scale.setScalar(1);
  O.rotation.set(0,0,0);let b=boxOf(O);S0.set(TX-(b.min.x+b.max.x)/2,TH+0.24-b.max.y,SZ-(b.min.z+b.max.z)/2);
  O.rotation.set(ROTF.x,0,ROTF.z);b=boxOf(O);E0.set(PX-(b.min.x+b.max.x)/2,PT-b.min.y,PZ-(b.min.z+b.max.z)/2);
  F.position.copy(E0);F.updateMatrixWorld(true);
  crumbM.color.set(A.kind==='burnt'?0x1a1210:A.kind==='waffle'?0xd8963c:A.kind==='bagel'?0xb8692a:0xd99a48);
  const sp=SPL[A.splash];dropM.color.set(sp.c);dropM.roughness=sp.r;dropM.transmission=0;
  // decal: grelha num plano perpendicular à direção da câmara do 0ms, projetada na superfície do pão
  const PC=E0.clone().add(new THREE.Vector3(0,0,A.dz));const d=CAMC.clone().sub(PC).normalize();const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),d).normalize();const upv=new THREE.Vector3().crossVectors(d,right);
  const NX=48,NY=16,pw=A.pw,ph=A.ph;const meshes=[];O.traverse(m=>{if(m.isMesh)meshes.push(m);});const pos=[],uv=[],idx=[];const inv=new THREE.Matrix4().copy(O.matrixWorld).invert();let miss=0;
  for(let a=0;a<=NX;a++)for(let bb=0;bb<=NY;bb++){const o=PC.clone().addScaledVector(right,(a/NX-0.5)*pw).addScaledVector(upv,(bb/NY-0.5)*ph).addScaledVector(d,5);ray.set(o,d.clone().negate());const hit=ray.intersectObjects(meshes,false)[0];
    if(!hit)miss++;const p=hit?hit.point.clone().addScaledVector(d,0.006):PC.clone().addScaledVector(right,(a/NX-0.5)*pw).addScaledVector(upv,(bb/NY-0.5)*ph).addScaledVector(d,0.15);p.applyMatrix4(inv);pos.push(p.x,p.y,p.z);uv.push(a/NX,bb/NY);}
  for(let a=0;a<NX;a++)for(let bb=0;bb<NY;bb++){const p=a*(NY+1)+bb,q=p+1,r2=p+NY+1,s=r2+1;idx.push(p,r2,q,q,r2,s);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();decal.geometry.dispose();decal.geometry=g;O.add(decal);
  const cw=1024,ch=Math.round(1024*ph/pw);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const x=cv.getContext('2d');
  x.textAlign='center';x.textBaseline='middle';let fu=ch*0.62;x.font=`400 ${fu}px Anton`;const w0=x.measureText(A.word).width;if(w0>cw*0.86)fu*=cw*0.86/w0;x.font=`400 ${fu}px Anton`;
  x.lineJoin='round';x.lineWidth=fu*0.14;x.strokeStyle=A.ink;x.strokeText(A.word,cw/2,ch*0.6);x.fillStyle=A.inkFill;x.fillText(A.word,cw/2,ch*0.6);
  x.font=`700 ${Math.round(fu*0.2)}px Mono`;x.lineWidth=fu*0.05;x.strokeText('★ 0 ms ★',cw/2,ch*0.12);x.fillText('★ 0 ms ★',cw/2,ch*0.12);
  if(decalM.map)decalM.map.dispose();decalM.map=tex(cv);decalM.needsUpdate=true;
  console.error('LVL '+i+' S0='+S0.toArray().map(v=>v.toFixed(3))+' E0='+E0.toArray().map(v=>v.toFixed(3))+' decal miss='+miss);}
const pathPos=(u,out=new THREE.Vector3())=>out.copy(S0).lerp(E0,u).add(new THREE.Vector3(0,HPK*4*u*(1-u),0));
const rotP=u=>K.inout(Math.max(0,Math.min(1,(u-0.06)/0.8)));
function placeObj(st,u,kf){const O=OBJ[A.kind];const T=st.f/st.fps;O.visible=true;F.scale.setScalar(1);O.position.set(0,0,0);
  if(kf<=0){pathPos(u,F.position);const q=rotP(u);O.rotation.set(ROTF.x*q,0,ROTF.z*q);
    if(u===0&&A.kind==='burnt')F.position.y+=0.004*Math.sin(T*40);   // a tremer na torradeira
    return;}
  const t=kf/30;const sq={toast:0.06,burnt:0.04,waffle:0.14,bagel:0.18}[A.kind];
  const yb=0.17*Math.exp(-3.2*t)*Math.abs(Math.sin(PI*t/0.24));const s=1-sq*Math.exp(-t*14)*Math.min(1,kf/1);
  F.position.set(E0.x+0.03*(1-Math.exp(-t*5)),E0.y+yb,E0.z);F.scale.set(1+(1-s)*0.5,s,1+(1-s)*0.5);
  O.rotation.set(ROTF.x+0.12*Math.exp(-4*t)*Math.sin(t*22),0,ROTF.z+0.05*(1-Math.exp(-t*5)));}
const tmp=new THREE.Vector3();
function buildFX(st,u,kf){const t=kf/30;const G=-9;
  crumbs.forEach((m,i)=>{const q=L.cr[i];if(kf<=0){m.visible=false;return;}m.visible=true;m.material=q.seed&&A.kind==='bagel'?seedM:crumbM;
    const vy=q.vy*(A.kind==='burnt'?1.2:1);let py=PT+0.03+vy*t+0.5*G*t*t;let tl=t;if(py<PT+q.s*0.5){tl=(vy+Math.sqrt(vy*vy+2*-G*(0.03-q.s*0.5)))/-G;py=PT+q.s*0.5;}
    const r=q.r+q.v*tl;m.position.set(E0.x+Math.cos(q.a)*r,py,E0.z+Math.sin(q.a)*r*0.8);m.scale.set(q.s,q.s*0.7,q.s*0.9);m.rotation.set(q.rot+tl*9,q.rot*2,tl*7);});
  drops.forEach((m,i)=>{const q=L.dr[i];if(kf<=0||i>=(A.kind==='burnt'?6:14)){m.visible=false;return;}m.visible=true;
    let py=PT+0.02+q.vy*t+0.5*G*t*t;let tl=t,landed=false;if(py<PT+0.004){tl=(q.vy+Math.sqrt(q.vy*q.vy+2*-G*0.016))/-G;py=PT+0.004;landed=true;}
    const r=0.34+q.v*tl;m.position.set(E0.x+Math.cos(q.a)*r,py,E0.z+Math.sin(q.a)*r*0.8);
    if(landed){const sp=Math.min(1,(t-tl)*12);m.scale.set(q.s*(1+1.2*sp),q.s*(1-0.75*sp),q.s*(1+1.2*sp));}else{const st2=1+0.3*Math.sin(t*40);m.scale.set(q.s/st2,q.s*st2,q.s/st2);}});
  // fumo da torrada queimada: rasto durante o voo + baforada no prato
  smokes.forEach((s,i)=>{s.visible=false;});
  if(A.kind!=='burnt')return;
  const T=st.f/st.fps;
  for(let j=0;j<14;j++){const s=smokes[j];const ph=((T*1.6+j/14)%1);   // fiapos que sobem do pão (ciclo contínuo)
    const lag=ph*0.08;const base=kf>0?F.position.clone():pathPos(Math.max(0,u-lag));
    const op=0.62*Math.sin(PI*ph)*(kf>0?Math.max(0.25,Math.exp(-t*0.8)):1);if(op<0.01)continue;
    s.visible=true;s.material.opacity=op;const sc=0.18+ph*0.55;s.scale.set(sc,sc,1);s.position.set(base.x+0.18*Math.sin(j*2.3+T*2)*ph+(j%3-1)*0.12,base.y+0.12+ph*0.9,base.z-0.12);}
  if(kf>0)for(let j=0;j<12;j++){const s=smokes[14+j];const q=L.sm[j];const r=0.3+q.v*(1-Math.exp(-t*3));const op=0.55*Math.exp(-t*1.4)*Math.min(1,kf/2);if(op<0.01)continue;
    s.visible=true;s.material.opacity=op;const sc=q.s*(1+t*1.5);s.scale.set(sc,sc,1);s.position.set(E0.x+Math.cos(q.a)*r,PT+0.15+q.vy*t,E0.z+Math.sin(q.a)*r*0.6);}}
// ---------- desenhar ----------
let handleOn=true;
function draw(st){const T=st.f/st.fps;setLevel(st.i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let u=0,kf=0;
  if(st.phase==='approach'||st.phase==='contact')u=st.u;
  else if(st.phase==='next')u=0;
  else if(st.phase==='after'){u=1;kf=st.k;}
  else{const p=st.rw/0.7;if(p<0.5){u=1;kf=1+25*(1-p/0.5);}else u=1-K.inout((p-0.5)/0.5);}
  placeObj(st,u,kf);buildFX(st,u,kf);
  {const h=Math.max(0,F.position.y-E0.y);const nearP=Math.hypot(F.position.x-PX,F.position.z-PZ)<0.9;const k=Math.max(0,1-h/1.6);
    shadow.visible=nearP&&k>0;shadow.material.opacity=0.55*k*k;const sc=(A.kind==='bagel'?0.75:0.95)*(1+h*0.5);shadow.scale.set(sc,sc,1);shadow.position.set(F.position.x,PT+0.003,F.position.z);}
  decal.visible=st.phase==='contact';
  lever.position.y=kf>0||u>0.03?0.62:u>0?0.3+0.32*u/0.03:0.3;
  // câmara: larga no salto, aproxima-se do prato na descida
  const cz=K.inout(Math.max(0,Math.min(1,(u-0.3)/0.7)));const shk=kf>0&&kf<7?(7-kf)/7*0.035:0;
  cam.position.copy(CAMW).lerp(CAMC,cz);cam.position.x+=Math.sin(st.f*2.1)*shk;cam.position.y+=Math.cos(st.f*2.7)*shk;cam.lookAt(tmp.copy(LOOKW).lerp(LOOKC,cz));
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,246,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=W-50-w,y=605,h=70;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(60,10,35,0.55)');g.addColorStop(0.22,'rgba(60,10,35,0.1)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,5,25,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #82',series:'TOAST CATCH',tension:true,h2:'BEFORE IT HITS THE PLATE 🍞',askStyle:{background:'#ffb3cf',color:'#4a0f2a'},
  ask:'BUTTER OR JAM? 🧈🍓<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
