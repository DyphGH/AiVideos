// Hit0Ms "aprox" #09 — COLHER → PETIT GÂTEAU (lava cake) em 3D realista (three.js). Base: v07 (colher de inox, crème brûlée) + poça do v08.
// Um bolo de chocolate de centro líquido num prato de porcelana branca. Uma colher (costas da concha para baixo) desce devagar na vertical
// até ao centro do topo (cúpula). No frame do toque (0ms) aparece a palavra secreta polvilhada no topo (açúcar em pó / pó de framboesa / ouro).
// Depois: k=1-2 o topo racha (fissuras com chocolate a brilhar), a colher afunda e abre uma cratera; o chocolate derretido SOBE na cratera,
// transborda para a frente, escorre pela parede da frente do bolo e espalha-se numa poça brilhante no prato. Rewind volta tudo atrás.
// Toque exato: contacto em 3D analítico (como no v08): folga = y do vértice da colher − altura da cúpula do topo nesse (x,z); YC = posição com folga mínima 0.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// crumb = paleta do bolo; dust = pó por cima; ink = cor da palavra; lava = cor do recheio; em = brilho próprio da lava; gold = folha de ouro; ice = bola de gelado
const _A=[
  {word:'MOLTEN',crumb:['#3a1a0c','#24100a','#5a2c16'],dust:'#f4efe8',dustA:0.55,ink:'#ffffff',lava:0x2e1007,em:0x1a0500,emI:0.25,plate:0xf6f4f0},
  {word:'BERRY', crumb:['#dcc596','#b89868','#efdfbd'],dust:'#ffffff',dustA:0.15,ink:'#a8001e',lava:0xa00a26,em:0x5a0010,emI:0.35,plate:0x1e1e22,berries:true},
  {word:'GOLDEN',crumb:['#5a2e14','#3a1a0a','#7a4422'],dust:'#f4efe8',dustA:0.35,ink:'#ffffff',lava:0x9a4a08,em:0x3a1400,emI:0.3,plate:0xe8efe6},
  {word:'LEGEND',crumb:['#2c120a','#1a0a05','#4a2412'],dust:'#d9b45a',dustA:0.0,ink:'#ffd257',lava:0x2a0e06,em:0x160400,emI:0.25,plate:0xf6f4f0,gold:true,ice:true}];const MAP=[0, 1, 2, 3, 0];const attempts=MAP.map((m,i)=>({..._A[m],word:'PERFECT'}));
