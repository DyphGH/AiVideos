// Hit0Ms "aprox" #13 (CHALLENGE #58) — GARFO → TOMATE CHERRY em 3D realista (three.js). Base: v08 (garfo → gema: o mesmo garfo de inox).
// Um tomate cherry enorme e brilhante (pele esticada, cálice verde com pé) numa tábua de madeira clara. O garfo desce na vertical.
// No frame em que o primeiro dente toca na pele (0ms) aparece a palavra secreta carimbada no tomate e a pele faz covinha.
// Depois: k=1 os dentes afundam a pele (covinhas fundas, pele esticada), k>=2 a pele REBENTA: jorro de sumo e sementes em leque
// (gotas balísticas esticadas na direção do voo que viram salpicos na tábua), rasgões na pele com polpa à vista, o tomate abate
// um pouco, o sumo escorre pela pele e faz poça na tábua. Rewind volta tudo atrás e o tomate seguinte cresce.
// Toque exato: contacto em 3D analítico — para cada vértice do garfo, folga = y do vértice − altura do elipsoide do tomate nesse (x,z);
// YC = posição do garfo em que a folga mínima é 0 (os dentes ficam exatamente na pele; nunca entram antes).
// UV do tomate = projeção plana a partir da câmara (a palavra fica legível e sem distorção).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// TR = raio; RY = achatamento; skin = paleta da pele (claro, médio, escuro); sh = ombros junto ao cálice; juice = sumo; flesh = polpa
const _A=[
  {word:'JUICY', TR:0.66,RY:0.9, skin:['#f0220e','#c00a04','#5a0302'],sh:'#e86a10',juice:0x9a0804,flesh:'#ff7a5a',gel:'#d8200c',seed:3},
  {word:'SPLASH',TR:0.64,RY:0.92,skin:['#ffd21a','#f09a00','#a05200'],sh:'#b0b030',juice:0xd87000,flesh:'#ffe080',gel:'#f0a010',seed:7,ink:'#6a2600'},
  {word:'BURST', TR:0.67,RY:0.88,skin:['#ff7a14','#e84a00','#8a2400'],sh:'#e8a020',juice:0xc83a00,flesh:'#ffa060',gel:'#f06a10',seed:11},
  {word:'SQUIRT',TR:0.72,RY:0.9, skin:['#a02a20','#5e100e','#240404'],sh:'#3e6020',juice:0x780604,flesh:'#d04434',gel:'#a01810',seed:19}];const MAP=[1, 3];const attempts=MAP.map((m,i)=>({..._A[m],word:'PERFECT'}));
const D=1.1;   // distância (vertical) que o garfo desce até tocar
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
{const cv=document.createElement('canvas');cv.width=8;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#1a1410');gr.addColorStop(.5,'#2a2018');gr.addColorStop(1,'#0a0806');g.fillStyle=gr;g.fillRect(0,0,8,512);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;scene.background=t;}
const CAMY=5.9,CAMZ=8.2,LOOKY=0.56,LOOKZ=0.02;const cam=new THREE.PerspectiveCamera((W>H?24*0.84:24),W/H,0.1,100);
const key=new THREE.DirectionalLight(0xfff1de,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,1.5);rim.position.set(5,4,-5);scene.add(rim);
const glint=new THREE.PointLight(0xffe6c0,40,14,2);glint.position.set(-1.6,3.4,3.2);scene.add(glint);
const fill=new THREE.DirectionalLight(0xffd9b5,0.6);fill.position.set(3,1,7);scene.add(fill);
const rnd=(()=>{let s=58;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// ---------- tábua de madeira clara (enche o fundo) ----------
function woodTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#c8955c';g.fillRect(0,0,1024,512);
  for(let i=0;i<190;i++){const y0=rnd()*512,a=3+rnd()*10,f=0.002+rnd()*0.008,ph=rnd()*9;g.strokeStyle=rnd()<.6?'#8a5226':'#e8bf88';g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  for(let i=0;i<9000;i++){g.globalAlpha=0.04+rnd()*0.05;g.fillStyle=rnd()<.5?'#5a3416':'#fff0d0';g.fillRect(rnd()*1024,rnd()*512,1+rnd()*3,1);}
  g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,4);return t;}
const board=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:woodTex(),color:0xf0e2d0,roughness:0.55,clearcoat:0.2,clearcoatRoughness:0.5}));board.rotation.x=-PI/2;board.receiveShadow=true;scene.add(board);
// ---------- garfo de inox ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.08,roughnessMap:brushed,envMapIntensity:3.4,clearcoat:0.4,clearcoatRoughness:0.05});
{const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.MeshBasicMaterial({color:0x4a4d52,side:THREE.BackSide})));
  const panel=(w,h,x,y,z,I)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(I,I,I),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m);};
  panel(10,6,-4,12,4,4.0);panel(3,14,12,4,-2,2.2);panel(14,2,0,3,-12,1.6);panel(4,10,-12,3,6,1.4);panel(8,3,3,6,12,2.5);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshBasicMaterial({color:0xb8a890}));floor.rotation.x=-PI/2;floor.position.y=-3;es.add(floor);
  steel.envMap=pm.fromScene(es,0.02).texture;steel.envMapIntensity=1.6;}
