// Hit0Ms "aprox" #33 (CHALLENGE #85, quarta 23/12/2026 15:00, série SPOON TEST) — COLHER: uma colher de inox enorme (sem mãos)
// desce sobre a comida num café acolhedor: mesa de madeira caramelo, parede de tijolo creme com chávenas desfocadas numa prateleira,
// luz quente da tarde a entrar pela esquerda. 0ms = o frame em que a colher toca a superfície (calibrado por raycast vertical a partir
// dos vértices mais baixos da colher: folga mínima = 0). Nesse frame a palavra secreta aparece impressa na comida (decal por raycast).
// Depois a colher afunda (a superfície cede: covinha + rebordo), fica lá um instante e sai com uma colherada (monte dentro da colher),
// deixando o buraco. Níveis: favo de mel num prato (HONEY, mel e cera a saltar), cappuccino com espuma alta e cacau (FOAM, espuma
// voa), puré de batata com manteiga a derreter (FLUFFY), areia cinética roxa num tabuleiro (BIG, IMPOSSIBLE: corta em blocos lisos).
// Pergunta: WOULD YOU TOUCH IT?   Motor: renderer/decal/partículas do v31, colher do v21; cena, comidas e luz novas.
import * as THREE from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'HONEY',name:'🍯 HONEYCOMB',kind:'comb',ink:'#5a2c00',inkFill:'#fff6dc',dw:0.78,dh:0.3,sink:0.2,tgt:[0.05,-0.12],ly:0.12,scoop:0xe8a21a},
  {word:'FOAM',name:'☕ CAPPUCCINO FOAM',kind:'foam',ink:'#4a2410',inkFill:'#ffffff',dw:0.6,dh:0.26,sink:0.3,tgt:[0.04,-0.08],ly:0.85,scoop:0xfbf4ea},
  {word:'FLUFFY',name:'🥔 MASHED POTATO',kind:'mash',ink:'#6a3a08',inkFill:'#ffffff',dw:0.8,dh:0.28,sink:0.3,tgt:[0.05,-0.1],ly:0.63,scoop:0xf4e2b0},
  {word:'BIG',name:'💜 KINETIC SAND',kind:'sand',ink:'#2a0c3e',inkFill:'#ffffff',dw:0.56,dh:0.3,sink:0.26,tgt:[0.02,-0.16],ly:0.32,scoop:0x8a52c8}];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=0.92;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);
{// ambiente quente de café (para reflexos da colher e da cerâmica)
  const env=new THREE.Scene();env.background=new THREE.Color(0xc8b49a);const bm=(col,w,h,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);env.add(m);};
  bm(new THREE.Color(7,5.2,3.4),4,4,[-5,3,-3]);bm(new THREE.Color(2.4,2.0,1.6),6,3,[2,5,5]);bm(new THREE.Color(1.5,1.3,1.1),8,4,[0,7,0]);bm(new THREE.Color(0.35,0.22,0.12),20,20,[0,-3,0]);bm(new THREE.Color(1.4,1.2,1.0),8,5,[0,2,8]);bm(new THREE.Color(1.8,1.5,1.2),6,4,[6,2,-2]);
  scene.environment=pm.fromScene(env,0.03).texture;scene.environmentIntensity=0.6;}
const rnd=(()=>{let s=3333;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return cv;}
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
scene.background=new THREE.Color(0xe9dcc6);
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
// ---------- parede de tijolo creme ao fundo (pintada e desfocada): prateleira com chávenas, luz da tarde ----------
const BZ=-2.3,BW=8,BH=4.5;
{const cw=2048,ch=Math.round(2048*BH/BW),u=cw/BW;const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');
  const Y=(y)=>ch-y*u,X=(x)=>(x+BW/2)*u;
  g.fillStyle='#d9c6a6';g.fillRect(0,0,cw,ch);
  // tijolos creme pintados (argamassa mais clara)
  const bh=0.11,bw=0.34;g.fillStyle='#b8a080';g.fillRect(0,0,cw,ch);for(let r=0;r*bh<BH;r++){for(let x=-(r%2)*bw/2;x<BW;x+=bw){const t=rnd();g.fillStyle=`rgb(${226+t*18|0},${208+t*16|0},${178+t*14|0})`;g.fillRect(x*u+4,Y((r+1)*bh)+4,bw*u-8,bh*u-8);
      if(rnd()<0.3){g.fillStyle='rgba(150,110,70,0.08)';g.fillRect(x*u+3,Y((r+1)*bh)+3,bw*u-6,bh*u-6);}}}
  // prateleira de madeira com chávenas e frascos
  const sy=1.75;g.fillStyle='#7a4a24';g.fillRect(0,Y(sy),cw,0.09*u);g.fillStyle='rgba(60,30,10,0.35)';g.fillRect(0,Y(sy)+0.09*u,cw,0.08*u);
  const cups=[['#f4ead8','#c98a4a'],['#c9763c','#f4ead8'],['#efe2c8','#8a5a32'],['#b8865a','#f6eedf'],['#f6efe2','#d29a5a']];
  for(let i=0;i<9;i++){const cx=X(-3.8+i*0.9+rnd()*0.2),w=(0.34+rnd()*0.1)*u,h=(0.26+rnd()*0.08)*u,base=Y(sy);const cc=cups[i%5];
    if(i%4===3){g.fillStyle='rgba(200,160,110,0.75)';g.fillRect(cx-w*0.35,base-h*1.6,w*0.7,h*1.6);g.fillStyle='#6a3c1c';g.fillRect(cx-w*0.38,base-h*1.75,w*0.76,h*0.2);continue;}   // frasco de café
    const cg=g.createLinearGradient(cx-w/2,0,cx+w/2,0);cg.addColorStop(0,cc[0]);cg.addColorStop(0.7,cc[0]);cg.addColorStop(1,'rgba(120,80,40,1)');g.fillStyle=cg;
    g.beginPath();g.moveTo(cx-w/2,base-h);g.lineTo(cx+w/2,base-h);g.lineTo(cx+w*0.4,base);g.lineTo(cx-w*0.4,base);g.fill();g.fillStyle=cc[1];g.fillRect(cx-w/2,base-h*0.62,w,h*0.14);
    g.strokeStyle=cc[0];g.lineWidth=0.05*u;g.beginPath();g.arc(cx+w*0.55,base-h*0.55,h*0.22,-1.2,1.2);g.stroke();}
  // chávenas maiores numa mesa ao fundo (logo atrás)
  for(let i=0;i<5;i++){const cx=X(-3.4+i*1.7+rnd()*0.3),w=(0.6+rnd()*0.15)*u,h=(0.45)*u,base=Y(0.05);const cc=cups[(i+2)%5];
    g.fillStyle='rgba(90,50,20,0.25)';g.beginPath();g.ellipse(cx,base,w*0.9,0.06*u,0,0,2*PI);g.fill();g.fillStyle=cc[0];g.beginPath();g.ellipse(cx,base,w*0.75,0.05*u,0,0,2*PI);g.fill();
    g.beginPath();g.moveTo(cx-w/2,base-h);g.quadraticCurveTo(cx-w*0.52,base,cx-w*0.25,base);g.lineTo(cx+w*0.25,base);g.quadraticCurveTo(cx+w*0.52,base,cx+w/2,base-h);g.fill();
    g.fillStyle=cc[1];g.fillRect(cx-w*0.5,base-h*0.8,w,h*0.12);g.strokeStyle=cc[0];g.lineWidth=0.07*u;g.beginPath();g.arc(cx+w*0.55,base-h*0.55,h*0.25,-1.3,1.3);g.stroke();}
  // luz quente da tarde (mancha de sol da esquerda) + bokeh de lâmpadas
  const sun=g.createRadialGradient(X(-2.5),Y(2.0),10,X(-2.5),Y(2.0),1200);sun.addColorStop(0,'rgba(255,200,120,0.55)');sun.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=sun;g.fillRect(0,0,cw,ch);
  const sh=g.createLinearGradient(0,0,cw,0);sh.addColorStop(0,'rgba(80,40,10,0)');sh.addColorStop(1,'rgba(80,40,10,0.28)');g.fillStyle=sh;g.fillRect(0,0,cw,ch);
  for(let i=0;i<22;i++){const x=rnd()*cw,y=Y(2.3+rnd()*2.2),r=20+rnd()*50;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'rgba(255,214,150,0.55)');rg.addColorStop(0.7,'rgba(255,200,130,0.3)');rg.addColorStop(1,'rgba(255,200,130,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();}
  const cv2=document.createElement('canvas');cv2.width=cw;cv2.height=ch;const g2=cv2.getContext('2d');g2.filter='blur(3px)';g2.drawImage(cv,0,0);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(cv2),fog:false,color:0xf0e4d2}));back.position.set(0,BH/2,BZ);scene.add(back);}
