// Hit0Ms "aprox" #07 — COLHER → CRÈME BRÛLÉE em 3D realista (three.js). Base: v05 (colher de inox, rewind invertido, tremor).
// Um ramequim canelado de cerâmica vidrada com crème brûlée: crosta de caramelo dourada/queimada, brilhante (clearcoat), em cima do creme.
// Uma colher (costas da concha para baixo) desce devagar na vertical. No frame em que a concha toca na crosta (0ms) aparece a palavra
// secreta "queimada" na crosta (como um ferro de marcar). Depois: k=1-2 a crosta racha (fissuras radiais a partir do toque, pedaços
// com folgas onde se vê o creme), k>=3 ESTALA: os cacos do centro afundam e inclinam para o creme, a colher entra no creme,
// lascas de caramelo saltam e caem na crosta/mesa. Rewind volta tudo atrás e o ramequim seguinte cresce.
// Toque exato: a crosta é plana → contacto em 3D: o vértice mais baixo da colher fica exatamente na cota do topo da crosta (calibrado).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// S = escala do ramequim; ram = cor do ramequim; cr = paleta da crosta; cream = cor do creme
const _A=[
  {word:'CRUNCH', S:1.0, ram:0xf4f1ea,ramR:0.16,cr:'golden',cream:0xefb436},
  {word:'SUGAR',  S:1.0, ink:'#fff6e2', ram:0x1d1d20,ramR:0.22,cr:'burnt', cream:0xf0bc44},
  {word:'CARAMEL',S:1.0, ram:0x9db89a,ramR:0.18,cr:'amber', cream:0x6a3a20},
  {word:'BRULEE', S:1.2, ram:0xf6f2ea,ramR:0.16,cr:'deep',  cream:0xf2b83a}];const MAP=[1, 2, 0, 1, 3];const attempts=MAP.map((m,i)=>({..._A[m],word:i===MAP.length-1?'K':'PERFECT'}));
const D=1.15;   // distância que a colher desce até tocar (unidades do mundo)
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
{const cv=document.createElement('canvas');cv.width=8;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#120d0a');gr.addColorStop(.5,'#2a1f18');gr.addColorStop(1,'#0a0706');g.fillStyle=gr;g.fillRect(0,0,8,512);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;scene.background=t;}
const CAMY=7.3,CAMZ=13.4,LOOKY=0.72;const cam=new THREE.PerspectiveCamera((W>H?27*0.84:27),W/H,0.1,100);cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);
const key=new THREE.DirectionalLight(0xfff1de,3.0);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xbcd4ff,1.6);rim.position.set(5,4,-5);
const glint=new THREE.PointLight(0xffe6c0,60,14,2);glint.position.set(1.6,3.3,-5.5);scene.add(glint);scene.add(rim);
const fill=new THREE.DirectionalLight(0xffd9b5,0.6);fill.position.set(3,1,7);scene.add(fill);
const rnd=(()=>{let s=17;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// ---------- mesa de madeira ----------
function woodTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#5a3a22';g.fillRect(0,0,1024,512);
  for(let i=0;i<160;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?'#2e1a0c':'#8a5a36';g.globalAlpha=0.08+rnd()*0.2;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t;}
const counter=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({map:woodTex(),color:0x4a3a30,roughness:0.55}));counter.rotation.x=-PI/2;counter.receiveShadow=true;scene.add(counter);
// ---------- colher de inox (igual à do v05) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.07,roughnessMap:brushed,envMapIntensity:3.6,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const BA=0.47,BC=0.17,BB=0.33,SPS=1.15;
const spoon=new THREE.Group();scene.add(spoon);const SRY=0.5;spoon.rotation.y=SRY;spoon.scale.setScalar(SPS);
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
// ---------- ramequim canelado ----------
const RO=1.15,HR=0.95,RIN=1.05,YT=HR-0.07,CT=0.035;   // raio exterior, altura, raio interior, topo da crosta, espessura da crosta
const dessert=new THREE.Group();scene.add(dessert);
const ramM=new THREE.MeshPhysicalMaterial({color:0xf4f1ea,roughness:0.16,clearcoat:1,clearcoatRoughness:0.08,specularIntensity:0.8});
{const pr=[];pr.push(new THREE.Vector2(0.001,0.14),new THREE.Vector2(RIN-0.04,0.14),new THREE.Vector2(RIN-0.005,0.17),new THREE.Vector2(RIN,0.3),new THREE.Vector2(RIN,HR-0.03));
  const rc=(RO-RIN)/2;for(let i=0;i<=10;i++){const a=PI-PI*i/10;pr.push(new THREE.Vector2(RIN+rc+rc*Math.cos(a),HR-0.03+rc*Math.sin(a)*0.9));}
  pr.push(new THREE.Vector2(RO,HR-0.08),new THREE.Vector2(RO-0.005,0.08),new THREE.Vector2(RO-0.03,0.02),new THREE.Vector2(RO-0.07,0),new THREE.Vector2(0.001,0));
  pr.reverse();const g=new THREE.LatheGeometry(pr,256);const p=g.attributes.position;
  for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const r=Math.hypot(x,z);if(r>RIN+0.06&&y>0.03&&y<HR-0.05){const th=Math.atan2(z,x);const f=0.032*Math.pow(0.5+0.5*Math.cos(30*th),0.6)*Math.min(1,(y-0.03)/0.06,(HR-0.05-y)/0.05);p.setXYZ(q,x*(r+f)/r,y,z*(r+f)/r);}}
  g.computeVertexNormals();const m=new THREE.Mesh(g,ramM);m.castShadow=true;m.receiveShadow=true;dessert.add(m);}