const fork=new THREE.Group();scene.add(fork);const FS=1.55;
const TIPS=[];   // pontas dos dentes (local)
{const s=new THREE.Shape();const HW=0.15,TW=0.036,NT=4,GAP=(2*HW-NT*TW)/(NT-1),TL=0.56;
  const pts=[[0.64,-HW-0.006]];
  for(let i=0;i<NT;i++){const z0=-HW+i*(TW+GAP),z1=z0+TW,zc=(z0+z1)/2;TIPS.push([0,zc]);
    pts.push([0.05,z0],[0.012,z0+0.012],[0,zc],[0.012,z1-0.012],[0.05,z1]);
    if(i<NT-1){pts.push([TL,z1]);for(let q=1;q<6;q++){const a=PI-PI*q/6;pts.push([TL+GAP/2*Math.sin(a)*0.9,(z1+z1+GAP)/2-GAP/2*Math.cos(a)]);}pts.push([TL,z1+GAP]);}}
  pts.push([0.64,HW+0.006]);
  // pescoço e cabo (lado +z para lá, lado −z para cá)
  const wd=x=>x<1.0?0.045+(HW-0.045)*Math.pow(1-(x-0.64)/0.36,1.6):0.045+0.09*Math.pow(Math.min(1,(x-1.0)/2.4),1.3);
  for(let q=0;q<=30;q++){const x=0.64+(3.4-0.64)*q/30;pts.push([x,wd(x)]);}
  for(let q=0;q<=12;q++){const a=PI/2-PI*q/12;pts.push([3.4+wd(3.4)*Math.cos(a)*0.8,wd(3.4)*Math.sin(a)]);}
  for(let q=30;q>=0;q--){const x=0.64+(3.4-0.64)*q/30;pts.push([x,-wd(x)]);}
  pts.forEach(([x,z],q)=>q?s.lineTo(x,-z):s.moveTo(x,-z));
  const g=new THREE.ExtrudeGeometry(s,{depth:0.03,bevelEnabled:true,bevelThickness:0.014,bevelSize:0.011,bevelSegments:4,curveSegments:8});g.translate(0,0,-0.015);g.rotateX(-PI/2);
  // ligeira curvatura: cabeça dobrada (dentes um pouco para baixo em y local) e concha transversal
  const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const b=x<0.9?0.07*Math.pow((0.9-x)/0.9,2):0;p.setXYZ(q,x,y-b+0.035*(z/HW)**2*(x<0.8?1:0),z);}
  g.computeVertexNormals();const m=new THREE.Mesh(g,steel);m.castShadow=true;m.scale.setScalar(FS);fork.add(m);}
{// orientação: eixo x local = direção ponta → cabo; z local = linha dos dentes (de frente para a câmara)
  const d=new THREE.Vector3(0.3,0.78,-0.56).normalize();const sz=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),d).normalize();const ny=new THREE.Vector3().crossVectors(sz,d);
  fork.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d,ny,sz));}
