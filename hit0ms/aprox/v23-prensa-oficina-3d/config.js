// Hit0Ms "aprox" #23 (CHALLENGE #75, 18/12/2026 15h) — PRESS TEST: prensa hidráulica numa oficina industrial (betão, faixas de perigo,
// prensa laranja de segurança, luz quente de cima + janelas frias ao fundo, câmara a 3/4 ligeiramente de baixo).
// 0ms = o frame em que a face de baixo do prato de aço toca no topo do objeto (topo exato pelos vértices: Box3 precise).
// Nesse frame a palavra secreta aparece IMPRESSA no objeto (DecalGeometry / placa na face do cubo). Depois esmaga:
//   abacate → rebenta em guacamole + caroço salta, panquecas → achatam e tremem (manteiga espalma),
//   cubo puzzle → estoira em cubinhos, ananás → coroa dobra, polpa rebenta + sumo.
// Código da prensa/partículas adaptado de hit0ms/longo/p04-w4-169 (cena nova).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'GUAC',kind:'avo',name:'AVOCADO',lc:'#8ad13c',ink:'#ffe14a',out:'#141c06',fin:0.3,burst:0.74,parts:['#a8cf4a','#2c4316','#c9e06a','#6f9a2a'],splat:'#9cc43e'},
  {word:'FLUFFY',kind:'pan',name:'PANCAKES',lc:'#f0a43a',ink:'#3a1605',out:'#fff1cf',fin:0.44,burst:9,parts:['#d98a2e','#ffe27a','#b8641c','#f2cf86'],splat:'#f2c94c'},
  {word:'SOLVED',kind:'cube',name:'PUZZLE CUBE',lc:'#3aa0ff',ink:'#111111',out:'#ffffff',fin:0.42,burst:0.99,parts:['#111111','#222222','#ffd500','#c8102e'],splat:null},
  {word:'SWEET',kind:'pine',name:'PINEAPPLE',lc:'#ffd23f',ink:'#2a1200',out:'#fff4c0',fin:0.34,burst:0.8,parts:['#ffd84a','#ffe98a','#f5b81a','#4f8048'],splat:'#f5c518'}];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.7;