const D=1.15;   // distância que a colher desce até tocar
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
{const cv=document.createElement('canvas');cv.width=8;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#140d0a');gr.addColorStop(.5,'#2c2019');gr.addColorStop(1,'#0a0706');g.fillStyle=gr;g.fillRect(0,0,8,512);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;scene.background=t;}
const CAMY=7.3,CAMZ=13.4,LOOKY=0.62;const cam=new THREE.PerspectiveCamera((W>H?27*0.84:27),W/H,0.1,100);cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);
const key=new THREE.DirectionalLight(0xfff1de,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,1.6);rim.position.set(5,4,-5);scene.add(rim);
const glint=new THREE.PointLight(0xffe6c0,60,14,2);glint.position.set(1.6,3.3,-5.5);scene.add(glint);
const fill=new THREE.DirectionalLight(0xffd9b5,0.7);fill.position.set(3,1,7);scene.add(fill);
const top_=new THREE.PointLight(0xfff4e0,25,10,2);top_.position.set(-1.2,3.5,3.2);scene.add(top_);   // brilho na lava (vista da câmara)
const rnd=(()=>{let s=29;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// ---------- mesa de madeira ----------
function woodTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#5a3a22';g.fillRect(0,0,1024,512);
  for(let i=0;i<160;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?'#2e1a0c':'#8a5a36';g.globalAlpha=0.08+rnd()*0.2;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t;}
const counter=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({map:woodTex(),color:0x4a3a30,roughness:0.55}));counter.rotation.x=-PI/2;counter.receiveShadow=true;scene.add(counter);
// ---------- colher de inox (igual à do v07) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.07,roughnessMap:brushed,envMapIntensity:3.6,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const BA=0.47,BC=0.17,BB=0.33,SPS=1.15;
const spoon=new THREE.Group();scene.add(spoon);spoon.rotation.y=0.5;spoon.scale.setScalar(SPS);
{const bg=new THREE.SphereGeometry(1,96,40,0,2*PI,PI/2,PI/2);
  const p=bg.attributes.position;for(let q=0;q<p.count;q++){let x=p.getX(q),y=p.getY(q),z=p.getZ(q);const wz=1-0.16*x;p.setXYZ(q,x*BA,y*BC+BC,z*BB*wz);}bg.computeVertexNormals();
  const bowl=new THREE.Mesh(bg,steel);bowl.castShadow=true;spoon.add(bowl);
  const pts=[];for(let i=0;i<=128;i++){const t=i/128*2*PI;const x=Math.cos(t);pts.push(new THREE.Vector3(x*BA,BC,Math.sin(t)*BB*(1-0.16*x)));}
  const lip=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),160,0.013,10,true),steel);lip.castShadow=true;spoon.add(lip);
  const s=new THREE.Shape();const N=40,X0=0,X1=1.85;const wd=t=>t<0.14?0.05-0.018*(t/0.14):0.032+0.11*Math.pow((t-0.14)/0.86,1.6);
  for(let i=0;i<=N;i++){const t=i/N,x=X0+(X1-X0)*t;i?s.lineTo(x,wd(t)):s.moveTo(x,wd(t));}
  s.absarc(X1,0,wd(1),PI/2,-PI/2,true);for(let i=N;i>=0;i--){const t=i/N;s.lineTo(X0+(X1-X0)*t,-wd(t));}
  const hg=new THREE.ExtrudeGeometry(s,{depth:0.028,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:3,curveSegments:24});hg.rotateX(-PI/2);
  const handle=new THREE.Mesh(hg,steel);handle.castShadow=true;const hgp=new THREE.Group();hgp.position.set(BA-0.05,BC-0.02,0);hgp.rotation.z=0.34;hgp.add(handle);spoon.add(hgp);}
// ---------- prato de porcelana ----------
const PR=1.85,PY=0.07;   // raio do prato, cota da superfície plana do prato
const plateM=new THREE.MeshPhysicalMaterial({color:0xf6f4f0,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05});
{const pr=[new THREE.Vector2(0.001,0),new THREE.Vector2(1.0,0),new THREE.Vector2(1.05,0.02),new THREE.Vector2(1.1,0.0),new THREE.Vector2(PR-0.05,0.1),new THREE.Vector2(PR,0.16),new THREE.Vector2(PR-0.03,0.19),
  new THREE.Vector2(PR-0.1,0.17),new THREE.Vector2(1.35,PY+0.005),new THREE.Vector2(1.25,PY),new THREE.Vector2(0.001,PY)];
  const g=new THREE.LatheGeometry(pr,200);const m=new THREE.Mesh(g,plateM);m.castShadow=true;m.receiveShadow=true;scene.add(m);}