// ---------- mesa de madeira caramelo ----------
const wood=tex(canvas(2048,1024,(g,w,h)=>{g.fillStyle='#b8783c';g.fillRect(0,0,w,h);
  for(let p=0;p<6;p++){const y0=p*h/6;g.fillStyle=`rgba(${p%2?120:200},${p%2?70:120},${p%2?30:60},0.12)`;g.fillRect(0,y0,w,h/6);g.fillStyle='rgba(60,30,10,0.55)';g.fillRect(0,y0,w,3);}
  for(let i=0;i<420;i++){const y0=rnd()*h,a=3+rnd()*10,f=0.002+rnd()*0.008,ph=rnd()*9;g.strokeStyle=rnd()<.6?'rgba(110,58,20,1)':'rgba(222,160,96,1)';g.globalAlpha=0.06+rnd()*0.2;g.lineWidth=0.6+rnd()*2.4;g.beginPath();
    for(let x=0;x<=w;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  g.globalAlpha=1;for(let i=0;i<7;i++){const x=rnd()*w,y=rnd()*h;const rg=g.createRadialGradient(x,y,2,x,y,30);rg.addColorStop(0,'rgba(80,40,10,0.6)');rg.addColorStop(1,'rgba(80,40,10,0)');g.fillStyle=rg;g.beginPath();g.ellipse(x,y,40,16,0,0,2*PI);g.fill();}}));
wood.wrapS=wood.wrapT=THREE.RepeatWrapping;wood.repeat.set(2,2);
const table=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshPhysicalMaterial({map:wood,roughness:0.42,clearcoat:0.55,clearcoatRoughness:0.18,envMapIntensity:0.5}));
table.rotation.x=-PI/2;table.position.z=1.0;table.receiveShadow=true;scene.add(table);
// ---------- câmara e luz quente da tarde ----------
const CAMP=new THREE.Vector3(0,5.2,9.8),LOOK=new THREE.Vector3(0,0.55,0);const cam=new THREE.PerspectiveCamera(21,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
scene.add(new THREE.HemisphereLight(0xfff0dc,0x8a5a30,0.5));
const key=new THREE.DirectionalLight(0xffc98a,3.8);key.position.set(-5,5.2,-2.5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:0.5,far:20});key.shadow.radius=5;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const fill=new THREE.DirectionalLight(0xfff0e0,0.95);fill.position.set(2.5,3,8);scene.add(fill);
const glint=new THREE.PointLight(0xffe2b8,16,12,2);glint.position.set(-1.6,2.8,3.0);scene.add(glint);
// ---------- colher de inox (modelo do v21, maior) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xeef0f2,metalness:1,roughness:0.08,roughnessMap:brushed,envMapIntensity:4.2,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const BA=0.47,BC=0.17,BB=0.33,SPS=1.3,SROT=0.95,STILT=0.4;
const spoon=new THREE.Group();scene.add(spoon);spoon.rotation.set(0,SROT,STILT);spoon.scale.setScalar(SPS);
const spoonMeshes=[];
{const bg=new THREE.SphereGeometry(1,96,40,0,2*PI,PI/2,PI/2);
  const p=bg.attributes.position;for(let q=0;q<p.count;q++){let x=p.getX(q),y=p.getY(q),z=p.getZ(q);const wz=1-0.16*x;p.setXYZ(q,x*BA,y*BC+BC,z*BB*wz);}bg.computeVertexNormals();
  const bowlS=new THREE.Mesh(bg,steel);bowlS.castShadow=true;spoon.add(bowlS);spoonMeshes.push(bowlS);
  const pts=[];for(let i=0;i<=128;i++){const t=i/128*2*PI;const x=Math.cos(t);pts.push(new THREE.Vector3(x*BA,BC,Math.sin(t)*BB*(1-0.16*x)));}
  const lip=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),160,0.013,10,true),steel);lip.castShadow=true;spoon.add(lip);spoonMeshes.push(lip);
  const s=new THREE.Shape();const N=40,X0=0,X1=1.85;const wd=t=>t<0.14?0.05-0.018*(t/0.14):0.032+0.11*Math.pow((t-0.14)/0.86,1.6);
  for(let i=0;i<=N;i++){const t=i/N,x=X0+(X1-X0)*t;i?s.lineTo(x,wd(t)):s.moveTo(x,wd(t));}
  s.absarc(X1,0,wd(1),PI/2,-PI/2,true);for(let i=N;i>=0;i--){const t=i/N;s.lineTo(X0+(X1-X0)*t,-wd(t));}
  const hg=new THREE.ExtrudeGeometry(s,{depth:0.028,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:3,curveSegments:24});hg.rotateX(-PI/2);
  const handle=new THREE.Mesh(hg,steel);handle.castShadow=true;const hgp=new THREE.Group();hgp.position.set(BA-0.05,BC-0.02,0);hgp.rotation.z=0.34;hgp.add(handle);spoon.add(hgp);spoonMeshes.push(handle);}
