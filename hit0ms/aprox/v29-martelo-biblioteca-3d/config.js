// Hit0Ms "aprox" #29 (CHALLENGE #81, 21/12/2026 15:00, série HAMMER TEST) — MARTELO: um martelo sozinho (cabo de madeira, cabeça de aço
// com anel de latão, sem mãos nem pessoas) desce em arco sobre o objeto, numa secretária antiga de biblioteca à noite (paredes verde-escuro,
// candeeiro de banqueiro de latão com abajur verde e luz quente, estantes de livros desfocadas ao fundo, mata-borrão de couro verde com
// filete dourado). 0ms = o frame em que a face do martelo toca a superfície (bisseção: pontos do objeto no cilindro da face → folga 0).
// Nesse frame a palavra secreta aparece impressa no objeto (decal por raycast). k=1 racha, k>=2 a metade de cima parte em lascas
// (cascas geradas da mesma superfície, com espessura e corte), fica a taça de baixo com bordo partido e vê-se o que está dentro.
// Níveis: mealheiro de porquinho rosa (LUCKY, moedas a saltar), noz gigante (NUTTY, miolo), lâmpada apagada (BRIGHT, cacos a brilhar),
// coco (GOOD, água + polpa branca, IMPOSSIBLE). Pergunta: WHAT'S INSIDE?
// Motor: renderer/decal/LBL/paint do v28, cascas/taça/lascas/martelo generalizados a partir do v20; cena, objetos, cores e câmara novos.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'LUCKY',name:'🐷 PIGGY BANK',lc:'#e8b84a',kind:'pig',ink:'#7a1036',inkFill:'#ffffff',dw:1.0,dh:0.4},
  {word:'NUTTY',name:'🌰 GIANT WALNUT',lc:'#e8b84a',kind:'nut',ink:'#241002',inkFill:'#ffffff',dw:0.98,dh:0.4},
  {word:'BRIGHT',name:'💡 LIGHT BULB',lc:'#e8b84a',kind:'bulb',ink:'#111111',inkFill:'#ffe27a',dw:0.92,dh:0.36},
  {word:'GOOD',name:'🥥 COCONUT',lc:'#e8b84a',kind:'coco',ink:'#1a0c02',inkFill:'#ffffff',dw:0.9,dh:0.42}];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.4;
const rnd=(()=>{let s=2929;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return cv;}
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
scene.background=new THREE.Color(0x0c2419);
// ---------- ruído (noz) ----------
function h3(x,y,z){const h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h);}
function vn(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);const xf=x-xi,yf=y-yi,zf=z-zi;const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf);const L=(a,b,t)=>a+(b-a)*t;
  return L(L(L(h3(xi,yi,zi),h3(xi+1,yi,zi),u),L(h3(xi,yi+1,zi),h3(xi+1,yi+1,zi),u),v),L(L(h3(xi,yi,zi+1),h3(xi+1,yi,zi+1),u),L(h3(xi,yi+1,zi+1),h3(xi+1,yi+1,zi+1),u),v),w)*2-1;}
function ridged(x,y,z){let s=0,a=0.62,f=1;for(let o=0;o<3;o++){s+=a*Math.pow(1-Math.abs(vn(x*f+o*7.3,y*f,z*f)),2);a*=0.5;f*=2.13;}return s;}
// ---------- fundo pintado: parede verde-escuro, estantes de livros antigos, brilho quente do candeeiro (desfocado) ----------
const BZ=-3.4,BW=9,BH=6.2;
{const cw=2048,ch=Math.round(2048*BH/BW);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');
  const wg=g.createLinearGradient(0,0,0,ch);wg.addColorStop(0,'#0b2a1d');wg.addColorStop(1,'#123a29');g.fillStyle=wg;g.fillRect(0,0,cw,ch);
  // lambrim de madeira em baixo
  g.fillStyle='#2a140a';g.fillRect(0,ch*0.86,cw,ch*0.14);
  // duas estantes (esquerda e direita) com prateleiras de livros
  const books=['#6b1a1a','#1d4a32','#1c2a4a','#5a3418','#4a1010','#4a4a1c','#8a6a3a','#2c5a3c','#7a2a14','#3a2412','#14361f','#5c1424'];
  for(const [x0,x1] of [[60,880],[1170,1990]]){g.fillStyle='#24120a';g.fillRect(x0-30,ch*0.04,x1-x0+60,ch*0.84);
    const rows=5,top=ch*0.07,hh=(ch*0.8)/rows;
    for(let r=0;r<rows;r++){const y1=top+(r+1)*hh-18;g.fillStyle='#120804';g.fillRect(x0,top+r*hh,x1-x0,hh-18);
      let x=x0+4;while(x<x1-20){const bw=16+rnd()*26,bh=(hh-30)*(0.72+rnd()*0.26);const col=books[(rnd()*books.length)|0];
        if(rnd()<0.05){x+=20;continue;}
        const lean=rnd()<0.06?(rnd()-0.5)*0.25:0;g.save();g.translate(x+bw/2,y1);g.rotate(lean);
        const sg=g.createLinearGradient(-bw/2,0,bw/2,0);sg.addColorStop(0,'rgba(0,0,0,0.5)');sg.addColorStop(0.35,'rgba(255,255,255,0.08)');sg.addColorStop(1,'rgba(0,0,0,0.55)');
        g.fillStyle=col;g.fillRect(-bw/2,-bh,bw,bh);g.fillStyle=sg;g.fillRect(-bw/2,-bh,bw,bh);
        g.fillStyle='rgba(222,176,80,0.85)';g.fillRect(-bw/2+2,-bh+10,bw-4,3);g.fillRect(-bw/2+2,-bh+18,bw-4,2);g.fillRect(-bw/2+2,-16,bw-4,3);
        if(rnd()<0.5){g.fillRect(-bw/2+4,-bh*0.6,bw-8,bh*0.12);}g.restore();x+=bw+1;}
      g.fillStyle='#3a1e0e';g.fillRect(x0-10,y1,x1-x0+20,18);g.fillStyle='rgba(255,200,120,0.15)';g.fillRect(x0-10,y1,x1-x0+20,3);}}
  // coluna/painel do meio com quadro dourado
  g.fillStyle='#0e3020';g.fillRect(900,0,250,ch);g.strokeStyle='rgba(212,168,74,0.6)';g.lineWidth=8;g.strokeRect(940,ch*0.18,170,ch*0.3);
  // luz quente do candeeiro (à esquerda) e escuridão nos cantos
  const lg=g.createRadialGradient(cw*0.3,ch*0.78,20,cw*0.3,ch*0.78,cw*0.55);lg.addColorStop(0,'rgba(255,190,100,0.45)');lg.addColorStop(0.5,'rgba(255,170,80,0.12)');lg.addColorStop(1,'rgba(255,160,60,0)');
  g.globalCompositeOperation='lighter';g.fillStyle=lg;g.fillRect(0,0,cw,ch);g.globalCompositeOperation='source-over';
  const vg=g.createRadialGradient(cw*0.45,ch*0.7,cw*0.2,cw*0.45,ch*0.7,cw*0.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,8,4,0.75)');g.fillStyle=vg;g.fillRect(0,0,cw,ch);
  const cv2=document.createElement('canvas');cv2.width=cw;cv2.height=ch;const g2=cv2.getContext('2d');g2.filter='blur(7px)';g2.drawImage(cv,0,0);
  // bokeh dourado
  g2.filter='blur(3px)';for(let i=0;i<26;i++){const x=rnd()*cw,y=ch*0.1+rnd()*ch*0.7,r=10+rnd()*26;g2.fillStyle=`rgba(255,${190+rnd()*40|0},110,${0.08+rnd()*0.16})`;g2.beginPath();g2.arc(x,y,r,0,2*PI);g2.fill();}
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(cv2),fog:false}));back.position.set(0,BH/2-0.05,BZ);scene.add(back);}
// ---------- secretária de mogno + mata-borrão de couro verde com filete dourado ----------
function woodTex(base,dark,light,rep){const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,1024,512);
  for(let i=0;i<190;i++){const y0=rnd()*512,a=4+rnd()*12,f=0.002+rnd()*0.01,ph=rnd()*9;g.strokeStyle=rnd()<.6?dark:light;g.globalAlpha=0.08+rnd()*0.22;g.lineWidth=0.6+rnd()*2.6;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}
{const desk=new THREE.Mesh(new THREE.PlaneGeometry(14,10),new THREE.MeshPhysicalMaterial({map:woodTex('#4a1c0e','#220a04','#7a3a1c',2),roughness:0.42,clearcoat:0.6,clearcoatRoughness:0.25}));
  desk.rotation.x=-PI/2;desk.position.set(0,0,BZ+5);desk.receiveShadow=true;scene.add(desk);
  const lt=tex(canvas(1024,768,(g)=>{g.fillStyle='#1b4a2e';g.fillRect(0,0,1024,768);for(let i=0;i<26000;i++){g.fillStyle=rnd()<0.5?'rgba(10,30,18,0.35)':'rgba(70,120,80,0.18)';g.fillRect(rnd()*1024,rnd()*768,2,2);}
    for(let i=0;i<10;i++){g.fillStyle='rgba(0,0,0,0.08)';g.beginPath();g.ellipse(rnd()*1024,rnd()*768,60+rnd()*150,40+rnd()*90,rnd()*3,0,2*PI);g.fill();}
    g.strokeStyle='#d8a84a';g.lineWidth=7;g.strokeRect(34,34,1024-68,768-68);g.lineWidth=3;g.strokeRect(52,52,1024-104,768-104);
    for(const [x,y] of [[52,52],[972,52],[52,716],[972,716]]){g.fillStyle='#d8a84a';g.beginPath();g.arc(x,y,9,0,2*PI);g.fill();}}));
  const bl=new THREE.Mesh(new THREE.BoxGeometry(4.4,0.02,3.3),new THREE.MeshPhysicalMaterial({map:lt,bumpMap:lt,bumpScale:0.4,roughness:0.62,clearcoat:0.15,sheen:0.4,sheenColor:new THREE.Color(0x4a8a5a)}));
  bl.position.set(0.1,0.01,0.3);bl.receiveShadow=true;scene.add(bl);}