// ---------- bolo ----------
const RB=0.98,RT=0.9,YT=PY+0.86,DOME=0.07,E=0.06,E2=0.16;   // raio da base, raio do topo, cota do bordo, cúpula, arredondamento do bordo
const capH0=r=>{const q=Math.max(0,(r-(RT-E2))/E2);return YT+DOME*(1-(r/RT)**2)-E*q*q;};
const cake=new THREE.Group();scene.add(cake);
// textura das paredes (miolo cozido, poroso)
let sideT,sideB,topB;
function crumbCanvas(P,w,h,seed){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  g.fillStyle=P[0];g.fillRect(0,0,w,h);
  for(let i=0;i<260;i++){const x=r()*w,y=r()*h,rr=10+r()*60;const gr=g.createRadialGradient(x,y,0,x,y,rr);const col=r()<.5?P[1]:P[2];gr.addColorStop(0,col);gr.addColorStop(1,col+'00');g.globalAlpha=0.3+r()*0.4;g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  for(let i=0;i<9000;i++){g.globalAlpha=0.25+r()*0.5;g.fillStyle=r()<.6?P[1]:P[2];const x=r()*w,y=r()*h,rr=0.6+r()*r()*3.2;g.beginPath();g.arc(x,y,rr,0,PI*2);g.fill();}
  g.globalAlpha=1;return cv;}
{const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,1024,1024);
  for(let i=0;i<14000;i++){const v=rnd()<.55?40:200;g.fillStyle=`rgba(${v},${v},${v},${0.3+rnd()*0.5})`;g.beginPath();g.arc(rnd()*1024,rnd()*1024,0.8+rnd()*rnd()*4,0,PI*2);g.fill();}
  sideB=tex(cv,false);sideB.wrapS=sideB.wrapT=THREE.RepeatWrapping;sideB.repeat.set(4,1);topB=tex(cv,false);}
const sideM=new THREE.MeshStandardMaterial({roughness:0.9,bumpMap:sideB,bumpScale:2.2});
{const pr=[new THREE.Vector2(0.001,PY),new THREE.Vector2(RB-0.02,PY),new THREE.Vector2(RB,PY+0.025)];for(let i=1;i<=24;i++){const t=i/24;pr.push(new THREE.Vector2(RB+(RT-RB)*t+0.008*Math.sin(t*PI),PY+0.025+(YT-E-PY-0.025)*t));}
  const g=new THREE.LatheGeometry(pr,200);const m=new THREE.Mesh(g,sideM);m.castShadow=true;m.receiveShadow=true;cake.add(m);}
const sideR=y=>RB+(RT-RB)*Math.min(1,Math.max(0,(y-PY-0.025)/(YT-E-PY-0.025)));
// topo: grelha polar deformável, UV planar (u=x, v=-z) → no canvas, "para baixo" = para a câmara
const TS=1024,cu=x=>(x+RT)/(2*RT)*TS,cv_=z=>(z+RT)/(2*RT)*TS;
const CNR=60,CNA=220;const capG=new THREE.BufferGeometry();
{const n=1+CNR*CNA;const uv=new Float32Array(n*2),pos=new Float32Array(n*3),idx=[];uv[0]=0.5;uv[1]=0.5;
  for(let i=1;i<=CNR;i++)for(let j=0;j<CNA;j++){const r=i/CNR*RT,a=j/CNA*2*PI,q=1+(i-1)*CNA+j;uv[2*q]=0.5+r*Math.cos(a)/(2*RT);uv[2*q+1]=0.5-r*Math.sin(a)/(2*RT);}
  for(let j=0;j<CNA;j++)idx.push(0,1+(j+1)%CNA,1+j);
  for(let i=1;i<CNR;i++)for(let j=0;j<CNA;j++){const a=1+(i-1)*CNA+j,b=1+(i-1)*CNA+(j+1)%CNA,cc=1+i*CNA+j,d=1+i*CNA+(j+1)%CNA;idx.push(a,b,cc,b,d,cc);}
  capG.setAttribute('position',new THREE.BufferAttribute(pos,3));capG.setAttribute('uv',new THREE.BufferAttribute(uv,2));capG.setIndex(idx);}
