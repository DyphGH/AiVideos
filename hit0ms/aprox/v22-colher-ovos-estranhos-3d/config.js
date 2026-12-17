// Hit0Ms "aprox" #22 (CHALLENGE #73, 17/12/2026) — WOULD YOU EAT IT? EP 1: ovos estranhos (tea egg, black egg, century egg, bubblegum egg). Base: v11.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// L = altura do ovo, B = largura, w = assimetria (ponta fina para cima). ink = tinta do carimbo.
const attempts=[
  {word:'STINKY',name:'🍵 TEA EGG',lc:'#d08a4a',kind:'tea',L:1.72,B:1.30,w:0.10,base:'#c99562',b2:'#b27a45',spk:null,nspk:0,ink:'#0f1c5c',crack:'#2a1408',met:0,rough:0.5,yolk:0xd65200,yE:0x4a1000,yEI:0.3,wh:0xe9cfa6},
  {word:'SPOOKY',name:'🖤 BLACK EGG',lc:'#9aa0aa',kind:'black',L:1.70,B:1.28,w:0.10,base:'#23242a',b2:'#15161a',spk:'#54565e',nspk:900,ink:'#ffd23f',crack:'#c9ccd4',met:0,rough:0.6,yolk:0xf08a00,yE:0x6a3000,yEI:0.45,wh:0xfbf8f0},
  {word:'ANCIENT',name:'🤢 CENTURY EGG',lc:'#7fae5a',kind:'century',L:1.76,B:1.31,w:0.11,base:'#a9bba6',b2:'#8ba18a',spk:'#4d5a45',nspk:1500,ink:'#4a0a14',crack:'#1d2a18',met:0,rough:0.5,yolk:0x3c5a1c,yE:0x0c1a04,yEI:0.35,wh:0x3a1c0c},
  {word:'BRAIN',name:'🩷 BUBBLEGUM EGG',lc:'#ff6ab8',kind:'bubble',L:1.72,B:1.30,w:0.10,base:'#1f9fd0',b2:'#1788b8',spk:'#ff6ab8',nspk:260,ink:'#5a0a3a',crack:'#0d3a4a',met:0,rough:0.3,yolk:0xff3f9e,yE:0x8a0a48,yEI:0.45,wh:0xffd6ea}];
