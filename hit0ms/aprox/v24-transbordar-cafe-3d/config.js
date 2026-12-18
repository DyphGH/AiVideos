// Hit0Ms "aprox" #24 (CHALLENGE #76, 18/12/2026 18:00) — TRANSBORDAR: um jarro verte líquido num copo de vidro; o 0ms é o frame
// exato em que o líquido chega ao rebordo (menisco encostado, ainda sem verter). Depois transborda (escorre, poça, salpicos).
// Cenário: balcão de café em madeira clara + azulejo verde-água, luz de janela suave. Base do motor: v22.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// H = altura do copo, ro(y) = raio exterior. liq: cores do fundo→topo, top: cor da superfície, spill: cor do que verte.
const attempts=[
  {word:'THICK',name:'🍓 STRAWBERRY SHAKE',lc:'#ff6fa8',H:2.2,ro:y=>0.47+0.22*Math.pow(y/2.2,1.4),
   bot:'#c8285e',mid:'#e8497f',topc:'#f37aa3',spill:'#e8497f',rough:0.32,ink:'#5a0a26',inkFill:'#ffffff',foam:0,thick:1.6,bub:0},
  {word:'AWAKE',name:'☕ FOAMY COFFEE',lc:'#c8945a',H:1.72,ro:y=>0.64+0.05*(y/1.72),
   bot:'#1e0c03',mid:'#5a2e12',topc:'#e8d2b0',spill:'#8a5428',rough:0.12,ink:'#1a0c04',inkFill:'#ffffff',foam:0.2,thick:1.1,bub:0},
  {word:'SUNNY',name:'🍊 ORANGE JUICE',lc:'#ffa31a',H:2.0,ro:y=>0.54+0.06*(y/2.0)+0.035*Math.sin(PI*y/2.0),
   bot:'#d84400',mid:'#f56c00',topc:'#ff9a10',spill:'#f57000',rough:0.14,ink:'#6a2a00',inkFill:'#ffffff',foam:0,thick:1.0,bub:0},
  {word:'SPLASH',name:'🫧 BLUE SODA',lc:'#3aa0ff',H:2.3,ro:y=>0.5+0.12*(y/2.3)-0.1*Math.exp(-(((y-0.8)/0.42)**2))+0.03*Math.exp(-(((y-1.95)/0.3)**2)),
   bot:'#0052c8',mid:'#008cff',topc:'#40b8ff',spill:'#0a90ff',rough:0.06,ink:'#001a66',inkFill:'#ffffff',foam:0,thick:0.8,bub:1}];