const DY=0.02;   // altura do tampo (mata-borrão)
// ---------- candeeiro de banqueiro (latão + abajur de vidro verde) ----------
const brass=new THREE.MeshPhysicalMaterial({color:0xd9a441,metalness:1,roughness:0.22,clearcoat:0.4,envMapIntensity:1.6});
const LAMP=new THREE.Vector3(-1.75,0,-2.0);
{const L=new THREE.Group();L.position.copy(LAMP);L.rotation.y=0.35;scene.add(L);
  const pr=[[0.001,0],[0.42,0],[0.43,0.03],[0.4,0.07],[0.3,0.1],[0.12,0.14],[0.06,0.2],[0.05,0.24],[0.001,0.24]].map(([a,b])=>new THREE.Vector2(a,b));
  L.add(mesh(new THREE.LatheGeometry(pr,64),brass));
  const st=mesh(new THREE.CylinderGeometry(0.035,0.035,1.2,20),brass);st.position.y=0.8;L.add(st);
  for(const y of [0.45,0.9]){const k=mesh(new THREE.SphereGeometry(0.06,20,12),brass);k.position.y=y;k.scale.y=0.7;L.add(k);}
  const arm=mesh(new THREE.CylinderGeometry(0.03,0.03,0.42,16),brass);arm.rotation.x=PI/2;arm.position.set(0,1.4,0.18);L.add(arm);
  // abajur: meio cilindro deitado (eixo em x), aberto em baixo
  const shG=new THREE.CylinderGeometry(0.27,0.27,1.0,48,1,true,0,PI);shG.rotateZ(PI/2);
  const shade=mesh(shG,new THREE.MeshPhysicalMaterial({color:0x0e6a38,roughness:0.12,clearcoat:1,clearcoatRoughness:0.05,emissive:0x0a5a26,emissiveIntensity:0.55,side:THREE.FrontSide}));shade.position.set(0,1.42,0.36);L.add(shade);
  const shIn=mesh(shG.clone(),new THREE.MeshStandardMaterial({color:0xfff0c8,emissive:0xffd890,emissiveIntensity:1.2,side:THREE.BackSide}),false);shIn.position.copy(shade.position);shIn.scale.setScalar(0.985);L.add(shIn);
  for(const s of [-1,1]){const cap=mesh(new THREE.CircleGeometry(0.27,32,0,PI),new THREE.MeshPhysicalMaterial({color:0x0e6a38,roughness:0.12,clearcoat:1,emissive:0x0a5a26,emissiveIntensity:0.55,side:THREE.DoubleSide}));cap.rotation.y=PI/2;cap.position.set(s*0.5,1.42,0.36);L.add(cap);
    const ring=mesh(new THREE.TorusGeometry(0.27,0.012,8,48,PI),brass);ring.rotation.y=PI/2;ring.position.set(s*0.5,1.42,0.36);L.add(ring);}
  const bulbL=mesh(new THREE.SphereGeometry(0.08,16,10),new THREE.MeshBasicMaterial({color:0xfff2c8}),false);bulbL.position.set(0,1.56,0.36);L.add(bulbL);
  const pull=mesh(new THREE.CylinderGeometry(0.006,0.006,0.3,6),brass);pull.position.set(0.3,1.15,0.5);L.add(pull);}
// pilha de livros antigos (direita, atrás)
{const bk=[[0x5a1414,0.9,0.18],[0x1d4a32,0.82,0.16],[0x6a4a20,0.95,0.2],[0x3a1a0a,0.78,0.15]];let y=0;
  const gold=(col)=>tex(canvas(256,64,(g)=>{g.fillStyle=col;g.fillRect(0,0,256,64);g.fillStyle='#d8a84a';g.fillRect(14,8,3,48);g.fillRect(24,8,2,48);g.fillRect(232,8,2,48);g.fillRect(240,8,3,48);g.fillRect(90,26,76,12);}));
  bk.forEach(([col,w,h],i)=>{const cs='#'+col.toString(16).padStart(6,'0');const pages=new THREE.MeshStandardMaterial({color:0xe8dcc0,roughness:0.9});const cov=new THREE.MeshPhysicalMaterial({color:col,roughness:0.55,clearcoat:0.3});
    const b=mesh(new THREE.BoxGeometry(w*1.4,h,w),[cov,cov,cov,cov,new THREE.MeshPhysicalMaterial({map:gold(cs),roughness:0.5,clearcoat:0.3}),pages]);b.position.set(1.95+(i%2?0.05:-0.04),y+h/2,-2.1);b.rotation.y=-0.2+i*0.12;scene.add(b);y+=h;});}