const rnd=(()=>{let s=23;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const canvas=(w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')];};
// fundo: oficina desfocada — parede de betão cinzento-azulado, janelas altas frias, lâmpadas de sódio quentes, estantes, faixa de perigo
const FOGC='#1d232b';
{const [cv,g]=canvas(540,960);const gr=g.createLinearGradient(0,0,0,960);gr.addColorStop(0,'#0c1015');gr.addColorStop(.38,'#222a34');gr.addColorStop(.6,FOGC);gr.addColorStop(1,'#101317');g.fillStyle=gr;g.fillRect(0,0,540,960);
  g.filter='blur(9px)';for(let i=0;i<4;i++){const x=20+i*135;g.fillStyle='rgba(150,190,240,0.20)';g.fillRect(x,70,95,250);g.fillStyle='rgba(10,14,20,0.5)';g.fillRect(x+44,70,7,250);g.fillRect(x,190,95,6);}
  g.filter='blur(22px)';g.fillStyle='rgba(140,180,235,0.07)';g.beginPath();g.moveTo(40,300);g.lineTo(200,300);g.lineTo(380,760);g.lineTo(160,760);g.fill();
  g.filter='blur(6px)';for(let i=0;i<7;i++){const x=40+rnd()*460,y=380+rnd()*70;const rg=g.createRadialGradient(x,y,0,x,y,26);rg.addColorStop(0,'rgba(255,170,80,0.55)');rg.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,26,0,PI*2);g.fill();}
  g.filter='blur(7px)';for(const x0 of [-20,400]){g.fillStyle='rgba(8,10,13,0.75)';g.fillRect(x0,430,160,200);for(let k=0;k<4;k++){g.fillStyle='rgba(240,120,30,0.55)';g.fillRect(x0+10,445+k*48,140,8);}
    for(let k=0;k<14;k++){g.fillStyle=['rgba(70,120,200,.5)','rgba(240,200,60,.5)','rgba(200,60,40,.5)'][k%3];g.fillRect(x0+12+rnd()*120,455+Math.floor(rnd()*4)*48,14+rnd()*16,22);}}
  g.filter='blur(4px)';g.save();g.beginPath();g.rect(0,612,540,22);g.clip();g.fillStyle='rgba(230,180,20,0.5)';g.fillRect(0,612,540,22);g.fillStyle='rgba(10,10,10,0.6)';for(let x=-40;x<600;x+=40){g.beginPath();g.moveTo(x,634);g.lineTo(x+20,634);g.lineTo(x+40,612);g.lineTo(x+20,612);g.fill();}g.restore();
  g.filter='none';for(let i=0;i<5000;i++){g.fillStyle=rnd()<.5?'rgba(255,255,255,0.025)':'rgba(0,0,0,0.05)';g.fillRect(rnd()*540,rnd()*960,1.5,1.5);}
  scene.background=tex(cv);}
scene.fog=new THREE.Fog(FOGC,15,34);
const CAMP=new THREE.Vector3(5.6,1.0,11.4),LOOK=new THREE.Vector3(0,0.86,0);
const cam=new THREE.PerspectiveCamera(30,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
const FD=new THREE.Vector3(CAMP.x,0,CAMP.z).normalize();const FA=Math.atan2(FD.x,FD.z);   // direção "frente" (para a câmara)
const key=new THREE.DirectionalLight(0xffdcb0,3.0);key.position.set(-3.5,9,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-5,right:5,top:6,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0x8fb8ff,2.4);rim.position.set(4,5,-6);scene.add(rim);
const sodium=new THREE.PointLight(0xffa050,22,12,2);sodium.position.set(-1.2,4.2,2.4);scene.add(sodium);
const fill=new THREE.DirectionalLight(0xffe2c4,0.55);fill.position.set(4,0.5,8);scene.add(fill);
const warn=new THREE.PointLight(0xff6a10,0,9,2);warn.position.set(1.6,2.4,2.2);scene.add(warn);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- oficina: chão de betão + fita de perigo ----------
const FY=-0.95;
let concT,concB;{const [cv,g]=canvas(1024,1024);g.fillStyle='#6a6661';g.fillRect(0,0,1024,1024);
  for(let i=0;i<2600;i++){const v=80+Math.floor(rnd()*40);g.fillStyle=`rgba(${v},${v-3},${v-7},${0.08+rnd()*0.2})`;g.beginPath();g.arc(rnd()*1024,rnd()*1024,4+rnd()*40,0,PI*2);g.fill();}
  for(let i=0;i<9;i++){const x=rnd()*1024,y=rnd()*1024,r=40+rnd()*110;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(20,16,12,0.45)');rg.addColorStop(1,'rgba(20,16,12,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r);}   // manchas de óleo
  g.strokeStyle='rgba(25,22,20,0.6)';for(let i=0;i<7;i++){let x=rnd()*1024,y=rnd()*1024,a=rnd()*6.28;g.lineWidth=1+rnd()*1.5;g.beginPath();g.moveTo(x,y);for(let k=0;k<26;k++){a+=(rnd()-.5)*0.8;x+=Math.cos(a)*14;y+=Math.sin(a)*14;g.lineTo(x,y);}g.stroke();}
  g.fillStyle='rgba(30,28,26,0.5)';g.fillRect(0,510,1024,4);g.fillRect(510,0,4,1024);   // juntas de dilatação
  for(let i=0;i<30000;i++){g.fillStyle=rnd()<.5?'rgba(255,255,255,0.07)':'rgba(0,0,0,0.09)';g.fillRect(rnd()*1024,rnd()*1024,1+rnd()*2,1+rnd()*2);}
  concT=tex(cv);concT.wrapS=concT.wrapT=THREE.RepeatWrapping;concT.repeat.set(7,7);concB=tex(cv,false);concB.wrapS=concB.wrapT=THREE.RepeatWrapping;concB.repeat.set(7,7);}
const floor=mesh(new THREE.PlaneGeometry(70,70),new THREE.MeshStandardMaterial({map:concT,bumpMap:concB,bumpScale:0.6,roughness:0.88,color:0xbfbab2}),false);floor.rotation.x=-PI/2;floor.position.y=FY;scene.add(floor);
function hazardTex(w,h,step,col='#ffc400'){const [cv,g]=canvas(w,h);g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='#121212';
  for(let x=-h*2;x<w+h*2;x+=step){g.beginPath();g.moveTo(x,h);g.lineTo(x+step/2,h);g.lineTo(x+step/2+h*0.8,0);g.lineTo(x+h*0.8,0);g.closePath();g.fill();}
  for(let i=0;i<w*h/120;i++){g.fillStyle=rnd()<.6?'rgba(0,0,0,0.25)':'rgba(255,255,255,0.12)';g.fillRect(rnd()*w,rnd()*h,1+rnd()*5,1+rnd()*2);}return tex(cv);}
{const ht=hazardTex(2048,128,128);ht.wrapS=THREE.RepeatWrapping;const tm=new THREE.MeshStandardMaterial({map:ht,roughness:0.7});
  const BWt=6.6,BDt=4.8,TW_=0.26;for(const [w,x,z,r] of [[BWt,0,BDt/2,0],[BWt,0,-BDt/2,0],[BDt,BWt/2,0,PI/2],[BDt,-BWt/2,0,PI/2]]){const m=mesh(new THREE.PlaneGeometry(w+TW_,TW_),tm,false);m.rotation.set(-PI/2,0,r);m.position.set(x,FY+0.004,z);scene.add(m);}}
// ---------- prensa (estrutura laranja de segurança, prato de aço escovado) ----------
let brushed;{const [cv,g]=canvas(512,512);g.fillStyle='#6a6a6a';g.fillRect(0,0,512,512);
  for(let i=0;i<900;i++){const v=60+Math.floor(rnd()*120);g.fillStyle=`rgba(${v},${v},${v},${0.15+rnd()*0.3})`;g.fillRect(rnd()*600-80,rnd()*512,60+rnd()*300,0.7+rnd()*1.2);}brushed=tex(cv,false);brushed.wrapS=brushed.wrapT=THREE.RepeatWrapping;}
let paintR;{const [cv,g]=canvas(512,512);g.fillStyle='#808080';g.fillRect(0,0,512,512);for(let i=0;i<500;i++){const v=rnd()<.7?60:200;g.fillStyle=`rgba(${v},${v},${v},${0.2+rnd()*0.4})`;g.beginPath();g.arc(rnd()*512,rnd()*512,1+rnd()*9,0,PI*2);g.fill();}paintR=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xc4cad2,metalness:1,roughness:0.3,roughnessMap:brushed,envMapIntensity:1.5,clearcoat:0.25});
const chrome=new THREE.MeshPhysicalMaterial({color:0xe8edf2,metalness:1,roughness:0.08,envMapIntensity:2.2});
const orange=new THREE.MeshPhysicalMaterial({color:0xff6a0e,roughness:0.42,roughnessMap:paintR,metalness:0.15,clearcoat:0.5,clearcoatRoughness:0.3});
const dark=new THREE.MeshPhysicalMaterial({color:0x22252a,metalness:0.7,roughness:0.45});
const hazM=new THREE.MeshPhysicalMaterial({map:hazardTex(1024,160,110),roughness:0.5,metalness:0.1,clearcoat:0.4});
const BW=3.6,BD=2.6,BW2=BW/2,BD2=BD/2;
{const base=mesh(new RoundedBoxGeometry(BW+0.3,-FY-0.14,BD+0.3,3,0.05),orange);base.position.y=(FY-0.14)/2;scene.add(base);
  const hz=mesh(new THREE.PlaneGeometry(BW+0.1,0.34),hazM,false);hz.position.set(0,FY/2-0.1,BD/2+0.152);scene.add(hz);
  const hz2=mesh(new THREE.PlaneGeometry(BD+0.1,0.34),hazM,false);hz2.rotation.y=PI/2;hz2.position.set(BW/2+0.152,FY/2-0.1,0);scene.add(hz2);
  const bol=mesh(new THREE.BoxGeometry(BW,0.14,BD),steel);bol.position.y=-0.07;scene.add(bol);   // bolster: topo y=0
  for(const z of [-0.75,0.75]){const sl=mesh(new THREE.BoxGeometry(BW,0.004,0.07),dark,false);sl.position.set(0,0.001,z);scene.add(sl);}
  for(const [x,z] of [[-1.6,-1.1],[1.6,-1.1],[-1.6,1.1],[1.6,1.1]]){const b=mesh(new THREE.CylinderGeometry(0.07,0.07,0.04,6),dark);b.position.set(x,0.02,z);scene.add(b);}
  for(const sx of [-1,1]){const col=mesh(new RoundedBoxGeometry(0.62,9,0.62,3,0.04),orange);col.position.set(sx*2.25,FY+4.5,-0.55);scene.add(col);
    const rod=mesh(new THREE.CylinderGeometry(0.13,0.13,9,24),chrome);rod.position.set(sx*1.75,FY+4.5,-0.55);scene.add(rod);}}
const head=new THREE.Group();scene.add(head);const PW=2.9,PT=0.3,PD=2.1;
{const plate=mesh(new RoundedBoxGeometry(PW,PT,PD,3,0.025),steel);plate.position.y=PT/2;head.add(plate);   // prato: face de baixo = y 0 do grupo
  const blk=mesh(new RoundedBoxGeometry(PW-0.2,0.55,PD-0.3,3,0.04),orange);blk.position.y=PT+0.275;head.add(blk);
  const hz=mesh(new THREE.PlaneGeometry(PW-0.3,0.36),hazM,false);hz.position.set(0,PT+0.275,(PD-0.3)/2+0.003);head.add(hz);
  const hz2=mesh(new THREE.PlaneGeometry(PD-0.4,0.36),hazM,false);hz2.rotation.y=PI/2;hz2.position.set((PW-0.2)/2+0.003,PT+0.275,0);head.add(hz2);
  const beam=mesh(new RoundedBoxGeometry(5.1,0.5,0.7,3,0.04),orange);beam.position.set(0,PT+0.6,-0.55);head.add(beam);
  for(const sx of [-1,1]){const bu=mesh(new THREE.CylinderGeometry(0.26,0.26,0.6,24),dark);bu.position.set(sx*1.75,PT+0.6,-0.55);head.add(bu);}
  const ram=mesh(new THREE.CylinderGeometry(0.4,0.4,8,48),chrome);ram.position.y=PT+0.55+4;head.add(ram);
  const col=mesh(new THREE.CylinderGeometry(0.5,0.5,0.14,48),dark);col.position.y=PT+0.6;head.add(col);
  for(const [x,z] of [[-1.25,0.85],[1.25,0.85]]){const b=mesh(new THREE.CylinderGeometry(0.06,0.06,0.03,6),dark,false);b.rotation.x=0;b.position.set(x,-0.005,z);head.add(b);}}
// ---------- palavra secreta (impressa) ----------
function wordTex(A){const [cv,g]=canvas(1024,512);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  let fs=300;g.font=`400 ${fs}px Anton`;const ww=g.measureText(A.word).width;if(ww>900){fs*=900/ww;g.font=`400 ${fs}px Anton`;}
  g.strokeStyle=A.out;g.lineWidth=fs*0.12;g.strokeText(A.word,512,300);g.fillStyle=A.ink;g.fillText(A.word,512,300);
  g.font='700 64px Mono';g.lineWidth=14;g.strokeText('★ 0 ms ★',512,74);g.fillText('★ 0 ms ★',512,74);
  return tex(cv);}
function wordMat(A){const t=wordTex(A);return new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,roughness:0.55,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0.22});}
function decal(meshes,y,r,w,h,mat){const g=new THREE.Group();const p=new THREE.Vector3(FD.x*r,y,FD.z*r);const e=new THREE.Euler(0,FA,0);
  for(const m of meshes){m.updateMatrixWorld(true);const d=new THREE.Mesh(new DecalGeometry(m,p,e,new THREE.Vector3(w,h,1.4)),mat);d.renderOrder=6;g.add(d);}g.visible=false;scene.add(g);return g;}