const TB=0.17,TW_=0.05;   // espessura do fundo e da parede do vidro
let A=attempts[0];const ri=y=>A.ro(y)-TW_;
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=0.98;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.7;
const rnd=(()=>{let s=91;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
scene.background=new THREE.Color(0x9fd3c7);
// parede de azulejo verde-água (desfocada, com mancha de luz da janela à esquerda)
const WZ=-3.0;
{const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const g=cv.getContext('2d');
  const tw=92,th=92;for(let y=0;y<1024;y+=th)for(let x=0;x<1024;x+=tw){const v=rnd();g.fillStyle=`hsl(${164+v*10},${48+v*14}%,${54+v*12}%)`;g.fillRect(x+3,y+3,tw-6,th-6);
    const gg=g.createLinearGradient(x,y,x,y+th);gg.addColorStop(0,'rgba(255,255,255,0.28)');gg.addColorStop(0.3,'rgba(255,255,255,0)');gg.addColorStop(1,'rgba(0,40,30,0.12)');g.fillStyle=gg;g.fillRect(x+3,y+3,tw-6,th-6);}
  g.globalCompositeOperation='destination-over';g.fillStyle='#e9efe9';g.fillRect(0,0,1024,1024);g.globalCompositeOperation='source-over';
  const cv2=document.createElement('canvas');cv2.width=1024;cv2.height=1024;const g2=cv2.getContext('2d');g2.filter='blur(3px)';g2.drawImage(cv,0,0);g2.filter='none';
  // luz de janela (retângulos suaves) + sombra no canto direito
  g2.globalCompositeOperation='soft-light';{const rg=g2.createRadialGradient(260,380,0,260,380,620);rg.addColorStop(0,'rgba(255,250,235,0.9)');rg.addColorStop(1,'rgba(255,250,235,0)');g2.fillStyle=rg;g2.fillRect(0,0,1024,1024);}
  g2.globalCompositeOperation='source-over';g2.filter='blur(30px)';g2.fillStyle='rgba(255,252,240,0.22)';for(const [x,y] of [[90,180],[300,180],[90,420],[300,420]]){g2.fillRect(x,y,190,210);}
  g2.filter='none';{const lg=g2.createLinearGradient(0,0,1024,0);lg.addColorStop(0.55,'rgba(0,30,25,0)');lg.addColorStop(1,'rgba(0,30,25,0.28)');g2.fillStyle=lg;g2.fillRect(0,0,1024,1024);}
  const t=tex(cv2);const wall=new THREE.Mesh(new THREE.PlaneGeometry(16,16),new THREE.MeshStandardMaterial({map:t,roughness:0.55,envMapIntensity:0.4}));wall.position.set(0,8-0.02,WZ);wall.receiveShadow=true;scene.add(wall);}
// balcão de madeira clara
function woodTex(){const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#d8b98e';g.fillRect(0,0,1024,1024);
  for(let p=0;p<6;p++){g.fillStyle=`rgba(${p%2?120:255},${p%2?80:230},${p%2?40:190},0.07)`;g.fillRect(0,p*171,1024,171);g.fillStyle='rgba(90,60,30,0.25)';g.fillRect(0,p*171,1024,2);}
  for(let i=0;i<260;i++){const y0=rnd()*1024,a=3+rnd()*9,f=0.002+rnd()*0.008,ph=rnd()*9;g.strokeStyle=rnd()<.65?'#a77b4a':'#f0d8b0';g.globalAlpha=0.06+rnd()*0.18;g.lineWidth=0.6+rnd()*2.2;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t;}
const table=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshPhysicalMaterial({map:woodTex(),roughness:0.42,clearcoat:0.35,clearcoatRoughness:0.25,envMapIntensity:0.5}));
table.rotation.x=-PI/2;table.position.z=WZ+15;table.receiveShadow=true;scene.add(table);
// câmara: ao nível do copo, ligeiramente de cima
const CAMP=new THREE.Vector3(0,9.4,18.8),LOOK=new THREE.Vector3(0,1.0,0);const cam=new THREE.PerspectiveCamera(22,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
const key=new THREE.DirectionalLight(0xfff3e2,3.0);key.position.set(-6,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5});key.shadow.radius=6;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xe8fff8,1.8);rim.position.set(4,5,-6);scene.add(rim);
const fill=new THREE.DirectionalLight(0xfff0e0,0.6);fill.position.set(5,2,8);scene.add(fill);
const glint=new THREE.PointLight(0xffffff,28,14,2);glint.position.set(-2.2,3.8,4.5);scene.add(glint);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- vidro ----------
const glassM=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:0.03,transmission:1,thickness:0.12,ior:1.5,specularIntensity:1,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:0.03,attenuationColor:new THREE.Color(0xe8fff6),attenuationDistance:3});
function glassGeo(){const H_=A.H,p=[];const r0=A.ro(0);p.push([0.001,0],[r0-0.03,0],[r0-0.004,0.012],[r0,0.035]);
  for(let i=1;i<=40;i++){const y=0.035+(H_-0.05-0.035)*i/40;p.push([A.ro(y),y]);}
  const ro=A.ro(H_),rI=ri(H_);for(let i=0;i<=8;i++){const a=i/8*PI;p.push([(ro+rI)/2+(ro-rI)/2*Math.cos(a),H_-0.025+0.025*Math.sin(a)]);}
  for(let i=1;i<=40;i++){const y=H_-0.03-(H_-0.03-TB-0.04)*i/40;p.push([ri(y),y]);}
  p.push([ri(TB)-0.03,TB+0.005],[0.001,TB]);
  return new THREE.LatheGeometry(p.map(([x,y])=>new THREE.Vector2(x,y)),160);}