// ---------- câmara e luzes (noite, luz quente do candeeiro) ----------
const CAMP=new THREE.Vector3(0,2.7,12.4),LOOK=new THREE.Vector3(0,0.74,0);const cam=new THREE.PerspectiveCamera(31,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
scene.add(new THREE.HemisphereLight(0x3a7a58,0x2a120a,0.55));
const key=new THREE.SpotLight(0xffc27a,60,0,0.85,0.75,1.6);key.position.set(-1.55,1.35,-1.45);key.target.position.set(0.2,0.6,0.2);scene.add(key.target);
key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-0.0004;key.shadow.normalBias=0.02;key.shadow.radius=4;key.shadow.camera.near=0.3;key.shadow.camera.far=12;scene.add(key);
const top=new THREE.SpotLight(0xffe0b0,40,0,0.5,0.9,1.4);top.position.set(1.2,6,4);top.target.position.set(0,0.6,0);scene.add(top.target);scene.add(top);
const rim=new THREE.DirectionalLight(0x9fe0c0,1.2);rim.position.set(4,3.5,-5);scene.add(rim);
const fill=new THREE.PointLight(0xffd8a8,10,16,2);fill.position.set(2.2,2.4,6);scene.add(fill);
// ---------- casca genérica (superfície estrelada: raio R(θ,φ)); φ=0 aponta para trás (costura escondida) ----------
const dirOf=(th,ph,o=new THREE.Vector3())=>o.set(-Math.sin(ph)*Math.sin(th),Math.cos(th),-Math.cos(ph)*Math.sin(th));
const angOf=(d)=>{const th=Math.acos(Math.max(-1,Math.min(1,d.y)));let ph=Math.atan2(-d.x,-d.z);if(ph<0)ph+=2*PI;return [th,ph];};
function weld(g){const p=g.attributes.position,n=g.attributes.normal;const m=new Map();for(let q=0;q<p.count;q++){const k=p.getX(q).toFixed(4)+','+p.getY(q).toFixed(4)+','+p.getZ(q).toFixed(4);if(!m.has(k))m.set(k,[]);m.get(k).push(q);}
  for(const l of m.values()){if(l.length<2)continue;let x=0,y=0,z=0;for(const q of l){x+=n.getX(q);y+=n.getY(q);z+=n.getZ(q);}const s=Math.hypot(x,y,z)||1;for(const q of l)n.setXYZ(q,x/s,y/s,z/s);}}
function shellGeo(O,k=1,NU=200,NV=130){const g=new THREE.SphereGeometry(1,NU,NV);const p=g.attributes.position,uv=g.attributes.uv;const d=new THREE.Vector3();
  for(let q=0;q<p.count;q++){const u=uv.getX(q),v=1-uv.getY(q);const th=v*PI,ph=u*2*PI;dirOf(th,ph,d);const r=O.R(th,ph,d)*k;p.setXYZ(q,d.x*r,d.y*r,d.z*r);}
  g.computeVertexNormals();weld(g);return g;}
function bowlGeo(O){const NP=240,NT=22,pos=[],uv=[],io=[],ii=[],ie=[];const d=new THREE.Vector3();
  for(const ins of [0,O.TH])for(let i=0;i<=NT;i++)for(let j=0;j<=NP;j++){const ph=j/NP*2*PI,t0=O.thRim(ph),th=t0+(PI-t0)*i/NT;dirOf(th,ph,d);const r=O.R(th,ph,d)-ins;
    pos.push(d.x*r,d.y*r,d.z*r);uv.push(j/NP,1-th/PI);}
  const L=(NT+1)*(NP+1),id=(s,i,j)=>s*L+i*(NP+1)+j;
  for(let i=0;i<NT;i++)for(let j=0;j<NP;j++){io.push(id(0,i,j),id(0,i+1,j),id(0,i,j+1),id(0,i,j+1),id(0,i+1,j),id(0,i+1,j+1));ii.push(id(1,i,j),id(1,i,j+1),id(1,i+1,j),id(1,i,j+1),id(1,i+1,j+1),id(1,i+1,j));}
  for(let j=0;j<NP;j++){const a=id(0,0,j),b=id(0,0,j+1),a2=id(1,0,j),b2=id(1,0,j+1);ie.push(a,a2,b,b,a2,b2);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(io.concat(ii,ie));g.addGroup(0,io.length,0);g.addGroup(io.length,ii.length+ie.length,1);g.computeVertexNormals();return g;}
function fragGrid(O,iu,iv){const out=[];const NU=10,NV=4,VB=O.VB;
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const u0=i/NU,u1=(i+1)/NU,v0=j/NV*VB,v1=(j+1)/NV*VB;const du=Math.min(Math.abs(u0+.5/NU-iu),1-Math.abs(u0+.5/NU-iu)),dv=Math.abs((v0+v1)/2-iv);
    const near=Math.hypot(du*2,dv)<0.13;const sub=near?2:1;
    for(let a=0;a<sub;a++)for(let b=0;b<sub;b++){const ua=u0+(u1-u0)*a/sub,ub=u0+(u1-u0)*(a+1)/sub,va=v0+(v1-v0)*b/sub,vb=v0+(v1-v0)*(b+1)/sub;const flip=((i*13+j*7+a+b)%2)===0;
      if(!near&&(i*7+j*3)%3===0)out.push({ua,ub,va,vb,tri:0});else{out.push({ua,ub,va,vb,tri:flip?1:3});out.push({ua,ub,va,vb,tri:flip?2:4});}}}
  return out;}
function fragGeo(O,f){const n=4;const pos=[],uv=[],io=[],ii=[];const d=new THREE.Vector3();
  const Pt=(u,v,ins)=>{const th=v*PI,ph=u*2*PI;dirOf(th,ph,d);const r=O.R(th,ph,d)-ins;return [d.x*r,d.y*r,d.z*r];};
  const jitU=(u,v)=>u+Math.sin(u*91.7+v*47.3)*0.18*(f.ub-f.ua),jitV=(u,v)=>v+Math.sin(u*63.1+v*29.9)*0.22*(f.vb-f.va);
  const map=(x,y)=>{let s=x/n,t=y/n;if(f.tri===1){t=t*s;}else if(f.tri===2){s=s*t;}else if(f.tri===3){t=t*(1-s);}else if(f.tri===4){s=Math.max(1-(1-s)*t,1-t);}return [f.ua+(f.ub-f.ua)*s,f.va+(f.vb-f.va)*t];};
  for(const ins of [0,O.TH])for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){let [u,v]=map(x,y);if(x===0||x===n||y===0||y===n){u=jitU(u,v);v=Math.max(0.001,jitV(u,v));}pos.push(...Pt(u,v,ins));uv.push(u,1-v);}
  const L=(n+1)*(n+1);for(let s=0;s<2;s++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=s*L+y*(n+1)+x,b=a+1,c2=a+n+1,dd=c2+1;if(s)ii.push(a,b,c2,b,dd,c2);else io.push(a,c2,b,b,c2,dd);}
  const edge=[];for(let x=0;x<n;x++)edge.push([x,0]);for(let y=0;y<n;y++)edge.push([n,y]);for(let x=n;x>0;x--)edge.push([x,n]);for(let y=n;y>0;y--)edge.push([0,y]);
  for(let k=0;k<edge.length;k++){const [x0,y0]=edge[k],[x1,y1]=edge[(k+1)%edge.length];const a=y0*(n+1)+x0,b=y1*(n+1)+x1;ii.push(a,b,a+L,b,b+L,a+L);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(io.concat(ii));g.addGroup(0,io.length,0);g.addGroup(io.length,ii.length,1);g.computeVertexNormals();
  g.computeBoundingBox();const ctr=new THREE.Vector3();g.boundingBox.getCenter(ctr);g.translate(-ctr.x,-ctr.y,-ctr.z);return {g,ctr};}
const jag=(VB,a=1)=>ph=>VB*PI+a*(0.05*Math.sin(7*ph+1.3)+0.035*Math.sin(13*ph+0.4)+0.02*Math.sin(29*ph+2.1)+0.03*Math.abs(Math.sin(5*ph)));
// ---------- objetos ----------
const OBJ={};
function makeObj(kind,o){o.kind=kind;o.inM.side=THREE.DoubleSide;o.grp=new THREE.Group();scene.add(o.grp);o.grp.visible=false;
  o.shell=mesh(shellGeo(o),o.outM);o.shell.position.copy(o.C);o.grp.add(o.shell);
  o.bowl=mesh(bowlGeo(o),[o.outM,o.inM]);o.bowl.position.copy(o.C);o.grp.add(o.bowl);o.bowl.visible=false;
  o.crackM=new THREE.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:0.5,polygonOffset:true,polygonOffsetFactor:-2});
  o.crack=new THREE.Mesh(shellGeo(o,1.002,160,100),o.crackM);o.crack.position.copy(o.C);o.crack.renderOrder=7;o.grp.add(o.crack);o.crack.visible=false;
  o.att=new THREE.Group();o.grp.add(o.att);o.flyers=[];o.inside=new THREE.Group();o.grp.add(o.inside);OBJ[kind]=o;return o;}
