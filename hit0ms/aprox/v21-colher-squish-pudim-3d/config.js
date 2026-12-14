// Hit0Ms "aprox" #21 (CHALLENGE #71, 16/12/2026, série SQUISH · EP 1 — pudins: clássico, matcha, ube, chocolate) — base v16 (colher → pudim) + rótulo por nível + tensão/série.
// Hit0Ms "aprox" #16 (CHALLENGE #62) — COLHER → PUDIM FLAN DE CARAMELO em 3D realista (three.js). Base: v14 (a mesma colher de inox,
// prato de porcelana, mesa de madeira, calibração do toque por vértices).
// Um pudim flan gigante (tronco de cone com bordos arredondados) num prato, com calda de caramelo brilhante no topo a escorrer pelos
// lados e uma poça de caramelo no prato. A colher desce na vertical (inclinada, ponta para baixo). Toque exato: para cada vértice da
// colher, folga = y do vértice − altura do pudim nesse (x,z); YC = altura em que a folga mínima é 0. No frame do 0ms aparece a palavra
// secreta gravada na parede da frente + covinha no topo. Depois: k=1-3 a colher afunda (covinha a crescer) e o pudim abana (jiggle);
// k>=4 parte-se em duas metades ao longo do eixo da colher (shear + squash, a abanar), mostra o interior, a colher desce até ao prato e
// espirram gotas de caramelo. Rewind volta tudo atrás e o pudim seguinte cresce.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// cus = pudim (3 tons), car = caramelo (escuro, claro), ink/inkE = palavra, spk = pintas de baunilha, dl = comprimento dos fios
const attempts=[
  {word:'JIGGLE',name:'🍮 CLASSIC FLAN',lc:'#f2bd4c', cus:['#f2bd4c','#f7cf6a','#e3a63a'],car:['#5e2204','#b4520c'],inner:'#f6d679',ink:'#3a1202',inkE:'rgba(255,240,200,0.9)',dl:1},
  {word:'MATCHA',name:'🍵 MATCHA PUDDING',lc:'#8fc24a',cus:['#8fbf4a','#a2d060','#76a636'],car:['#4a1902','#9a420a'],inner:'#b4d97a',ink:'#2e0e02',inkE:'rgba(255,236,190,0.9)',dl:1.5},
  {word:'WOBBLE',name:'💜 UBE PUDDING',lc:'#b07ae0', cus:['#8a5cc0','#9d72d2','#7046a6'],car:['#6a2a06','#c0600e'],inner:'#a888d8',ink:'#fff2d6',inkE:'rgba(40,12,2,0.95)',dl:1.15},
  {word:'SNACK',name:'🍫 CHOCO PUDDING',lc:'#c8864a', cus:['#6e3a1e','#80482a','#552a12'],car:['#6c2c06','#c8680f'],inner:'#fae3a0',ink:'#3a1202',inkE:'rgba(255,248,220,0.9)',dl:1.25,spk:true}];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