let glass=null;const cup=new THREE.Group();scene.add(cup);
// ---------- líquido ----------
const liqM=new THREE.MeshPhysicalMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.2,clearcoat:1,clearcoatRoughness:0.05,sheen:0.3,sheenColor:new THREE.Color(0xffffff),envMapIntensity:1.0});
const topM=new THREE.MeshPhysicalMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.2,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:1.0});
let foamBump;{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#888';g.fillRect(0,0,512,512);
  for(let i=0;i<5000;i++){const r=1+rnd()*rnd()*7,x=rnd()*512,y=rnd()*512;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,'#555');rg.addColorStop(0.8,'#ccc');rg.addColorStop(1,'rgba(136,136,136,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();}
  foamBump=tex(cv,false);foamBump.wrapS=foamBump.wrapT=THREE.RepeatWrapping;foamBump.repeat.set(2,2);}
const hexC=h=>new THREE.Color(h);
function colAt(y,h){const t=Math.max(0,Math.min(1,(y-TB)/Math.max(0.05,h-TB)));let cc;
  const b=hexC(A.bot),m=hexC(A.mid),tp=hexC(A.topc);
  const fo=Math.min(A.foam,(h-TB)*0.3);if(A.foam&&y>h-fo){cc=tp.clone();cc.lerp(m,Math.max(0,Math.min(1,(h-fo+0.04-y)/0.04)));}
  else cc=b.clone().lerp(m,Math.min(1,t*1.6));return cc;}
function setColors(geo,fn){const p=geo.attributes.position;const col=new Float32Array(p.count*3);for(let q=0;q<p.count;q++){const cc=fn(p.getX(q),p.getY(q),p.getZ(q));col[3*q]=cc.r;col[3*q+1]=cc.g;col[3*q+2]=cc.b;}geo.setAttribute('color',new THREE.BufferAttribute(col,3));}
const body=mesh(new THREE.BufferGeometry(),liqM);cup.add(body);
const top=mesh(new THREE.BufferGeometry(),topM,false);cup.add(top);
const TNR=26,TNA=140;
{const pos=new Float32Array((1+TNR*TNA)*3),idx=[];for(let j=0;j<TNA;j++)idx.push(0,1+(j+1)%TNA,1+j);
  for(let i=1;i<TNR;i++)for(let j=0;j<TNA;j++){const a=1+(i-1)*TNA+j,b=1+(i-1)*TNA+(j+1)%TNA,cc=1+i*TNA+j,d=1+i*TNA+(j+1)%TNA;idx.push(a,b,cc,b,d,cc);}
  top.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));top.geometry.setIndex(idx);top.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.length),3));}
// jacto (do bico do jarro até à superfície)
const stream=mesh(new THREE.BufferGeometry(),topM);scene.add(stream);const SNL=48,SNR=18;
{const pos=new Float32Array((SNL+1)*(SNR+1)*3),idx=[];for(let i=0;i<SNL;i++)for(let j=0;j<SNR;j++){const a=i*(SNR+1)+j,b=a+1,cc=a+SNR+1,d=cc+1;idx.push(a,cc,b,b,cc,d);}
  stream.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));stream.geometry.setIndex(idx);stream.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.length),3));}