// ---------- objetos ----------
const objs={};
const blob=(n=0.08)=>{const g=new THREE.SphereGeometry(1,72,36);const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const a=Math.atan2(z,x);const k=1+n*Math.sin(5*a+1)+n*0.6*Math.sin(9*a+2)+n*0.4*Math.sin(14*a);p.setXYZ(q,x*k,y,z*k);}g.computeVertexNormals();return g;};
{// 1 ABACATE: lathe em forma de pera (duas esferas com união suave), casca rugosa verde-escura, pézinho castanho
  const smax=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.max(a,b)+h*h*k*0.25;};const circ=(y,cy,r)=>{const d=r*r-(y-cy)**2;return d>0?Math.sqrt(d):-Math.sqrt(-d);};
  const rA=y=>Math.max(0,smax(circ(y,0.57,0.57),circ(y,1.08,0.36),0.28));const HA=1.44;
  const pts=[];for(let i=0;i<=90;i++){const y=HA*(1-Math.cos(PI*i/90))/2;pts.push(new THREE.Vector2(Math.max(0.001,rA(y)),y));}
  let skin,skinB;{const [cv,g]=canvas(1024,512);g.fillStyle='#2b4314';g.fillRect(0,0,1024,512);
    for(let i=0;i<1600;i++){g.fillStyle=['#1d2e0c','#3a5a1c','#22350e','#2a2018'][Math.floor(rnd()*4)];g.globalAlpha=0.15+rnd()*0.35;g.beginPath();g.ellipse(rnd()*1024,rnd()*512,6+rnd()*30,4+rnd()*18,rnd()*3,0,PI*2);g.fill();}
    g.globalAlpha=1;for(let i=0;i<9000;i++){g.fillStyle=rnd()<.5?'rgba(120,150,60,0.25)':'rgba(10,15,5,0.3)';g.beginPath();g.arc(rnd()*1024,rnd()*512,0.8+rnd()*2.2,0,PI*2);g.fill();}skin=tex(cv);
    const [cb,gb]=canvas(1024,512);gb.fillStyle='#808080';gb.fillRect(0,0,1024,512);for(let i=0;i<26000;i++){const v=rnd()<.5?40:210;gb.fillStyle=`rgba(${v},${v},${v},0.35)`;gb.beginPath();gb.arc(rnd()*1024,rnd()*512,1+rnd()*3.5,0,PI*2);gb.fill();}skinB=tex(cb,false);}
  const G=new THREE.Group();const m=new THREE.MeshPhysicalMaterial({map:skin,bumpMap:skinB,bumpScale:2.2,roughness:0.55,clearcoat:0.35,clearcoatRoughness:0.35,sheen:0.3,sheenColor:new THREE.Color(0x6a8a3a)});
  const body=mesh(new THREE.LatheGeometry(pts,120),m);G.add(body);
  const st=mesh(new THREE.CylinderGeometry(0.035,0.05,0.07,12),new THREE.MeshStandardMaterial({color:0x5a3a1c,roughness:0.8}));st.position.y=HA+0.02;G.add(st);
  const pulp=mesh(blob(0.07),new THREE.MeshPhysicalMaterial({color:0x6fa020,roughness:0.42,clearcoat:0.5,clearcoatRoughness:0.25,sheen:0.1,sheenColor:new THREE.Color(0xf0ffb0)}));pulp.visible=false;scene.add(pulp);
  const rimSkin=mesh(blob(0.07),new THREE.MeshPhysicalMaterial({color:0x2a4012,roughness:0.6}));rimSkin.visible=false;scene.add(rimSkin);
  const pit=mesh(new THREE.SphereGeometry(0.21,40,24),new THREE.MeshPhysicalMaterial({color:0x7a4a22,roughness:0.35,clearcoat:0.8}));pit.scale.set(1,0.9,1);pit.visible=false;scene.add(pit);
  objs.avo={G,body,pulp,rimSkin,pit,meshes:[body],dy:0.56,dr:rA(0.56),dw:0.86,dh:0.43};}
{// 2 PANQUECAS: 6 panquecas (lathe com bordo arredondado: faces tostadas, bordo claro) + manteiga
  const R0=0.7,T0=0.2,EC=0.1;const pts=[];pts.push(new THREE.Vector2(0.001,0));for(let i=1;i<=6;i++)pts.push(new THREE.Vector2((R0-EC)*i/6,0.004*Math.sin(PI*i/6)));
  for(let i=1;i<16;i++){const a=-PI/2+PI*i/16;pts.push(new THREE.Vector2(R0-EC+EC*Math.cos(a),T0/2+T0/2*Math.sin(a)));}
  for(let i=6;i>=1;i--)pts.push(new THREE.Vector2((R0-EC)*i/6,T0+0.012*Math.sin(PI*i/6)+0.01*(1-i/6)));pts.push(new THREE.Vector2(0.001,T0+0.01));
  const NPt=pts.length-1,v1=7/NPt,v2=(7+15)/NPt;
  let pT;{const [cv,g]=canvas(512,1024);const Y=v=>(1-v)*1024;
    const face=(a,b)=>{g.fillStyle='#b8641c';g.fillRect(0,Y(b),512,Y(a)-Y(b));for(let i=0;i<900;i++){g.fillStyle=['#8a4410','#d98a2e','#a85414','#e8a24a'][Math.floor(rnd()*4)];g.globalAlpha=0.25+rnd()*0.5;g.beginPath();g.ellipse(rnd()*512,Y(a)+(Y(b)-Y(a))*rnd(),3+rnd()*14,2+rnd()*8,rnd()*3,0,PI*2);g.fill();}g.globalAlpha=1;};
    face(0,v1+0.02);face(v2-0.02,1);
    const eg=g.createLinearGradient(0,Y(v1),0,Y(v2));eg.addColorStop(0,'#9a4e12');eg.addColorStop(0.22,'#d9953e');eg.addColorStop(0.5,'#ecbc6c');eg.addColorStop(0.78,'#d9953e');eg.addColorStop(1,'#9a4e12');g.fillStyle=eg;g.fillRect(0,Y(v2),512,Y(v1)-Y(v2));
    for(let i=0;i<1500;i++){g.fillStyle=rnd()<.5?'rgba(170,100,30,0.4)':'rgba(255,225,160,0.35)';g.beginPath();g.arc(rnd()*512,Y(v2)+(Y(v1)-Y(v2))*rnd(),0.8+rnd()*2.4,0,PI*2);g.fill();}pT=tex(cv);}
  const m=new THREE.MeshPhysicalMaterial({map:pT,color:0xf4c080,roughness:0.62,sheen:0.2,sheenColor:new THREE.Color(0xffe0a0),sheenRoughness:0.5});
  const geo=new THREE.LatheGeometry(pts,96);const G=new THREE.Group();const cakes=[];let y=0;
  for(let i=0;i<6;i++){const s=0.95+rnd()*0.09,sy=0.92+rnd()*0.12;const p=mesh(geo,m);p.scale.set(s,sy,s);p.position.set((rnd()-.5)*0.07,y,(rnd()-.5)*0.07);p.rotation.y=rnd()*6;G.add(p);cakes.push(p);y+=T0*sy-0.012;}
  const bm=new THREE.MeshPhysicalMaterial({color:0xffcc22,roughness:0.22,clearcoat:0.7,clearcoatRoughness:0.15,sheen:0.5,sheenColor:new THREE.Color(0xffffff),emissive:0x3a2a00,emissiveIntensity:0.25});
  const pud=mesh(new THREE.CylinderGeometry(1,1,0.012,48),new THREE.MeshPhysicalMaterial({color:0xffd24a,roughness:0.05,clearcoat:1,transparent:true,opacity:0.85}),false);pud.scale.set(0.3,1,0.27);pud.position.set(0.02,y+0.016,0);G.add(pud);
  const but=mesh(new RoundedBoxGeometry(0.36,0.14,0.32,4,0.035),bm);but.position.set(0.02,y+0.06,0);but.rotation.y=0.5;G.add(but);
  objs.pan={G,cakes,but,meshes:cakes,dy:0.62,dr:0.7,dw:1.02,dh:0.51};}
{// 3 CUBO PUZZLE 3x3 genérico (sem marca): cubinhos pretos arredondados + autocolantes baralhados
  const s=0.37,stp=0.385;const G=new THREE.Group();const C=new THREE.Group();G.add(C);C.position.y=stp+s/2;C.rotation.y=FA-0.42;
  const body=new THREE.MeshPhysicalMaterial({color:0x111214,roughness:0.35,clearcoat:0.6});const bg=new RoundedBoxGeometry(s,s,s,3,0.045);
  const sh=new THREE.Shape();{const a=0.152,r=0.045;sh.moveTo(-a+r,-a);sh.lineTo(a-r,-a);sh.quadraticCurveTo(a,-a,a,-a+r);sh.lineTo(a,a-r);sh.quadraticCurveTo(a,a,a-r,a);sh.lineTo(-a+r,a);sh.quadraticCurveTo(-a,a,-a,a-r);sh.lineTo(-a,-a+r);sh.quadraticCurveTo(-a,-a,-a+r,-a);}
  const sg=new THREE.ShapeGeometry(sh,6);const cols=[0xf4f4f4,0xffd500,0xd0142e,0xff5f00,0x0a50c8,0x00a14b];const sm=cols.map(cc=>new THREE.MeshPhysicalMaterial({color:cc,roughness:0.22,clearcoat:1,clearcoatRoughness:0.08}));
  const faces=[[1,0,0,0,PI/2,0],[-1,0,0,0,-PI/2,0],[0,1,0,-PI/2,0,0],[0,-1,0,PI/2,0,0],[0,0,1,0,0,0],[0,0,-1,0,PI,0]];const cubies=[];
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const q=new THREE.Group();q.add(mesh(bg,body));
    for(const [nx,ny,nz,rx,ry,rz] of faces){if((nx&&nx!==i)||(ny&&ny!==j)||(nz&&nz!==k)||(!nx&&!ny&&!nz))continue;const st=mesh(sg,sm[Math.floor(rnd()*6)],false);st.position.set(nx*(s/2+0.002),ny*(s/2+0.002),nz*(s/2+0.002));st.rotation.set(rx,ry,rz,'YXZ');q.add(st);}
    q.position.set(i*stp,j*stp,k*stp);C.add(q);const dir=new THREE.Vector3(i,j*0.4,k);if(dir.lengthSq()<0.01)dir.set(rnd()-.5,0,rnd()-.5);dir.normalize();
    cubies.push({q,rest:q.position.clone(),vx:0,vy:0,vz:0,dir,sp:3.0+rnd()*2.4,up:0.6+rnd()*1.8+(j+1)*0.7,spin:[(rnd()-.5)*16,(rnd()-.5)*16,(rnd()-.5)*16],s:s});}
  objs.cube={G,C,cubies,s,stp,meshes:[]};}
{// 4 ANANÁS: corpo (lathe) com padrão de escamas em losango + coroa de folhas
  const HB=1.28;const rB=y=>{const t=y/HB*2-1;return 0.5*Math.pow(Math.max(0,1-t*t),0.42)*(1-0.07*t);};
  const pts=[];for(let i=0;i<=80;i++){const y=HB*(1-Math.cos(PI*i/80))/2;pts.push(new THREE.Vector2(Math.max(0.001,rB(y)),y));}
  let pT,pB;{const [cv,g]=canvas(1024,512);const [cb,gb]=canvas(1024,512);g.fillStyle='#5a3208';g.fillRect(0,0,1024,512);gb.fillStyle='#303030';gb.fillRect(0,0,1024,512);
    const nu=17,nv=9,cw=1024/nu,ch=512/nv;
    for(let r=-1;r<=nv*2+1;r++)for(let q=-1;q<=nu;q++){const x=(q+(r%2?0.5:0))*cw,y=r*ch/2;
      const dia=(gg,fill)=>{gg.beginPath();gg.moveTo(x,y-ch*0.5);gg.lineTo(x+cw*0.5,y);gg.lineTo(x,y+ch*0.5);gg.lineTo(x-cw*0.5,y);gg.closePath();gg.fillStyle=fill;gg.fill();};
      const rg=g.createRadialGradient(x,y+ch*0.08,1,x,y,cw*0.55);rg.addColorStop(0,'#f0b83a');rg.addColorStop(0.45,'#d6901e');rg.addColorStop(0.8,'#9a5a10');rg.addColorStop(1,'#4a2a06');dia(g,rg);
      g.fillStyle='rgba(60,90,30,0.85)';g.beginPath();g.ellipse(x,y-ch*0.12,cw*0.11,ch*0.08,0,0,PI*2);g.fill();g.strokeStyle='rgba(40,25,5,0.9)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y-ch*0.05);g.lineTo(x+cw*0.04,y-ch*0.42);g.stroke();
      const rb=gb.createRadialGradient(x,y,1,x,y,cw*0.55);rb.addColorStop(0,'#e0e0e0');rb.addColorStop(0.7,'#909090');rb.addColorStop(1,'#202020');dia(gb,rb);}
    for(let i=0;i<4000;i++){g.fillStyle=rnd()<.5?'rgba(255,230,150,0.12)':'rgba(30,15,0,0.15)';g.fillRect(rnd()*1024,rnd()*512,1+rnd()*2,1+rnd()*2);}pT=tex(cv);pB=tex(cb,false);}
  const G=new THREE.Group();const body=mesh(new THREE.LatheGeometry(pts,120),new THREE.MeshPhysicalMaterial({map:pT,bumpMap:pB,bumpScale:3,roughness:0.5,clearcoat:0.25,clearcoatRoughness:0.4}));G.add(body);
  const crown=new THREE.Group();crown.position.y=HB-0.04;G.add(crown);
  const lg=new THREE.ConeGeometry(0.075,1,4,1);lg.translate(0,0.5,0);lg.scale(1,1,0.22);
  const lms=[0x3f7a3a,0x4f8a48,0x356a34,0x5a9450].map(cc=>new THREE.MeshPhysicalMaterial({color:cc,roughness:0.45,sheen:0.4,sheenColor:new THREE.Color(0x9ac0a0),clearcoat:0.3}));
  for(const [n,L,tilt,off] of [[6,0.6,0.14,0],[8,0.5,0.45,0.3],[10,0.38,0.85,0.1]])for(let i=0;i<n;i++){const a=i/n*2*PI+off;const pv=new THREE.Group();pv.rotation.y=a;const lf=mesh(lg,lms[(i+n)%4]);lf.scale.set(1,L*(0.9+rnd()*0.2),1);lf.rotation.z=-(tilt+(rnd()-.5)*0.12);lf.position.x=0.03;pv.add(lf);crown.add(pv);}
  const pulp=mesh(blob(0.09),new THREE.MeshPhysicalMaterial({color:0xffb800,roughness:0.3,clearcoat:0.8,clearcoatRoughness:0.1,sheen:0.1,sheenColor:new THREE.Color(0xfff2a0),emissive:0x4a3000,emissiveIntensity:0.25}));pulp.visible=false;scene.add(pulp);
  const rimSkin=mesh(blob(0.09),new THREE.MeshPhysicalMaterial({map:pT,roughness:0.55}));rimSkin.visible=false;scene.add(rimSkin);
  objs.pine={G,body,crown,HB,pulp,rimSkin,meshes:[body],dy:0.58,dr:rB(0.58),dw:0.84,dh:0.42};}