const creamM=new THREE.MeshPhysicalMaterial({color:0xf2cf6e,roughness:0.42,sheen:0.5,sheenColor:new THREE.Color(0xfff2c0),clearcoat:0.3,clearcoatRoughness:0.4});
const cream=new THREE.Mesh(new THREE.CylinderGeometry(RIN-0.002,RIN-0.002,0.3,128),creamM);cream.position.y=YT-CT-0.15-0.002;cream.receiveShadow=true;dessert.add(cream);
// ---------- crosta de caramelo ----------
const PALS={golden:{base:'#b86a12',dk:'#4a1f02',lt:'#e8962a',spot:'#2a0d01'},burnt:{base:'#7a3608',dk:'#1e0901',lt:'#b8621a',spot:'#120501'},
  amber:{base:'#d08a22',dk:'#6a3006',lt:'#f6b84a',spot:'#3a1603'},deep:{base:'#a05a0e',dk:'#3a1402',lt:'#e08a24',spot:'#1e0901'}};
const TS=1024,PX=-0.1,PZ=-0.2;   // ponto do toque (local xz)
const cu=x=>(x+RIN)/(2*RIN)*TS,cv_=z=>(z+RIN)/(2*RIN)*TS;   // local → píxel do canvas (topo do canvas = fundo da cena)
function crustCanvas(P,word,stage,seed){const cv=document.createElement('canvas');cv.width=cv.height=TS;const g=cv.getContext('2d');
  let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  g.fillStyle=P.base;g.fillRect(0,0,TS,TS);
  const blob=(x,y,rr,col,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,col);gr.addColorStop(1,col+'00');g.globalAlpha=a;g.fillStyle=gr;g.beginPath();g.arc(x,y,rr,0,PI*2);g.fill();};
  for(let i=0;i<140;i++)blob(r()*TS,r()*TS,30+r()*120,P.lt,0.25+r()*0.35);
  for(let i=0;i<110;i++)blob(r()*TS,r()*TS,20+r()*90,P.dk,0.25+r()*0.45);
  for(let i=0;i<70;i++)blob(r()*TS,r()*TS,6+r()*26,P.spot,0.5+r()*0.4);   // pintas queimadas
  // borda mais escura (caramelo mais grosso/queimado junto ao ramequim)
  {g.globalAlpha=1;const gr=g.createRadialGradient(TS/2,TS/2,TS*0.36,TS/2,TS/2,TS*0.5);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,P.dk+'cc');g.fillStyle=gr;g.fillRect(0,0,TS,TS);}
  for(let i=0;i<5000;i++){g.globalAlpha=0.15+r()*0.35;g.fillStyle=r()<.5?P.spot:P.lt;g.fillRect(r()*TS,r()*TS,1+r()*2.5,1+r()*2.5);}
  for(let i=0;i<120;i++){const x=r()*TS,y=r()*TS,rr=2+r()*7;g.globalAlpha=0.35;g.strokeStyle=P.dk;g.lineWidth=1.2;g.beginPath();g.arc(x,y,rr,0,PI*2);g.stroke();g.globalAlpha=0.3;g.fillStyle=P.lt;g.beginPath();g.arc(x-rr*0.3,y-rr*0.3,rr*0.3,0,PI*2);g.fill();}   // bolhinhas
  g.globalAlpha=1;
  if(word){// marcado a ferro na crosta (lado da frente, à vista)
    const x0=cu(0.02),y0=cv_(0.5);let fpx=200;g.font=`400 ${fpx}px Anton`;const mw=TS*0.56,w0=g.measureText(word).width;if(w0>mw)fpx*=mw/w0;
    g.save();g.translate(x0,y0);g.textAlign='center';g.textBaseline='middle';g.font=`400 ${fpx}px Anton`;
    g.shadowColor=A.ink?'rgba(60,20,0,0.6)':'rgba(255,220,140,0.55)';g.shadowBlur=10;g.fillStyle=A.ink||'#200a01';g.globalAlpha=0.9;g.fillText(word,0,0);
    g.shadowBlur=0;g.font=`700 ${fpx*0.2}px Mono`;g.fillText('★ 0 ms ★',0,-fpx*0.64);g.restore();
    g.save();g.globalCompositeOperation='source-atop';for(let i=0;i<500;i++){g.fillStyle=A.ink?'#ffffff':P.base;g.globalAlpha=0.2+r()*0.4;g.beginPath();g.arc(x0+(r()-.5)*TS*0.6,y0+(r()-.5)*TS*0.3,0.6+r()*r()*3,0,PI*2);g.fill();}g.restore();}
  if(stage>0){// fissuras finas a partir do toque
    let s2=999;const r2=()=>{s2=(s2*16807)%2147483647;return s2/2147483647;};
    const walk=(x,z,dir,len,w,dep)=>{const ps=[[cu(x),cv_(z)]];let L=0;while(L<len){const st=0.03+r2()*0.03;dir+=(r2()-.5)*0.7;x+=Math.cos(dir)*st;z+=Math.sin(dir)*st;L+=st;if(Math.hypot(x,z)>RIN)break;ps.push([cu(x),cv_(z)]);
        if(dep<2&&r2()<0.12)walk(x,z,dir+(r2()<.5?1:-1)*(0.5+r2()*0.6),(len-L)*0.5,w*0.7,dep+1);}
      g.lineCap='round';g.lineJoin='round';g.strokeStyle='rgba(255,236,170,0.6)';g.lineWidth=w+2;g.globalAlpha=0.6;g.beginPath();ps.forEach(([a,b],q)=>q?g.lineTo(a+1.5,b+1.5):g.moveTo(a+1.5,b+1.5));g.stroke();
      g.strokeStyle='#1a0801';g.lineWidth=w;g.globalAlpha=0.85;g.beginPath();ps.forEach(([a,b],q)=>q?g.lineTo(a,b):g.moveTo(a,b));g.stroke();g.globalAlpha=1;};
    for(let k=0;k<16;k++)walk(PX,PZ,k/16*2*PI+r2()*0.3,(0.3+r2()*0.6)*(stage>1?1.4:0.8),3.2,0);}
  const t=tex(cv);return t;}