// lençol a escorrer por fora do copo + poça
const sheet=mesh(new THREE.BufferGeometry(),liqM);cup.add(sheet);const NSP=180,NSL=8,NSS=50;
{const NR=NSL+NSS;const pos=new Float32Array((NSP+1)*(NR+1)*3),idx=[];for(let j=0;j<NSP;j++)for(let i=0;i<NR;i++){const a=j*(NR+1)+i,b=a+1,cc=a+NR+1,d=cc+1;idx.push(a,b,cc,b,d,cc);}
  sheet.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));sheet.geometry.setIndex(idx);sheet.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.length),3));}
const pud=mesh(new THREE.BufferGeometry(),liqM,false);cup.add(pud);const PNA=160,PNR=16;
{const pos=new Float32Array((PNA+1)*(PNR+1)*3),idx=[];for(let j=0;j<PNA;j++)for(let i=0;i<PNR;i++){const a=j*(PNR+1)+i,b=a+1,cc=a+PNR+1,d=cc+1;idx.push(a,cc,b,b,cc,d);}
  pud.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));pud.geometry.setIndex(idx);pud.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.length),3));}
// gotas / salpicos
const dropM=new THREE.MeshPhysicalMaterial({roughness:0.1,clearcoat:1,envMapIntensity:1});
const drops=[];for(let i=0;i<26;i++){const m=mesh(new THREE.SphereGeometry(1,16,12),dropM,true);scene.add(m);
  const ph=1.5*PI+(rnd()-0.5)*2.6;drops.push({m,ph,t0:1+rnd()*9,v:0.9+rnd()*1.6,vy:0.6+rnd()*1.6,r:0.012+rnd()*0.022,kind:i<14?'rim':'floor'});}
// bolhas (refrigerante) agarradas ao vidro + bolhinhas a saltar da superfície
const bubM=new THREE.MeshPhysicalMaterial({color:0xcfe8ff,roughness:0.05,clearcoat:1,envMapIntensity:2});
const bubs=[];for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),bubM);cup.add(m);bubs.push({m,ph:1.5*PI+(rnd()-0.5)*2.4,y0:rnd(),sp:0.15+rnd()*0.35,r:0.008+rnd()*0.016});}
// palavra secreta impressa no vidro (só no 0ms)
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.35,metalness:0,side:THREE.DoubleSide,depthWrite:false});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=5;cup.add(decal);
function decalSetup(){const y0=A.H*0.3,y1=A.H*0.78,wph=2.0,NA=40,NY=12;const pos=[],uv=[],idx=[];
  for(let j=0;j<=NA;j++){const ph=1.5*PI-wph/2+wph*j/NA;for(let i=0;i<=NY;i++){const y=y0+(y1-y0)*i/NY,r=A.ro(y)+0.006;pos.push(r*Math.cos(ph),y,-r*Math.sin(ph));uv.push(j/NA,i/NY);}}
  for(let j=0;j<NA;j++)for(let i=0;i<NY;i++){const a=j*(NY+1)+i,b=a+1,cc=a+NY+1,d=cc+1;idx.push(a,cc,b,b,cc,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();decal.geometry.dispose();decal.geometry=g;
  const arcW=wph*A.ro((y0+y1)/2),hh=y1-y0;const cw=1024,ch=Math.round(1024*hh/arcW);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const x=cv.getContext('2d');
  x.textAlign='center';x.textBaseline='middle';let fu=ch*0.55;x.font=`400 ${fu}px Anton`;const w0=x.measureText(A.word).width;if(w0>cw*0.8)fu*=cw*0.8/w0;x.font=`400 ${fu}px Anton`;
  x.lineJoin='round';x.lineWidth=fu*0.12;x.strokeStyle=A.ink;x.strokeText(A.word,cw/2,ch*0.56);x.fillStyle=A.inkFill;x.fillText(A.word,cw/2,ch*0.56);
  x.font=`700 ${Math.round(fu*0.2)}px Mono`;x.lineWidth=fu*0.05;x.strokeText('★ 0 ms ★',cw/2,ch*0.13);x.fillText('★ 0 ms ★',cw/2,ch*0.13);
  if(decalM.map)decalM.map.dispose();decalM.map=tex(cv);decalM.needsUpdate=true;}
// ---------- jarro de cerâmica ----------
const potM=new THREE.MeshPhysicalMaterial({color:0xf6f1e7,roughness:0.18,clearcoat:1,clearcoatRoughness:0.06,side:THREE.DoubleSide});
const pitcher=new THREE.Group();scene.add(pitcher);const SPOUT_L=new THREE.Vector3();
{const PH=1.5;const prof=[[0.001,0],[0.5,0],[0.56,0.06],[0.62,0.35],[0.63,0.6],[0.58,0.95],[0.5,1.2],[0.5,1.38],[0.53,PH]];
  const pts=[];for(let i=0;i<prof.length-1;i++){const [x0,y0]=prof[i],[x1,y1]=prof[i+1];for(let s=0;s<6;s++){const t=s/6;pts.push(new THREE.Vector2(x0+(x1-x0)*t,y0+(y1-y0)*t));}}pts.push(new THREE.Vector2(0.53,PH));
  for(let i=pts.length-1;i>=0;i--){const p=pts[i];if(p.y>0.05)pts.push(new THREE.Vector2(p.x-0.05,p.y-0.0));}   // parede interior
  const g=new THREE.LatheGeometry(pts,120);const P=g.attributes.position;
  for(let q=0;q<P.count;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);const ph=Math.atan2(z,x);const f=Math.pow(Math.max(0,Math.cos(ph/2)),14)*Math.pow(Math.max(0,(y-1.0)/(PH-1.0)),2);
    P.setXYZ(q,x+f*0.3*Math.sign(x||1)*Math.abs(Math.cos(ph))+f*0.02,y+f*0.08,z);}
  g.computeVertexNormals();const bodyP=mesh(g,potM);pitcher.add(bodyP);
  const hd=new THREE.Mesh(new THREE.TorusGeometry(0.36,0.06,14,48,PI*1.15),potM);hd.castShadow=true;hd.rotation.z=PI/2-0.05;hd.position.set(-0.6,0.86,0);pitcher.add(hd);
  // fio azul-escuro no bordo
  const band=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.012,8,120),new THREE.MeshStandardMaterial({color:0x2c4a6e,roughness:0.4}));band.rotation.x=PI/2;band.position.y=0.18;band.scale.set(1,1,1);pitcher.add(band);
  SPOUT_L.set(0.53+0.32,PH+0.08,0);}