for(const k in objs){const o=objs[k];scene.add(o.G);o.G.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o.G,true);o.h=b.max.y;o.G.visible=false;}
// decalques (palavra impressa) — só visíveis no frame do 0ms
attempts.forEach(A=>{const o=objs[A.kind];const mat=wordMat(A);
  if(A.kind==='cube'){const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.1,0.55),mat);pl.position.set(0,-0.02,o.stp+o.s/2+0.006);pl.renderOrder=6;pl.visible=false;o.C.add(pl);o.dec=pl;}
  else o.dec=decal(o.meshes,o.dy,o.dr,o.dw,o.dh,mat);});
// ---------- mancha (splat) ----------
const splatTex=col=>{const [cv,g]=canvas(512,512);g.fillStyle=col;
  for(let i=0;i<34;i++){const a=rnd()*PI*2,d=rnd()*140,r=20+rnd()*70*(1-d/200);g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,r,0,PI*2);g.fill();}
  for(let i=0;i<46;i++){const a=rnd()*PI*2,d=165+rnd()*85;g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,3+rnd()*10,0,PI*2);g.fill();}return tex(cv);};
const splatM=new THREE.MeshPhysicalMaterial({transparent:true,roughness:0.12,clearcoat:1,depthWrite:false});const splat=new THREE.Mesh(new THREE.PlaneGeometry(1,1),splatM);splat.rotation.x=-PI/2;splat.position.y=0.004;splat.renderOrder=4;scene.add(splat);
const splatT=attempts.map(A=>A.splat?splatTex(A.splat):null);
// ---------- partículas (pedaços / sumo) ----------
const NP=90;const pM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.25,clearcoat:1});
const parts=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),pM,NP);parts.castShadow=true;scene.add(parts);
const PL=[];for(let i=0;i<NP;i++){const a=rnd()*PI*2,sp=1.6+rnd()*3.4;PL.push({vx:Math.cos(a)*sp,vz:Math.sin(a)*sp*0.8+1.6,vy:1.0+rnd()*3.6,s:0.045+Math.pow(rnd(),2)*0.13,ci:Math.floor(rnd()*4),td:rnd()*0.06,spin:rnd()*10});}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=new THREE.Vector3(),_s=new THREE.Vector3();
// física simples: chão = bolster (y 0) ou chão da oficina; teto = prato da prensa (ceil(t) = y da face de baixo, t em s desde o toque)
function ball(d,t,x0,y0,z0,t0,ceil){let x=x0,y=y0,z=z0,vx=d.vx,vy=d.vy,vz=d.vz,tl=-1;const dt=1/120;
  for(let k=0;k<t;k+=dt){vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fl=(Math.abs(x)<BW2&&Math.abs(z)<BD2)?0:FY;const hs=d.s*0.5;
    if(y<fl+hs&&vy<0){y=fl+hs;vy=-vy*0.3;vx*=0.62;vz*=0.62;if(tl<0)tl=k;}
    if(ceil&&Math.abs(x)<PW/2+hs&&Math.abs(z)<PD/2+hs){const cy=ceil(t0+k)-hs;if(y>cy){y=Math.max(fl+hs,cy);if(vy>0)vy=-vy*0.2;}}}
  return [x,y,z,tl<0?t:tl];}