const crustM=new THREE.MeshPhysicalMaterial({roughness:0.35,clearcoat:0.55,clearcoatRoughness:0.03,specularIntensity:0.6,envMapIntensity:0.45});
let bumpT;{const cv=document.createElement('canvas');cv.width=cv.height=TS;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,TS,TS);
  for(let i=0;i<300;i++){const x=rnd()*TS,y=rnd()*TS,rr=20+rnd()*90;const gr=g.createRadialGradient(x,y,0,x,y,rr);const v=rnd()<.5?150:100;gr.addColorStop(0,`rgba(${v},${v},${v},0.5)`);gr.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=gr;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
  for(let i=0;i<500;i++){const x=rnd()*TS,y=rnd()*TS,rr=2+rnd()*7;g.fillStyle='rgba(40,40,40,0.6)';g.beginPath();g.arc(x,y,rr,0,PI*2);g.fill();g.strokeStyle='rgba(220,220,220,0.5)';g.lineWidth=1.5;g.stroke();}
  bumpT=tex(cv,false);}
crustM.bumpMap=bumpT;crustM.bumpScale=1.2;
const uvFix=t=>{t.repeat.set(1/(2*RIN),1/(2*RIN));t.offset.set(0.5,0.5);t.needsUpdate=true;return t;};uvFix(bumpT);
// geometria: forma em (x, -z) → ExtrudeGeometry → rotateX(-PI/2) → (x, espessura, z)
function slab(pts){const sh=new THREE.Shape();pts.forEach(([x,z],q)=>q?sh.lineTo(x,-z):sh.moveTo(x,-z));
  const g=new THREE.ExtrudeGeometry(sh,{depth:CT,bevelEnabled:true,bevelThickness:0.004,bevelSize:0.004,bevelSegments:1,curveSegments:8});g.rotateX(-PI/2);g.translate(0,YT-CT,0);return g;}