// -- 1) mealheiro de porquinho em cerâmica rosa (vidrado), pintas brancas, sem cara de personagem conhecida
{const a=1.0,b=0.74,cz=0.76,ang=0.42,ca=Math.cos(ang),sa=Math.sin(ang);const C=new THREE.Vector3(-0.05,0.86,0);
  const pigT=tex(canvas(2048,1024,(g)=>{const gr=g.createLinearGradient(0,0,0,1024);gr.addColorStop(0,'#ffc6d6');gr.addColorStop(0.45,'#f7a0ba');gr.addColorStop(1,'#d9668a');g.fillStyle=gr;g.fillRect(0,0,2048,1024);
    for(let i=0;i<9000;i++){g.fillStyle=rnd()<0.5?'rgba(255,255,255,0.05)':'rgba(160,40,80,0.05)';g.fillRect(rnd()*2048,rnd()*1024,2,2);}
    for(let i=0;i<70;i++){const y=160+rnd()*640,x=rnd()*2048,r=9+rnd()*8;const sx=1/Math.max(0.3,Math.sin(y/1024*PI));g.save();g.translate(x,y);g.scale(sx,1);g.fillStyle='rgba(255,250,252,0.92)';g.beginPath();g.arc(0,0,r,0,2*PI);g.fill();g.restore();}}));
  const pinkM=new THREE.MeshPhysicalMaterial({map:pigT,roughness:0.16,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:1.2});
  const plainPink=new THREE.MeshPhysicalMaterial({color:0xf49ab5,roughness:0.16,clearcoat:1,clearcoatRoughness:0.04});
  const o=makeObj('pig',{C,TH:0.06,VB:0.56,thRim:jag(0.56),outM:pinkM,inM:new THREE.MeshStandardMaterial({color:0xf2e2da,roughness:0.9}),
    R:(th,ph,d)=>{const x=d.x*ca-d.z*sa,y=d.y,z=d.x*sa+d.z*ca;return 1/Math.sqrt((x/a)**2+(y/b)**2+(z/cz)**2);},dcen:new THREE.Vector3(0.08,0.92,0.7)});
  const P=o.att;P.position.copy(C);P.rotation.y=ang;
  const surf=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).normalize();const r=1/Math.sqrt((v.x/a)**2+(v.y/b)**2+(v.z/cz)**2);return v.multiplyScalar(r);};
  const sn=mesh(new THREE.CylinderGeometry(0.26,0.29,0.32,40),plainPink);sn.rotation.z=PI/2;sn.position.set(-a-0.06,-0.04,0);P.add(sn);
  const snF=mesh(new THREE.CircleGeometry(0.26,40),new THREE.MeshPhysicalMaterial({color:0xf58cab,roughness:0.2,clearcoat:1}));snF.rotation.y=-PI/2;snF.position.set(-a-0.221,-0.04,0);sn.userData.kids=[snF];P.add(snF);
  const darkM=new THREE.MeshPhysicalMaterial({color:0x5a1428,roughness:0.3,clearcoat:1});
  for(const s of [-1,1]){const n=mesh(new THREE.SphereGeometry(0.06,20,12),darkM,false);n.scale.set(0.35,1.15,0.8);n.position.set(-a-0.222,-0.04,s*0.09);P.add(n);
    const e=mesh(new THREE.SphereGeometry(0.055,20,12),new THREE.MeshPhysicalMaterial({color:0x140406,roughness:0.1,clearcoat:1}),false);e.position.copy(surf(-0.76,0.36,s*0.4));P.add(e);
    const ear=mesh(new THREE.ConeGeometry(0.2,0.26,4,1),plainPink);ear.scale.set(1,1,0.32);ear.position.copy(surf(-0.5,0.82,s*0.45)).multiplyScalar(0.98);ear.rotation.set(s*0.45,PI/4*0,0.75);P.add(ear);
    for(const fx of [-0.5,0.5]){const leg=mesh(new THREE.CylinderGeometry(0.15,0.17,0.5,28),plainPink);leg.position.set(fx,-0.6,s*0.38);P.add(leg);
      const hoof=mesh(new THREE.CylinderGeometry(0.171,0.172,0.07,28),new THREE.MeshPhysicalMaterial({color:0xc85078,roughness:0.25,clearcoat:1}));hoof.position.set(fx,-0.82,s*0.38);P.add(hoof);}}
  const tail=mesh(new THREE.TorusGeometry(0.09,0.028,10,40,1.7*PI),plainPink);tail.position.set(a+0.04,0.12,0);tail.rotation.y=PI/2;P.add(tail);
  const slot=mesh(new THREE.BoxGeometry(0.07,0.05,0.44),new THREE.MeshStandardMaterial({color:0x200408,roughness:0.8}),false);slot.position.set(0.12,b-0.012,0);P.add(slot);
  // peças de cima que voam
  for(const m of P.children){if(m.position.y>-0.3)o.flyers.push(m);}
  o.slot=slot;
  // moedas lá dentro
  const coinG=new THREE.CylinderGeometry(0.1,0.1,0.024,32);const coinM=new THREE.MeshPhysicalMaterial({color:0xffc84a,metalness:1,roughness:0.24,clearcoat:0.5,envMapIntensity:2});
  const NC=64;const coins=new THREE.InstancedMesh(coinG,coinM,NC);coins.castShadow=true;coins.receiveShadow=true;scene.add(coins);coins.visible=false;const CL=[];
  const cc=new THREE.Color();for(let i=0;i<NC;i++){coins.setColorAt(i,cc.set(i%7===0?0xdfe4ea:i%5===0?0xffe9a8:0xffffff));let x,y,z;do{x=rnd()*2-1;y=rnd()*2-1;z=rnd()*2-1;}while(x*x+y*y+z*z>1);
    const fly=i<NC*0.7;const an=rnd()*2*PI;CL.push({p0:new THREE.Vector3(x*0.55,-0.3+(y+1)*0.25,z*0.45),fly,v:new THREE.Vector3(Math.cos(an)*(fly?0.8+rnd()*1.6:0.15),fly?2.6+rnd()*2.2:0.5+rnd()*0.6,Math.sin(an)*(fly?0.8+rnd()*1.6:0.15)+(fly?0.7:0)),
      r:new THREE.Euler(rnd()*6,rnd()*6,rnd()*6),rv:(rnd()-.5)*22,yaw:rnd()*6,td:rnd()*0.08});}
  coins.instanceColor.needsUpdate=true;o.coins=coins;o.CL=CL;}
// -- 2) noz gigante (casca enrugada + costura) com miolo dentro
{const C=new THREE.Vector3(0.05,0.93,0);const ns=new THREE.Vector3(Math.cos(0.45),0,Math.sin(0.45)).normalize();
  const bump=(d)=>{const r=ridged(d.x*2.6+3.1,d.y*2.6+1.7,d.z*2.6+5.3);const s=d.dot(ns);return {r,s};};
  const Rn=(th,ph,d)=>{const {r,s}=bump(d);const base=1/Math.sqrt((d.x/0.84)**2+(d.y/0.9)**2+(d.z/0.84)**2);const tip=1+0.13*Math.pow(Math.abs(d.y),7);return base*tip+0.06*(r-0.45)+0.075*Math.exp(-(((s/0.05))**2));};
  const nutT=(()=>{const w=1024,h=512;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');const im=g.createImageData(w,h);const d=new THREE.Vector3();
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){dirOf((y+.5)/h*PI,(x+.5)/w*2*PI,d);const {r,s}=bump(d);let t=Math.min(1,Math.max(0,(r-0.2)/0.75));t=t*t*(3-2*t);const sm=Math.exp(-(((s/0.05))**2));t=Math.max(t,sm*0.9);
      const n=0.85+0.3*h3(x*0.37,y*0.71,1.3);const i=(y*w+x)*4;im.data[i]=Math.min(255,(92+132*t)*n);im.data[i+1]=Math.min(255,(56+96*t)*n);im.data[i+2]=Math.min(255,(26+58*t)*n);im.data[i+3]=255;}
    g.putImageData(im,0,0);return tex(cv);})();
  const nutM=new THREE.MeshPhysicalMaterial({map:nutT,bumpMap:nutT,bumpScale:2,roughness:0.78,clearcoat:0.15,envMapIntensity:0.8});
  const o=makeObj('nut',{C,TH:0.085,VB:0.5,thRim:jag(0.5,1.2),outM:nutM,inM:new THREE.MeshStandardMaterial({color:0xb58a5a,roughness:0.95}),R:Rn,dcen:new THREE.Vector3(0.05,0.92,0.8)});
  // miolo: duas metades enrugadas e cor de mel, com sulco ao meio
  const kg=new THREE.SphereGeometry(0.66,140,90);const p=kg.attributes.position;const col=[];const v=new THREE.Vector3();
  for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).normalize();const r=ridged(v.x*3.4+9,v.y*3.4+2,v.z*3.4+4);const gv=Math.exp(-(((v.dot(ns)/0.09))**2));const rr=0.66*(1+0.16*(r-0.45))*(1-0.14*gv);
    p.setXYZ(q,v.x*rr,v.y*rr*0.82,v.z*rr);const t=Math.min(1,Math.max(0,(r-0.15)/0.8))*(1-0.7*gv);col.push(0.2+0.45*t,0.09+0.22*t,0.025+0.06*t);}
  kg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));kg.computeVertexNormals();
  const ker=mesh(kg,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.55,clearcoat:0.25,sheen:0.4,sheenColor:new THREE.Color(0xffe0b0)}));ker.position.copy(C).add(new THREE.Vector3(0,-0.04,0));o.inside.add(ker);o.ker=ker;}