// colherada (monte dentro da colher quando sai)
const scoopM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.5,clearcoat:0.5,clearcoatRoughness:0.2});
const scoop=(()=>{let g=prep(new THREE.IcosahedronGeometry(1,5));const P=g.attributes.position;const v=new THREE.Vector3();
  for(let q=0;q<P.count;q++){v.fromBufferAttribute(P,q);const k=1+0.12*fbm(v.x*2.5,v.y*2.5,v.z*2.5,3);let y=v.y*k;if(y<0)y*=0.6;P.setXYZ(q,v.x*k*BA*0.9,BC+y*0.17,v.z*k*BB*0.86*(1-0.16*v.x));}
  g.computeVertexNormals();const m=new THREE.Mesh(g,scoopM);m.castShadow=true;m.visible=false;spoon.add(m);return m;})();
const ray=new THREE.Raycaster();const DOWN=new THREE.Vector3(0,-1,0);
// ---------- deformação (covinha da colher) ----------
const DEF={};
function regDef(kind,m){m.geometry.computeVertexNormals();(DEF[kind]=DEF[kind]||[]).push({m,base:Float32Array.from(m.geometry.attributes.position.array),nb:Float32Array.from(m.geometry.attributes.normal.array),last:-1});}
function dent(kind,depth,cx,cy,cz,sig,rim){for(const d of DEF[kind]||[]){const key=depth+cx+cz;if(Math.abs(key-d.last)<1e-6)continue;d.last=key;const g=d.m.geometry,p=g.attributes.position.array,b=d.base;
    if(depth<=1e-5){p.set(b);g.attributes.normal.array.set(d.nb);g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;continue;}
    const S2=sig*sig,RS=(sig*0.45)**2;
    for(let q=0;q<p.length;q+=3){const x=b[q],y=b[q+1],z=b[q+2];const dx=x-cx,dz=z-cz,d2=dx*dx+dz*dz;if(d2>9*S2){p[q]=x;p[q+1]=y;p[q+2]=z;continue;}const dd=Math.sqrt(d2);
      const top=cl((y-(cy-0.35))/0.3);const e=Math.exp(-d2/S2),er=Math.exp(-((dd-sig*1.25)**2)/RS);const hh=(-depth*e+rim*depth*er)*top;
      // a parede da covinha empurra também para fora (material a ceder)
      const push=depth*0.35*e*top*(1-e);p[q]=x+(dd>1e-5?dx/dd*push:0);p[q+1]=y+hh;p[q+2]=z+(dd>1e-5?dz/dd*push:0);}
    g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();}}