const wholeCrust=new THREE.Mesh(slab(Array.from({length:200},(_,q)=>[Math.cos(q/200*2*PI)*(RIN-0.006),Math.sin(q/200*2*PI)*(RIN-0.006)])),crustM);wholeCrust.castShadow=wholeCrust.receiveShadow=true;dessert.add(wholeCrust);
// cacos: anéis à volta do ponto do toque, recortados pelo bordo do ramequim, linhas radiais serrilhadas
const cells=[];
{const Rc=RIN-0.006;const dmax=a=>{const dx=Math.cos(a),dz=Math.sin(a);const b=PX*dx+PZ*dz,cc=PX*PX+PZ*PZ-Rc*Rc;return -b+Math.sqrt(b*b-cc);};
  const jit=(sd,t)=>0.06*Math.sin(t*7.3+sd*3.1)+0.035*Math.sin(t*15.7+sd*1.7)+0.02*Math.sin(t*31+sd);
  const ringF=[0,0.2,0.52,1];const ringJ=(i,a)=>i===0||i===3?ringF[i]:ringF[i]+0.035*Math.sin(a*5+i*2)+0.02*Math.sin(a*13+i);
  const P_=(f,a)=>{const d=f*dmax(a);return [PX+d*Math.cos(a),PZ+d*Math.sin(a)];};
  const sets=[5,9,7].map((n,i)=>{const o=rnd()*2;return Array.from({length:n},(_,j)=>j/n*2*PI+o+(rnd()-.5)*0.35);});
  for(let ri=0;ri<3;ri++){const L=sets[ri],n=L.length,sd=ri*10;
    const radial=(j,f)=>L[j]+0.25*jit(sd+j,f*3);   // ângulo da linha radial j à fração f
    for(let j=0;j<n;j++){const j2=(j+1)%n;let a0=L[j],a1=L[j2];if(a1<a0)a1+=2*PI;const pts=[];
      const fi=ringF[ri],fo=ringF[ri+1];const NS=Math.max(6,Math.round((a1-a0)*14));
      // anel interior (a0→a1), linha radial j2 (fi→fo), anel exterior (a1→a0), linha radial j (fo→fi)
      if(ri>0)for(let q=0;q<=NS;q++){const a=a0+(a1-a0)*q/NS;pts.push(P_(ringJ(ri,a),a));}else pts.push([PX,PZ]);
      for(let q=1;q<6;q++){const f=fi+(fo-fi)*q/6;pts.push(P_(f,radial(j2,f)+(j2<j?2*PI:0)));}
      for(let q=0;q<=NS;q++){const a=a1-(a1-a0)*q/NS;pts.push(P_(ringJ(ri+1,a),a));}
      for(let q=5;q>0;q--){const f=fi+(fo-fi)*q/6;pts.push(P_(f,radial(j,f)));}
      let cx=0,cz=0;for(const [x,z] of pts){cx+=x;cz+=z;}cx/=pts.length;cz/=pts.length;
      const sh=pts.map(([x,z])=>[cx+(x-cx)*0.985,cz+(z-cz)*0.985]);   // folga = racha
      const g=slab(sh);g.translate(-cx,-(YT-CT/2),-cz);const m=new THREE.Mesh(g,crustM);m.castShadow=m.receiveShadow=true;dessert.add(m);
      const ang=Math.atan2(cz-PZ,cx-PX);const dir=new THREE.Vector3(Math.cos(ang),0,Math.sin(ang));const axis=new THREE.Vector3(0,1,0).cross(dir).normalize();
      {const q0=new THREE.Quaternion().setFromAxisAngle(axis,0.3);const v=dir.clone().negate().applyQuaternion(q0);if(v.y>0)axis.negate();}   // inclina: lado de dentro para baixo
      cells.push({m,ring:ri,cx,cz,axis,rr:rnd(),pop:ri===1&&(j===2||j===6),pv:0.9+rnd()*0.8,pd:new THREE.Vector3((rnd()-.5)*0.6,0,(rnd()-.5)*0.6),spin:new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize()});}}}