// ---------- nível ----------
let cur=-1,A=null,O=null,TOP=1;const D=1.35;
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in objs)objs[k].G.visible=false;O=objs[A.kind];O.G.visible=true;TOP=O.h;
  for(let q=0;q<NP;q++)parts.setColorAt(q,new THREE.Color(A.parts[PL[q].ci]));parts.instanceColor.needsUpdate=true;
  if(splatT[i]){splatM.map=splatT[i];splatM.needsUpdate=true;}
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,top:+TOP.toFixed(4)}));}
const hyAt=kf=>TOP-(TOP-A.fin)*K.ease(Math.min(1,Math.max(0,kf)/6));
let burstK=-1;
function resetAll(){for(const k in objs){const o=objs[k];o.G.scale.set(1,1,1);o.G.position.set(0,0,0);if(o.pulp){o.pulp.visible=false;o.rimSkin.visible=false;}if(o.pit)o.pit.visible=false;
  if(o.dec)o.dec.visible=false;if(o.body)o.body.visible=true,o.body.scale.set(1,1,1);if(o.crown){o.crown.scale.set(1,1,1);o.crown.position.y=o.HB-0.04;}
  if(o.cubies)for(const cb of o.cubies){cb.q.position.copy(cb.rest);cb.q.rotation.set(0,0,0);}if(o.but){o.but.scale.set(1,1,1);}}}