const TILT=-1.62,SPOUT=new THREE.Vector3(-0.36,2.85,0.05);
pitcher.scale.setScalar(0.72);pitcher.rotation.set(0,0,TILT);pitcher.updateMatrixWorld(true);{const s=SPOUT_L.clone().applyMatrix4(pitcher.matrixWorld);pitcher.position.copy(SPOUT).sub(s);}
// ---------- geometria por frame ----------
const IMP=new THREE.Vector2(-0.14,0.06);   // ponto onde o jacto bate na superfície (x,z)
function buildBody(h){const p=[];const n=30;p.push(new THREE.Vector2(0.001,TB+0.004));p.push(new THREE.Vector2(ri(TB)-0.035,TB+0.004));
  for(let i=0;i<=n;i++){const y=TB+0.03+(h-TB-0.03)*i/n;p.push(new THREE.Vector2(ri(y)-0.012,y));}
  const g=new THREE.LatheGeometry(p,140);setColors(g,(x,y)=>colAt(y,h));body.geometry.dispose();body.geometry=g;}
// superfície: menisco côncavo na aproximação, cúpula convexa no rebordo; ondas à volta do jacto
function buildTop(h,full,T,spill){const pos=top.geometry.attributes.position.array,col=top.geometry.attributes.color.array;
  const re=full?ri(A.H)+0.012:ri(h)-0.004;const B=full?0.05*Math.min(1,full):0;const tc=colAt(h-0.001,h);const tcol=A.foam?hexC(A.topc):hexC(A.topc).lerp(hexC(A.mid),0.35);
  const Y=(x,z,rho)=>{let y=h;if(B>0)y+=B*Math.sqrt(Math.max(0,1-Math.pow(rho,10)))*(1-0.25*spill);else y+=0.016*Math.exp(-(1-rho)/0.06);
    const d=Math.hypot(x-IMP.x,z-IMP.y);const amp=(A.foam?0.006:0.014)/A.thick;y+=amp*Math.sin(30*d-T*20)*Math.exp(-d*2.2)*(1-Math.pow(rho,6));y+=0.02*Math.exp(-((d/0.09)**2))/A.thick;return y;};
  const set=(k,x,y,z)=>{pos[3*k]=x;pos[3*k+1]=y;pos[3*k+2]=z;const cc=tcol;col[3*k]=cc.r;col[3*k+1]=cc.g;col[3*k+2]=cc.b;};
  set(0,0,Y(0,0,0),0);for(let i=1;i<=TNR;i++){const rho=i/TNR;for(let j=0;j<TNA;j++){const ph=j/TNA*2*PI;const x=rho*re*Math.cos(ph),z=-rho*re*Math.sin(ph);set(1+(i-1)*TNA+j,x,Y(x,z,rho),z);}}
  top.geometry.attributes.position.needsUpdate=true;top.geometry.attributes.color.needsUpdate=true;top.geometry.computeVertexNormals();}