// ---------- tomate cherry ----------
const tomGrp=new THREE.Group();scene.add(tomGrp);
let A=attempts[0],cur=-1,CY=0;const C=new THREE.Vector3();
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const TG=new THREE.SphereGeometry(1,144,108);const TBASE=TG.attributes.position.array.slice();
const tomM=new THREE.MeshPhysicalMaterial({roughness:0.2,clearcoat:0.75,clearcoatRoughness:0.05,sheen:0.0,sheenColor:new THREE.Color(0xffc0b0),sheenRoughness:0.4,specularIntensity:0.45,emissive:0xffffff,emissiveIntensity:0.025});
let skinBump;{const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,1024,1024);
  for(let i=0;i<5000;i++){g.fillStyle=rnd()<.5?'rgba(150,150,150,0.35)':'rgba(100,100,100,0.3)';g.beginPath();g.arc(rnd()*1024,rnd()*1024,0.8+rnd()*1.8,0,2*PI);g.fill();}
  for(let i=0;i<120;i++){const x=rnd()*1024,y=rnd()*1024,rr=30+rnd()*90;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(140,140,140,0.3)');gr.addColorStop(1,'rgba(128,128,128,0)');g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  skinBump=tex(cv,false);}
tomM.envMapIntensity=0.7;tomM.bumpMap=skinBump;tomM.bumpScale=0.25;
const tom=new THREE.Mesh(TG,tomM);tom.castShadow=true;tom.receiveShadow=true;tomGrp.add(tom);
// projeção plana a partir da câmara → UV
const VD=new THREE.Vector3(),RT=new THREE.Vector3(1,0,0),UP=new THREE.Vector3();let S2=1;
const uvOf=p=>{const d=p.clone().sub(C);return [d.dot(RT)/S2+0.5,d.dot(UP)/S2+0.5];};
const TS=1024;const cpx=([u,v])=>[u*TS,(1-v)*TS];
// cálice (sépalas verdes) + pé
const CD=new THREE.Vector3(-0.3,1,-0.38).normalize();
const calM=new THREE.MeshPhysicalMaterial({color:0x2a5e14,roughness:0.55,sheen:0.6,sheenColor:new THREE.Color(0xa8e070),side:THREE.DoubleSide,clearcoat:0.2});
const calyx=new THREE.Mesh(new THREE.BufferGeometry(),calM);calyx.castShadow=true;calyx.receiveShadow=true;tomGrp.add(calyx);
const stem=new THREE.Mesh(new THREE.BufferGeometry(),calM);stem.castShadow=true;tomGrp.add(stem);
const ell=u=>new THREE.Vector3(u.x*A.TR,u.y*A.TR*A.RY,u.z*A.TR).add(C);
function buildCalyx(){let s=A.seed*77+5;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const t1=new THREE.Vector3().crossVectors(CD,new THREE.Vector3(0,0,1)).normalize(),t2=new THREE.Vector3().crossVectors(CD,t1);
  const pos=[],idx=[];const NS=6,NG=16;
  for(let j=0;j<NS;j++){const a=j/NS*2*PI+(r()-.5)*0.5,len=0.5+0.22*r(),wd=0.075+0.03*r(),curl=0.08+0.1*r();const dir=t1.clone().multiplyScalar(Math.cos(a)).addScaledVector(t2,Math.sin(a));
    const base=pos.length/3;
    for(let i=0;i<=NG;i++){const sg=i/NG,th=sg*len;const pu=CD.clone().multiplyScalar(Math.cos(th)).addScaledVector(dir,Math.sin(th)).normalize();
      const side=new THREE.Vector3().crossVectors(pu,dir).normalize();const w=wd*Math.sin(PI*Math.min(1,Math.pow(sg,0.55)*0.98+0.02))*(1-0.35*sg);
      const h=1.012+curl*sg*sg*sg+0.01*Math.sin(sg*9+j);
      for(const [k,lift] of [[-1,0],[0,0.014],[1,0]]){const q=pu.clone().addScaledVector(side,k*w).normalize().multiplyScalar(h+lift*(1-sg));const p=ell(q);pos.push(p.x,p.y,p.z);}}
    for(let i=0;i<NG;i++)for(let k=0;k<2;k++){const a0=base+i*3+k,b0=a0+1,c0=a0+3,d0=a0+4;idx.push(a0,c0,b0,b0,c0,d0);}}
  // botão central
  {const base=pos.length/3;const N=20;const pc=ell(CD.clone().multiplyScalar(1.03));pos.push(pc.x,pc.y,pc.z);
    for(let q=0;q<N;q++){const a=q/N*2*PI;const pu=CD.clone().multiplyScalar(Math.cos(0.1)).addScaledVector(t1,Math.sin(0.1)*Math.cos(a)).addScaledVector(t2,Math.sin(0.1)*Math.sin(a)).normalize().multiplyScalar(1.01);const p=ell(pu);pos.push(p.x,p.y,p.z);}
    for(let q=0;q<N;q++)idx.push(base,base+1+q,base+1+(q+1)%N);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();calyx.geometry.dispose();calyx.geometry=g;
  const p0=ell(CD.clone().multiplyScalar(1.0)),nrm=new THREE.Vector3(CD.x/A.TR,CD.y/(A.TR*A.RY),CD.z/A.TR).normalize();const sl=0.2*A.TR;
  const cu=new THREE.CatmullRomCurve3([p0,p0.clone().addScaledVector(nrm,sl*0.5),p0.clone().addScaledVector(nrm,sl).add(new THREE.Vector3(0.05,0,0.03).multiplyScalar(A.TR))]);
  stem.geometry.dispose();stem.geometry=new THREE.TubeGeometry(cu,12,0.03*A.TR,10,false);
  return p0.clone().addScaledVector(nrm,sl);}
// textura da pele: stage 0 inteira, 1 com a palavra (0ms), 2 rasgões curtos, 3 rasgões longos + sumo a escorrer
let tipUV=[];
function skinCanvas(stage,word){const cv=document.createElement('canvas');cv.width=cv.height=TS;const g=cv.getContext('2d');const [c0,c1,c2]=A.skin;let s=A.seed*313+1;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const gr=g.createRadialGradient(TS*0.45,TS*0.45,0,TS*0.5,TS*0.5,TS*0.52);gr.addColorStop(0,c0);gr.addColorStop(0.6,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,TS,TS);
  for(let i=0;i<80;i++){const x=r()*TS,y=r()*TS,rr=30+r()*110;const q=g.createRadialGradient(x,y,0,x,y,rr);const cc=r()<.5?c0:c2;q.addColorStop(0,cc+'3a');q.addColorStop(1,cc+'00');g.fillStyle=q;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  // ombros (cor diferente junto ao cálice) + estrias finas a sair do cálice
  {const [x,y]=cpx(uvOf(ell(CD)));const q=g.createRadialGradient(x,y,0,x,y,TS*0.26);q.addColorStop(0,A.sh+'d0');q.addColorStop(.5,A.sh+'50');q.addColorStop(1,A.sh+'00');g.fillStyle=q;g.fillRect(0,0,TS,TS);
    for(let i=0;i<40;i++){const a=r()*2*PI,l=TS*(0.08+0.14*r());g.strokeStyle=r()<.5?'rgba(255,255,255,0.08)':A.sh+'30';g.lineWidth=2+r()*5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a+.3)*l*.5,y+Math.sin(a+.3)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}}
  for(let i=0;i<1800;i++){g.fillStyle=r()<.6?'rgba(255,235,200,0.22)':'rgba(80,0,0,0.08)';g.beginPath();g.arc(r()*TS,r()*TS,0.6+r()*1.6,0,2*PI);g.fill();}
  if(word){// carimbo de tinta clara (só no 0ms)
    let fpx=200;g.font=`400 ${fpx}px Anton`;const mw=TS*0.6,w0=g.measureText(word).width;if(w0>mw)fpx*=mw/w0;
    g.save();g.translate(TS*0.5,TS*0.58);g.rotate(-0.05);g.textAlign='center';g.textBaseline='middle';const ink=A.ink||'#fff4e2';
    g.font=`400 ${fpx}px Anton`;const tw=g.measureText(word).width;g.shadowColor='rgba(60,0,0,0.5)';g.shadowBlur=6;
    g.strokeStyle=ink;g.globalAlpha=0.85;g.lineWidth=fpx*0.05;g.beginPath();g.ellipse(0,0,tw/2+fpx*0.34,fpx*0.84,0,0,2*PI);g.stroke();
    g.font=`700 ${Math.round(fpx*0.16)}px Mono`;g.fillStyle=ink;g.fillText('★ 0 ms ★',0,-fpx*0.56);
    g.font=`400 ${fpx}px Anton`;g.globalAlpha=0.93;g.fillText(word,0,fpx*0.12);g.restore();
    g.save();g.globalCompositeOperation='source-atop';for(let i=0;i<500;i++){g.fillStyle=c1;g.globalAlpha=0.15+r()*0.4;g.beginPath();g.arc(TS*0.5+(r()-.5)*TS*0.7,TS*0.58+(r()-.5)*TS*0.4,0.6+r()*r()*3,0,2*PI);g.fill();}g.restore();g.globalAlpha=1;}
  if(stage>=2){const big=stage===3;
    // rachas: a pele abre e mostra a polpa com gel e sementes
    const crack=(path,wmax)=>{const pts=[];for(let k=0;k<path.length-1;k++){const [x0,y0]=path[k],[x1,y1]=path[k+1];const nn=Math.max(3,Math.round(Math.hypot(x1-x0,y1-y0)/12));for(let q=0;q<nn;q++){const t=q/nn;pts.push([x0+(x1-x0)*t+(r()-.5)*10,y0+(y1-y0)*t+(r()-.5)*10]);}}pts.push(path[path.length-1]);
      const n=pts.length;const wv=pts.map((_,k)=>(wmax*Math.pow(Math.sin(PI*Math.min(0.999,0.04+k/(n-1))),0.55)+2)*(0.75+0.5*r()));
      const L=[],Rr=[];for(let k=0;k<n;k++){const a=pts[Math.max(0,k-1)],b=pts[Math.min(n-1,k+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;L.push([pts[k][0]+ty*wv[k],pts[k][1]-tx*wv[k]]);Rr.push([pts[k][0]-ty*wv[k]*0.8,pts[k][1]+tx*wv[k]*0.8]);}
      const shape=()=>{g.beginPath();L.forEach(([X,Y],k)=>k?g.lineTo(X,Y):g.moveTo(X,Y));for(let k=n-1;k>=0;k--)g.lineTo(Rr[k][0],Rr[k][1]);g.closePath();};
      shape();g.save();g.shadowColor='rgba(40,0,0,0.9)';g.shadowBlur=14;g.fillStyle=A.flesh;g.fill();g.restore();
      g.save();shape();g.clip();
      for(let q=0;q<n*2;q++){const k=Math.floor(r()*n);const [X,Y]=pts[k];const rr=4+r()*wv[k]*0.6;g.fillStyle=A.gel;g.globalAlpha=0.85;g.beginPath();g.ellipse(X+(r()-.5)*wv[k],Y+(r()-.5)*wv[k],rr,rr*0.7,r()*PI,0,2*PI);g.fill();}
      g.globalAlpha=1;
      for(let q=0;q<n*1.3;q++){const k=Math.floor(r()*n);const [X,Y]=pts[k];g.save();g.translate(X+(r()-.5)*wv[k]*1.2,Y+(r()-.5)*wv[k]*1.2);g.rotate(r()*PI);g.fillStyle='#f4e8a4';g.strokeStyle='#a08c38';g.lineWidth=1.2;g.beginPath();g.ellipse(0,0,7,4.2,0,0,2*PI);g.fill();g.stroke();g.restore();}
      g.strokeStyle='rgba(255,246,236,0.65)';g.lineWidth=3.5;g.beginPath();pts.forEach(([X,Y],k)=>{const x=(X+L[k][0])/2,y=(Y+L[k][1])/2;k?g.lineTo(x,y):g.moveTo(x,y);});g.stroke();
      g.restore();shape();g.strokeStyle='rgba(50,0,0,0.85)';g.lineWidth=3.5;g.stroke();
      g.strokeStyle='rgba(255,200,180,0.35)';g.lineWidth=2;g.beginPath();L.forEach(([X,Y],k)=>k?g.lineTo(X,Y-3):g.moveTo(X,Y-3));g.stroke();
      for(let b=0;b<n/4;b++){const k=1+Math.floor(r()*(n-2));const sg=r()<.5?1:-1;let [x,y]=sg>0?L[k]:Rr[k];const a0=pts[Math.max(0,k-1)],a1=pts[Math.min(n-1,k+1)];let a=Math.atan2(a1[1]-a0[1],a1[0]-a0[0])+sg*(-PI/2)+(r()-.5)*1.0;const Lb=wmax*(0.8+1.2*r());
        g.strokeStyle='rgba(60,0,0,0.5)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);for(let q=0;q<6;q++){a+=(r()-.5)*0.6;x+=Math.cos(a)*Lb/6;y+=Math.sin(a)*Lb/6;g.lineTo(x,y);}g.stroke();}
      return {pts,L,Rr,n};};
    const P=tipUV.slice().sort((a,b)=>a[0]-b[0]);const ex=P[P.length-1][0]-P[0][0],ey=P[P.length-1][1]-P[0][1];const ln=Math.hypot(ex,ey)||1;const dx=ex/ln,dy=ey/ln;
    const ext=big?150:70;const C1=crack([[P[0][0]-dx*ext,P[0][1]-dy*ext+20],...P,[P[P.length-1][0]+dx*ext,P[P.length-1][1]+dy*ext+10]],big?44:24);
    const m=P[1];const dl=big?280:120;const C2=crack([[m[0],m[1]],[m[0]-dl*0.12,m[1]+dl*0.45],[m[0]-dl*0.05,m[1]+dl]],big?40:20);
    for(const [x,y] of tipUV){g.fillStyle='#260302';g.beginPath();g.ellipse(x,y,big?13:10,big?10:8,0,0,2*PI);g.fill();}
    // sumo/polpa a escorrer pela pele (para baixo no ecrã), brilhante, com sementes
    const src=[];for(const C of [C1,C2])for(let k=2;k<C.n-2;k++){const p=C.Rr[k][1]>C.L[k][1]?C.Rr[k]:C.L[k];src.push(p);}
    const nS=big?6:2;for(let q=0;q<nS;q++){const [x0,y0]=src[Math.floor(r()*src.length)];
      const len=(big?220:70)*(0.55+0.7*r()),w0=big?14:10;const Pt=[];for(let j=0;j<=12;j++){const t=j/12;Pt.push([x0+Math.sin(t*5+q*2)*8*t,y0-4+len*t]);}
      g.beginPath();Pt.forEach(([X,Y],j)=>{const w=w0*(1-0.35*j/12);j?g.lineTo(X+w,Y):g.moveTo(X+w,Y);});for(let j=12;j>=0;j--){const [X,Y]=Pt[j];const w=w0*(1-0.35*j/12);g.lineTo(X-w,Y);}g.closePath();
      g.save();g.shadowColor='rgba(30,0,0,0.8)';g.shadowBlur=8;g.fillStyle=A.gel;g.fill();g.restore();
      const [ex_,ey_]=Pt[12];g.fillStyle=A.gel;g.beginPath();g.ellipse(ex_,ey_+2,w0*1.1,w0*1.25,0,0,2*PI);g.fill();
      g.strokeStyle=A.flesh;g.globalAlpha=0.45;g.lineWidth=w0*0.5;g.beginPath();Pt.slice(0,10).forEach(([X,Y],j)=>j?g.lineTo(X+w0*0.15,Y):g.moveTo(X+w0*0.15,Y));g.stroke();g.globalAlpha=1;
      for(let j=0;j<3;j++){const [X,Y]=Pt[2+Math.floor(r()*9)];g.save();g.translate(X,Y);g.rotate(1.3+r()*0.6);g.fillStyle='#f4e8a4';g.beginPath();g.ellipse(0,0,6,3.5,0,0,2*PI);g.fill();g.restore();}
      g.strokeStyle='rgba(255,250,240,0.85)';g.lineWidth=3;g.beginPath();Pt.forEach(([X,Y],j)=>j?g.lineTo(X-w0*0.45,Y):g.moveTo(X-w0*0.45,Y));g.stroke();
      g.fillStyle='rgba(255,255,255,0.9)';g.beginPath();g.arc(ex_-w0*0.4,ey_-w0*0.2,w0*0.3,0,2*PI);g.fill();}}
  const t=tex(cv);return t;}
// gotas de sumo e sementes (InstancedMesh)
const ND=140,NSD=26;
const dropM=new THREE.MeshPhysicalMaterial({roughness:0.05,clearcoat:1,clearcoatRoughness:0.02,specularIntensity:1,emissiveIntensity:0.05});
const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,14,10),dropM,ND);drops.frustumCulled=false;scene.add(drops);
const seedM=new THREE.MeshPhysicalMaterial({color:0xd8cc78,roughness:0.35,clearcoat:0.9,clearcoatRoughness:0.1,emissive:0x302810,emissiveIntensity:0.3});
const seeds=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),seedM,NSD);seeds.frustumCulled=false;scene.add(seeds);
const DM=new THREE.Object3D(),UPV=new THREE.Vector3(0,1,0),_q=new THREE.Vector3();
// poça de sumo na tábua
const poolM=new THREE.MeshPhongMaterial({specular:0x666666,shininess:90});
const PNR=24,PNA=180;const pool=new THREE.Mesh(new THREE.BufferGeometry(),poolM);pool.receiveShadow=true;scene.add(pool);
{const pos=new Float32Array((1+PNR*PNA)*3),idx=[];for(let j=0;j<PNA;j++)idx.push(0,1+(j+1)%PNA,1+j);
  for(let i=1;i<PNR;i++)for(let j=0;j<PNA;j++){const a=1+(i-1)*PNA+j,b=1+(i-1)*PNA+(j+1)%PNA,cc=1+i*PNA+j,d=1+i*PNA+(j+1)%PNA;idx.push(a,b,cc,b,d,cc);}
  pool.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));pool.geometry.setIndex(idx);}