// -- 3) lâmpada apagada deitada (vidro, filamento, casquilho de latão com rosca)
{const rs=0.74,b=new THREE.Vector3();const tilt=Math.asin((rs-0.27)/1.36),gam=0.5;b.set(Math.cos(tilt)*Math.cos(gam),Math.sin(tilt),-Math.cos(tilt)*Math.sin(gam));
  const C=new THREE.Vector3(0.42,rs+DY,0.05);
  // perfil (s ao longo do eixo, r radial) → raio polar em função do ângulo ao eixo
  const prof=[];for(let i=0;i<=80;i++){const t=i/80*2.22;prof.push([rs*Math.cos(t),rs*Math.sin(t)]);}
  const s0=rs*Math.cos(2.22),r0=rs*Math.sin(2.22);for(let i=1;i<=40;i++){const t=i/40;const s=s0+(-1.08-s0)*t;const r=0.27+(r0-0.27)*Math.pow(1-t,1.6)*(1+0.6*t);prof.push([s,r]);}
  prof.push([-1.12,0.27]);const tab=prof.map(([s,r])=>[Math.atan2(r,s),Math.hypot(r,s)]);for(let i=1;i<tab.length;i++)if(tab[i][0]<=tab[i-1][0])tab[i][0]=tab[i-1][0]+1e-4;
  const Rb=(th,ph,d)=>{const ca=Math.max(-1,Math.min(1,d.dot(b)));const t=Math.acos(ca);if(t>=tab[tab.length-1][0])return Math.min(3,-1.12/ca);
    let lo=0,hi=tab.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(tab[m][0]<=t)lo=m;else hi=m;}const k=(t-tab[lo][0])/(tab[hi][0]-tab[lo][0]);return tab[lo][1]+(tab[hi][1]-tab[lo][1])*k;};
  const glass=new THREE.MeshPhysicalMaterial({color:0xfff8ec,roughness:0.03,metalness:0,transparent:true,opacity:0.3,clearcoat:1,clearcoatRoughness:0.02,envMapIntensity:4,specularIntensity:1,depthWrite:false,side:THREE.DoubleSide});
  const glassE=new THREE.MeshPhysicalMaterial({color:0xe8fff4,roughness:0.05,transparent:true,opacity:0.55,clearcoat:1,envMapIntensity:3,depthWrite:false,side:THREE.DoubleSide});
  const o=makeObj('bulb',{C,TH:0.025,VB:0.5,thRim:jag(0.5,1.5),outM:glass,inM:glassE,R:Rb,dcen:new THREE.Vector3(0.48,0.92,0.75),glass:true});
  o.shell.renderOrder=5;o.bowl.renderOrder=5;o.shell.castShadow=false;
  // grupo no referencial da lâmpada (eixo x local = b)
  const B=new THREE.Group();B.position.copy(C);B.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),b);o.inside.add(B);
  // casquilho com rosca
  const bp=[];for(let i=0;i<=60;i++){const t=i/60;bp.push(new THREE.Vector2(0.275+0.022*Math.pow(Math.abs(Math.sin(t*PI*5)),0.6),-t*0.44));}
  const bg=new THREE.LatheGeometry(bp,64);bg.rotateZ(-PI/2);const base=mesh(bg,new THREE.MeshPhysicalMaterial({color:0xcfa24a,metalness:1,roughness:0.28,envMapIntensity:1.8}));base.position.x=-1.1;B.add(base);
  // (rotateZ(PI/2) põe o eixo do lathe em -x → o casquilho vai de -1.10 a -1.54)
  const ins=mesh(new THREE.CylinderGeometry(0.2,0.24,0.08,40),new THREE.MeshPhysicalMaterial({color:0x0c0c0c,roughness:0.15,clearcoat:1}));ins.rotation.z=PI/2;ins.position.x=-1.58;B.add(ins);
  const tip=mesh(new THREE.SphereGeometry(0.07,20,12),new THREE.MeshPhysicalMaterial({color:0xd8d8d8,metalness:1,roughness:0.3}));tip.position.x=-1.63;tip.scale.x=0.6;B.add(tip);
  // haste de vidro, fios e filamento em espiral
  const stem=mesh(new THREE.CylinderGeometry(0.04,0.13,0.62,24),glassE,false);stem.rotation.z=PI/2;stem.position.x=-0.78;stem.renderOrder=4;B.add(stem);
  const wireM=new THREE.MeshStandardMaterial({color:0x8a8a8a,metalness:1,roughness:0.35});
  const tips=[new THREE.Vector3(0.05,0.2,0.03),new THREE.Vector3(0.05,-0.2,-0.03)];
  for(const t of tips){const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(-0.5,t.y*0.15,0),new THREE.Vector3(-0.2,t.y*0.6,t.z),t]);B.add(mesh(new THREE.TubeGeometry(cv,24,0.011,8),wireM,false));}
  const hp=[];for(let i=0;i<=600;i++){const t=i/600;const a=t*2*PI*16;const y=0.2-0.4*t;hp.push(new THREE.Vector3(0.05+0.035*Math.cos(a)+0.03*Math.sin(t*PI),y,0.03-0.06*t+0.035*Math.sin(a)));}
  B.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp),600,0.008,6),new THREE.MeshStandardMaterial({color:0x3a3632,metalness:0.8,roughness:0.4}),false));
  const sup=new THREE.CatmullRomCurve3([new THREE.Vector3(-0.48,0,0),new THREE.Vector3(-0.1,0,0.02),new THREE.Vector3(0.12,0.0,0.0)]);B.add(mesh(new THREE.TubeGeometry(sup,20,0.007,6),wireM,false));
  o.inside.visible=true;o.alwaysInside=true;o.B=B;}
// -- 4) coco (fibras castanhas, 3 "olhos"), polpa branca e água dentro
{const C=new THREE.Vector3(0.0,0.82+DY,0);
  const Rc=(th,ph,d)=>{const x=d.x*Math.cos(0.3)-d.z*Math.sin(0.3),y=d.y,z=d.x*Math.sin(0.3)+d.z*Math.cos(0.3);return 1/Math.sqrt((x/1.0)**2+(y/0.82)**2+(z/0.84)**2)*(1+0.015*Math.sin(th*40+ph*3)*Math.sin(ph*57));};
  const cT=canvas(2048,1024,(g)=>{g.fillStyle='#5b3a1f';g.fillRect(0,0,2048,1024);
    for(let i=0;i<5200;i++){const x=rnd()*2048,y=rnd()*1024,L=40+rnd()*160,dx=(rnd()-0.5)*30;const sh=rnd();g.strokeStyle=sh<0.4?`rgba(${150+rnd()*60|0},${100+rnd()*40|0},${55+rnd()*30|0},0.55)`:sh<0.75?'rgba(30,16,6,0.5)':`rgba(${110+rnd()*40|0},${70+rnd()*20|0},35,0.5)`;
      g.lineWidth=1+rnd()*2.4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx,y+L/2,x+dx*0.5,y+L);g.stroke();}
    // três "olhos" numa ponta (virada para a esquerda/câmara)
    const d=new THREE.Vector3(-0.93,0.12,0.36).normalize();const [th,ph]=angOf(d);const X=ph/(2*PI)*2048,Y=th/PI*1024;
    for(const [ox,oy] of [[-22,-16],[22,-16],[0,20]]){const rg=g.createRadialGradient(X+ox*2,Y+oy,2,X+ox*2,Y+oy,26);rg.addColorStop(0,'#120804');rg.addColorStop(0.7,'#24120a');rg.addColorStop(1,'rgba(36,18,10,0)');g.fillStyle=rg;g.beginPath();g.ellipse(X+ox*2,Y+oy,30,22,0,0,2*PI);g.fill();}});
  const ct=tex(cv2c(cT)),cb=tex(cT,false);function cv2c(x){return x;}
  const cocoM=new THREE.MeshPhysicalMaterial({map:ct,bumpMap:cb,bumpScale:3,roughness:0.95,sheen:0.6,sheenColor:new THREE.Color(0x8a6040),envMapIntensity:0.5});
  const o=makeObj('coco',{C,TH:0.14,VB:0.52,thRim:jag(0.52,1.1),outM:cocoM,inM:new THREE.MeshPhysicalMaterial({color:0xfbf8f0,roughness:0.55,clearcoat:0.2,sheen:0.3}),R:Rc,dcen:new THREE.Vector3(0.0,0.86,0.8)});
  // fina camada castanha entre a fibra e a polpa (anel no corte) — faz-se com a cor do corte: polpa branca
  const wat=mesh(new THREE.CircleGeometry(0.66,64),new THREE.MeshPhysicalMaterial({color:0xdff4ff,roughness:0.03,transparent:true,opacity:0.55,clearcoat:1,envMapIntensity:2.5,depthWrite:false}),false);
  wat.rotation.x=-PI/2;wat.position.copy(C).add(new THREE.Vector3(0,-0.2,0));wat.renderOrder=3;o.inside.add(wat);o.wat=wat;}