function buildStream(h,T,on){stream.visible=on>0;if(!on)return;const pos=stream.geometry.attributes.position.array,col=stream.geometry.attributes.color.array;const cc=hexC(A.mid).lerp(hexC(A.topc),0.25);
  const S=SPOUT,E=new THREE.Vector3(IMP.x,h+0.01,IMP.y);const r0=0.065*Math.sqrt(A.thick)*on;
  for(let i=0;i<=SNL;i++){const t=i/SNL;const x=S.x+(E.x-S.x)*(1-Math.pow(1-t,3)),y=S.y+(E.y-S.y)*Math.pow(t,1.25),z=S.z+(E.z-S.z)*t;
    const rr=r0*(1-0.42*Math.pow(t,0.6))*(1+0.07*Math.sin(t*26-T*34));const wx=0.006*Math.sin(t*17+T*23)*t;
    for(let j=0;j<=SNR;j++){const a=j/SNR*2*PI;const k=i*(SNR+1)+j;pos[3*k]=x+wx+rr*Math.cos(a);pos[3*k+1]=y;pos[3*k+2]=z+rr*Math.sin(a);col[3*k]=cc.r;col[3*k+1]=cc.g;col[3*k+2]=cc.b;}}
  stream.geometry.attributes.position.needsUpdate=true;stream.geometry.attributes.color.needsUpdate=true;stream.geometry.computeVertexNormals();}
const rivs=[[1.5*PI+0.1,1.0,0.13],[1.5*PI-0.55,0.8,0.1],[1.5*PI+0.75,0.9,0.11],[0.4,0.7,0.12],[PI*0.95,0.75,0.12],[PI*0.5,0.6,0.15],[1.5*PI-1.15,0.65,0.09]];
const frontD=ph=>{let d=Math.abs(ph-1.5*PI)%(2*PI);return Math.min(d,2*PI-d);};
function spillLen(ph,kf){const t0=0.3+1.6*frontD(ph)/PI;const tt=Math.max(0,kf-t0);let L=0.16*tt*tt*A.H/2/A.thick;let w=0;
  for(const [c0,sp,wd] of rivs){let d=Math.abs(ph-c0)%(2*PI);d=Math.min(d,2*PI-d);const gg=Math.exp(-((d/wd)**2));L=Math.max(L,0.32*sp*tt*tt*A.H/2/A.thick*gg);w=Math.max(w,gg);}
  return [Math.min(A.H+0.05,L),w,tt];}