const PPH=[rnd()*9,rnd()*9,rnd()*9,rnd()*9],AF=1.25,PCX=0.08,PCZ=0.12;
function setPool(sc,th){const p=pool.geometry.attributes.position;p.setXYZ(0,PCX,th+0.003,PCZ);
  for(let i=1;i<=PNR;i++){const rho=i/PNR;for(let j=0;j<PNA;j++){const a=j/PNA*2*PI;
    const lob=1+0.14*Math.sin(2*a+PPH[0])+0.08*Math.sin(3*a+PPH[1])+0.05*Math.sin(7*a+PPH[2])+0.025*Math.sin(13*a+PPH[3])+0.3*Math.pow(Math.max(0,Math.cos(a-AF)),3);
    const rr=rho*sc*lob;p.setXYZ(1+(i-1)*PNA+j,PCX+rr*Math.cos(a),th*Math.pow(Math.max(0,1-rho*rho),0.35)+0.003,PCZ+rr*Math.sin(a));}}
  p.needsUpdate=true;pool.geometry.computeVertexNormals();pool.geometry.computeBoundingSphere();}
// ---------- níveis ----------
let T0=null,T1=null,TB1=null,TB2=null,YC=0,tipW=[],gap0=[],DR=[],SD=[],tipS=[];const _v=new THREE.Vector3();
const domeY=(x,z)=>{const q=1-(x*x+z*z)/(A.TR*A.TR);return q<=0?-1e9:CY+A.TR*A.RY*Math.sqrt(q);};
const FX=0.04,FZ=0.16;   // onde as pontas dos dentes caem (em relação ao centro do tomate)
function forkVerts(){fork.updateMatrixWorld(true);const out=[];fork.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){_v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);out.push(_v.x,_v.y,_v.z);}});return out;}
function particles(){let s=A.seed*991+3;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};const G=9.8;
  // 3 jatos (squirt) a partir dos dentes + spray fino em leque
  const J=[{a:PI*0.97,el:0.62,sp:3.4},{a:0.12,el:0.5,sp:3.1},{a:PI/2+0.45,el:0.95,sp:3.0}];
  const mk=(isSeed)=>{const t=Math.floor(r()*tipS.length);const jet=r()<(isSeed?0.9:0.72);const j=J[Math.floor(r()*J.length)];
    const td=jet?1.5+5.5*Math.pow(r(),1.4):1.5+2.5*r();const o=tipS[t].clone();o.y-=0.02;
    let a,el,sp;if(jet){a=j.a+(r()-.5)*0.42;el=j.el+(r()-.5)*0.26;sp=j.sp*(0.78+0.34*r())*(1-0.075*(td-1.5));}
    else{a=r()*2*PI;el=0.25+0.9*r();sp=2.2+1.8*r();}
    sp=Math.max(1.8,sp)*(isSeed?0.85:1);let vy=Math.sin(el)*sp,hs=Math.cos(el)*sp;
    const tl=(vy+Math.sqrt(vy*vy+2*G*o.y))/G;const ox=o.x*Math.cos(a)+o.z*Math.sin(a);const L=ox+hs*tl;const need=A.TR*1.18;if(L<need)hs*=(need-ox)/Math.max(0.05,hs*tl);
    return {o,td,vx:Math.cos(a)*hs,vz:Math.sin(a)*hs,vy,tl,r:isSeed?0.02*(0.8+0.4*r()):(jet?0.011+0.017*r():0.005+0.009*r())*(1.15-td/16),rx:(r()-.5)*30,ry:(r()-.5)*30,fr:r()*PI,el:0.9+0.8*r()};};
  DR=[];for(let q=0;q<ND;q++)DR.push(mk(false));SD=[];for(let q=0;q<NSD;q++)SD.push(mk(true));}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  CY=A.TR*A.RY*0.96;C.set(0,CY,0);
  const cp=new THREE.Vector3(0,CAMY,CAMZ);VD.copy(cp).sub(C).normalize();UP.set(0,VD.z,-VD.y);S2=2*A.TR*1.04;
  // geometria do tomate + UV projetada
  {const p=TG.attributes.position,uv=TG.attributes.uv;for(let q=0;q<p.count;q++){const P=ell(new THREE.Vector3(TBASE[3*q],TBASE[3*q+1],TBASE[3*q+2]));const [u,v]=uvOf(P);uv.setXY(q,u,v);}uv.needsUpdate=true;}
  const stemTop=buildCalyx();
  tomGrp.scale.setScalar(1);tomGrp.updateMatrixWorld(true);
  // calibrar o toque: garfo com as pontas por cima de (FX,FZ); folga mínima (vertical) entre o garfo e o elipsoide
  fork.position.set(0,0,0);let v=forkVerts();let tx=0,tz=0;
  {const m=fork.children[0];m.updateMatrixWorld(true);let ax=0,az=0;for(const [x,z] of TIPS){_v.set(x,0,z).applyMatrix4(m.matrixWorld);ax+=_v.x;az+=_v.z;}tx=FX-ax/TIPS.length;tz=FZ-az/TIPS.length;}
  fork.position.set(tx,0,tz);v=forkVerts();let g=1e9;
  for(let q=0;q<v.length;q+=3){const y=domeY(v[q],v[q+2]);if(y>-1e8)g=Math.min(g,v[q+1]-y);}
  YC=-g;fork.position.y=YC;
  // folga do garfo ao pé do tomate (não pode tocar antes)
  let gs=1e9;v=forkVerts();for(let q=0;q<v.length;q+=3){if(Math.hypot(v[q]-stemTop.x,v[q+2]-stemTop.z)<0.12)gs=Math.min(gs,v[q+1]-stemTop.y);}
  fork.updateMatrixWorld(true);const m=fork.children[0];tipW=TIPS.map(([x,z])=>{let mnY=1e9,best=null;const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){if(p.getX(q)>0.02||Math.abs(p.getZ(q)-z)>0.02)continue;_v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);if(_v.y<mnY){mnY=_v.y;best=_v.clone();}}return best;});
  gap0=tipW.map(t=>t.y-domeY(t.x,t.z));
  tipS=tipW.map(t=>new THREE.Vector3(t.x,domeY(t.x,t.z),t.z));tipUV=tipS.map(p=>cpx(uvOf(p)));
  console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(4),stemGap:+gs.toFixed(3),tipGaps:gap0.map(x=>+x.toFixed(4)),gapPrevFrame:[60,44,31,22].map(n=>+(D/n).toFixed(4))}));
  for(const t of [T0,T1,TB1,TB2])if(t)t.dispose();T0=skinCanvas(0);T1=skinCanvas(1,A.word);TB1=skinCanvas(2);TB2=skinCanvas(3);
  dropM.color.set(A.juice);dropM.emissive.set(A.juice);poolM.color.set(A.juice).multiplyScalar(0.75);
  particles();}