const capM=new THREE.MeshStandardMaterial({roughness:0.88,bumpMap:topB,bumpScale:1.6});
const cap=new THREE.Mesh(capG,capM);cap.castShadow=true;cap.receiveShadow=true;cake.add(cap);
const PX=0.0,PZ=-0.04;   // onde a concha toca no topo
let DEP=0;   // profundidade da cratera (atual)
const crater=(x,z)=>{const d2=(x-PX)**2+(z-PZ)**2;return DEP*Math.exp(-d2/(0.3*0.3));};
const capY=(x,z)=>capH0(Math.hypot(x,z))-crater(x,z);
function shapeCap(){const p=capG.attributes.position;p.setXYZ(0,0,capY(0,0),0);
  for(let i=1;i<=CNR;i++)for(let j=0;j<CNA;j++){const r=i/CNR*RT,a=j/CNA*2*PI,x=r*Math.cos(a),z=r*Math.sin(a);p.setXYZ(1+(i-1)*CNA+j,x,capY(x,z),z);}
  p.needsUpdate=true;capG.computeVertexNormals();capG.computeBoundingSphere();}
// textura do topo: miolo + pó + (palavra) + (fissuras)
function topCanvas(word,stage,seed){const P=A.crumb;const cv=crumbCanvas(P,TS,TS,seed);const g=cv.getContext('2d');let s=seed+5;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  // crosta do topo ligeiramente mais escura e brilhante no bordo
  {const gr=g.createRadialGradient(TS/2,TS/2,TS*0.3,TS/2,TS/2,TS*0.5);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,0.35)');g.fillStyle=gr;g.fillRect(0,0,TS,TS);}
  if(A.dustA>0){for(let i=0;i<26000;i++){const x=r()*TS,y=r()*TS;const d=Math.hypot(x-TS/2,y-TS/2)/(TS/2);if(d>0.97)continue;g.globalAlpha=A.dustA*(0.25+r()*0.75)*(1-0.6*d*d);g.fillStyle=A.dust;g.beginPath();g.arc(x,y,0.6+r()*r()*2.6,0,PI*2);g.fill();}
    for(let i=0;i<40;i++){const x=TS/2+(r()-.5)*TS*0.8,y=TS/2+(r()-.5)*TS*0.8,rr=30+r()*90;if(Math.hypot(x-TS/2,y-TS/2)>TS*0.4)continue;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,A.dust);gr.addColorStop(1,A.dust+'00');g.globalAlpha=A.dustA*0.35;g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}}
  if(A.gold){for(let i=0;i<26;i++){const x=TS/2+(r()-.5)*TS*0.75,y=TS/2+(r()-.5)*TS*0.75;if(Math.hypot(x-TS/2,y-TS/2)>TS*0.42)continue;const n=5+Math.floor(r()*4),sz=10+r()*30;
      g.globalAlpha=0.95;const gr=g.createLinearGradient(x-sz,y-sz,x+sz,y+sz);gr.addColorStop(0,'#fff2a8');gr.addColorStop(0.5,'#e0a828');gr.addColorStop(1,'#a8701a');g.fillStyle=gr;g.beginPath();
      for(let q=0;q<n;q++){const a=q/n*2*PI+r()*0.6,rr=sz*(0.4+r()*0.8);q?g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):g.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();}}
  g.globalAlpha=1;
  if(word){// palavra polvilhada (esticada na vertical para compensar o escorço da câmara)
    const x0=cu(0.0),y0=cv_(0.43);let fpx=190;g.font=`400 ${fpx}px Anton`;const mw=TS*0.56,w0=g.measureText(word).width;if(w0>mw)fpx*=mw/w0;
    const off=document.createElement('canvas');off.width=off.height=TS;const o=off.getContext('2d');o.textAlign='center';o.textBaseline='middle';o.font=`400 ${fpx}px Anton`;o.fillStyle='#fff';
    o.save();o.translate(x0,y0);o.scale(1,1.45);o.fillText(word,0,0);o.font=`700 ${fpx*0.2}px Mono`;o.fillText('★ 0 ms ★',0,-fpx*0.66);o.restore();
    // pó: muitos grãos só dentro das letras
    const md=o.getImageData(0,0,TS,TS).data;g.fillStyle=A.ink;
    for(let i=0;i<180000;i++){const x=r()*TS,y=r()*TS;const q=(Math.floor(y)*TS+Math.floor(x))*4+3;if(md[q]<128)continue;g.globalAlpha=0.55+r()*0.45;g.beginPath();g.arc(x,y,0.8+r()*r()*2.4,0,PI*2);g.fill();}
    g.globalAlpha=0.55;g.shadowColor=A.ink;g.shadowBlur=6;g.drawImage(off,0,0);g.globalCompositeOperation='source-atop';g.shadowBlur=0;
    g.globalCompositeOperation='source-over';g.globalAlpha=1;
    // recolorir a máscara branca na cor da tinta
    const tint=document.createElement('canvas');tint.width=tint.height=TS;const tg=tint.getContext('2d');tg.drawImage(off,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle=A.ink;tg.fillRect(0,0,TS,TS);
    g.globalAlpha=A.ink==='#ffffff'?0.6:0.85;g.drawImage(tint,0,0);g.globalAlpha=1;
    if(A.gold){g.globalAlpha=0.5;g.globalCompositeOperation='lighter';g.filter='blur(6px)';g.drawImage(tint,0,0);g.filter='none';g.globalCompositeOperation='source-over';g.globalAlpha=1;}}
  if(stage>0){// fissuras a partir do toque, com chocolate líquido a brilhar lá dentro
    let s2=999;const r2=()=>{s2=(s2*16807)%2147483647;return s2/2147483647;};const lc='#'+new THREE.Color(A.lava).getHexString();
    const walk=(x,z,dir,len,w,dep)=>{const ps=[[cu(x),cv_(z)]];let L=0;while(L<len){const st=0.03+r2()*0.03;dir+=(r2()-.5)*0.7;x+=Math.cos(dir)*st;z+=Math.sin(dir)*st;L+=st;if(Math.hypot(x,z)>RT*0.95)break;ps.push([cu(x),cv_(z)]);
        if(dep<2&&r2()<0.12)walk(x,z,dir+(r2()<.5?1:-1)*(0.5+r2()*0.6),(len-L)*0.5,w*0.7,dep+1);}
      g.lineCap='round';g.lineJoin='round';g.strokeStyle='#0a0302';g.lineWidth=w+5;g.globalAlpha=0.8;g.beginPath();ps.forEach(([a,b],q)=>q?g.lineTo(a,b):g.moveTo(a,b));g.stroke();
      g.strokeStyle=lc;g.lineWidth=w;g.globalAlpha=1;g.beginPath();ps.forEach(([a,b],q)=>q?g.lineTo(a,b):g.moveTo(a,b));g.stroke();
      g.strokeStyle='rgba(255,255,255,0.35)';g.lineWidth=1.2;g.beginPath();ps.forEach(([a,b],q)=>q?g.lineTo(a-1.5,b-1.5):g.moveTo(a-1.5,b-1.5));g.stroke();};
    for(let k=0;k<12;k++)walk(PX,PZ,k/12*2*PI+r2()*0.4,(0.25+r2()*0.45)*(stage>1?1.5:0.8),stage>1?7:4,0);}
  return tex(cv);}