// ---------- comida (cada nível num grupo com a base na mesa, centrada em x=z=0) ----------
const OBJ={};const U={};
const ceramic=(col)=>new THREE.MeshPhysicalMaterial({color:col,roughness:0.16,clearcoat:1,clearcoatRoughness:0.06});
const honeyM=new THREE.MeshPhysicalMaterial({color:0xe0900e,roughness:0.06,clearcoat:1,clearcoatRoughness:0.02,transparent:true,opacity:0.9,emissive:0x5a2a00,emissiveIntensity:0.5,envMapIntensity:1.4});
{// L1 favo de mel dourado num prato creme, mel a escorrer
  const o=new THREE.Group();const inner=new THREE.Group();o.add(inner);
  const PR=1.3,PY=0.06,PF=0.9;
  {const pr=[[0.001,0],[0.7,0],[0.74,0.02],[0.78,0],[PR-0.05,0.08],[PR,0.13],[PR-0.03,0.16],[PR-0.09,0.145],[PF+0.08,PY+0.02],[PF,PY+0.005],[PF-0.08,PY],[0.001,PY]].map(([a,b])=>new THREE.Vector2(a,b));
    let g=prep(new THREE.LatheGeometry(pr,200));g.computeVertexNormals();paintV(g,(x,y,z)=>{const r=Math.hypot(x,z);return mix('#f6ecd8','#c88a4a',sst(PR-0.16,PR-0.1,r)*0.85);});
    const plate=mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.16,clearcoat:1,clearcoatRoughness:0.06}));plate.userData.noHit=true;o.add(plate);}
  const CW=1.34,CD=0.92,CH=0.3,cs=0.072;   // largura, profundidade, altura do favo, raio das células
  // textura do topo: células hexagonais cheias de mel (paredes de cera clara)
  const hexTex=(mode)=>canvas(2048,Math.round(2048*CD/CW),(g,w,h)=>{const u=w/CW;const R=cs*u;const dx=Math.sqrt(3)*R,dy=1.5*R;
    g.fillStyle=mode==='map'?'#f2c86a':mode==='bump'?'#ffffff':'#7a7a7a';g.fillRect(0,0,w,h);
    for(let r=-1;r*dy<h+dy;r++)for(let k=-1;k*dx<w+dx;k++){const cx=k*dx+(r%2?dx/2:0),cy=r*dy;const ri=R*0.82;
      g.beginPath();for(let a=0;a<6;a++){const an=PI/6+a*PI/3;g.lineTo(cx+Math.cos(an)*ri,cy+Math.sin(an)*ri);}g.closePath();
      if(mode==='map'){const t=hsh(k,r,1);const gr=g.createRadialGradient(cx-ri*0.25,cy-ri*0.3,ri*0.05,cx,cy,ri);gr.addColorStop(0,t<0.25?'#ffd36a':'#f7b52a');gr.addColorStop(0.6,t<0.25?'#e89a1a':'#d27c0a');gr.addColorStop(1,'#9a4e04');g.fillStyle=gr;g.fill();
        g.fillStyle='rgba(255,250,220,0.55)';g.beginPath();g.ellipse(cx-ri*0.32,cy-ri*0.35,ri*0.22,ri*0.12,-0.5,0,2*PI);g.fill();}
      else if(mode==='bump'){const gr=g.createRadialGradient(cx,cy,0,cx,cy,ri);gr.addColorStop(0,'#303030');gr.addColorStop(0.75,'#404040');gr.addColorStop(1,'#b0b0b0');g.fillStyle=gr;g.fill();}
      else{g.fillStyle='#0c0c0c';g.fill();}}});
  const tMap=tex(hexTex('map')),tBump=tex(hexTex('bump'),false),tRough=tex(hexTex('rough'),false);
  const sideT=tex(canvas(1024,256,(g,w,h)=>{g.fillStyle='#e8b450';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=18+rnd()*6){g.fillStyle='rgba(150,80,10,0.4)';g.fillRect(x,0,3,h);g.fillStyle='rgba(255,236,170,0.4)';g.fillRect(x+4,0,4,h);}
    for(let i=0;i<14;i++){const x=rnd()*w,L=h*(0.3+rnd()*0.6),ww=14+rnd()*24;const lg=g.createLinearGradient(0,0,0,L);lg.addColorStop(0,'rgba(200,110,8,0.9)');lg.addColorStop(1,'rgba(200,110,8,0)');g.fillStyle=lg;g.fillRect(x,0,ww,L);}
    const t=g.createLinearGradient(0,0,0,h);t.addColorStop(0,'rgba(210,120,10,0.5)');t.addColorStop(0.3,'rgba(210,120,10,0)');t.addColorStop(1,'rgba(120,60,0,0.25)');g.fillStyle=t;g.fillRect(0,0,w,h);}));
  const topM=new THREE.MeshPhysicalMaterial({map:tMap,bumpMap:tBump,bumpScale:3,roughnessMap:tRough,roughness:1,clearcoat:1,clearcoatRoughness:0.04,emissive:0x3a1800,emissiveIntensity:0.4,envMapIntensity:1.2});
  const sideM=new THREE.MeshPhysicalMaterial({map:sideT,roughness:0.35,clearcoat:0.7,clearcoatRoughness:0.1});
  const g=new THREE.BoxGeometry(CW,CH,CD,200,6,140);g.translate(0,CH/2,0);
  {const P=g.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);
      // bordos irregulares (favo partido à mão) + topo ligeiramente ondulado
      const ex=0.03*fbm(z*4,1,3,3)+(Math.abs(x)>CW/2-0.01?0.025*(vn(z*16,y*16,1)-0.5):0),ez=0.03*fbm(x*4,2,5,3);const kx=Math.abs(x)/(CW/2),kz=Math.abs(z)/(CD/2);
      let yy=y;if(y>CH-0.001)yy=CH+0.012*fbm(x*3,0,z*3,2)-0.03*Math.max(kx,kz)**6;
      P.setXYZ(q,x*(1+ex*kx),yy+PY,z*(1+ez*kz));}}
  g.computeVertexNormals();
  const comb=new THREE.Mesh(g,[sideM,sideM,topM,sideM,sideM,sideM]);comb.castShadow=true;comb.receiveShadow=true;inner.add(comb);regDef('comb',comb);
  // mel a escorrer pela frente e pelo lado (fios) + poça no prato
  for(let i=0;i<7;i++){const x=-0.55+i*0.18+rnd()*0.06,L=0.1+rnd()*0.17;const d=mesh(new THREE.CapsuleGeometry(0.028,L,6,14),honeyM);d.position.set(x,PY+CH-L/2,CD/2+0.03);d.scale.set(1,1,0.6);d.userData.noHit=true;inner.add(d);}
  for(let i=0;i<3;i++){const z=-0.3+i*0.25,L=0.12+rnd()*0.12;const d=mesh(new THREE.CapsuleGeometry(0.026,L,6,14),honeyM);d.position.set(-CW/2-0.035,PY+CH-L/2,z);d.scale.set(0.6,1,1);d.userData.noHit=true;inner.add(d);}
  {const s=new THREE.Shape();const N=90;for(let i=0;i<=N;i++){const a=i/N*2*PI;const rx=0.86+0.07*Math.sin(a*4+1)+0.05*Math.sin(a*9),rz=0.66+0.06*Math.sin(a*5+2);i?s.lineTo(Math.cos(a)*rx,Math.sin(a)*rz+0.08):s.moveTo(Math.cos(a)*rx,Math.sin(a)*rz+0.08);}
    const pg=new THREE.ExtrudeGeometry(s,{depth:0.004,bevelEnabled:true,bevelThickness:0.016,bevelSize:0.04,bevelSegments:8,curveSegments:2});pg.rotateX(-PI/2);const pg2=prep(pg);pg2.computeVertexNormals();
    const pool=mesh(pg2,honeyM,false);pool.position.y=PY+0.002;pool.userData.noHit=true;o.add(pool);U.comb={pool};}
  o.userData.inner=inner;OBJ.comb=o;U.comb.CH=CH;U.comb.floor=(x,z)=>Math.hypot(x,z)<PF?PY+0.02:Math.hypot(x,z)<PR?0.12:0.002;}
{// L2 chávena de cappuccino creme com riscas caramelo, pires, espuma alta com cacau
  const o=new THREE.Group();const inner=new THREE.Group();o.add(inner);
  const SY=0.07,RT=0.6,RB=0.4,CHt=0.74;
  {const pr=[[0.001,0],[0.55,0],[0.6,0.02],[0.95,0.06],[1.0,0.09],[0.97,0.105],[0.6,SY],[0.001,SY]].map(([a,b])=>new THREE.Vector2(a,b));
    let g=prep(new THREE.LatheGeometry(pr,180));g.computeVertexNormals();paintV(g,(x,y,z)=>{const r=Math.hypot(x,z);return mix('#f5ead6','#c07a3a',sst(0.88,0.93,r));});
    const sau=mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.15,clearcoat:1,clearcoatRoughness:0.05}));sau.userData.noHit=true;o.add(sau);}
  {const pr=[[0.001,SY],[RB-0.04,SY],[RB,SY+0.04],[RB+0.06,SY+0.25],[RT-0.02,SY+CHt-0.04],[RT,SY+CHt],[RT-0.03,SY+CHt+0.012],[RT-0.06,SY+CHt-0.02],[RT-0.08,SY+0.3],[0.001,SY+0.1]].map(([a,b])=>new THREE.Vector2(a,b));
    let g=prep(new THREE.LatheGeometry(pr,180));g.computeVertexNormals();paintV(g,(x,y,z)=>{const r=Math.hypot(x,z);const yy=y-SY;let col=mix('#f6ecd9','#efe0c6',vn(x*6,y*6,z*6));if(r>RB&&((yy>0.5&&yy<0.56)||(yy>0.6&&yy<0.62)))col=mix('#b8692c','#a85a22',0.5);return col;});
    const cup=mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.12,clearcoat:1,clearcoatRoughness:0.04}));cup.userData.noHit=true;o.add(cup);
    const hd=mesh(new THREE.TorusGeometry(0.2,0.045,16,40,PI*1.25),ceramic(0xf6ecd9));hd.rotation.z=-PI*0.62;hd.position.set(RT+0.06,SY+0.42,0);hd.scale.set(1,1.15,1);hd.userData.noHit=true;o.add(hd);}
  // espuma: cúpula alta acima do bordo, bolhinhas, cacau ao centro
  const FR=RT-0.045,FH=0.3,FB=SY+CHt-0.03;
  const prof=[];for(let i=0;i<=70;i++){const t=i/70;const r=FR*(1-t);const y=FB+FH*Math.pow(1-Math.pow(r/FR,2.4),0.55)+(t<0.04?-0.0:0);prof.push(new THREE.Vector2(Math.max(0.0005,r),y));}
  let fg=prep(new THREE.LatheGeometry(prof,200));
  {const P=fg.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);const r=Math.hypot(x,z);const k=sst(FR,FR-0.08,r);
      P.setY(q,y+k*(0.025*fbm(x*5,1,z*5,3)+0.006*(vn(x*40,2,z*40)-0.5)));}}
  fg.computeVertexNormals();
  paintV(fg,(x,y,z)=>{const r=Math.hypot(x,z);let col=mix('#fffaf2','#efe2cc',0.6*vn(x*14,y*14,z*14));if(vn(x*60,y*60,z*60)>0.78)col=mix(col,'#e2cfb2',0.6);
    const cc=sst(0.36,0.12,r+0.05*fbm(x*6,0,z*6,2));const sp=vn(x*90,y*90,z*90);col=mix(col,sp>0.45?'#5a2c12':'#7a4020',cc*(0.7+0.3*sp));if(r>FR-0.05)col=mix(col,'#c89a66',sst(FR-0.05,FR,r)*0.7);return col;});
  const foam=mesh(fg,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.62,sheen:0.6,sheenColor:0xffffff,sheenRoughness:0.5,clearcoat:0.15}));inner.add(foam);regDef('foam',foam);
  o.userData.inner=inner;OBJ.foam=o;U.foam={FB,FH,FR};U.foam.floor=(x,z)=>{const r=Math.hypot(x,z);if(r<FR)return FB+FH*Math.pow(Math.max(0,1-Math.pow(r/FR,2.4)),0.55);if(r<RT+0.02)return SY+CHt+0.01;if(r<1.0)return SY+0.02;return 0.002;};}
{// L3 tigela de puré de batata fofo (picos em espiral), manteiga a derreter com poça dourada, pimenta
  const o=new THREE.Group();const inner=new THREE.Group();o.add(inner);
  const BR=0.92,BHt=0.46,BB0=0.5;
  {const pr=[[0.001,0],[BB0,0],[BB0+0.04,0.03],[BB0+0.2,0.13],[BR-0.03,BHt-0.03],[BR,BHt],[BR-0.03,BHt+0.015],[BR-0.06,BHt-0.01],[BB0+0.16,0.16],[0.001,0.1]].map(([a,b])=>new THREE.Vector2(a,b));
    let g=prep(new THREE.LatheGeometry(pr,200));g.computeVertexNormals();paintV(g,(x,y,z)=>{const r=Math.hypot(x,z);const outer=r>BB0+0.02&&y<BHt-0.005&&r>BB0+0.2*(y/0.13)*0.6+0.0;return y>BHt-0.01?mix('#7a4420','#6a3816',0.5):mix('#b06a30','#8a4a1e',0.5*vn(x*6,y*12,z*6)+0.4*(1-y/BHt));});
    const bowl=mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.14,clearcoat:1,clearcoatRoughness:0.05}));bowl.userData.noHit=true;o.add(bowl);}
  const MR=BR-0.05,MB=BHt-0.06,MHt=0.44;
  const prof=[];for(let i=0;i<=80;i++){const t=i/80;const r=MR*(1-t);prof.push(new THREE.Vector2(Math.max(0.0005,r),MB+MHt*Math.pow(1-Math.pow(r/MR,2),0.7)));}
  let mg=prep(new THREE.LatheGeometry(prof,220));
  {const P=mg.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);const r=Math.hypot(x,z),a=Math.atan2(z,x);const k=sst(MR,MR-0.1,r);
      const sw=0.085*Math.pow(0.5+0.5*Math.sin(a*3+r*18),3)*sst(0.05,0.3,r)+0.03*fbm(x*3.2,1,z*3.2,3)+0.012*fbm(x*12,3,z*12,2)+0.05*Math.exp(-((x+0.05)**2+(z-0.0)**2)/0.02);
      P.setY(q,y+k*sw);}}
  mg.computeVertexNormals();
  paintV(mg,(x,y,z)=>{let col=mix('#fbefc8','#f0dca6',0.5+0.6*fbm(x*8,y*8,z*8,2));if(vn(x*120,y*120,z*120)>0.9)col=mix(col,'#3a2a1a',0.7);return col;});
  const mash=mesh(mg,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.55,sheen:0.5,sheenColor:0xfff6dc,clearcoat:0.25,clearcoatRoughness:0.3}));inner.add(mash);regDef('mash',mash);
  const tmpM=new THREE.Mesh(mg);tmpM.updateMatrixWorld(true);const surf=(x,z)=>{ray.set(new THREE.Vector3(x,3,z),DOWN);const h=ray.intersectObject(tmpM,false)[0];return h?h.point.y:MB;};
  // poça de manteiga derretida a escorrer pelos picos (grelha colada à superfície)
  const butM=new THREE.MeshPhysicalMaterial({color:0xf2c230,roughness:0.05,clearcoat:1,clearcoatRoughness:0.02,transparent:true,opacity:0.88,emissive:0x5a3a00,emissiveIntensity:0.35,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  {const N=70,pos=[],idx=[],cx0=-0.28,cz0=-0.18;const inside=(x,z)=>{const dx=x-cx0,dz=z-cz0,a=Math.atan2(dz,dx);const rr=0.22+0.05*Math.sin(a*3+1)+0.07*Math.pow(Math.max(0,Math.sin(a-0.9)),6)+0.04*Math.sin(a*7);return Math.hypot(dx,dz)<rr;};
    const vid=new Int32Array((N+1)*(N+1)).fill(-1);let n=0;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=cx0-0.36+0.72*i/N,z=cz0-0.36+0.72*j/N;if(!inside(x,z))continue;vid[i*(N+1)+j]=n++;pos.push(x,surf(x,z)+0.008,z);}
    for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=vid[i*(N+1)+j],b=vid[(i+1)*(N+1)+j],c2=vid[i*(N+1)+j+1],d=vid[(i+1)*(N+1)+j+1];if(a>=0&&b>=0&&c2>=0)idx.push(a,c2,b);if(b>=0&&c2>=0&&d>=0)idx.push(b,c2,d);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const bp=mesh(g,butM,false);bp.userData.noHit=true;inner.add(bp);U.butPool=bp;}
  {const s=new THREE.Shape();const w=0.15,r=0.03;s.moveTo(-w+r,-w);s.lineTo(w-r,-w);s.quadraticCurveTo(w,-w,w,-w+r);s.lineTo(w,w-r);s.quadraticCurveTo(w,w,w-r,w);s.lineTo(-w+r,w);s.quadraticCurveTo(-w,w,-w,w-r);s.lineTo(-w,-w+r);s.quadraticCurveTo(-w,-w,-w+r,-w);
    let bg=new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:true,bevelThickness:0.025,bevelSize:0.02,bevelSegments:5,curveSegments:6});bg.rotateX(-PI/2);bg=prep(bg);
    {const P=bg.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);const k=cl((y+0.03)/0.13);P.setXYZ(q,x*(1+0.12*(1-k)),y*0.85+0.01*fbm(x*9,1,z*9,2),z*(1+0.12*(1-k)));}}bg.computeVertexNormals();
    const but=mesh(bg,new THREE.MeshPhysicalMaterial({color:0xf8d660,roughness:0.22,clearcoat:0.8,clearcoatRoughness:0.1,sheen:0.4,emissive:0x4a3000,emissiveIntensity:0.3}));
    const bx=-0.28,bz=-0.18;but.position.set(bx,surf(bx,bz)+0.0,bz);but.rotation.set(0.12,0.5,-0.1);but.userData.noHit=true;inner.add(but);U.butter=but;U.butterBase=but.position.clone();}
  o.userData.inner=inner;OBJ.mash=o;U.mash={floor:(x,z)=>{const r=Math.hypot(x,z);if(r<MR)return surf(x,z);if(r<BR+0.02)return BHt+0.01;return 0.002;}};}
{// L4 areia cinética roxa num tabuleiro creme (já cortada: faces lisas à frente e à direita)
  const o=new THREE.Group();const inner=new THREE.Group();o.add(inner);
  const TW2=1.25,TD2=0.85,TY=0.05,TWH=0.12;
  {const trM=new THREE.MeshPhysicalMaterial({color:0xf1e4cc,roughness:0.3,clearcoat:0.6,clearcoatRoughness:0.15});
    const base=mesh(new THREE.BoxGeometry(2*TW2,TY,2*TD2),trM);base.position.y=TY/2;base.userData.noHit=true;o.add(base);
    for(const [w,d,x,z] of [[2*TW2,0.06,0,TD2-0.03],[2*TW2,0.06,0,-TD2+0.03],[0.06,2*TD2,TW2-0.03,0],[0.06,2*TD2,-TW2+0.03,0]]){const b=mesh(new THREE.BoxGeometry(w,TWH,d),trM);b.position.set(x,TWH/2,z);b.userData.noHit=true;o.add(b);}}
  const SR=0.72,SH=0.5,CZ=0.3,CX=0.52;
  const prof=[];for(let i=0;i<=80;i++){const t=i/80;const r=SR*(1-t);prof.push(new THREE.Vector2(Math.max(0.0005,r),TY+SH*Math.pow(1-Math.pow(r/SR,2.2),0.6)));}
  let sg=prep(new THREE.LatheGeometry(prof,240));
  {const P=sg.attributes.position;for(let q=0;q<P.count;q++){let x=P.getX(q),y=P.getY(q),z=P.getZ(q);const r=Math.hypot(x,z);
      y+=0.02*fbm(x*3,0,z*3,2)*sst(SR,SR-0.15,r);
      // cortes lisos (blocos já tirados): plano da frente z=CZ e plano da direita x=CX
      if(z>CZ){z=CZ;}if(x>CX){x=CX;}P.setXYZ(q,x,y,z);}}
  sg=mergeVertices(sg,1e-4);sg.computeVertexNormals();
  paintV(sg,(x,y,z)=>{const g2=vn(x*160,y*160,z*160),g3=vn(x*40+3,y*40,z*40);let col=mix('#8e56cc','#6a3aa6',0.5*g3+0.2);col=mix(col,g2>0.6?'#b48ae6':'#4e2482',Math.abs(g2-0.5)*0.9);
    const cut=(z>CZ-0.002||x>CX-0.002);if(cut)col=mix(col,'#9a66d6',0.35);return col;});
  const grainT=tex(canvas(512,512,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){g.fillStyle=rnd()<0.5?'#c8c8c8':'#404040';g.fillRect(rnd()*w,rnd()*h,1.5,1.5);}}),false);grainT.wrapS=grainT.wrapT=THREE.RepeatWrapping;grainT.repeat.set(6,6);
  const sandM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.92,sheen:0.5,sheenColor:0xd8b8ff,sheenRoughness:0.7});
  // uv planar para o grão
  {const P=sg.attributes.position;const uv=new Float32Array(P.count*2);for(let q=0;q<P.count;q++){uv[q*2]=P.getX(q)+P.getZ(q)*0.5;uv[q*2+1]=P.getY(q)+P.getZ(q)*0.5;}sg.setAttribute('uv',new THREE.BufferAttribute(uv,2));sandM.bumpMap=grainT;sandM.bumpScale=1.2;}
  const sand=mesh(sg,sandM);inner.add(sand);regDef('sand',sand);
  // blocos que já foram cortados (pousados no tabuleiro) — mostram as faces lisas
  const blk=(w,h,d)=>{let g=new THREE.BoxGeometry(w,h,d,8,6,8);g=prep(g);const P=g.attributes.position;for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);if(y>h/2-0.001)P.setY(q,y+0.02*fbm(x*6,1,z*6,2));}g.computeVertexNormals();
    paintV(g,(x,y,z)=>mix('#8a52c8','#7040b0',vn(x*30,y*30,z*30)));return mesh(g,sandM.clone());};
  const b1=blk(0.32,0.22,0.24);b1.position.set(0.82,TY+0.11,0.42);b1.rotation.y=0.4;b1.userData.noHit=true;o.add(b1);
  // pedaços que se soltam quando a colher corta
  const chunks=[];for(let i=0;i<3;i++){const ch=blk(0.16+0.04*i,0.12+0.03*(i%2),0.13+0.03*i);ch.userData.noHit=true;ch.visible=false;o.add(ch);chunks.push(ch);}
  o.userData.inner=inner;OBJ.sand=o;U.sand={chunks,SR,SH,TY,floor:(x,z)=>{const r=Math.hypot(x,z);if(r<SR&&z<CZ&&x<CX)return TY+SH*Math.pow(Math.max(0,1-Math.pow(r/SR,2.2)),0.6);if(Math.abs(x)<TW2&&Math.abs(z)<TD2)return TY+0.002;return 0.002;}};}