// forma do tomate: p = quanto o garfo já entrou (covinhas), e = rebentar (0..1)
function shapeTom(p,e){const pos=tom.geometry.attributes.position;const fc=tipS.reduce((a,t)=>a.add(t),new THREE.Vector3()).multiplyScalar(1/tipS.length);
  for(let q=0;q<pos.count;q++){const u=_q.set(TBASE[3*q],TBASE[3*q+1],TBASE[3*q+2]);let x=u.x*A.TR,y=CY+u.y*A.TR*A.RY,z=u.z*A.TR;const up=Math.max(0,u.y);
    if(p>0&&up>0){let dsum=0;for(let t=0;t<tipW.length;t++){const dd=Math.max(0,p-gap0[t])+0.05*e;if(dd<=0)continue;const d2=(x-tipW[t].x)**2+(z-tipW[t].z)**2;dsum=Math.max(dsum,dd*Math.exp(-d2/(0.04*0.04))+0.45*dd*Math.exp(-d2/(0.13*0.13)));}
      y-=dsum*up;}
    if(e>0){const d2c=(x-fc.x)**2+(z-fc.z)**2;const az=Math.atan2(z-fc.z,x-fc.x);y-=up*e*(0.07*Math.exp(-d2c/0.12)+0.018*(0.5+0.5*Math.sin(13*az+Math.sqrt(d2c)*30))*Math.exp(-d2c/0.06));}
    pos.setXYZ(q,x,y,z);}
  pos.needsUpdate=true;tom.geometry.computeVertexNormals();}