// ---------- chocolate derretido ----------
const lavaM=new THREE.MeshPhysicalMaterial({color:0x2e1007,roughness:0.06,clearcoat:1,clearcoatRoughness:0.02,specularIntensity:1,envMapIntensity:1.6,emissive:0x1a0500,emissiveIntensity:0.25});
function polarMesh(nr,na){const g=new THREE.BufferGeometry();const pos=new Float32Array((1+nr*na)*3),idx=[];for(let j=0;j<na;j++)idx.push(0,1+(j+1)%na,1+j);
  for(let i=1;i<nr;i++)for(let j=0;j<na;j++){const a=1+(i-1)*na+j,b=1+(i-1)*na+(j+1)%na,cc=1+i*na+j,d=1+i*na+(j+1)%na;idx.push(a,b,cc,b,d,cc);}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(idx);const m=new THREE.Mesh(g,lavaM);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}
// 1) lava no topo (sai da cratera e alonga-se para a frente até ao bordo)
const LNR=30,LNA=180;const lavaTop=polarMesh(LNR,LNA);
const PH=[rnd()*9,rnd()*9,rnd()*9,rnd()*9];
function setLavaTop(sc,fw,th){const p=lavaTop.geometry.attributes.position;p.setXYZ(0,PX,capY(PX,PZ)+th,PZ);
  for(let i=1;i<=LNR;i++){const rho=i/LNR;for(let j=0;j<LNA;j++){const a=j/LNA*2*PI;
    const lob=1+0.14*Math.sin(3*a+PH[0])+0.07*Math.sin(5*a+PH[1])+0.035*Math.sin(11*a+PH[2]);
    const fwd=fw*Math.pow(Math.max(0,Math.sin(a)),4)*(1+0.1*Math.sin(7*a+PH[3]));   // a=PI/2 → +z (frente)
    const ca=Math.cos(a),sa=Math.sin(a),bb=PX*ca+PZ*sa,dm=-bb+Math.sqrt(bb*bb-(PX*PX+PZ*PZ-RT*RT))-0.03;const rr=rho*Math.min(sc*lob+fwd,dm);const x=PX+rr*ca,z=PZ+rr*sa;
    const h=th*Math.pow(Math.max(0,1-rho*rho),0.4)+0.004;p.setXYZ(1+(i-1)*LNA+j,x,capY(x,z)+h,z);}}
  p.needsUpdate=true;lavaTop.geometry.computeVertexNormals();lavaTop.geometry.computeBoundingSphere();}