for(const k in OBJ){OBJ[k].visible=false;scene.add(OBJ[k]);}
// ---------- partículas (do v31, chão por nível) ----------
let floorY=(x,z)=>0.002;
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
const honeyP=new Parts(60,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.05,clearcoat:1,emissive:0x3a1800,emissiveIntensity:0.4}),3);
const waxP=new Parts(50,new THREE.TetrahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.55}),7);
const foamP=new Parts(60,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.6,sheen:0.5}),9);
const cocoaP=new Parts(90,new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9}),11);
const mashP=new Parts(46,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.5,sheen:0.4}),13);
const grainP=new Parts(140,new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9}),17);
honeyP.colors(['#f0a018','#e08a0a','#ffbe3a','#d87a06']);waxP.colors(['#f6d27a','#eec060','#fde3a0','#e6b04a']);foamP.colors(['#fffaf2','#f6eadc','#ffffff']);cocoaP.colors(['#5a2c12','#7a4020','#4a220e']);
mashP.colors(['#fbefc8','#f6e4b2','#fff4d6']);grainP.colors(['#8e56cc','#6a3aa6','#b48ae6','#7a46b8']);
const ALLP=[honeyP,waxP,foamP,cocoaP,mashP,grainP];
// ---------- palavra secreta (decal por raycast, só no 0ms) ----------
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.35,metalness:0,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=6;
const DCEN={comb:new THREE.Vector3(0,0.4,0.3),foam:new THREE.Vector3(0,0.98,0.34),mash:new THREE.Vector3(0.05,0.78,0.5),sand:new THREE.Vector3(-0.1,0.38,0.32)};
// ---------- níveis / calibração do toque ----------
let cur=-1,YC=1,SX=0,SZ=0;const CPT=new THREE.Vector3(),CPL=new THREE.Vector3();
function hitMeshes(O){const L=[];O.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.visible&&!m.userData.noHit)L.push(m);});return L;}
function lowPts(){spoon.updateMatrixWorld(true);const V=[];const v=new THREE.Vector3();let mn=1e9;for(const m of spoonMeshes){const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);V.push(v.clone());mn=Math.min(mn,v.y);}}return {V,mn};}
function calib(O){const Y0=3;O.updateMatrixWorld(true);const hm=hitMeshes(O);
  // põe o ponto mais baixo da colher sobre o alvo (x,z) do nível
  spoon.position.set(0,Y0,0);let {V,mn}=lowPts();let lo=V.reduce((a,b)=>b.y<a.y?b:a);SX=A.tgt[0]-lo.x;SZ=A.tgt[1]-lo.z;
  spoon.position.set(SX,Y0,SZ);({V,mn}=lowPts());
  let g=1e9,bp=null;for(const p of V){if(p.y>mn+0.25)continue;ray.set(p,DOWN);const h=ray.intersectObjects(hm,false)[0];if(h){const d=p.y-h.point.y;if(d<g){g=d;bp=h.point.clone();}}}
  return {YC:Y0-g,bp};}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in OBJ)OBJ[k].visible=k===A.kind;const O=OBJ[A.kind];O.scale.setScalar(1);resetFood();dent(A.kind,0,0,0,0,0.2,0);O.updateMatrixWorld(true);
  floorY=U[A.kind].floor;LOOK.y=A.ly;cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);
  const cb=calib(O);YC=cb.YC;CPT.copy(cb.bp);CPL.copy(cb.bp);O.userData.inner.worldToLocal(CPL);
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
  scoopM.color.set(A.scoop);scoopM.roughness=A.kind==='comb'?0.08:A.kind==='sand'?0.9:0.55;scoopM.clearcoat=A.kind==='comb'?1:A.kind==='sand'?0:0.3;scoopM.needsUpdate=true;
  spoon.position.set(SX,YC,SZ);spoon.updateMatrixWorld(true);
  const lp=lowPts();let gap=1e9;const hm=hitMeshes(O);for(const p of lp.V){if(p.y>lp.mn+0.25)continue;ray.set(p,DOWN);const h=ray.intersectObjects(hm,false)[0];if(h)gap=Math.min(gap,p.y-h.point.y);}
  const _v=CPT.clone().project(cam);
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,YC:+YC.toFixed(5),gap0:+gap.toFixed(5),cpt:[+CPT.x.toFixed(3),+CPT.y.toFixed(3),+CPT.z.toFixed(3)],scr:[Math.round((_v.x+1)/2*W),Math.round((1-_v.y)/2*H)],miss}));}
function resetFood(){const O=OBJ[A.kind];const inn=O.userData.inner;inn.scale.set(1,1,1);inn.position.set(0,0,0);
  if(A.kind==='sand')U.sand.chunks.forEach(c2=>c2.visible=false);
  if(A.kind==='mash'){U.butter.position.copy(U.butterBase);}}