for(const k in OBJ){const o=OBJ[k];if(!o.alwaysInside)o.inside.visible=false;}
// pontos do objeto (mundo) para a folga exata com a face do martelo
const PTS={};for(const k in OBJ){const o=OBJ[k];o.grp.visible=true;o.grp.updateMatrixWorld(true);const P=[];const v=new THREE.Vector3();
  const add=(m,step=1)=>{const p=m.geometry.attributes.position;for(let q=0;q<p.count;q+=step){v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);P.push(v.x,v.y,v.z);}};
  add(o.shell);o.att.traverse(m=>{if(m.isMesh)add(m,2);});PTS[k]=new Float32Array(P);o.grp.visible=false;}
// ---------- partículas (do v28) com chão do tampo ----------
class Parts{constructor(N,geo,mat,seed=5){this.N=N;this.m=new THREE.InstancedMesh(geo,mat,N);this.m.castShadow=true;this.m.visible=false;scene.add(this.m);let s=seed*7919;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
    this.L=[];for(let i=0;i<N;i++)this.L.push({a:r()*PI*2,sp:r(),up:r(),s:r(),ci:Math.floor(r()*6),td:r()*0.04,spin:2+r()*12,ph:r()});
    this._m=new THREE.Matrix4();this._q=new THREE.Quaternion();this._e=new THREE.Euler();this._p=new THREE.Vector3();this._s=new THREE.Vector3();this.pos=[];}
  colors(cols){const cc=new THREE.Color();for(let i=0;i<this.N;i++){cc.set(cols[this.L[i].ci%cols.length]);this.m.setColorAt(i,cc);}this.m.instanceColor.needsUpdate=true;}
  update(o){const n=Math.min(this.N,o.n??this.N);this.m.visible=o.t>0;this.pos=[];if(o.t<=0)return;
    for(let i=0;i<this.N;i++){const d=this.L[i];const tt=Math.max(0,o.t-d.td);if(i>=n||tt<=0){this._m.makeScale(1e-4,1e-4,1e-4);this.m.setMatrixAt(i,this._m);continue;}
      const sp=o.speed[0]+(o.speed[1]-o.speed[0])*d.sp,vu=o.up[0]+(o.up[1]-o.up[0])*d.up,s=o.size[0]+(o.size[1]-o.size[0])*d.s*d.s;
      let x=o.origin[0]+(o.spread?Math.cos(d.a)*o.spread:0),y=o.origin[1],z=o.origin[2]+(o.spread?Math.sin(d.a)*o.spread*0.6:0),vx=Math.cos(d.a)*sp+(o.bias?o.bias[0]:0),vy=vu,vz=Math.sin(d.a)*sp*(o.zk??1)+(o.bias?o.bias[1]:0);const dt=1/120;let landed=false;
      for(let k=0;k<tt;k+=dt){vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fl=floorY(x,z,s*(o.flat?0.2:0.5));if(y<fl&&vy<0){y=fl;vy=-vy*(o.bounce??0.2);vx*=0.5;vz*=0.5;landed=true;}}
      const sc=o.shrink?Math.max(0,1-tt*o.shrink):1;
      this._e.set(landed&&o.flat?0:d.spin*tt,d.spin*tt*0.7,landed&&o.flat?0:d.ph*6);this._q.setFromEuler(this._e);const fx=o.flat?[1,0.25,0.8]:[1,1,1];this._s.set(s*fx[0]*sc,s*fx[1]*sc,s*fx[2]*sc);this._m.compose(this._p.set(x,y,z),this._q,this._s);this.m.setMatrixAt(i,this._m);this.pos.push([x,y,z,d.ph]);}
    this.m.instanceMatrix.needsUpdate=true;}}
const glassP=new Parts(70,new THREE.CircleGeometry(1,3),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.02,transparent:true,opacity:0.7,clearcoat:1,envMapIntensity:3,side:THREE.DoubleSide,depthWrite:false}),3);
const crumbs=new Parts(60,new THREE.TetrahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.8}),9);
const drops=new Parts(110,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.02,transparent:true,opacity:0.55,clearcoat:1,envMapIntensity:4,emissive:0x405060}),13);
const flesh=new Parts(26,new THREE.BoxGeometry(1,0.5,0.7),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.5,sheen:0.3}),17);
const chips=new Parts(36,new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.2,clearcoat:1}),21);
glassP.colors(['#ffffff','#f4fff8','#fffbe8']);drops.colors(['#e6f6ff','#cfeeff','#ffffff']);flesh.colors(['#fdfbf4','#f6f1e4','#ffffff']);chips.colors(['#f7a0ba','#ffc6d6','#f2e2da']);
// poça de água (coco)
const splT=tex(canvas(512,512,(g)=>{let s=77;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};g.fillStyle='rgba(200,230,255,0.9)';
  for(let i=0;i<36;i++){const a=r()*PI*2,d=r()*150,rr=22+r()*60*(1-d/200);g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,rr,0,2*PI);g.fill();}
  for(let i=0;i<50;i++){const a=r()*PI*2,d=170+r()*70;g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,3+r()*8,0,2*PI);g.fill();}}));
const spl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshPhysicalMaterial({map:splT,transparent:true,roughness:0.03,clearcoat:1,envMapIntensity:2,opacity:0.45,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));
spl.rotation.x=-PI/2;spl.position.y=DY+0.004;spl.renderOrder=1;spl.visible=false;scene.add(spl);
// ---------- martelo (sozinho: cabo de madeira escura, anel de latão, cabeça de aço) ----------
const steel=new THREE.MeshPhysicalMaterial({color:0xc6ccd4,metalness:1,roughness:0.17,envMapIntensity:2.4,clearcoat:0.3});
const hammer=new THREE.Group();scene.add(hammer);
const HL=2.7,HR=0.2,HHL=0.98;let headVerts=[];
{const hm=new THREE.MeshPhysicalMaterial({map:woodTex('#7a4422','#3a1a08','#b07040',1),roughness:0.38,clearcoat:0.7,clearcoatRoughness:0.2});
  const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new THREE.Vector2(0.06+0.02*Math.sin(t*PI)+0.016*(1-t),t*HL));}
  hammer.add(mesh(new THREE.LatheGeometry(pts,28),hm));
  const ring=mesh(new THREE.CylinderGeometry(0.085,0.085,0.1,28),brass);ring.position.y=HL-0.3;hammer.add(ring);
  const endc=mesh(new THREE.CylinderGeometry(0.085,0.08,0.05,28),brass);endc.position.y=0.02;hammer.add(endc);
  const head=new THREE.Group();head.position.y=HL;hammer.add(head);
  const body=mesh(new THREE.CylinderGeometry(HR*0.86,HR*0.86,HHL*0.56,8),steel);body.rotation.z=PI/2;body.rotation.x=PI/8;body.position.x=0.03;head.add(body);
  const neck=mesh(new THREE.CylinderGeometry(HR*0.82,HR,0.14,48),steel);neck.rotation.z=-PI/2;neck.position.x=-HHL/2+0.15;head.add(neck);
  const face=mesh(new THREE.CylinderGeometry(HR,HR,0.08,56,1),steel);face.rotation.z=PI/2;face.position.x=-HHL/2+0.04;head.add(face);
  const bev=mesh(new THREE.TorusGeometry(HR-0.012,0.012,8,56),steel);bev.rotation.y=PI/2;bev.position.x=-HHL/2+0.004;head.add(bev);
  const neck2=mesh(new THREE.CylinderGeometry(HR*0.7,HR*0.86,0.12,8),steel);neck2.rotation.z=PI/2;neck2.rotation.x=PI/8;neck2.position.x=HHL/2-0.2;head.add(neck2);
  const peen=mesh(new THREE.SphereGeometry(HR*0.78,32,20),steel);peen.position.x=HHL/2-0.12;peen.scale.set(0.85,1,1);head.add(peen);
  hammer.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(hammer.matrixWorld).invert();
  for(const o of [face,bev]){o.updateMatrixWorld(true);const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);const p=o.geometry.attributes.position;
    for(let q=0;q<p.count;q++)headVerts.push(new THREE.Vector3().fromBufferAttribute(p,q).applyMatrix4(m));}}
// ---------- palavra secreta (decal por raycast, só no 0ms) ----------
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.35,metalness:0,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=9;const ray=new THREE.Raycaster();
// ---------- nível ----------
let cur=-1,O=null,THC=0,SGN=1;const SW=0.5;const hamBase=new THREE.Matrix4();const PIV=new THREE.Vector3(),N=new THREE.Vector3(),IMP=new THREE.Vector3();
const shardG=new THREE.Group();scene.add(shardG);let shards=[];
function hamPose(th){const m=hamBase.clone().multiply(new THREE.Matrix4().makeRotationZ(th));m.setPosition(PIV);return m;}
const _v=new THREE.Vector3(),_m4=new THREE.Matrix4();
function minGap(th){_m4.copy(hamPose(th)).invert();const P=PTS[O.kind];const fx=-HHL/2;let g=1e9;
  for(let q=0;q<P.length;q+=3){_v.set(P[q],P[q+1],P[q+2]).applyMatrix4(_m4);if(_v.x>HHL/2)continue;if(Math.hypot(_v.y-HL,_v.z)>HR)continue;g=Math.min(g,fx-_v.x);}return g;}