// 2) cascata pela parede da frente (fita colada ao bolo, mais grossa no meio, ponta arredondada a descer)
const SNL=40,SNW=24;const stream=new THREE.Mesh(new THREE.BufferGeometry(),lavaM);stream.castShadow=true;scene.add(stream);
{const pos=new Float32Array((SNL+1)*(SNW+1)*3),idx=[];for(let i=0;i<SNL;i++)for(let j=0;j<SNW;j++){const a=i*(SNW+1)+j,b=a+1,cc=a+SNW+1,d=cc+1;idx.push(a,b,cc,b,d,cc);}
  stream.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));stream.geometry.setIndex(idx);}
function setStream(len,hw,th){const p=stream.geometry.attributes.position;const y0=YT-E+0.01,y1=PY+0.005;const yb=y0-(y0-y1)*len;
  for(let i=0;i<=SNL;i++){const s=i/SNL;let y=y0-(y0-yb)*s;
    const tip=len<1?Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(s-0.8)/0.2),2))):1;const wide=1+0.5*Math.pow(s,3)*(len>=1?1:0)+0.15*Math.sin(s*7+PH[0]);
    for(let j=0;j<=SNW;j++){const w=j/SNW*2-1;const a=PI/2+w*hw*wide*Math.max(0.15,tip)+0.04*Math.sin(s*5+PH[1]);
      const t=th*Math.sqrt(Math.max(0,1-w*w))*(0.6+0.4*tip)*(s<0.06?s/0.06*0.6+0.4:1);let r=(i===0?RT-0.02:sideR(y))+t+0.004;
      if(i===0)y=capH0(RT-0.02)+th*0.5*Math.sqrt(Math.max(0,1-w*w));
      p.setXYZ(i*(SNW+1)+j,r*Math.cos(a),y,r*Math.sin(a));}}
  p.needsUpdate=true;stream.geometry.computeVertexNormals();stream.geometry.computeBoundingSphere();}