let handleOn=true,lastShape='';
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=T*0.3;
  let mode='whole',fy=0,kf=0;
  if(st.phase==='approach'){fy=YC+D*(1-st.u);}
  else if(st.phase==='contact'){fy=YC;}
  else if(st.phase==='next'){fy=YC+D;}
  else if(st.phase==='after'){kf=st.k;mode='pop';}
  else{const p=st.rw/0.7;const kfs=st.k-st.rw*11;if(p<0.5){kf=1+(kfs-1)*(1-p/0.5);mode='pop';}else{fy=YC+D*K.inout((p-0.5)/0.5);}}
  const P0=0.01,P1=0.07;let press=0,e=0;
  if(st.phase==='contact'){press=P0;fy=YC-P0;}
  if(mode==='pop'){
    if(kf<=1){press=P0+(P1-P0)*kf;fy=YC-press;}
    else{e=K.ease(Math.min(1,(kf-1)/6));press=P1;fy=YC-P1-0.24*K.ease(Math.min(1,(kf-1)/5));}}
  fork.position.y=fy;
  const key_=press.toFixed(4)+'|'+e.toFixed(4)+'|'+i;if(key_!==lastShape){shapeTom(press,e);lastShape=key_;}
  tomM.map=st.phase==='contact'?T1:(mode!=='pop'||kf<2)?T0:kf<4?TB1:TB2;tomM.emissiveMap=tomM.map;tomM.needsUpdate=true;
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;tomGrp.scale.set(sc*(1+0.07*e),sc*(1-0.17*e),sc*(1+0.07*e));
  // poça
  pool.visible=mode==='pop'&&kf>3;
  if(pool.visible){const sp=1-Math.pow(1-Math.min(1,(kf-3)/22),3);setPool(A.TR*(0.62+0.62*sp),0.018);}
  // gotas e sementes (balística → salpico na tábua)
  const G=-9.8;
  const place=(arr,mesh,isSeed)=>{arr.forEach((d,q)=>{const tt=(kf-d.td)/30;if(mode!=='pop'||tt<=0){DM.position.set(0,-5,0);DM.scale.setScalar(1e-4);DM.updateMatrix();mesh.setMatrixAt(q,DM.matrix);return;}
    if(tt<d.tl){const vy=d.vy+G*tt;DM.position.set(d.o.x+d.vx*tt,d.o.y+d.vy*tt+0.5*G*tt*tt,d.o.z+d.vz*tt);
      if(isSeed){DM.quaternion.setFromEuler(new THREE.Euler(d.rx*tt,d.ry*tt,0));DM.scale.set(d.r,d.r*0.38,d.r*0.72);}
      else{_q.set(d.vx,vy,d.vz);const spd=_q.length();_q.normalize();DM.quaternion.setFromUnitVectors(UPV,_q);const stt=1+Math.min(3,spd*0.7)*(tt<0.05?tt/0.05:1);DM.scale.set(d.r*0.8,d.r*stt,d.r*0.8);}}
    else{const lx=d.o.x+d.vx*d.tl,lz=d.o.z+d.vz*d.tl;DM.position.set(lx,isSeed?0.01:0.004+q*0.00002,lz);DM.quaternion.setFromEuler(new THREE.Euler(0,-Math.atan2(d.vz,d.vx)+(isSeed?d.fr:0),0));
      const gr=isSeed?1:Math.min(1,(tt-d.tl)/0.06);DM.scale.set(isSeed?d.r:d.r*(1.3+1.5*d.el*gr),isSeed?d.r*0.35:0.0045+0.004*(1-gr),isSeed?d.r*0.7:d.r*(1.3+0.6*gr));}
    DM.updateMatrix();mesh.setMatrixAt(q,DM.matrix);});mesh.instanceMatrix.needsUpdate=true;};
  place(DR,drops,false);place(SD,seeds,true);
  // tremor no rebentar
  const shk=mode==='pop'&&kf>=1&&kf<7?(7-kf)/6*0.02:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,LOOKZ);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=2&&st.k<=3){c.fillStyle=`rgba(255,220,200,${0.14*(1-(st.k-2)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 10 · THE BOSS',tension:true,h2:'BEFORE THE TOMATO POPS 🍅',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