function squash(kf,hy){const kind=A.kind,o=O;const t=kf/30;
  // devolve o tempo (s) desde o rebentamento, ou -1
  let kb=-1;for(let k=1;k<=kf;k++){const yy=hyAt(k);const ref=kind==='pine'?o.HB:TOP;if(yy/ref<A.burst){kb=k;break;}}
  const tb=kb>=0?(kf-kb)/30:-1;
  if(kind==='avo'){const sy=Math.max(0.05,hy/TOP);
    if(tb<0){const s=sy;o.G.scale.set(1/Math.pow(s,0.6),s,1/Math.pow(s,0.6));}
    else{o.G.visible=false;const hh=Math.max(0.03,hy*0.5);const rr=0.85+1.0*(1-sy);o.pulp.visible=true;o.pulp.scale.set(rr,hh,rr*0.92);o.pulp.position.set(0,hh*0.96,0);
      o.rimSkin.visible=true;o.rimSkin.scale.set(rr*0.97,hh*0.55,rr*0.9);o.rimSkin.position.set(0,hh*0.5,0);
      o.pit.visible=true;const [x,y,z,tl]=ball({vx:1.9,vy:1.2,vz:1.7,s:0.4},tb,0.15,Math.min(0.3,hy-0.2),0.15,kb/30,hyAt30);o.pit.position.set(x,y-0.02,z);o.pit.rotation.set(0,0,-Math.min(tb,tl)*9-Math.max(0,tb-tl)*4);}}
  else if(kind==='pan'){const w=kf>6?Math.exp(-4*(t-0.2))*Math.sin(2*PI*5.5*(t-0.2))*0.07:0;const s=Math.max(0.05,hy/TOP)*(1+w);o.G.scale.set(1/Math.pow(s,0.55),s,1/Math.pow(s,0.55));
    o.but.scale.set(1+0.9*(1-s),1,1+0.9*(1-s));}
  else if(kind==='cube'){if(tb<0){o.G.scale.set(1.01,Math.max(0.9,hy/TOP),1.01);}
    else{const C=o.C;C.updateMatrixWorld(true);for(const cb of o.cubies){const wp=cb.rest.clone().applyMatrix4(C.matrixWorld);const dw=cb.dir.clone().applyAxisAngle(new THREE.Vector3(0,1,0),C.rotation.y);
        const d={vx:dw.x*cb.sp,vy:cb.up,vz:dw.z*cb.sp+0.6,s:cb.s};const [x,y,z,tl]=ball(d,tb,wp.x,wp.y,wp.z,kb/30,hyAt30);
        const lp=C.worldToLocal(new THREE.Vector3(x,y,z));cb.q.position.copy(lp);const ta=Math.min(tb,tl)+Math.max(0,tb-tl)*0.15;cb.q.rotation.set(cb.spin[0]*ta,cb.spin[1]*ta,cb.spin[2]*ta);}}}
  else if(kind==='pine'){const cb=o.HB-0.04,ch=TOP-cb;
    if(hy>=o.HB){const cs=Math.max(0.12,(hy-cb)/ch);o.crown.scale.set(1+0.7*(1-cs),cs,1+0.7*(1-cs));}
    else{o.crown.scale.set(1.62,0.12,1.62);const sy=Math.max(0.05,hy/o.HB);o.crown.position.y=Math.max(0.02,hy-0.1);
      if(tb<0){o.body.scale.set(1/Math.pow(sy,0.6),sy,1/Math.pow(sy,0.6));}
      else{o.body.visible=false;const hh=Math.max(0.03,(hy-0.04)*0.5);const rr=0.85+1.0*(1-sy);o.pulp.visible=true;o.pulp.scale.set(rr,hh,rr*0.92);o.pulp.position.set(0,hh*0.96,0);
        o.rimSkin.visible=true;o.rimSkin.scale.set(rr*0.98,hh*0.6,rr*0.9);o.rimSkin.position.set(0,hh*0.55,0);o.crown.position.y=Math.max(0.02,hy-0.06);}}}
  return {tb,kb};}