// 3) poça no prato (à frente do bolo, espalha-se para os lados e para a frente)
const PNR=26,PNA=200;const pool=polarMesh(PNR,PNA);const PCZ=RB-0.12;
function setPool(sc,th){const p=pool.geometry.attributes.position;p.setXYZ(0,0,PY+th,PCZ);
  for(let i=1;i<=PNR;i++){const rho=i/PNR;for(let j=0;j<PNA;j++){const a=j/PNA*2*PI;
    const lob=1+0.12*Math.sin(2*a+PH[2])+0.08*Math.sin(5*a+PH[3])+0.03*Math.sin(13*a+PH[0]);
    const rx=sc*1.25*lob,rz=sc*0.85*lob*(Math.sin(a)>0?1:0.6);let x=rho*rx*Math.cos(a),z=PCZ+rho*rz*Math.sin(a);const rm=Math.hypot(x,z);if(rm>1.3){x*=1.3/rm;z*=1.3/rm;}
    const h=th*Math.pow(Math.max(0,1-rho*rho),0.3)+0.002;p.setXYZ(1+(i-1)*PNA+j,x,PY+h,z);}}
  p.needsUpdate=true;pool.geometry.computeVertexNormals();pool.geometry.computeBoundingSphere();}
// ---------- extras: framboesas (BERRY) e bola de gelado de baunilha (LEGEND) ----------
const extras=new THREE.Group();scene.add(extras);
const berryM=new THREE.MeshPhysicalMaterial({color:0xc0142e,roughness:0.35,clearcoat:0.6,clearcoatRoughness:0.2,sheen:0.6,sheenColor:new THREE.Color(0xff6080)});
const berries=new THREE.Group();extras.add(berries);
for(const [bx,bz,ry] of [[-1.32,0.25,0.3],[-1.1,0.72,1.2],[1.35,0.35,2.1]]){const b=new THREE.Group();const s=0.16;
  for(let q=0;q<46;q++){const t=q/46,ph=q*2.39996;const y=1-2*t*0.85,rr=Math.sqrt(1-y*y);const d=new THREE.Mesh(new THREE.SphereGeometry(s*0.3,10,8),berryM);d.position.set(Math.cos(ph)*rr*s*0.85,y*s*1.05,Math.sin(ph)*rr*s*0.85);d.castShadow=true;b.add(d);}
  b.position.set(bx,PY+s*0.95,bz);b.rotation.set(0.4,ry,0.2);berries.add(b);}
const iceM=new THREE.MeshPhysicalMaterial({color:0xfff2d8,roughness:0.55,sheen:0.4,sheenColor:new THREE.Color(0xffffff),clearcoat:0.2,clearcoatRoughness:0.5});
let ice;{const g=new THREE.SphereGeometry(0.42,96,64);const p=g.attributes.position;
  for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);let f=1+0.05*Math.sin(x*14+y*9)*Math.sin(z*12-y*7)+0.03*Math.sin(x*31+z*27)+(y<-0.25?-0.1*(-0.25-y):0);
    if(y<0){const t=Math.min(1,-y/0.42);f*=1+0.18*t*t*(1+0.4*Math.sin(Math.atan2(z,x)*7));}   // base derretida a alastrar
    p.setXYZ(q,x*f,Math.max(y,-0.3),z*f);}
  g.computeVertexNormals();ice=new THREE.Mesh(g,iceM);ice.castShadow=true;ice.receiveShadow=true;ice.position.set(-1.25,PY+0.3,0.3);extras.add(ice);
  // folhinha de hortelã
  const lf=new THREE.Shape();lf.moveTo(0,0);lf.quadraticCurveTo(0.09,0.1,0,0.24);lf.quadraticCurveTo(-0.09,0.1,0,0);const lg=new THREE.ExtrudeGeometry(lf,{depth:0.006,bevelEnabled:false});
  const leaf=new THREE.Mesh(lg,new THREE.MeshPhysicalMaterial({color:0x2f8a2c,roughness:0.4,clearcoat:0.5}));leaf.position.set(-1.2,PY+0.7,0.35);leaf.rotation.set(-1.0,0.4,0.5);extras.add(leaf);}