function scr(p){_v.copy(p).project(cam);return [(_v.x+1)/2*W,(1-_v.y)/2*H];}
function floorY(x,z,h){if(O&&!O.glass){const r=Math.hypot(x-O.C.x,z-O.C.z);if(r<0.62)return O.C.y-0.42+h;}return DY+h;}
function sim(p0,v0,t,h,bounce=0.25){let x=p0.x,y=p0.y,z=p0.z,vx=v0.x,vy=v0.y,vz=v0.z;const dt=1/120;let st=0;
  for(let k=0;k<t;k+=dt){vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fy=floorY(x,z,h);if(y<fy){y=fy;vy=Math.abs(vy)*bounce;vx*=0.5;vz*=0.5;st+=dt;}}
  return [x,y,z,st];}
function crackCanvas(){const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;const g=cv.getContext('2d');
  const d=IMP.clone().sub(O.C).normalize();const [th,ph]=angOf(d);const X0=ph/(2*PI)*2048,Y0=th/PI*1024;const sx=1/Math.max(0.25,Math.sin(th));let s=cur*31+7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  const dark=O.glass?'rgba(255,255,255,0.95)':'rgba(12,4,0,0.95)',light=O.glass?'rgba(200,240,255,0.6)':'rgba(255,240,220,0.55)';g.lineCap='round';g.lineJoin='round';
  const walk=(x,y,a,len,w,dep)=>{const ps=[[x,y]];let L=0;while(L<len){const st=10+r()*18;a+=(r()-.5)*0.8;x+=Math.cos(a)*st*sx;y+=Math.sin(a)*st;L+=st;ps.push([x,y]);
      if(dep<2&&r()<0.1)walk(x,y,a+(r()<.5?1:-1)*(0.5+r()*0.7),(len-L)*0.55,w*0.7,dep+1);}
    for(const [col,ww,dx] of [[dark,w,0],[light,w*0.35,-w*0.6]]){g.strokeStyle=col;g.lineWidth=ww;g.beginPath();ps.forEach(([px,py],q)=>q?g.lineTo(px+dx,py+dx):g.moveTo(px+dx,py+dx));g.stroke();}};
  for(let k=0;k<12;k++)walk(X0,Y0,k/12*2*PI+r()*0.3,300*(0.5+r()*0.7),6,0);
  g.save();g.translate(X0,Y0);g.scale(sx,1);const rg=g.createRadialGradient(0,0,0,0,0,46);rg.addColorStop(0,O.glass?'rgba(255,255,255,0.6)':'rgba(10,3,0,0.7)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.beginPath();g.arc(0,0,46,0,2*PI);g.fill();g.restore();
  return tex(cv);}
function buildShards(){for(const s of shards)s.mesh.geometry.dispose();shardG.clear();shards=[];K.setSeed(4321+cur);
  const d=IMP.clone().sub(O.C).normalize();const [th,ph]=angOf(d);const iu=ph/(2*PI),iv=th/PI;const imp=IMP.clone().sub(O.C);
  for(const f of fragGrid(O,iu,iv)){const {g,ctr}=fragGeo(O,f);const m=new THREE.Mesh(g,[O.outM,O.inM]);m.castShadow=!O.glass;m.receiveShadow=true;if(O.glass)m.renderOrder=5;shardG.add(m);
    const out=ctr.clone().normalize();const toImp=ctr.clone().sub(imp);const dI=toImp.length();const push=Math.max(0,1.3-dI)*0.9;
    const vel=toImp.normalize().multiplyScalar(push*(0.8+K.rnd()*0.8)).add(out.multiplyScalar(0.9+K.rnd()*1.0)).add(new THREE.Vector3((K.rnd()-.5)*.3,0.8+K.rnd()*1.0,(K.rnd()-.5)*.3+0.3));
    shards.push({mesh:m,p0:ctr.clone().add(O.C),vel,rv:new THREE.Vector3(K.rnd()-.5,K.rnd()-.5,K.rnd()-.5).multiplyScalar(2+push*1.6),gl:K.rnd()});}
  // peças agarradas (orelhas, focinho, olhos, cauda, ranhura) voam como lascas
  for(const m of O.flyers){m.updateMatrixWorld(true);const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();m.matrixWorld.decompose(p,q,s);
    const out=p.clone().sub(O.C).normalize();m.userData.fly={p0:p,q0:q,vel:out.multiplyScalar(1.2+K.rnd()).add(new THREE.Vector3(0,1.2+K.rnd()*1.2,0.5)),rv:new THREE.Vector3(K.rnd()-.5,K.rnd()-.5,K.rnd()-.5).multiplyScalar(8),lp:m.position.clone(),lq:m.quaternion.clone(),ls:m.scale.clone()};}}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in OBJ)OBJ[k].grp.visible=k===A.kind;O=OBJ[A.kind];O.grp.scale.setScalar(1);O.grp.position.set(0,0,0);O.grp.updateMatrixWorld(true);
  // ponto do impacto: em cima, um pouco para a direita e para a câmara
  const d0=new THREE.Vector3(0.32,1,0.26).normalize();const [t0,p0]=angOf(d0);const P=(th,ph)=>{const d=dirOf(th,ph);return d.multiplyScalar(O.R(th,ph,d)).add(O.C);};
  IMP.copy(P(t0,p0));const e=0.1;const a1=P(t0+e,p0).sub(P(t0-e,p0)),a2=P(t0,p0+e).sub(P(t0,p0-e));N.crossVectors(a1,a2).normalize();if(N.dot(d0)<0)N.negate();
  const hd=new THREE.Vector3(1,0.3,0.42).normalize();hd.addScaledVector(N,-hd.dot(N)).normalize();const yl=hd.clone().negate();const zl=new THREE.Vector3().crossVectors(N,yl).normalize();
  hamBase.makeBasis(N,yl,zl);const faceLocal=new THREE.Vector3(-HHL/2,HL,0).applyMatrix4(hamBase);PIV.copy(IMP).sub(faceLocal);
  const hy=th=>new THREE.Vector3(0,HL,0).applyMatrix4(hamPose(th)).y;SGN=hy(SW)>hy(-SW)?1:-1;
  let lo=SGN*SW,hi=SGN*-0.05;for(let it=0;it<60;it++){const mid=(lo+hi)/2;if(minGap(mid)>0)lo=mid;else hi=mid;}THC=lo;
  // decal
  if(decal.parent)decal.parent.remove(decal);const C0=O.dcen.clone();const dd=CAMP.clone().sub(C0).normalize();const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),dd).normalize();const upv=new THREE.Vector3().crossVectors(dd,right);
  const NX=48,NY=18,pw=A.dw,ph=A.dh;const meshes=[O.shell];O.att.traverse(m=>{if(m.isMesh)meshes.push(m);});
  const pos=[],uv=[],idx=[];let miss=0;
  for(let a2=0;a2<=NX;a2++)for(let b2=0;b2<=NY;b2++){const o=C0.clone().addScaledVector(right,(a2/NX-0.5)*pw).addScaledVector(upv,(b2/NY-0.5)*ph).addScaledVector(dd,4);ray.set(o,dd.clone().negate());
    const hit=ray.intersectObjects(meshes,false)[0];if(!hit)miss++;const p=hit?hit.point.clone().addScaledVector(dd,0.006):o.clone().addScaledVector(dd,-4);pos.push(p.x,p.y,p.z);uv.push(a2/NX,b2/NY);}
  for(let a2=0;a2<NX;a2++)for(let b2=0;b2<NY;b2++){const p=a2*(NY+1)+b2,q=p+1,r2=p+NY+1,s=r2+1;idx.push(p,r2,q,q,r2,s);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();decal.geometry.dispose();decal.geometry=geo;O.grp.add(decal);
  const cw=1024,ch=Math.round(1024*ph/pw);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const x=cv.getContext('2d');
  x.textAlign='center';x.textBaseline='middle';let fu=ch*0.64;x.font=`400 ${fu}px Anton`;const w0=x.measureText(A.word).width;if(w0>cw*0.86)fu*=cw*0.86/w0;x.font=`400 ${fu}px Anton`;
  x.lineJoin='round';x.lineWidth=fu*0.15;x.strokeStyle=A.ink;x.strokeText(A.word,cw/2,ch*0.6);x.fillStyle=A.inkFill;x.fillText(A.word,cw/2,ch*0.6);
  x.font=`700 ${Math.round(fu*0.2)}px Mono`;x.lineWidth=fu*0.05;x.strokeText('★ 0 ms ★',cw/2,ch*0.12);x.fillText('★ 0 ms ★',cw/2,ch*0.12);
  if(decalM.map)decalM.map.dispose();decalM.map=tex(cv);decalM.needsUpdate=true;
  if(O.crackM.map)O.crackM.map.dispose();O.crackM.map=crackCanvas();O.crackM.needsUpdate=true;
  buildShards();
  const [ix,iy]=scr(IMP);console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,THC:+THC.toFixed(5),gap0:+minGap(THC).toFixed(5),gapPrev:[0.0017,0.01,0.03].map(dt=>+minGap(THC+SGN*dt).toFixed(4)),imp:[Math.round(ix),Math.round(iy)],miss,shards:shards.length}));}