const hyAt30=ts=>hyAt(ts*30);
let handleOn=true;
function draw(st){const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let hy=TOP+D,kf=-1;
  if(st.phase==='approach'){const u=st.u;hy=TOP+D*(1-u*u*0.35-u*0.65);}
  else if(st.phase==='contact'){hy=TOP;}
  else if(st.phase==='after')kf=st.k;
  else if(st.phase==='rewind'){const p=st.rw/0.7;if(p<0.5)kf=1+(24)*(1-p/0.5);else hy=TOP+D*K.inout((p-0.5)/0.5);}
  else hy=TOP+D;
  resetAll();O.G.visible=true;splat.visible=false;parts.visible=false;
  if(kf>=0){hy=hyAt(kf);const {tb,kb}=squash(kf,hy);
    const wet=A.kind==='avo'||A.kind==='pine';const pt=A.kind==='pan'?Math.max(0,(kf-2)/30):tb;
    if(pt>0){const nUse=A.kind==='pan'?10:A.kind==='cube'?18:NP;parts.visible=true;const y0=Math.max(0.12,hy*0.5);const t0=A.kind==='pan'?2/30:kb/30;
      for(let q=0;q<NP;q++){const d=PL[q];const tt=Math.max(0,pt-d.td);if(q>=nUse||tt<=0){_m.makeScale(1e-4,1e-4,1e-4);parts.setMatrixAt(q,_m);continue;}
        const s=d.s*(A.kind==='cube'?0.9:A.kind==='pan'?1.2:1);const [x,y,z]=ball({...d,s},tt,0,y0,0,t0+d.td,hyAt30);_e.set(d.spin*tt,d.spin*tt*0.7,0);_q.setFromEuler(_e);
        const fl=wet&&y<=s*0.7?0.45:1;_s.set(s*(wet&&tt<0.25?1:1),s*fl,s);_m.compose(_p.set(x,y,z),_q,_s);parts.setMatrixAt(q,_m);}
      parts.instanceMatrix.needsUpdate=true;}
    if(A.splat&&(tb>=0||A.kind==='pan')){splat.visible=true;const tt=A.kind==='pan'?Math.max(0,(kf-3)/30):tb;const r=(A.kind==='pan'?1.7:2.9)*Math.min(1,0.35+tt*4);splat.scale.set(r*1.2,r,1);}}
  if(st.phase==='contact')O.dec.visible=true;
  if(st.phase==='next'){const w=st.w;const s=0.5+0.5*K.ease(Math.min(1,w*1.5));const sq=0.12*Math.exp(-4*w)*Math.cos(2*PI*2.2*w);O.G.scale.set(s*(1+sq),s*(1-sq),s*(1+sq));}
  head.position.y=hy;
  warn.intensity=(st.phase==='approach'&&st.u>0.55)?10*Math.abs(Math.sin(st.f*0.9)):0;
  const shk=kf>=1&&kf<8?(8-kf)/7*0.045:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,220,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
const LY=640;
function LBL(){if(!handleOn||!A)return;c.save();c.font='400 50px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=LY,h=74;
  c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=18;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);LBL();
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #75',series:'PRESS TEST',tension:true,h2:'BEFORE THE PRESS TOUCHES IT',
  ask:'WHICH ONE SURVIVES LONGEST?<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