// ---------- níveis ----------
let cur=-1,A=attempts[0],T0=null,T1=null,TC1=null,TC2=null,YC=0,sideTex=null;const _v=new THREE.Vector3();
function spoonVerts(){spoon.updateMatrixWorld(true);const out=[];spoon.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q+=1){_v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);out.push(_v.x,_v.y,_v.z);}});return out;}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  for(const t of [T0,T1,TC1,TC2,sideTex])if(t)t.dispose();const sd=1000+i*777;
  T0=topCanvas(null,0,sd);T1=topCanvas(A.word,0,sd);TC1=topCanvas(null,1,sd);TC2=topCanvas(null,2,sd);
  sideTex=tex(crumbCanvas(A.crumb,1024,512,sd+3));sideTex.wrapS=THREE.RepeatWrapping;sideTex.repeat.set(3,1);sideM.map=sideTex;sideM.needsUpdate=true;
  lavaM.color.set(A.lava);lavaM.emissive.set(A.em);lavaM.emissiveIntensity=A.emI;plateM.color.set(A.plate);plateM.roughness=A.plate===0x1e1e22?0.2:0.12;
  berries.visible=!!A.berries;ice.visible=!!A.ice;extras.children.forEach(o=>{if(o!==berries&&o!==ice)o.visible=!!A.ice;});
  DEP=0;shapeCap();cake.scale.setScalar(1);
  // calibrar o toque: folga mínima (vertical) entre a colher e a cúpula
  spoon.position.set(PX,0,PZ);const v=spoonVerts();let g=1e9;for(let q=0;q<v.length;q+=3){if(Math.hypot(v[q],v[q+2])<RT)g=Math.min(g,v[q+1]-capY(v[q],v[q+2]));}
  YC=-g;console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(4),gapPrevFrame:[54,39,28,19].map(n=>+(D/n).toFixed(4))}));}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=T*0.3;
  let mode='whole',sy=0,kf=0;
  if(st.phase==='approach'||st.phase==='contact'){sy=YC+D*(1-st.u);}
  else if(st.phase==='next'){sy=YC+D;}
  else if(st.phase==='after'){kf=st.k;mode='ooze';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(26-1)*(1-p/0.5);mode='ooze';}else{sy=YC+D*K.inout((p-0.5)/0.5);}}
  // colher: toca → racha → afunda na cratera
  const SINK=0.19;if(mode==='ooze'){if(kf<=2)sy=YC-0.015*kf;else sy=YC-0.03-(SINK-0.03)*K.ease(Math.min(1,(kf-2)/8));}
  spoon.position.set(PX,sy,PZ);
  const dep=mode==='ooze'?(kf<=2?0.012*kf:0.024+0.17*K.ease(Math.min(1,(kf-2)/8))):0;if(dep!==DEP){DEP=dep;shapeCap();}
  capM.map=st.phase==='contact'?T1:mode==='whole'?T0:kf<2.5?TC1:TC2;capM.needsUpdate=true;
  // lava: sobe na cratera (k 1.5-6), transborda para a frente (k 3-10), cascata (k 6-13), poça (k 9-28)
  const cl=(a,b)=>Math.min(1,Math.max(0,(kf-a)/(b-a)));
  const e1=K.ease(cl(1.5,6)),e2=K.ease(cl(3.5,10)),e3=cl(7,13),e4=1-Math.pow(1-cl(10,28),2.2);
  lavaTop.visible=mode==='ooze'&&kf>1.5;if(lavaTop.visible)setLavaTop(0.08+0.3*e1+0.06*e4,0.05+1.0*e2,0.02+0.07*e1+0.02*e2);
  stream.visible=mode==='ooze'&&e3>0;if(stream.visible)setStream(K.ease(e3),0.13+0.08*e2+0.07*e4,0.05+0.02*e4);
  pool.visible=mode==='ooze'&&e4>0;if(pool.visible)setPool(0.12+0.62*e4,0.035+0.015*e4);
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;cake.scale.setScalar(sc);
  // tremor no partir
  const shk=mode==='ooze'&&kf>=1&&kf<6?(6-kf)/5*0.018:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,0);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,236,210,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 8 · THE MELT',tension:true,h2:'BEFORE THE LAVA CAKE BREAKS 🍫',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