function buildSheet(kf){sheet.visible=kf>0.3;if(!sheet.visible)return;const sp=sheet.geometry.attributes.position.array,col=sheet.geometry.attributes.color.array;const NR=NSL+NSS;const sc=hexC(A.spill);
  const yr=A.H,ro=A.ro(yr),rI=ri(yr);
  for(let j=0;j<=NSP;j++){const ph=j/NSP*2*PI;const [L,w,tt]=spillLen(ph,kf);const T=(0.012+0.022*w)*Math.min(1,tt*0.8)*Math.sqrt(A.thick);
    for(let i=0;i<=NR;i++){let r,y;if(i<NSL){const a=i/(NSL-1)*PI/2;r=(ro+rI)/2+((ro-rI)/2+T+0.006)*Math.sin(a);y=yr+0.005+(T+0.03)*Math.cos(a);}
      else{const s=(i-NSL)/NSS;y=yr-0.02-s*L;const bead=0.6+0.8*Math.exp(-(((s-0.9)/0.09)**2));const th=T*bead*Math.sqrt(Math.max(0,1-Math.pow(s,10)));r=A.ro(Math.max(0,y))+0.004+th;y=Math.max(0.004,y);}
      const k=j*(NR+1)+i;sp[3*k]=r*Math.cos(ph);sp[3*k+1]=y;sp[3*k+2]=-r*Math.sin(ph);col[3*k]=sc.r;col[3*k+1]=sc.g;col[3*k+2]=sc.b;}}
  sheet.geometry.attributes.position.needsUpdate=true;sheet.geometry.attributes.color.needsUpdate=true;sheet.geometry.computeVertexNormals();}
function buildPuddle(kf){const r0=A.ro(0);const ka=4+3.5*A.thick;const tt=Math.max(0,kf-ka);
  const pos=pud.geometry.attributes.position.array,col=pud.geometry.attributes.color.array;const sc=hexC(A.spill);
  const G=Math.min(1.3,0.11*tt/Math.sqrt(A.thick));pud.visible=G>0.005;if(!pud.visible)return;
  for(let j=0;j<=PNA;j++){const ph=j/PNA*2*PI;const fb=Math.exp(-((frontD(ph)/1.3)**2));
    const grow=G*(0.75+0.18*Math.sin(3*ph+1)+0.09*Math.sin(5*ph+2)+0.06*Math.sin(9*ph+0.5)+0.5*fb);const R=r0+0.02+grow;const hp=0.03*Math.min(1,G*5)*Math.sqrt(A.thick);
    for(let i=0;i<=PNR;i++){const s=i/PNR;const r=(r0-0.1)+(R-(r0-0.1))*s;const y=0.003+hp*Math.sqrt(Math.max(0,1-Math.pow(s,6)));const k=j*(PNR+1)+i;pos[3*k]=r*Math.cos(ph);pos[3*k+1]=y;pos[3*k+2]=-r*Math.sin(ph);col[3*k]=sc.r;col[3*k+1]=sc.g;col[3*k+2]=sc.b;}}
  pud.geometry.attributes.position.needsUpdate=true;pud.geometry.attributes.color.needsUpdate=true;pud.geometry.computeVertexNormals();}