const D=1.0;   // distância que a colher percorre até tocar
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
const rnd=(()=>{let s=54;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// fundo: cozinha de manhã desfocada (bokeh quente)
{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,960);gr.addColorStop(0,'#1c130c');gr.addColorStop(.45,'#3e2b1c');gr.addColorStop(1,'#0e0906');g.fillStyle=gr;g.fillRect(0,0,540,960);
  {const rg=g.createRadialGradient(120,250,0,120,250,330);rg.addColorStop(0,'rgba(255,214,150,0.28)');rg.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=rg;g.fillRect(0,0,540,960);}   // janela à esquerda
  const cols=['255,200,120','255,170,90','255,230,180'];
  for(let i=0;i<46;i++){const x=rnd()*540,y=120+rnd()*440,r=10+rnd()*36,col=cols[Math.floor(rnd()*cols.length)];const a=0.06+rnd()*0.2;
    const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(.75,`rgba(${col},${a*0.7})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();}
  scene.background=tex(cv);}
const CAMP=new THREE.Vector3(0,5.0,13.6),LOOK=new THREE.Vector3(0,1.62,0);const cam=new THREE.PerspectiveCamera(23,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
const key=new THREE.DirectionalLight(0xffe6c4,3.1);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.radius=4;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xffd6a8,1.6);rim.position.set(5,4,-5);scene.add(rim);
const glint=new THREE.PointLight(0xffe6c0,30,14,2);glint.position.set(-1.8,3.6,4.0);scene.add(glint);
const fill=new THREE.DirectionalLight(0xffd9b5,0.7);fill.position.set(3,1,7);scene.add(fill);
// ---------- mesa de madeira ----------
function woodTex(base,dark,light,rep){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,1024,512);
  for(let i=0;i<170;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?dark:light;g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}
const table=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshPhysicalMaterial({map:woodTex('#6a4428','#34200f','#9a6a40',3),color:0x8a4a2a,roughness:0.6,clearcoat:0.15,clearcoatRoughness:0.4,envMapIntensity:0.35}));
table.rotation.x=-PI/2;table.receiveShadow=true;scene.add(table);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- pires + copinho de porcelana ----------
const PR=1.5,PY=0.07,YRIM=1.05,RIMI=0.6;
const porc=new THREE.MeshPhysicalMaterial({color:0xf7f5f1,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05,side:THREE.DoubleSide});
{const pr=[[0.001,0],[0.85,0],[0.9,0.02],[0.95,0],[PR-0.05,0.1],[PR,0.16],[PR-0.03,0.19],[PR-0.1,0.17],[1.1,PY+0.005],[1.0,PY],[0.001,PY]].map(([x,y])=>new THREE.Vector2(x,y));
  scene.add(mesh(new THREE.LatheGeometry(pr,200),porc));
  const Y=YRIM;const cp=[[0.001,PY],[0.44,PY],[0.465,PY+0.02],[0.455,PY+0.05],[0.36,PY+0.09],[0.2,PY+0.17],[0.15,PY+0.26],[0.15,Y-0.66],[0.2,Y-0.62],[0.33,Y-0.55],[0.47,Y-0.43],[0.58,Y-0.25],[0.64,Y-0.1],[0.665,Y-0.025],
    [0.662,Y+0.004],[0.645,Y+0.014],[0.622,Y+0.008],[0.606,Y-0.012],[0.57,Y-0.12],[0.45,Y-0.35],[0.2,Y-0.5],[0.001,Y-0.52]].map(([x,y])=>new THREE.Vector2(x,y));
  scene.add(mesh(new THREE.LatheGeometry(cp,160),porc));
  // fio dourado fino no bordo do copinho
  const band=new THREE.Mesh(new THREE.TorusGeometry(0.664,0.006,8,160),new THREE.MeshStandardMaterial({color:0xd9a441,metalness:1,roughness:0.25}));band.rotation.x=PI/2;band.position.y=Y-0.045;scene.add(band);}
// ---------- colher de chá (inox) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.07,roughnessMap:brushed,envMapIntensity:3.4,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const BA=0.4,BC=0.14,BB=0.27;
const spoon=new THREE.Group();scene.add(spoon);const model=new THREE.Group();model.rotation.set(-0.55,-0.42,0.5,'YXZ');spoon.add(model);
{const bg=new THREE.SphereGeometry(1,96,40,0,2*PI,PI/2,PI/2);
  const p=bg.attributes.position;for(let q=0;q<p.count;q++){let x=p.getX(q),y=p.getY(q),z=p.getZ(q);const wz=1-0.16*x;p.setXYZ(q,x*BA,y*BC+BC,z*BB*wz);}bg.computeVertexNormals();
  const bowl=new THREE.Mesh(bg,steel);bowl.castShadow=true;model.add(bowl);
  const pts=[];for(let i=0;i<=128;i++){const t=i/128*2*PI;const x=Math.cos(t);pts.push(new THREE.Vector3(x*BA,BC,Math.sin(t)*BB*(1-0.16*x)));}
  const lip=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),160,0.011,10,true),steel);model.add(lip);
  const s=new THREE.Shape();const N=40,X0=0,X1=1.6;const wd=t=>t<0.14?0.042-0.015*(t/0.14):0.027+0.095*Math.pow((t-0.14)/0.86,1.6);
  for(let i=0;i<=N;i++){const t=i/N,x=X0+(X1-X0)*t;i?s.lineTo(x,wd(t)):s.moveTo(x,wd(t));}
  s.absarc(X1,0,wd(1),PI/2,-PI/2,true);for(let i=N;i>=0;i--){const t=i/N;s.lineTo(X0+(X1-X0)*t,-wd(t));}
  const hg=new THREE.ExtrudeGeometry(s,{depth:0.024,bevelEnabled:true,bevelThickness:0.007,bevelSize:0.007,bevelSegments:3,curveSegments:24});hg.rotateX(-PI/2);
  const handle=new THREE.Mesh(hg,steel);handle.castShadow=true;const hgp=new THREE.Group();hgp.position.set(BA-0.04,BC-0.02,0);hgp.rotation.z=0.3;hgp.add(handle);model.add(hgp);}
const spoonVerts=[];{spoon.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(spoon.matrixWorld).invert();const v=new THREE.Vector3();
  spoon.traverse(o=>{if(!o.isMesh)return;o.updateMatrixWorld(true);const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);const p=o.geometry.attributes.position;
    for(let q=0;q<p.count;q++)spoonVerts.push(v.clone().fromBufferAttribute(p,q).applyMatrix4(m));});}
const DIR=new THREE.Vector3(0.55,1,0.25).normalize();
// ---------- ovo ----------
let A=attempts[0];
const eR=y=>{const L=A.L;const q=L*L-4*y*y;return q<=0?0:A.B/2*Math.sqrt(q/(L*L+8*A.w*y+4*A.w*A.w));};   // raio à altura y (ponta fina em +y)
const TW=2048,TH=1024;
const tri=t=>2/PI*Math.asin(Math.sin(t));
const jag=ph=>0.035*tri(ph*6+0.3)+0.02*tri(ph*11+1.7)+0.008*Math.sin(ph*23+0.4);   // corte serrilhado da tampinha
let YC0=0;const ycut=ph=>YC0+jag(ph);
// pos = (r cos φ, y, -r sin φ): a frente (virada para a câmara) é φ=3π/2 e φ cresce para a direita no ecrã
function shellGeo(y0,y1,rs=1,NT=90,NP=160){const pos=[],uv=[],idx=[];
  for(let j=0;j<=NP;j++){const ph=2*PI*j/NP;const a=y0(ph),b=y1(ph);
    for(let i=0;i<=NT;i++){const t=i/NT;const y=a+(b-a)*(1-Math.cos(t*PI))/2;const r=eR(y)*rs;pos.push(r*Math.cos(ph),y,-r*Math.sin(ph));uv.push(ph/(2*PI),(A.L/2-y)/A.L);}}
  for(let j=0;j<NP;j++)for(let i=0;i<NT;i++){const a=j*(NT+1)+i,b=a+1,cc=a+NT+1,d=cc+1;idx.push(a,b,cc,b,d,cc);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
function rimGeo(NP=200){const pos=[],idx=[];for(let j=0;j<=NP;j++){const ph=2*PI*j/NP;const y=ycut(ph),r=eR(y);pos.push(r*Math.cos(ph),y,-r*Math.sin(ph),0.95*r*Math.cos(ph),y,-0.95*r*Math.sin(ph));}
  for(let j=0;j<NP;j++){const a=2*j;idx.push(a,a+1,a+2,a+1,a+3,a+2);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;}
// texturas da casca: x = φ/(2π)·TW, y = (L/2 − y)/L·TH (flipY=false)
let PHc=0,Yc=0;   // ponto do toque (φ, y) no referencial do ovo
const PX=ph=>((ph%(2*PI))+2*PI)%(2*PI)/(2*PI)*TW,PY_=y=>(A.L/2-y)/A.L*TH;
function shellCanvas(word,stage){const cv=document.createElement('canvas');cv.width=TW;cv.height=TH;const g=cv.getContext('2d');
  let s=A.kind.length*977+3;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  g.fillStyle=A.base;g.fillRect(0,0,TW,TH);
  for(let i=0;i<2400;i++){g.fillStyle=r()<.5?A.b2:A.base;g.globalAlpha=0.10+r()*0.18;g.beginPath();g.ellipse(r()*TW,r()*TH,10+r()*60,6+r()*30,r()*3,0,PI*2);g.fill();}
  g.globalAlpha=1;
  if(A.spk)for(let i=0;i<A.nspk;i++){g.fillStyle=A.spk;g.globalAlpha=0.18+r()*0.5;const sz=A.kind==='white'?1+r()*r()*7:0.8+r()*r()*4;g.beginPath();g.ellipse(r()*TW,r()*TH,sz*1.2,sz,r()*3,0,PI*2);g.fill();}
  if(A.kind==='duck')for(let i=0;i<500;i++){g.fillStyle='rgba(255,255,255,0.25)';g.globalAlpha=0.3+r()*0.4;g.beginPath();g.ellipse(r()*TW,r()*TH,2+r()*14,1+r()*6,r()*3,0,PI*2);g.fill();}
  if(A.kind==='tea'){for(let q=0;q<130;q++){let x=r()*TW,y=r()*TH,a=r()*6.28;g.strokeStyle=r()<.5?'#4a2410':'#6e3a18';g.globalAlpha=0.55+r()*0.4;g.lineCap='round';for(let k=0;k<9;k++){g.lineWidth=2+r()*5;g.beginPath();g.moveTo(x,y);a+=(r()-.5)*1.3;x+=Math.cos(a)*(25+r()*25);y+=Math.sin(a)*(18+r()*18);g.lineTo(x,y);g.stroke();}}}
  if(A.kind==='bubble')for(let q=0;q<46;q++){g.globalAlpha=0.95;g.fillStyle=q%3?'#ff2f9a':'#fff3fa';g.beginPath();const rr=14+r()*22;g.ellipse(r()*TW,r()*TH,rr*1.2,rr,0,0,PI*2);g.fill();}
  if(A.kind==='gold'){for(let i=0;i<9000;i++){g.globalAlpha=0.3+r()*0.6;g.fillStyle=r()<.5?'#fff2b8':'#8a5a10';g.beginPath();g.arc(r()*TW,r()*TH,0.6+r()*1.5,0,2*PI);g.fill();}}
  g.globalAlpha=1;for(let i=0;i<9000;i++){g.fillStyle=r()<.5?'rgba(255,255,255,0.10)':'rgba(60,40,20,0.06)';g.fillRect(r()*TW,r()*TH,1+r()*2,1+r()*2);}
  const ux=y=>TW/(2*PI*Math.max(0.05,eR(y))),uy=TH/A.L;   // píxeis por unidade (horizontal à altura y, vertical)
  if(word){const yw=0.02,phf=1.5*PI;g.save();g.translate(PX(phf),PY_(yw));g.scale(ux(yw)/100,uy/100);g.textAlign='center';g.textBaseline='middle';
    let fu=34;g.font=`400 ${fu}px Anton`;const w0=g.measureText(word).width;if(w0>72)fu*=72/w0;g.font=`400 ${fu}px Anton`;const tw=g.measureText(word).width;
    g.strokeStyle=A.ink;g.globalAlpha=0.92;g.lineWidth=fu*0.07;g.beginPath();g.ellipse(0,0,tw/2+fu*0.42,fu*0.82,0,0,PI*2);g.stroke();
    g.font=`400 ${fu*0.2}px Mono`;g.fillStyle=A.ink;g.fillText('★ 0 ms ★',0,-fu*0.6);g.fillText('WOULD YOU EAT IT',0,fu*0.62);
    g.font=`400 ${fu}px Anton`;g.globalAlpha=0.95;g.fillText(word,0,fu*0.04);
    g.globalCompositeOperation='source-atop';for(let i=0;i<500;i++){g.fillStyle=A.base;g.globalAlpha=0.2+r()*0.45;g.beginPath();g.arc((r()-.5)*tw*1.6,(r()-.5)*fu*1.8,0.15+r()*r()*0.7,0,PI*2);g.fill();}
    g.restore();g.globalAlpha=1;}
  const pt=(a,y)=>[PX(PHc+a/Math.max(0.05,eR(y))),PY_(y)];   // a = arco (unidades) a partir do toque
  if(stage>=0){// covinha no ponto do toque (sombra + reflexo)
    g.save();g.translate(PX(PHc),PY_(Yc));g.scale(ux(Yc)/100,uy/100);
    const rg=g.createRadialGradient(-0.6,-0.8,0,0,0,7);rg.addColorStop(0,'rgba(20,8,0,0.7)');rg.addColorStop(0.6,'rgba(20,8,0,0.3)');rg.addColorStop(1,'rgba(20,8,0,0)');g.fillStyle=rg;g.beginPath();g.arc(0,0,7,0,2*PI);g.fill();
    g.lineWidth=0.7;g.strokeStyle='rgba(255,255,255,0.6)';g.beginPath();g.arc(0,0,4.6,0.2,PI-0.2);g.stroke();g.strokeStyle='rgba(0,0,0,0.45)';g.beginPath();g.arc(0,0,4.6,PI+0.3,2*PI-0.3);g.stroke();g.restore();}
  if(stage>0){const line=(ps,w,al)=>{g.lineCap='round';g.lineJoin='round';
      g.strokeStyle='rgba(255,255,255,0.5)';g.lineWidth=w+2;g.globalAlpha=al*0.7;g.beginPath();ps.forEach(([x,y],q)=>q?g.lineTo(x+1.2,y+1.5):g.moveTo(x+1.2,y+1.5));g.stroke();
      g.strokeStyle=A.crack;g.lineWidth=w;g.globalAlpha=al;g.beginPath();ps.forEach(([x,y],q)=>q?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.globalAlpha=1;};
    let s2=1234+A.kind.length*7;const r2=()=>{s2=(s2*16807)%2147483647;return s2/2147483647;};
    const walk=(a,y,dir,len,w,depth)=>{const ps=[pt(a,y)];let L0=0;while(L0<len){const st=0.02+r2()*0.025;dir+=(r2()-.5)*0.9;a+=Math.cos(dir)*st;y+=Math.sin(dir)*st;L0+=st;ps.push(pt(a,y));
        if(depth<2&&r2()<0.09)walk(a,y,dir+(r2()<.5?1:-1)*(0.6+r2()*0.6),(len-L0)*0.6,w*0.7,depth+1);}line(ps,w,0.92);};
    const sc=stage===1?0.55:1;const NR=stage===1?7:11;
    for(let k=0;k<NR;k++)walk(0,Yc,k/NR*2*PI+r2()*0.4,(0.12+r2()*0.22)*sc,4,0);
    for(let k=0;k<14;k++){const a0=k/14*2*PI,rr=0.035+r2()*0.025;line([pt(Math.cos(a0)*rr,Yc+Math.sin(a0)*rr),pt(Math.cos(a0+0.5)*rr*1.1,Yc+Math.sin(a0+0.5)*rr*1.1)],2.4,0.85);}
    // racha à volta do topo (onde a tampinha se vai soltar)
    const ext=stage===1?1.3:PI+0.02;for(const sg of [1,-1]){let ps=[];for(let q=0;q<=120;q++){const ph=PHc+sg*q/120*ext;const P=[PX(ph),PY_(ycut(ph))];if(ps.length&&Math.abs(P[0]-ps[ps.length-1][0])>TW/2){line(ps,4,0.95);ps=[];}ps.push(P);}line(ps,4,0.95);}}
  const t=tex(cv);t.flipY=false;t.wrapS=THREE.RepeatWrapping;return t;}
let poreT;{const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,2048,1024);
  for(let i=0;i<60000;i++){const v=rnd()<.6?70:180;g.fillStyle=`rgba(${v},${v},${v},0.22)`;g.beginPath();g.arc(rnd()*2048,rnd()*1024,0.5+rnd()*1.6,0,PI*2);g.fill();}poreT=tex(cv,false);poreT.flipY=false;}
const shellM=new THREE.MeshPhysicalMaterial({roughness:0.55,bumpMap:poreT,bumpScale:0.3,sheen:0.3,sheenRoughness:0.6,sheenColor:new THREE.Color(0xffffff),specularIntensity:0.5,clearcoat:0.1,clearcoatRoughness:0.5,side:THREE.DoubleSide});
const memM=new THREE.MeshPhysicalMaterial({color:0xf6f2e6,roughness:0.55,side:THREE.DoubleSide,sheen:0.4,sheenColor:new THREE.Color(0xffffff)});
const rimM=new THREE.MeshStandardMaterial({color:0xf7f3ea,roughness:0.7,side:THREE.DoubleSide});
const whiteM=new THREE.MeshPhysicalMaterial({color:0xfbf8f0,roughness:0.3,clearcoat:0.6,clearcoatRoughness:0.2,sheen:0.4,sheenColor:new THREE.Color(0xffffff),side:THREE.DoubleSide});
const yolkM=new THREE.MeshPhysicalMaterial({color:0xff9a08,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,emissive:0x6a2000,emissiveIntensity:0.35,specularIntensity:1,envMapIntensity:0.75,side:THREE.DoubleSide});
const egg=new THREE.Group();scene.add(egg);
let whole=null,wholeBase=null,lower=null,cap=null,capPts=null,Ye=0,Yr=0;
// clara (anel cozido no corte), gema (cúpula que sobe), lençol de gema a escorrer pela casca, bolhas
const albD=new THREE.Mesh(new THREE.CircleGeometry(1,96),whiteM);albD.rotation.x=-PI/2;albD.receiveShadow=true;egg.add(albD);
const NDR=26,NDA=160;const dome=new THREE.Mesh(new THREE.BufferGeometry(),yolkM);dome.castShadow=true;egg.add(dome);
{const pos=new Float32Array((1+NDR*NDA)*3),idx=[];for(let j=0;j<NDA;j++)idx.push(0,1+(j+1)%NDA,1+j);
  for(let i=1;i<NDR;i++)for(let j=0;j<NDA;j++){const a=1+(i-1)*NDA+j,b=1+(i-1)*NDA+(j+1)%NDA,cc=1+i*NDA+j,d=1+i*NDA+(j+1)%NDA;idx.push(a,b,cc,b,d,cc);}
  dome.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));dome.geometry.setIndex(idx);}
const NSP=200,NSL=8,NSS=44;const sheet=new THREE.Mesh(new THREE.BufferGeometry(),yolkM);sheet.castShadow=true;egg.add(sheet);
{const NR=NSL+NSS;const pos=new Float32Array((NSP+1)*(NR+1)*3),idx=[];for(let j=0;j<NSP;j++)for(let i=0;i<NR;i++){const a=j*(NR+1)+i,b=a+1,cc=a+NR+1,d=cc+1;idx.push(a,b,cc,b,d,cc);}
  sheet.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));sheet.geometry.setIndex(idx);}
const drips=[[1.5*PI+0.18,1.0,1.0,0.12],[1.5*PI-0.62,0.42,0.9,0.08],[1.5*PI+0.98,0.62,0.85,0.1],[0.6,0.3,1.0,0.09],[PI*0.92,0.55,0.8,0.11],[PI*0.45,0.8,0.7,0.14],[1.5*PI-1.2,0.25,1.2,0.07]];   // [φ, comprimento, velocidade, largura]
const bubbles=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),yolkM);egg.add(m);bubbles.push({m,rho:0.15+rnd()*0.5,ph:rnd()*2*PI,b0:5+i*3.2+rnd()*2,dur:4+rnd()*3,rb:0.035+rnd()*0.03});}
// lascas de casca
const flakes=[];{for(let i=0;i<10;i++){const sh=new THREE.Shape();const n=4+Math.floor(rnd()*3),sz=0.03+rnd()*0.04;for(let q=0;q<n;q++){const a=q/n*2*PI+(rnd()-.5)*0.6,rr=sz*(0.6+rnd()*0.6);q?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}
  const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshStandardMaterial({color:0xf2ece1,roughness:0.6,side:THREE.DoubleSide}));m.castShadow=true;scene.add(m);
  flakes.push({m,vx:(rnd()-.2)*2.2,vy:0.8+rnd()*2.0,vz:(rnd()-.2)*1.8,rx:rnd()*20-10,ry:rnd()*20-10,td:rnd()*1.5});}}
function floorY(x,z){const r=Math.hypot(x,z);if(r<0.47)return YRIM+0.01;return r<1.1?PY:r<PR-0.04?PY+0.1*(r-1.1)/(PR-1.14):0;}
// ---------- níveis ----------
const _v=new THREE.Vector3(),_p=new THREE.Vector3();
function scr(p){_v.copy(p).project(cam);return [(_v.x+1)/2*W,(1-_v.y)/2*H];}
let cur=-1,T0=null,T1=null,TD=null,TC1=null,TC2=null,P0=new THREE.Vector3(),SC_=0,IMPW=new THREE.Vector3(),NRM=new THREE.Vector3();
const spoonAt=s=>P0.clone().addScaledVector(DIR,s);
function inside(s){const P=spoonAt(s);let n=0,gap=1e9,best=null;for(const v of spoonVerts){const x=v.x+P.x,y=v.y+P.y-Ye,z=v.z+P.z;const e=eR(y);const rr=Math.hypot(x,z);const gp=Math.abs(y)<A.L/2?rr-e:1e9;if(gp<0)n++;if(gp<gap){gap=gp;best=[x,y,z];}}return {n,gap,best};}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  {let lo=-A.L/2,hi=-0.05;for(let it=0;it<50;it++){const m=(lo+hi)/2;if(eR(m)<RIMI)lo=m;else hi=m;}Yr=lo;}Ye=YRIM-Yr;YC0=0.4*A.L/2;
  // colher: posição de partida em cima do topo, desloca-se ao longo de DIR; bisseção: menor s sem vértices dentro do ovo
  {let qy=null;for(let it=0;it<60;it++){const y=(A.L/2-0.08)*it/59,h=1e-3,dr=(eR(y+h)-eR(y-h))/(2*h);if(qy===null&&1/Math.hypot(1,dr)<0.72){qy=y;}}   // ombro do topo: normal ~40° da vertical
   const ph=1.5*PI+1.15,er=eR(qy),h=1e-3,dr=(eR(qy+h)-eR(qy-h))/(2*h);const Q=new THREE.Vector3(er*Math.cos(ph),qy+Ye,-er*Math.sin(ph)),NQ=new THREE.Vector3(Math.cos(ph),-dr,-Math.sin(ph)).normalize();
   let sv=null,md=1e9;for(const v of spoonVerts){const d=v.dot(NQ);if(d<md){md=d;sv=v;}}P0.copy(Q).sub(sv);DIR.copy(NQ).multiplyScalar(0.8).add(new THREE.Vector3(0.15,0.5,0.1)).normalize();}let lo=-0.8,hi=1.2;for(let it=0;it<60;it++){const m=(lo+hi)/2;if(inside(m).n>0)lo=m;else hi=m;}SC_=hi;
  const cal=inside(SC_);const [bx,by,bz]=cal.best;PHc=((Math.atan2(-bz,bx))+2*PI)%(2*PI);Yc=by;const er=eR(Yc);IMPW.set(er*Math.cos(PHc),Yc+Ye,-er*Math.sin(PHc));
  {const h=1e-3,dr=(eR(Yc+h)-eR(Yc-h))/(2*h);NRM.set(Math.cos(PHc),-dr,-Math.sin(PHc)).normalize();}
  cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);
  console.error('CAL '+JSON.stringify({lvl:i,Ye:+Ye.toFixed(3),s:+SC_.toFixed(5),gap0:+cal.gap.toFixed(5),n0:cal.n,prev:[60,44,31,22].map(n=>+inside(SC_+D/n).gap.toFixed(4)),Yc:+Yc.toFixed(3),ycut:+YC0.toFixed(3),PHc:+PHc.toFixed(3),imp:scr(IMPW).map(Math.round)}));
  for(const t of [T0,T1,TD,TC1,TC2])if(t)t.dispose();
  T0=shellCanvas(null,-1);T1=shellCanvas(A.word,0);TC1=shellCanvas(null,1);TC2=shellCanvas(null,2);
  shellM.map=T0;shellM.color.set(0xffffff);shellM.metalness=A.met;shellM.roughness=A.rough;shellM.envMapIntensity=A.met?2.4:1;shellM.needsUpdate=true;
  for(const f of flakes)f.m.material.color.set(A.base),f.m.material.metalness=A.met;
  whiteM.color.set(A.wh);memM.color.set(A.wh);yolkM.color.set(A.yolk);yolkM.emissive.set(A.yE);yolkM.emissiveIntensity=A.yEI;
  egg.clear();egg.add(albD,dome,sheet);for(const b of bubbles)egg.add(b.m);if(cap)scene.remove(cap.grp);
  whole=mesh(shellGeo(()=>-A.L/2,()=>A.L/2,1,140,180),shellM);egg.add(whole);wholeBase=whole.geometry.attributes.position.array.slice();
  lower=new THREE.Group();lower.add(mesh(shellGeo(()=>-A.L/2,ycut),shellM),mesh(shellGeo(()=>-A.L/2,ycut,0.95),memM,false),mesh(rimGeo(),rimM,false));egg.add(lower);
  const cg=new THREE.Group(),ci=new THREE.Group();cg.add(ci);const co=mesh(shellGeo(ycut,()=>A.L/2,1,60),shellM);ci.add(co,mesh(shellGeo(ycut,()=>A.L/2,0.95,60),memM,false),mesh(rimGeo(),rimM,false));
  const yc=YC0+0.18;ci.position.y=-yc;scene.add(cg);
  capPts=[];const pp=co.geometry.attributes.position;for(let q=0;q<pp.count;q+=7)capPts.push(new THREE.Vector3(pp.getX(q),pp.getY(q)-yc,pp.getZ(q)));
  cap={grp:cg,yc};
  const rr=eR(YC0-0.045)*0.955;albD.scale.set(rr,rr,1);albD.position.y=YC0-0.045;}
let dented=-1;
function dent(depth){const p=whole.geometry.attributes.position,b=wholeBase;const cx=IMPW.x,cy=IMPW.y-Ye,cz=IMPW.z;const rd=0.2;
  for(let q=0;q<p.count;q++){const x=b[3*q],y=b[3*q+1],z=b[3*q+2];let nx=x,ny=y,nz=z;if(depth>0){const d=Math.hypot(x-cx,y-cy,z-cz);if(d<rd){const f=(1-(d/rd)**2)**2*depth;nx-=NRM.x*f;ny-=NRM.y*f;nz-=NRM.z*f;}}p.setXYZ(q,nx,ny,nz);}
  p.needsUpdate=true;whole.geometry.computeVertexNormals();}
const _e=new THREE.Euler(),_q=new THREE.Quaternion();
function placeCap(kf){const t=Math.max(0,(kf-2.6)/30);const G=-13;const v0=[-1.05,2.0,-0.15],p0=[0,Ye+cap.yc,0];
  let x=p0[0],y=p0[1],z=p0[2],vx=v0[0],vy=v0[1],vz=v0[2],rx=0,rz=0,wx=3.5,wz=7.5;const dt=1/240;let landed=false;
  for(let k=0;k<t;k+=dt){vy+=G*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;if(!landed){rx+=wx*dt;rz+=wz*dt;}
    _e.set(rx,0,rz);_q.setFromEuler(_e);let mn=1e9;for(let q=0;q<capPts.length;q+=3){_p.copy(capPts[q]).applyQuaternion(_q);mn=Math.min(mn,_p.y);}
    const fy=floorY(x,z)-mn;if(y<fy){y=fy;if(vy<0){vy=-vy*0.25;vx*=0.4;vz*=0.4;wx*=0.3;wz*=0.3;if(Math.abs(vy)<0.4)landed=true;}}}
  cap.grp.position.set(x,y,z);cap.grp.rotation.set(rx,0,rz);}
function yolkUpdate(kf){const g=Math.min(1,Math.max(0,(kf-3.5)/7));const ge=K.ease(g);const o=Math.max(0,(kf-8)/17);
  const yb=YC0-0.07+0.075*ge,Hd=0.03+0.2*ge,rc=eR(YC0)*0.955,rd=rc*(0.5+0.5*ge);
  const pos=dome.geometry.attributes.position.array;pos[0]=0;pos[1]=yb+Hd+0.012*Math.sin(kf*0.8)*ge;pos[2]=0;
  for(let i=1;i<=NDR;i++){const rho=i/NDR;for(let j=0;j<NDA;j++){const ph=j/NDA*2*PI;let h=Hd*Math.pow(Math.max(0,1-rho*rho),0.5)+0.014*Math.sin(3*ph+kf*0.7)*rho*ge+0.008*Math.sin(5*ph-kf*0.5)*rho*ge;
      for(const b of bubbles){const q=(kf-b.b0)/b.dur;if(q>0&&q<1){const bx=b.rho*Math.cos(b.ph),bz=b.rho*Math.sin(b.ph);const d=Math.hypot(rho*Math.cos(ph)-bx,rho*Math.sin(ph)-bz);h+=0.03*Math.sin(PI*q)*Math.exp(-((d/0.18)**2));}}
      const rr=rho*rd*(rho>0.97&&o>0?1.03:1);const k=1+(i-1)*NDA+j;pos[3*k]=rr*Math.cos(ph);pos[3*k+1]=yb+h;pos[3*k+2]=-rr*Math.sin(ph);}}
  dome.geometry.attributes.position.needsUpdate=true;dome.geometry.computeVertexNormals();
  for(const b of bubbles){const q=(kf-b.b0)/b.dur;b.m.visible=q>0&&q<1&&g>0.3;if(!b.m.visible)continue;const rb=b.rb*Math.sin(PI*Math.min(1,q*1.15));
    const x=b.rho*rd*Math.cos(b.ph),z=-b.rho*rd*Math.sin(b.ph);const h=Hd*Math.pow(1-b.rho*b.rho,0.5);b.m.position.set(x,yb+h+rb*0.35,z);b.m.scale.set(rb,rb*0.8,rb);}
  sheet.visible=o>0;if(!sheet.visible)return;const sp=sheet.geometry.attributes.position.array;const NR=NSL+NSS;
  for(let j=0;j<=NSP;j++){const ph=j/NSP*2*PI;let len=(0.05+0.025*Math.sin(5*ph+1)+0.015*Math.sin(9*ph))*Math.min(1,o*3),dw=0;
    for(const [c0,amp,spd,wd] of drips){let d=Math.abs(ph-c0)%(2*PI);d=Math.min(d,2*PI-d);const gg=Math.exp(-((d/wd)**2));const l=0.62*amp*K.ease(Math.min(1,o*spd*1.1))*gg;if(l>len)len=l;dw=Math.max(dw,gg);}
    const yc=ycut(ph),rc0=eR(yc),T=(0.016+0.02*dw)*Math.min(1,o*4);
    for(let i=0;i<=NR;i++){let r,y;if(i<NSL){const t=i/NSL;r=rc0*(0.86+0.14*t)+T*t;y=yc+(T+0.012)*Math.cos(PI/2*t);}
      else{const s=(i-NSL)/NSS;y=yc-s*len;const bead=0.55+0.75*Math.exp(-(((s-0.86)/0.1)**2));const th=T*bead*Math.sqrt(Math.max(0,1-Math.pow(s,8)));r=eR(y)+0.004+th;}
      const k=j*(NR+1)+i;sp[3*k]=r*Math.cos(ph);sp[3*k+1]=y;sp[3*k+2]=-r*Math.sin(ph);}}
  sheet.geometry.attributes.position.needsUpdate=true;sheet.geometry.computeVertexNormals();}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let mode='whole',s=SC_+D,kf=0;
  if(st.phase==='approach'||st.phase==='contact')s=SC_+D*(1-st.u);
  else if(st.phase==='next')s=SC_+D;
  else if(st.phase==='after'){kf=st.k;mode=kf<3?'crack':'open';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(25-1)*(1-p/0.5);mode=kf<3?'crack':'open';}else s=SC_+D*K.inout((p-0.5)/0.5);}
  if(mode!=='whole'){if(kf<3)s=SC_-0.012*kf;else s=SC_-0.03+0.75*K.inout(Math.min(1,(kf-3)/12));}
  spoon.position.copy(spoonAt(s));
  // ovo (no 'next' cresce a partir do bordo do copinho)
  const sc=st.phase==='next'?0.6+0.4*K.ease(st.w):1;egg.scale.setScalar(sc);egg.position.set(0,YRIM+(Ye-YRIM)*sc,0);
  const open=mode==='open';whole.visible=!open;lower.visible=open;cap.grp.visible=open;albD.visible=open;dome.visible=open;
  const dd=mode==='crack'?0.012*kf:0;if(dd!==dented){dent(dd);dented=dd;}
  shellM.map=st.phase==='contact'?T1:mode==='whole'?T0:kf<2?TC1:TC2;shellM.needsUpdate=true;
  if(open){placeCap(kf);yolkUpdate(kf);}else{sheet.visible=false;for(const b of bubbles)b.m.visible=false;}
  // lascas de casca
  const G=-12;for(const f of flakes){const tt=(kf-1-f.td)/30;if(mode==='whole'||tt<=0){f.m.visible=false;continue;}f.m.visible=true;
    let x=IMPW.x,y=IMPW.y,z=IMPW.z,vx=f.vx+NRM.x,vy=f.vy,vz=f.vz+NRM.z;const dt=1/120;let land=false;for(let k=0;k<tt;k+=dt){vy+=G*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fy=floorY(x,z)+0.004;if(y<fy&&vy<0){y=fy;vx=vy=vz=0;land=true;break;}}
    f.m.position.set(x,y,z);if(land)f.m.rotation.set(-PI/2,0,f.ry);else f.m.rotation.set(f.rx*tt,f.ry*tt,0);}
  const shk=mode!=='whole'&&kf<6?(6-kf)/6*0.02:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=T*0.25;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,215,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
const LY=600;
function LBL(){if(!handleOn)return;c.save();c.font='400 54px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=LY,h=78;
  c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=18;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);LBL();
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #73',series:'WOULD YOU EAT IT? · EP 1',tension:true,h2:'BEFORE THE SPOON CRACKS IT 🥄',ask:'WOULD YOU EAT IT? YES / NO<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