// lascas de caramelo a saltar
const chipM=new THREE.MeshPhysicalMaterial({color:0xd08a2a,roughness:0.2,clearcoat:1,clearcoatRoughness:0.05,transparent:true,opacity:0.95});
const chips=[];for(let i=0;i<28;i++){const sh=new THREE.Shape();const n=3+Math.floor(rnd()*3),sz=0.03+rnd()*0.06;for(let q=0;q<n;q++){const a=q/n*2*PI+(rnd()-.5)*0.7,rr=sz*(0.5+rnd()*0.7);q?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}
  const g=new THREE.ExtrudeGeometry(sh,{depth:0.018,bevelEnabled:false});g.translate(0,0,-0.009);const m=new THREE.Mesh(g,chipM);m.castShadow=true;scene.add(m);
  const a=rnd()*2*PI,sp=0.5+rnd()*1.5;chips.push({m,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp*0.8+0.3,vy:1.2+rnd()*2.4,rx:rnd()*24-12,ry:rnd()*24-12,td:rnd()*1.5,fr:rnd()*PI});}
// ---------- níveis ----------
let cur=-1,A=attempts[0],T0=null,T1=null,TC1=null,TC2=null,YC=0,SMIN=0,SC_=1;
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  for(const t of [T0,T1,TC1,TC2])if(t)t.dispose();const P=PALS[A.cr];const sd=1000+i*777;
  T0=uvFix(crustCanvas(P,null,0,sd));T1=uvFix(crustCanvas(P,A.word,0,sd));TC1=uvFix(crustCanvas(P,null,1,sd));TC2=uvFix(crustCanvas(P,null,2,sd));
  ramM.color.set(A.ram);ramM.roughness=A.ramR;creamM.color.set(A.cream);creamM.sheen=i===2?0.1:0.5;chipM.color.set(P.lt).lerp(new THREE.Color(P.base),0.5);
  dessert.scale.setScalar(A.S);dessert.position.set(0,0,0);dessert.updateMatrixWorld(true);
  // calibrar o toque em 3D: vértice mais baixo da colher (no referencial da colher, com escala/rotação) e cota do topo da crosta
  spoon.position.set(0,0,0);spoon.updateMatrixWorld(true);let mn=1e9;const v=new THREE.Vector3();
  spoon.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);mn=Math.min(mn,v.y);}});
  SMIN=mn;const top=YT*A.S;YC=top-SMIN;   // posição y da colher no toque
  // verificação: na tentativa anterior ao toque (1 frame antes) há folga; no toque folga 0
  console.error('CAL '+JSON.stringify({lvl:i,top:+top.toFixed(4),YC:+YC.toFixed(4),gapPrevFrame:[60,44,31,22].map(n=>+(D/n).toFixed(4))}));}