const rnd=(()=>{let s=62;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,960);gr.addColorStop(0,'#160e08');gr.addColorStop(.5,'#2e2014');gr.addColorStop(1,'#0a0705');g.fillStyle=gr;g.fillRect(0,0,540,960);
  const cols=['255,190,110','255,160,80','255,225,170'];
  for(let i=0;i<40;i++){const x=rnd()*540,y=140+rnd()*420,r=10+rnd()*34,col=cols[Math.floor(rnd()*cols.length)];const a=0.06+rnd()*0.18;
    const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(.75,`rgba(${col},${a*0.7})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();}
  scene.background=tex(cv);}
const CAMP=new THREE.Vector3(0,6.6,13.2),LOOK=new THREE.Vector3(0,0.82,0);const cam=new THREE.PerspectiveCamera(24.5,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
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
const PR=1.72,PY=0.07,PF=1.22;   // raio, altura do fundo, raio do fundo plano
const plateM=new THREE.MeshPhysicalMaterial({color:0xf6f4f0,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05});
{const pr=[new THREE.Vector2(0.001,0),new THREE.Vector2(0.9,0),new THREE.Vector2(0.95,0.02),new THREE.Vector2(1.0,0.0),new THREE.Vector2(PR-0.05,0.1),new THREE.Vector2(PR,0.16),new THREE.Vector2(PR-0.03,0.19),
  new THREE.Vector2(PR-0.1,0.17),new THREE.Vector2(PF,PY+0.005),new THREE.Vector2(PF-0.1,PY),new THREE.Vector2(0.001,PY)];
  scene.add(mesh(new THREE.LatheGeometry(pr,200),plateM));}
const plateY=r=>r<PF-0.1?PY:r<PR-0.1?PY+(0.17-PY)*(r-(PF-0.1))/(PR-0.1-(PF-0.1)):0.17;
// ---------- perfil do pudim (resample por comprimento de arco) ----------
const RB=0.98,RT=0.76,HF=0.9,CB=0.07,CT=0.13,NPf=150;
const prof=(()=>{const raw=[];const seg=(a,b,n)=>{for(let i=0;i<n;i++)raw.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);};
  const arc=(cx,cy,r,a0,a1,n)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;raw.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}};
  const wa=Math.atan2(HF,-(RB-RT));   // ângulo da parede (direção para cima)
  const nb=wa-PI/2;                    // normal exterior da parede
  seg([0.001,0],[RB-CB*1.2,0],20);
  arc(RB-CB*1.2,CB,CB,-PI/2,nb,10);
  const w0=[RB-CB*1.2+CB*Math.cos(nb),CB+CB*Math.sin(nb)];
  const ctc=[RT-CT*0.55,HF-CT];const w1=[ctc[0]+CT*Math.cos(nb),ctc[1]+CT*Math.sin(nb)];
  seg(w0,w1,40);arc(ctc[0],ctc[1],CT,nb,PI/2,16);seg([ctc[0],HF],[0.001,HF],20);raw.push([0.001,HF]);
  const L=[0];for(let i=1;i<raw.length;i++)L.push(L[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));const LT=L[L.length-1];
  const pts=[];let j=0;for(let i=0;i<NPf;i++){const s=i/(NPf-1)*LT;while(j<raw.length-2&&L[j+1]<s)j++;const k=(s-L[j])/Math.max(1e-9,L[j+1]-L[j]);pts.push(new THREE.Vector2(raw[j][0]+(raw[j+1][0]-raw[j][0])*k,raw[j][1]+(raw[j+1][1]-raw[j][1])*k));}
  const vAt=(p)=>{let best=1e9,bi=0;raw.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<best){best=d;bi=i;}});return L[bi]/LT;};
  return {pts,LT,vW0:vAt(w0),vW1:vAt(w1),vT:vAt([ctc[0],HF]),ctcx:ctc[0]};})();
// altura do topo do pudim no raio r (repouso)
function surfH(r){let y=-1e9;const p=prof.pts;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];const lo=Math.min(a.x,b.x),hi=Math.max(a.x,b.x);if(r>=lo&&r<=hi&&hi>lo){const k=(r-a.x)/(b.x-a.x);y=Math.max(y,a.y+(b.y-a.y)*k);}}return y;}
// ---------- texturas do pudim ----------
const TW=2048,TH2=2048;
function caramelPath(g,A,seed,arcU){// arcU = unidades por largura do canvas na zona da parede de cima
  let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const pxU=TW/arcU,pyU=TH2/prof.LT;const yEdge=(1-prof.vW1)*TH2+0.03*pyU;
  const drips=[];const nd=Math.round(9*A.dl);for(let i=0;i<nd;i++)drips.push({x:(i+0.2+r()*0.6)/nd*TW,w:(0.045+r()*0.06)*pxU,L:(0.08+Math.pow(r(),1.4)*0.42*A.dl)*pyU});
  const yf=x=>{let y=yEdge+Math.sin(x/TW*2*PI*5+seed)*0.012*pyU+Math.sin(x/TW*2*PI*11+seed*2)*0.007*pyU;
    for(const d of drips)for(const o of [-TW,0,TW]){const dx=Math.abs(x-d.x-o);if(dx<d.w*1.6){const k=dx<d.w*0.6?1:Math.cos((dx-d.w*0.6)/(d.w)*PI/2)**2;y=Math.max(y,yEdge+d.L*k);}}return y;};
  g.beginPath();g.moveTo(-4,-4);for(let x=0;x<=TW;x+=2)g.lineTo(x,yf(x));g.lineTo(TW+4,yf(TW));g.lineTo(TW+4,-4);g.closePath();
  return {drips,yEdge,yf};}
function bodyCanvases(A,seed){const arcU=PI*RT;const out={};
  // cor
  {const cv=document.createElement('canvas');cv.width=TW;cv.height=TH2;const g=cv.getContext('2d');let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
    const gr=g.createLinearGradient(0,0,0,TH2);gr.addColorStop(0,A.cus[2]);gr.addColorStop((1-prof.vW1),A.cus[2]);gr.addColorStop(0.55,A.cus[0]);gr.addColorStop(1,A.cus[1]);g.fillStyle=gr;g.fillRect(0,0,TW,TH2);
    for(let i=0;i<260;i++){const x=r()*TW,y=r()*TH2,rr=30+r()*110;const col=r()<.5?A.cus[1]:A.cus[2];const rg=g.createRadialGradient(x,y,0,x,y,rr);rg.addColorStop(0,col);rg.addColorStop(1,col+'00');g.globalAlpha=0.25+r()*0.3;g.fillStyle=rg;g.fillRect(x-rr,y-rr,2*rr,2*rr);}
    g.globalAlpha=1;
    // bolhinhas na parede (pudim de forno)
    const y0=(1-prof.vW1)*TH2,y1=(1-prof.vW0)*TH2;
    for(let i=0;i<900;i++){const x=r()*TW,y=y0+r()*(y1-y0),rr=1.2+Math.pow(r(),3)*6;g.fillStyle=`rgba(80,40,10,${0.18+r()*0.25})`;g.beginPath();g.ellipse(x,y,rr,rr*0.8,0,0,2*PI);g.fill();g.fillStyle='rgba(255,250,220,0.35)';g.beginPath();g.ellipse(x-rr*0.3,y-rr*0.3,rr*0.35,rr*0.3,0,0,2*PI);g.fill();}
    if(A.spk)for(let i=0;i<2600;i++){g.fillStyle=`rgba(30,14,4,${0.5+r()*0.4})`;g.fillRect(r()*TW,r()*TH2,1.5+r()*2,1.5+r()*2);}
    // caramelo
    const cp=caramelPath(g,A,seed,arcU);const cg=g.createLinearGradient(0,0,0,cp.yEdge+0.4*TH2/prof.LT);cg.addColorStop(0,A.car[0]);cg.addColorStop((1-prof.vT)*TH2/(cp.yEdge+0.4*TH2/prof.LT),A.car[0]);cg.addColorStop(0.75,A.car[1]);cg.addColorStop(1,A.car[1]);
    g.fillStyle=cg;g.fill();
    // fios mais escuros no meio (mais grossos) + gota na ponta
    for(const d of cp.drips)for(const o of [-TW,0,TW]){const x=d.x+o;if(x<-200||x>TW+200)continue;const lg=g.createLinearGradient(x-d.w,0,x+d.w,0);lg.addColorStop(0,A.car[1]+'00');lg.addColorStop(0.5,A.car[0]+'aa');lg.addColorStop(1,A.car[1]+'00');
      g.fillStyle=lg;g.fillRect(x-d.w,cp.yEdge-20,2*d.w,d.L+20);g.fillStyle=A.car[0];g.globalAlpha=0.55;g.beginPath();g.ellipse(x,cp.yEdge+d.L-d.w*0.25,d.w*0.62,d.w*0.5,0,0,2*PI);g.fill();g.globalAlpha=1;}
    // reflexos finos ao longo dos fios
    g.strokeStyle='rgba(255,220,160,0.35)';g.lineWidth=3;for(const d of cp.drips){g.beginPath();g.moveTo(d.x-d.w*0.35,cp.yEdge);g.lineTo(d.x-d.w*0.35,cp.yEdge+d.L*0.85);g.stroke();}
    out.map=tex(cv);out.cp=cp;}
  // rugosidade (caramelo espelhado, pudim acetinado) e relevo
  for(const [key,cus,car,blur] of [['rough','#5c5c5c','#121212',0],['bump','#000000','#ffffff',10]]){const cv=document.createElement('canvas');cv.width=TW;cv.height=TH2;const g=cv.getContext('2d');g.fillStyle=cus;g.fillRect(0,0,TW,TH2);
    caramelPath(g,A,seed,arcU);g.fillStyle=car;if(blur){g.filter=`blur(${blur}px)`;}g.fill();g.filter='none';g.fillStyle=car;g.fillRect(0,0,TW,(1-prof.vW1)*TH2-12);
    if(key==='bump'){for(const d of out.cp.drips)for(const o of [-TW,0,TW]){g.fillStyle='#ffffff';g.beginPath();g.ellipse(d.x+o,out.cp.yEdge+d.L-d.w*0.25,d.w*0.62,d.w*0.5,0,0,2*PI);g.fill();}}
    out[key]=tex(cv,false);}
  return out;}
function cutCanvas(A,seed){const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const g=cv.getContext('2d');let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const gr=g.createLinearGradient(0,0,0,1024);gr.addColorStop(0,A.cus[2]);gr.addColorStop(0.12,A.inner);gr.addColorStop(1,A.inner);g.fillStyle=gr;g.fillRect(0,0,1024,1024);
  // bordos mais escuros (cozedura)
  const eg=g.createLinearGradient(0,0,1024,0);eg.addColorStop(0,A.cus[2]);eg.addColorStop(0.06,A.cus[2]+'00');eg.addColorStop(0.94,A.cus[2]+'00');eg.addColorStop(1,A.cus[2]);g.fillStyle=eg;g.fillRect(0,0,1024,1024);
  for(let i=0;i<700;i++){const x=r()*1024,y=80+r()*940,rr=1+Math.pow(r(),3)*7;g.fillStyle=`rgba(90,45,10,${0.2+r()*0.25})`;g.beginPath();g.ellipse(x,y,rr,rr*0.85,0,0,2*PI);g.fill();}
  if(A.spk)for(let i=0;i<1400;i++){g.fillStyle='rgba(30,14,4,0.7)';g.fillRect(r()*1024,r()*1024,1.5+r()*2,1.5+r()*2);}
  // camada de caramelo em cima + caramelo a escorrer pelo corte
  const cy=0.065/HF*1024;const cg=g.createLinearGradient(0,0,0,cy*1.6);cg.addColorStop(0,A.car[0]);cg.addColorStop(0.6,A.car[1]);cg.addColorStop(1,A.car[1]+'00');g.fillStyle=cg;g.fillRect(0,0,1024,cy*1.6);
  for(let i=0;i<7;i++){const x=120+r()*780,w=10+r()*22,L=60+r()*260;const lg=g.createLinearGradient(0,cy,0,cy+L);lg.addColorStop(0,A.car[1]);lg.addColorStop(1,A.car[1]+'00');g.fillStyle=lg;g.fillRect(x-w/2,cy,w,L);}
  return tex(cv);}
// ---------- materiais / malhas do pudim ----------
const bodyM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:1,clearcoat:0.9,clearcoatRoughness:0.06,bumpScale:2.5,envMapIntensity:0.7});
const cutM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.42,clearcoat:0.35,clearcoatRoughness:0.25,side:THREE.DoubleSide});
const pud=new THREE.Group();pud.matrixAutoUpdate=false;scene.add(pud);
const rot=new THREE.Group();pud.add(rot);
const halves=[];
for(const sgn of [1,-1]){const hg=new THREE.Group();hg.matrixAutoUpdate=false;rot.add(hg);
  const g=new THREE.LatheGeometry(prof.pts,110,sgn>0?0:PI,PI);{const pa=g.attributes.position;for(let q=0;q<pa.count;q++)if(Math.abs(pa.getX(q))<1e-6)pa.setX(q,0);}/* costura estanque */const body=mesh(g,bodyM);hg.add(body);
  const shp=new THREE.Shape();prof.pts.forEach((p,i)=>i?shp.lineTo(p.x,p.y):shp.moveTo(p.x,p.y));for(let i=prof.pts.length-1;i>=0;i--)shp.lineTo(-prof.pts[i].x,prof.pts[i].y);
  const cg=new THREE.ShapeGeometry(shp,8);{const p=cg.attributes.position,uv=cg.attributes.uv;for(let q=0;q<p.count;q++)uv.setXY(q,(p.getX(q)+RB)/(2*RB),p.getY(q)/HF);}
  cg.rotateY(sgn>0?-PI/2:PI/2);const cut=mesh(cg,cutM);hg.add(cut);
  halves.push({sgn,hg,body,cut,base:Float32Array.from(g.attributes.position.array),nbase:Float32Array.from(g.attributes.normal.array)});}
// pudim inteiro (uma só malha, sem costura) — as metades só aparecem quando parte
{const g=new THREE.LatheGeometry(prof.pts,220);{const uv=g.attributes.uv;for(let q=0;q<uv.count;q++)uv.setX(q,uv.getX(q)*2);}const body=mesh(g,bodyM);rot.add(body);halves.push({whole:true,sgn:0,body,base:Float32Array.from(g.attributes.position.array),nbase:Float32Array.from(g.attributes.normal.array)});}
// palavra gravada na parede da frente (casca fininha só nessa zona)
const WPH=0.78;const wordM=new THREE.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:0.35});
const wpts=prof.pts.filter((p,i)=>{const v=i/(NPf-1);return v>=prof.vW0&&v<=prof.vW1;}).map(p=>new THREE.Vector2(p.x+0.006,p.y));
const wordShell=new THREE.Mesh(new THREE.LatheGeometry(wpts,64,-WPH,2*WPH),wordM);wordShell.renderOrder=9;pud.add(wordShell);
const dentM=new THREE.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:0.3});
// ---------- poça de caramelo no prato ----------
const poolM=new THREE.MeshPhysicalMaterial({color:0x8a3a06,roughness:0.04,clearcoat:1,clearcoatRoughness:0.02,transparent:true,opacity:0.94,envMapIntensity:1.6});
const pool=(()=>{const NR=14,NP=220,pos=[],idx=[];const edge=ph=>1.16+0.035*Math.sin(5*ph+0.7)+0.025*Math.sin(9*ph+2.1)+0.03*Math.max(0,Math.sin(3*ph+1.2))**4;
  for(let i=0;i<=NR;i++)for(let j=0;j<=NP;j++){const ph=j/NP*2*PI,rr=RB*0.92+(edge(ph)-RB*0.92)*i/NR;const lip=i===NR?-0.006:0;pos.push(Math.cos(ph)*rr,plateY(rr)+0.014+lip+0.004*Math.sin(i/NR*PI),Math.sin(ph)*rr);}
  for(let i=0;i<NR;i++)for(let j=0;j<NP;j++){const a=i*(NP+1)+j,b=a+1,c2=a+NP+1,d=c2+1;idx.push(a,c2,b,b,c2,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=mesh(g,poolM,false);scene.add(m);return m;})();
// ---------- colher de inox (igual à do v12/v14) ----------
let brushed;{const cv=document.createElement('canvas');cv.width=1024;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#2a2a2a';g.fillRect(0,0,1024,256);
  for(let i=0;i<700;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?80:20},${rnd()<.5?80:20},${rnd()<.5?80:20},${0.12+rnd()*0.25})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}brushed=tex(cv,false);}
const steel=new THREE.MeshPhysicalMaterial({color:0xe6eaf0,metalness:1,roughness:0.07,roughnessMap:brushed,envMapIntensity:3.6,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const BA=0.47,BC=0.17,BB=0.33,SPS=1.15,SROT=0.95,STILT=0.4;
const spoon=new THREE.Group();scene.add(spoon);spoon.rotation.set(0,SROT,STILT);spoon.scale.setScalar(SPS);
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
const D=1.1,SINK1=0.13,SINK2=HF-0.2;   // distância que desce até tocar; afundar antes de partir; afundar total
// ---------- gotas de caramelo ----------
const NDp=56;const dropM=new THREE.MeshPhysicalMaterial({color:0x8a3a06,roughness:0.05,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:1.8});
const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,16,12),dropM,NDp);drops.castShadow=true;scene.add(drops);
const DL=[];for(let i=0;i<NDp;i++){const a=rnd()*2*PI,sp=0.5+rnd()*1.3;DL.push({a,v:new THREE.Vector3(Math.cos(a)*sp,1.0+rnd()*1.6,Math.sin(a)*sp+0.25),s:0.012+Math.pow(rnd(),2)*0.034,td:rnd()*0.1});}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_col=new THREE.Color(),_up=new THREE.Vector3(0,1,0);
function floorY(x,z){const r=Math.hypot(x,z);if(r<RT-0.05)return PY+HF;if(r<RB)return PY+surfH(r);if(r>PR)return 0.012;return plateY(r)+0.02;}
function sim(p0,v0,t){let x=p0.x,y=p0.y,z=p0.z,vx=v0.x,vy=v0.y,vz=v0.z;const dt=1/120;let land=-1;
  for(let k=0;k<t;k+=dt){if(land>=0)break;vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fy=floorY(x,z);if(y<fy&&vy<0){y=fy;land=k;}}
  return {x,y,z,vx,vy,vz,land};}
// ---------- nível ----------
let A=attempts[0],cur=-1,YC=0,ROT=0,wordT=null,dentT=null;const IMP=new THREE.Vector3(),IMPL=new THREE.Vector3();const TX={};
const _v=new THREE.Vector3();function scr(p){_v.copy(p).project(cam);return [(_v.x+1)/2*W,(1-_v.y)/2*H];}
function calib(sx,sz){spoon.position.set(sx,0,sz);spoon.updateMatrixWorld(true);let best=-1e9,bp=null;const v=new THREE.Vector3();
  spoon.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);const r=Math.hypot(v.x,v.z);if(r>=RB)continue;
    const need=PY+surfH(r)-v.y;if(need>best){best=need;bp=v.clone();}}});return {YC:best,bp};}
function gapAt(y){spoon.position.y=y;spoon.updateMatrixWorld(true);let g=1e9;const v=new THREE.Vector3();
  spoon.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld);const r=Math.hypot(v.x,v.z);if(r>=RB)continue;g=Math.min(g,v.y-(PY+surfH(r)));}});return g;}
let SX=0,SZ=0;
{// posição da colher: a ponta toca um pouco à frente do centro, e o corte passa pelo eixo da colher
  const ax=new THREE.Vector3(Math.cos(SROT),0,-Math.sin(SROT));   // eixo da colher (para o cabo)
  let sx=0.35,sz=-0.1;for(let it=0;it<3;it++){const {bp}=calib(sx,sz);const tgt=ax.clone().multiplyScalar(-0.14);sx+=tgt.x-bp.x;sz+=tgt.z-bp.z;}
  SX=sx;SZ=sz;ROT=Math.atan2(-ax.x,-ax.z);rot.rotation.y=ROT;}
function wordCanvas(word){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');
  // aspeto: arco 2*WPH*r ≈ largura; altura da parede
  const arcW=2*WPH*(RB+RT)/2,hW=(prof.vW1-prof.vW0)*prof.LT;const ky=(1024/arcW)/(512/hW);g.save();g.translate(512,300);g.scale(1,1/ky);
  let fs=300;g.font=`400 ${fs}px Anton`;const mw=660;const w0=g.measureText(word).width;if(w0>mw)fs*=mw/w0;g.font=`400 ${fs}px Anton`;g.textAlign='center';g.textBaseline='middle';
  g.lineJoin='round';g.lineWidth=fs*0.11;g.strokeStyle=A.inkE;g.strokeText(word,0,0);g.fillStyle=A.ink;g.fillText(word,0,0);g.restore();
  g.font='700 40px Mono';g.textAlign='center';g.fillStyle=A.ink;g.strokeStyle=A.inkE;g.lineWidth=8;g.strokeText('★ 0 ms ★',512,470);g.fillText('★ 0 ms ★',512,470);
  return tex(cv);}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  for(const k in TX)TX[k].dispose&&TX[k].dispose();
  const bc=bodyCanvases(A,1000+i*777);TX.map=bc.map;TX.rough=bc.rough;TX.bump=bc.bump;TX.cut=cutCanvas(A,2000+i*311);
  for(const t of [TX.map,TX.rough,TX.bump]){t.wrapS=THREE.RepeatWrapping;}
  bodyM.map=TX.map;bodyM.roughnessMap=TX.rough;bodyM.bumpMap=TX.bump;bodyM.needsUpdate=true;cutM.map=TX.cut;cutM.needsUpdate=true;
  poolM.color.set(A.car[1]).lerp(_col.set(A.car[0]),0.45);dropM.color.set(A.car[1]).lerp(_col.set(A.car[0]),0.3);
  cam.position.copy(CAMP);cam.lookAt(LOOK);cam.updateMatrixWorld(true);
  const cb=calib(SX,SZ);YC=cb.YC;IMP.set(cb.bp.x,cb.bp.y+YC,cb.bp.z);
  IMPL.set(IMP.x,IMP.y-PY,IMP.z).applyAxisAngle(_up,-ROT);
  spoon.position.set(SX,YC,SZ);
  const [ix,iy]=scr(IMP);console.error('CAL '+JSON.stringify({lvl:i,YC:+YC.toFixed(5),gap0:+gapAt(YC).toFixed(5),gapPrev:[60,44,31,22].map(n=>+gapAt(YC+D/n).toFixed(4)),ROT:+ROT.toFixed(3),impL:[IMPL.x,IMPL.y,IMPL.z].map(x=>+x.toFixed(3)),imp:[Math.round(ix),Math.round(iy)]}));
  if(wordT)wordT.dispose();wordT=wordCanvas(A.word);wordM.map=wordT;wordM.needsUpdate=true;}
// covinha: deforma o topo das duas metades à volta do ponto de toque (coords locais de rot)
let lastDent=-1;
function dent(depth){if(Math.abs(depth-lastDent)<1e-5)return;lastDent=depth;
  for(const h of halves){const g=h.body.geometry,p=g.attributes.position.array,b=h.base;
    if(depth<=0){p.set(b);g.attributes.normal.array.set(h.nbase);}
    else{const n=g.attributes.normal.array,nb=h.nbase,S2=0.26*0.26,RS=0.08*0.08;
      for(let q=0;q<p.length;q+=3){const x=b[q],y=b[q+1],z=b[q+2];const dx=x-IMPL.x,dz=z-IMPL.z,d2=dx*dx+dz*dz,d=Math.sqrt(d2)+1e-6;const top=Math.max(0,Math.min(1,(y-HF*0.55)/(HF*0.45)));
        const e=Math.exp(-d2/S2),er=Math.exp(-((d-0.3)**2)/RS);const hh=(-depth*e+0.12*depth*er)*top;p[q]=x;p[q+1]=y+hh;p[q+2]=z;
        // gradiente de hh em x,z
        const gr=(depth*e*2*d/S2-0.12*depth*er*2*(d-0.3)/RS)*top;const gx=gr*dx/d,gz=gr*dz/d;
        let nx=nb[q]-gx*nb[q+1],ny=nb[q+1],nz=nb[q+2]-gz*nb[q+1];const L=Math.hypot(nx,ny,nz);n[q]=nx/L;n[q+1]=ny/L;n[q+2]=nz/L;}}
    g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;}}
const jig=t=>Math.exp(-3.0*t)*Math.sin(2*PI*4.4*t);
const _M=new THREE.Matrix4(),_S=new THREE.Matrix4(),_T=new THREE.Matrix4(),_Z=new THREE.Matrix4();
function setPud(sc,shx,shz,sq){// escala a partir da base + shear (abanar) + squash
  _T.makeTranslation(0,PY,0);_Z.makeScale(sc*(1+sq*0.5),sc*(1-sq),sc*(1+sq*0.5));_S.makeShear(0,0,shx,shz,0,0);pud.matrix.copy(_T).multiply(_S).multiply(_Z);pud.matrixWorldNeedsUpdate=true;}
function setHalf(h,sep,sh,sq){const s=h.sgn;_T.makeTranslation(s*sep,0,0);_S.makeShear(0,0,s*sh/HF,0,0,0);_Z.makeScale(1+sq*0.6,1-sq,1+sq*0.3);h.hg.matrix.copy(_T).multiply(_S).multiply(_Z);h.hg.matrixWorldNeedsUpdate=true;}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let mode='whole',sy=YC+D,kf=0;
  if(st.phase==='approach'||st.phase==='contact')sy=YC+D*(1-st.u);
  else if(st.phase==='next')sy=YC+D;
  else if(st.phase==='after'){kf=st.k;mode='hit';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(25-1)*(1-p/0.5);mode='hit';}else sy=YC+D*K.inout((p-0.5)/0.5);}
  const t=kf/30;let dd=0,sep=0,sh=0,sq=0,pshx=0,pshz=0,psq=0;
  if(st.phase==='contact'){dd=0.022;sy=YC-0.014;}
  if(mode==='hit'){
    const s1=Math.min(1,kf/3);sy=YC-0.014-SINK1*K.ease(s1);dd=0.022+SINK1*K.ease(s1);
    if(kf>3){const e=K.ease(Math.min(1,(kf-3)/7));sy=YC-0.014-SINK1-(SINK2-SINK1)*e;dd=(0.022+SINK1)*(1-e*0.6);
      sep=0.3*e;sh=0.16*e+0.07*jig(Math.max(0,(kf-3)/30))*1.0;sq=0.07*e+0.05*jig(Math.max(0,(kf-3)/30)+0.05);}
    pshx=0.05*jig(t);pshz=0.03*jig(t+0.06);psq=0.06*Math.exp(-3*t)*Math.cos(2*PI*4.4*t)*(kf>3?0.5:1);}
  dent(dd);
  const split=sep>0.002;for(const h of halves){if(h.whole){h.body.visible=!split;continue;}h.hg.visible=split;setHalf(h,sep,sh,sq);}
  const sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;setPud(sc,pshx,pshz,psq);
  spoon.position.set(SX,sy,SZ);
  wordShell.visible=st.phase==='contact';
  // gotas de caramelo (a partir de kf=2)
  const td=mode==='hit'?Math.max(0,(kf-3.5)/30):0;drops.visible=td>0;
  if(td>0){for(let q=0;q<NDp;q++){const d=DL[q];const tt=Math.max(0,td-d.td);const p0=_p.set(IMP.x,IMP.y+0.02,IMP.z);
      if(tt<=0){_m.makeScale(0.0001,0.0001,0.0001);drops.setMatrixAt(q,_m);continue;}
      const r=sim(p0,d.v,tt);let sxz=d.s,syy=d.s;
      if(r.land>=0){const k=Math.min(1,(tt-r.land)/0.12);syy=d.s*(1-0.75*k);sxz=d.s*(1+0.9*k);_q.identity();}
      else{const vv=new THREE.Vector3(r.vx,r.vy,r.vz);const sp=vv.length();_q.setFromUnitVectors(_up,vv.normalize());syy=d.s*(1+Math.min(1.4,sp*0.25));sxz=d.s*0.85;}
      _s.set(sxz,syy,sxz);_m.compose(_p.set(r.x,r.y,r.z),_q,_s);drops.setMatrixAt(q,_m);}
    drops.instanceMatrix.needsUpdate=true;}
  const shk=mode==='hit'&&kf>3&&kf<10?(10-kf)/7*0.02:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=T*0.25;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,236,210,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
const LY=600;
function LBL(){if(!handleOn)return;c.save();c.font='400 54px Anton';const t=A.name;const w=c.measureText(t).width+56;const x=W/2-w/2,y=LY,h=78;
  c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=18;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,18);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);LBL();
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.25,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #71',series:'SQUISH · EP 1',tension:true,h2:'BEFORE THE SPOON SINKS IN 🥄',ask:'WHICH WOULD YOU NEVER EAT?<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