let handleOn=true,flash=0;
const _e=new THREE.Euler(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_mm=new THREE.Matrix4();
let glints=[];
function draw(st){const T=st.f/st.fps;setLevel(st.i);
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let mode='whole',th=THC+SGN*SW,kf=0;
  if(st.phase==='approach'||st.phase==='contact')th=THC+SGN*SW*(1-st.u);
  else if(st.phase==='next')th=THC+SGN*SW;
  else if(st.phase==='after'){kf=st.k;mode=kf<2?'crack':'broken';}
  else{const p=st.rw/0.7;if(p<0.5){kf=1+(25-1)*(1-p/0.5);mode=kf<2?'crack':'broken';}else th=THC+SGN*SW*K.inout((p-0.5)/0.5);}
  if(mode!=='whole'){if(kf<2)th=THC-SGN*0.006*kf;else th=THC-SGN*0.016+SGN*0.2*Math.pow(Math.min(1,(kf-2)/22),1.4);}
  if(st.phase==='contact')th=THC;
  hammer.matrixAutoUpdate=false;hammer.matrix.copy(hamPose(th));hammer.matrixWorldNeedsUpdate=true;
  const sc=st.phase==='next'?0.6+0.4*K.ease(st.w):1;O.grp.scale.setScalar(sc);O.grp.position.set(O.C.x,DY,O.C.z).multiplyScalar(1-sc);
  const broken=mode==='broken';
  O.shell.visible=!broken;O.bowl.visible=broken;O.crack.visible=mode==='crack';if(!O.alwaysInside)O.inside.visible=broken;
  decal.visible=st.phase==='contact';shardG.visible=broken;
  for(const p of [glassP,crumbs,drops,flesh,chips])p.m.visible=false;spl.visible=false;if(O.coins)O.coins.visible=broken;
  for(const m of O.flyers){const f=m.userData.fly;if(!broken||!f){if(f&&m.matrixAutoUpdate===false){m.matrixAutoUpdate=true;}continue;}}
  glints=[];
  const tb=broken?(kf-2)/30:0;
  if(broken){for(const s of shards){const [x,y,z,stt]=sim(s.p0,s.vel,tb,0.03,0.25);s.mesh.position.set(x,y,z);const k=Math.max(0,tb-stt*0.8);s.mesh.rotation.set(s.rv.x*k,s.rv.y*k,s.rv.z*k);if(O.glass&&s.gl<0.09)glints.push([x,y,z,s.gl]);}
    // peças agarradas
    for(const m of O.flyers){const f=m.userData.fly;const [x,y,z,stt]=sim(f.p0,f.vel,tb,0.05,0.3);const k=Math.max(0,tb-stt*0.8);_e.set(f.rv.x*k,f.rv.y*k,f.rv.z*k);_q.setFromEuler(_e).multiply(f.q0);
      m.matrixAutoUpdate=false;const inv=new THREE.Matrix4().copy(m.parent.matrixWorld).invert();_mm.compose(_p.set(x,y,z),_q,f.ls);m.matrix.copy(inv.multiply(_mm));m.matrixWorldNeedsUpdate=true;}
    const ix=IMP.x,iz=IMP.z,C=O.C;
    if(O.kind==='pig'){for(let q=0;q<O.CL.length;q++){const m=O.CL[q];const t=Math.max(0,tb-m.td);const p0=_p.copy(m.p0).add(C);const [x,y,z,stt]=sim(p0,m.v,t,0.014,0.35);
        let rx=m.r.x+m.rv*t,rz=m.r.z+m.rv*0.6*t;if(stt>0.06){const k=Math.min(1,(stt-0.06)/0.12);rx=rx*(1-k);rz=rz*(1-k);}
        _e.set(rx,m.yaw,rz);_q.setFromEuler(_e);_mm.compose(new THREE.Vector3(x,y,z),_q,_s.set(1,1,1));O.coins.setMatrixAt(q,_mm);if(q%9===0&&m.fly)glints.push([x,y+0.02,z,q*0.37]);}
      O.coins.instanceMatrix.needsUpdate=true;
      chips.update({origin:[ix,IMP.y,iz],t:tb,speed:[0.8,2.8],up:[1.0,2.8],size:[0.025,0.06],n:36,bias:[0.4,0.4],bounce:0.2,spread:0.2});}
    if(O.kind==='nut'){crumbs.update({origin:[ix,IMP.y-0.05,iz],t:tb,speed:[0.8,3.2],up:[1.0,3.2],size:[0.02,0.06],n:60,bias:[0.2,0.4],bounce:0.25,spread:0.25});
      const pop=Math.min(1,tb*6);O.ker.position.y=C.y-0.04+0.06*Math.sin(pop*PI);}
    if(O.kind==='bulb'){glassP.update({origin:[ix,IMP.y-0.05,iz],t:tb,speed:[0.8,3.4],up:[0.8,3.4],size:[0.02,0.06],n:70,bias:[0.3,0.5],bounce:0.3,spread:0.3,flat:true});
      glassP.pos.forEach((p,q)=>{if(q%12===0)glints.push(p);});}
    if(O.kind==='coco'){drops.update({origin:[ix-0.1,IMP.y-0.1,iz],t:tb,speed:[0.6,3.6],up:[1.4,4.2],size:[0.012,0.035],n:110,bias:[0.1,0.5],bounce:0.05,spread:0.35});
      flesh.update({origin:[ix,IMP.y-0.05,iz],t:tb,speed:[0.8,2.4],up:[1.2,3.0],size:[0.05,0.11],n:26,bias:[0.3,0.4],bounce:0.2,spread:0.25});
      spl.visible=true;const s2=1.4+2.6*Math.min(1,tb*1.8);spl.scale.set(s2*1.25,s2,1);spl.position.set(C.x+0.25,DY+0.004,C.z+0.35);O.wat.position.y=C.y-0.2-0.12*Math.min(1,tb*2);}}
  const shk=mode!=='whole'&&kf<9?(9-kf)/9*0.035:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=0.6+T*0.15;
  R.render(scene,cam);paint();
  if(st.phase==='after'&&kf>=2&&kf<=3){c.fillStyle=`rgba(255,236,200,${0.16*(1-(kf-2)/2)})`;c.fillRect(0,0,W,H);}}
const LY=605;
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=40,y=LY,h=70;
  c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=16;c.fillStyle='#0d1f16';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function star(x,y,r,a){c.save();c.globalAlpha=a;c.translate(x,y);const g=c.createRadialGradient(0,0,0,0,0,r*0.5);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r*0.5,0,2*PI);c.fill();
  c.fillStyle='rgba(255,250,230,0.95)';for(let k=0;k<4;k++){c.rotate(PI/2);c.beginPath();c.moveTo(0,-r*0.06);c.lineTo(r,0);c.lineTo(0,r*0.06);c.fill();}c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  // brilhos nos cacos / moedas
  for(const [x,y,z,ph] of glints){const [sx,sy]=scr(new THREE.Vector3(x,y,z));const a=0.35+0.65*Math.abs(Math.sin(cam.position.x*0+(ph*10)+performance.now()*0));star(sx,sy,16+18*((ph*7)%1),a*0.85);}
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,18,10,0.6)');g.addColorStop(0.22,'rgba(0,18,10,0.08)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,10,5,0.62)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  {const g=c.createRadialGradient(W/2,H*0.5,H*0.28,W/2,H*0.5,H*0.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.45)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #81',series:'HAMMER TEST',tension:true,h2:'BEFORE THE HAMMER HITS IT 🔨',ask:'WHAT\'S INSIDE? 🔨<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