function placeCells(kf){const e3=K.ease(Math.min(1,Math.max(0,(kf-2)/6)));const e1=Math.min(1,kf/2);
  for(const cl of cells){const m=cl.m;let drop=0,tilt=0;
    if(cl.ring===0){drop=0.012*e1+0.11*e3*(0.8+0.4*cl.rr);tilt=0.05*e1+0.6*e3*(0.7+0.5*cl.rr);}
    else if(cl.ring===1){drop=0.005*e1+0.03*e3*(0.6+0.8*cl.rr);tilt=0.02*e1+0.2*e3*(0.6+0.8*cl.rr);}
    else{drop=0.004*e3*cl.rr;tilt=0.05*e3*cl.rr;}
    m.position.set(cl.cx,YT-CT/2-drop,cl.cz);m.quaternion.setFromAxisAngle(cl.axis,tilt);
    if(cl.pop&&kf>2){const t=(kf-2)/30;const h=Math.max(0,cl.pv*t-4.5*t*t);m.position.y+=h;const land=Math.min(t,cl.pv/4.5);m.position.x+=cl.pd.x*land;m.position.z+=cl.pd.z*land;
      if(h>0)m.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(cl.spin,t*9));else m.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(cl.spin,cl.pv/4.5*9*0.0+0.35));}}}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  scene.environmentRotation.y=T*0.3;
  let mode='whole',sy=0,kf=0;
  if(st.phase==='approach'||st.phase==='contact'){sy=YC+D*(1-st.u);}
  else if(st.phase==='next'){sy=YC+D;}
  else if(st.phase==='after'){kf=st.k;mode='crack';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(24-1)*(1-p/0.5);mode='crack';}else{sy=YC+D*K.inout((p-0.5)/0.5);}}
  if(mode==='crack'){const sink=0.11*A.S;
    if(kf<=2)sy=YC-0.012*kf;else if(kf<9)sy=YC-0.024-(sink-0.024)*K.ease((kf-2)/7);else sy=YC-sink+0.02*K.inout(Math.min(1,(kf-9)/16));}
  spoon.position.set(PX*A.S,sy,PZ*A.S);
  wholeCrust.visible=mode==='whole';for(const cl of cells)cl.m.visible=mode==='crack';
  crustM.map=st.phase==='contact'?T1:mode==='whole'?T0:kf<2?TC1:TC2;crustM.needsUpdate=true;
  if(mode==='crack')placeCells(kf);
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;dessert.scale.setScalar(A.S*sc);
  // lascas (balística; assentam na crosta, no bordo ou na mesa)
  const G=-9,p0=[PX*A.S,YT*A.S+0.02,PZ*A.S];
  for(const ch of chips){const tt=(kf-1.5-ch.td)/30;if(mode!=='crack'||tt<=0){ch.m.visible=false;continue;}ch.m.visible=true;
    const tx=t=>[p0[0]+ch.vx*t,p0[2]+ch.vz*t];
    // altura do chão onde cai
    let tl=(ch.vy+Math.sqrt(ch.vy*ch.vy-2*G*(p0[1]-0.0)))/(-G);let [lx,lz]=tx(tl);let rr=Math.hypot(lx,lz)/A.S;let fy=0.009;
    if(rr<RIN){fy=YT*A.S+0.006;}else if(rr<RO+0.02){fy=HR*A.S+0.006;}
    tl=(ch.vy+Math.sqrt(ch.vy*ch.vy-2*G*(p0[1]-fy)))/(-G);const t2=Math.min(tt,tl);const [x,z]=tx(t2);
    ch.m.position.set(x,Math.max(fy,p0[1]+ch.vy*t2+0.5*G*t2*t2),z);
    if(tt<tl)ch.m.rotation.set(ch.rx*tt,ch.ry*tt,0);else ch.m.rotation.set(-PI/2,0,ch.fr);}
  // tremor no estalo
  const shk=mode==='crack'&&kf<6?(6-kf)/6*0.022:0;cam.position.set(Math.sin(st.f*2.1)*shk,CAMY+Math.cos(st.f*2.7)*shk,CAMZ);cam.lookAt(0,LOOKY,0);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,210,${0.16*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:'WORLD 7 · THE SPOON',tension:true,h2:'BEFORE THE CRUST CRACKS 🍮',ask:'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