const jig=t=>Math.exp(-3*t)*Math.sin(2*PI*4.5*t);
let handleOn=true;const D=1.5;
function draw(st){const T=st.f/st.fps;setLevel(st.i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let kf=0,sy=YC+D;
  if(st.phase==='approach'||st.phase==='contact')sy=YC+D*(1-st.u);
  else if(st.phase==='next')sy=YC+D;
  else if(st.phase==='after')kf=st.k;
  else{const p=st.rw/0.7;if(p<0.5)kf=1+24*(1-p/0.5);else sy=YC+D*K.inout((p-0.5)/0.5);}
  const O=OBJ[A.kind];O.visible=true;O.scale.setScalar(1);resetFood();const inn=O.userData.inner;
  for(const p of ALLP)p.m.visible=false;scoop.visible=false;
  let dd=0;
  if(st.phase==='contact'){sy=YC-0.006;dd=0.008;}
  if(st.phase==='next')O.scale.setScalar(Math.max(0.001,K.ease(Math.min(1,st.w*1.3))));
  if(kf>0){const t=kf/30;const e1=K.ease(Math.min(1,kf/5));const tj=Math.max(0,(kf-1)/30);
    // afunda (k 1-5), fica (6-11), sai com a colherada (12-22), o buraco fica
    const lift=K.inout(cl((kf-11)/11));sy=YC-A.sink*e1+(A.sink+0.55)*lift;dd=0.008+(A.sink-0.008)*e1;scoop.visible=lift>0.02;
    const org=[CPT.x,CPT.y,CPT.z];
    if(A.kind==='comb'){inn.scale.set(1,1-0.04*e1+0.02*jig(tj),1);
      honeyP.update({origin:[org[0],org[1]-0.01,org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.3,1.8],up:[0.8,2.4],size:[0.014,0.04],n:60,spread:0.14,zb:0.35,bounce:0.05,flat:true});
      waxP.update({origin:[org[0],org[1],org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.4,2.0],up:[0.8,2.4],size:[0.01,0.026],n:50,spread:0.12,zb:0.3,bounce:0.25});
      U.comb.pool.scale.set(1+0.06*cl(t*2),1,1+0.06*cl(t*2));}
    if(A.kind==='foam'){inn.scale.set(1+0.03*e1-0.02*jig(tj),1-0.06*e1+0.05*jig(tj),1+0.03*e1-0.02*jig(tj));
      foamP.update({origin:[org[0],org[1]+0.02,org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.3,1.6],up:[0.9,2.4],size:[0.015,0.045],n:60,spread:0.15,zb:0.35,bounce:0.05,flat:true,g:7});
      cocoaP.update({origin:[org[0],org[1]+0.03,org[2]],t:Math.max(0,kf/30),speed:[0.2,1.2],up:[0.8,2.0],size:[0.005,0.011],n:90,spread:0.2,g:3.2,bounce:0.1});}
    if(A.kind==='mash'){inn.scale.set(1+0.025*e1-0.015*jig(tj),1-0.05*e1+0.04*jig(tj),1+0.025*e1-0.015*jig(tj));
      mashP.update({origin:[org[0],org[1],org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.3,1.5],up:[0.8,2.0],size:[0.02,0.05],n:46,spread:0.14,zb:0.35,bounce:0.05,flat:true});
      U.butter.position.set(U.butterBase.x-0.04*e1,U.butterBase.y-0.04*e1+0.012*jig(tj),U.butterBase.z-0.03*e1);}
    if(A.kind==='sand'){grainP.update({origin:[org[0],org[1],org[2]],t:Math.max(0,(kf-0.5)/30),speed:[0.3,1.6],up:[0.6,1.8],size:[0.006,0.016],n:140,spread:0.16,zb:0.35,bounce:0.15});
      // blocos lisos a soltarem-se do corte e a deslizarem para a frente
      const S=U.sand;const pl=[[0.18,0.36,0.3],[-0.24,0.38,0.42],[0.02,0.42,0.5]];S.chunks.forEach((ch,k)=>{const e=K.ease(cl((kf-2-k*2)/9));ch.visible=kf>2+k*2;const [px,pz,dz]=pl[k];
        ch.position.set(org[0]+px*0.6+px*0.5*e,Math.max(S.TY+0.07,org[1]-0.05-0.1*k)-(org[1]-0.05-0.1*k-S.TY-0.07)*e*0+0,org[2]+0.12+dz*e);ch.position.y=(org[1]-0.06)*(1-e)+(S.TY+0.075)*e+0.08*Math.sin(PI*e)*(1-e*0.5);ch.rotation.set(0.3*(1-e)*(k%2?1:-1),0.4*k+0.3*e,0.2*(1-e));});}}
  dent(A.kind,dd,CPL.x,CPL.y,CPL.z,A.kind==='comb'?0.17:0.2,A.kind==='comb'?0.05:A.kind==='sand'?0.1:0.22);
  spoon.position.set(SX,sy,SZ);
  decal.visible=st.phase==='contact';
  const shk=kf>=1&&kf<8?(8-kf)/7*0.025:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=0.6+T*0.05;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,215,${0.12*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 50px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=612,h=76;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#3a2212';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle='#e0a050';c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(60,30,10,0.6)');g.addColorStop(0.2,'rgba(60,30,10,0.18)');g.addColorStop(0.3,'rgba(0,0,0,0)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,20,6,0.62)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #85',series:'SPOON TEST',tension:true,h2:'BEFORE THE SPOON TOUCHES IT 🥄',ask:'WOULD YOU TOUCH IT? 🥄<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