function placeDrops(kf){const G=-14;const cc=hexC(A.spill);
  for(const d of drops){const tt=(kf-d.t0)/30;if(kf<=0||tt<=0){d.m.visible=false;continue;}d.m.visible=true;
    let x,y,z,vx,vy,vz;const ro=A.ro(A.H);
    if(d.kind==='rim'){x=(ro+0.03)*Math.cos(d.ph);z=-(ro+0.03)*Math.sin(d.ph);y=A.H+0.04;vx=Math.cos(d.ph)*d.v;vz=-Math.sin(d.ph)*d.v;vy=d.vy;}
    else{const r=A.ro(0)+0.15;x=r*Math.cos(d.ph);z=-r*Math.sin(d.ph);y=0.02;vx=Math.cos(d.ph)*d.v*0.6;vz=-Math.sin(d.ph)*d.v*0.6;vy=d.vy*0.9;if(kf<d.t0+6){d.m.visible=false;continue;}}
    const t=d.kind==='floor'?(kf-d.t0-6)/30:tt;if(t<=0){d.m.visible=false;continue;}
    let ty=(vy+Math.sqrt(vy*vy+2*-G*y))/-G;if(t<ty){x+=vx*t;z+=vz*t;y+=vy*t+0.5*G*t*t;const sv=1+1.2*Math.min(1,Math.abs(vy+G*t)/6);d.m.scale.set(d.r,d.r*sv,d.r);}
    else{x+=vx*ty;z+=vz*ty;y=0.004;const sp=Math.min(1,(t-ty)*12);d.m.scale.set(d.r*(1+0.9*sp),d.r*(0.25+0.5*(1-sp)),d.r*(1+0.9*sp));}
    d.m.position.set(x,y,z);}}
function placeBubs(h,T){for(const b of bubs){if(!A.bub){b.m.visible=false;continue;}const y=TB+0.05+((b.y0+T*b.sp*0.4)%1)*(h-TB-0.1);b.m.visible=h>TB+0.15;const r=ri(y)-0.006;b.m.position.set(r*Math.cos(b.ph),y,-r*Math.sin(b.ph));b.m.scale.setScalar(b.r);}}
// ---------- níveis ----------
let cur=-1;const H0=()=>TB+0.08;
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];
  if(glass){cup.remove(glass);glass.geometry.dispose();}glass=new THREE.Mesh(glassGeo(),glassM);glass.castShadow=false;glass.receiveShadow=false;glass.renderOrder=2;cup.add(glass);
  liqM.roughness=A.rough;topM.roughness=A.foam?0.75:A.rough;topM.bumpMap=A.foam?foamBump:null;topM.bumpScale=A.foam?0.6:0;topM.clearcoat=A.foam?0:1;topM.needsUpdate=true;
  liqM.sheen=A.thick>1.3?0.6:0.2;dropM.color.set(A.spill);dropM.roughness=A.rough;decalSetup();
  console.error('LVL '+i+' H='+A.H+' ro(H)='+A.ro(A.H).toFixed(3));}
let handleOn=true;
function draw(st){const T=st.f/st.fps;const i=st.i;setLevel(i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let u=0,kf=0;   // u: nível de enchimento (0..1), kf: frames depois do 0ms
  if(st.phase==='approach'||st.phase==='contact')u=st.u;
  else if(st.phase==='next')u=0;
  else if(st.phase==='after'){u=1;kf=st.k;}
  else{const p=st.rw/0.7;if(p<0.5){u=1;kf=1+(st.k0||24)*(1-p/0.5);}else u=1-K.inout((p-0.5)/0.5);}
  const h=H0()+(A.H-H0())*u;const full=kf>0||st.phase==='contact'?1:0;
  const sc=st.phase==='next'?0.6+0.4*K.ease(st.w):1;cup.scale.setScalar(sc);
  buildBody(Math.min(h,A.H));buildTop(Math.min(h,A.H),full,T,kf>0?Math.min(1,kf/6):0);buildStream(Math.min(h,A.H)+(full?0.04:0),T,st.phase==='next'?K.ease(st.w):1);
  buildSheet(kf);buildPuddle(kf);placeDrops(kf);placeBubs(h,T);
  decal.visible=st.phase==='contact';
  const shk=kf>0&&kf<7?(7-kf)/7*0.03:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=T*0.2;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,255,250,${0.12*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=W-50-w,y=610,h=70;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,25,22,0.5)');g.addColorStop(0.22,'rgba(0,25,22,0.08)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #76',tension:true,h2:'BEFORE IT OVERFLOWS 🥤',ask:'WHO POURED IT BEST? 1–4<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
