// Hit0Ms "aprox" #28 (CHALLENGE #80, 20/12/2026 18:00, série WHEEL TEST) — RODA: um pneu enorme de borracha (jante amarela,
// sem veículo, sem marca) vem a rolar pela rua ao meio-dia (asfalto cinzento, linha amarela dupla, passeio, fachadas quentes
// amarelo/laranja desfocadas) contra um objeto no chão. 0ms = o frame em que o piso do pneu toca exatamente no objeto (distância
// do eixo da roda ao vértice mais próximo do objeto − raio exterior = 0, por bisseção; o taco do piso fica alinhado com o ponto
// do toque). Nesse frame a palavra secreta aparece impressa no objeto (decal projetada por raycast). Depois a roda passa por
// cima: o objeto achata (escala limitada pela superfície real do pneu), rebenta e espalha-se; rewind e o nível seguinte é mais rápido.
// Níveis: garrafa de água (WAVE), pacote de batatas fritas (CRUNCH), caixa de ovos (YOLK), bola de praia (STAR, IMPOSSIBLE).
// Pergunta: WHICH SOUND IS BEST? (o som de cada um é diferente: crunch+splash, crunch, crack+squish, POP).
// Motor: renderer/decal/paint copiados do v26; ideia da roda do longo/n08-w8; cena, objetos e câmara novos.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
const attempts=[
  {word:'WAVE',name:'💧 WATER BOTTLE',lc:'#ffb000',kind:'bottle',ink:'#0a3a6a',inkFill:'#ffffff',burst:0.78,floor:0.2,dw:0.5,dh:0.24},
  {word:'CRUNCH',name:'🥔 CHIPS BAG',lc:'#ffb000',kind:'chips',ink:'#5a1200',inkFill:'#ffffff',burst:0.72,floor:0.12,dw:0.62,dh:0.3},
  {word:'YOLK',name:'🥚 EGG CARTON',lc:'#ffb000',kind:'eggs',ink:'#6a2a00',inkFill:'#ffffff',burst:0.95,floor:0.32,dw:0.38,dh:0.22},
  {word:'STAR',name:'🏖️ BEACH BALL',lc:'#ffb000',kind:'ball',ink:'#111111',inkFill:'#ffffff',burst:0.62,floor:0.05,dw:0.62,dh:0.34}];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.6;
const rnd=(()=>{let s=2820;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return cv;}
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
scene.background=new THREE.Color(0xf6c76a);
// ---------- fundo pintado: rua ao meio-dia, fachadas amarelas/laranja, toldos às riscas, montras (desfocado) ----------
const BZ=-7.5,BW=30,BH=13;
{const cw=2048,ch=Math.round(2048*BH/BW);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const g=cv.getContext('2d');
  const sk=g.createLinearGradient(0,0,0,ch*0.4);sk.addColorStop(0,'#7cc4f2');sk.addColorStop(1,'#ffe7b0');g.fillStyle=sk;g.fillRect(0,0,cw,ch);
  const cols=['#f4b43c','#e8843a','#f7cd55','#de6a34','#f1b860','#ef9a2c','#f9d77a','#d9592e'];let x=-30,bi=0;
  while(x<cw){const bw=180+rnd()*170,top=ch*(0.04+rnd()*0.22);const col=cols[bi%cols.length];bi++;
    g.fillStyle=col;g.fillRect(x,top,bw,ch-top);g.fillStyle='rgba(0,0,0,0.12)';g.fillRect(x,top,bw,10);g.fillStyle='rgba(255,255,255,0.15)';g.fillRect(x+bw-8,top,8,ch-top);
    // janelas com portadas
    const nx=Math.max(2,Math.floor(bw/80)),wx=bw/nx;for(let r=top+40;r<ch*0.66;r+=95)for(let k=0;k<nx;k++){const X=x+k*wx+wx*0.22,Y=r,ww=wx*0.56,hh=62;
      g.fillStyle='rgba(120,60,20,0.35)';g.fillRect(X-5,Y-5,ww+10,hh+10);const gw=g.createLinearGradient(X,Y,X+ww,Y+hh);gw.addColorStop(0,'#5c7d96');gw.addColorStop(0.5,'#9fc3d8');gw.addColorStop(1,'#3d556a');g.fillStyle=gw;g.fillRect(X,Y,ww,hh);
      g.fillStyle='#fff4dc';g.fillRect(X+ww/2-2,Y,4,hh);g.fillRect(X,Y+hh/2-2,ww,4);g.fillStyle='rgba(255,250,235,0.8)';g.fillRect(X-6,Y+hh+4,ww+12,7);}
    // toldo às riscas + montra
    const ay=ch*0.7,stc=[['#ff7a1a','#fff3d6'],['#ffc21a','#fff7e0'],['#e0442a','#ffe9c8']][bi%3];const sw=22;for(let s=0;s*sw<bw;s++){g.fillStyle=stc[s%2];g.beginPath();g.moveTo(x+s*sw,ay);g.lineTo(x+s*sw+sw,ay);g.lineTo(x+s*sw+sw+6,ay+70);g.lineTo(x+s*sw+6,ay+70);g.fill();}
    for(let s=0;s*sw<bw;s++){g.fillStyle=stc[s%2];g.beginPath();g.arc(x+s*sw+sw/2+6,ay+70,sw/2,0,PI);g.fill();}
    g.fillStyle='#3b2a1e';g.fillRect(x+12,ay+90,bw-24,ch-ay-90);g.fillStyle='rgba(255,220,150,0.35)';g.fillRect(x+20,ay+100,bw-40,ch-ay-150);
    x+=bw+8;}
  // brilho do sol
  const rg=g.createRadialGradient(cw*0.15,0,0,cw*0.15,0,cw*0.6);rg.addColorStop(0,'rgba(255,250,220,0.55)');rg.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=rg;g.fillRect(0,0,cw,ch);
  const cv2=document.createElement('canvas');cv2.width=cw;cv2.height=ch;const g2=cv2.getContext('2d');g2.filter='blur(4px)';g2.drawImage(cv,0,0);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(cv2),fog:false}));back.position.set(0,BH/2-0.3,BZ);scene.add(back);}
// asfalto
const asph=tex(canvas(1024,1024,(g)=>{g.fillStyle='#6c6a68';g.fillRect(0,0,1024,1024);for(let i=0;i<60000;i++){const v=70+rnd()*80|0;g.fillStyle=`rgb(${v},${v-2},${v-5})`;const s=1+rnd()*2.2;g.fillRect(rnd()*1024,rnd()*1024,s,s);}
  g.globalAlpha=0.12;for(let i=0;i<14;i++){g.fillStyle=rnd()<0.5?'#3a3836':'#8a8784';g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,40+rnd()*140,20+rnd()*70,rnd()*3,0,2*PI);g.fill();}g.globalAlpha=1;
  g.strokeStyle='rgba(30,28,26,0.5)';g.lineWidth=2;for(let i=0;i<5;i++){let x=rnd()*1024,y=rnd()*1024;g.beginPath();g.moveTo(x,y);for(let k=0;k<12;k++){x+=(rnd()-0.5)*50;y+=(rnd()-0.3)*40;g.lineTo(x,y);}g.stroke();}}));
asph.wrapS=asph.wrapT=THREE.RepeatWrapping;asph.repeat.set(7,7);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({map:asph,bumpMap:asph,bumpScale:1.2,roughness:0.92,envMapIntensity:0.5}));ground.rotation.x=-PI/2;ground.position.z=-3;ground.receiveShadow=true;scene.add(ground);
const lineM=new THREE.MeshStandardMaterial({color:0xffc21a,roughness:0.7,polygonOffset:true,polygonOffsetFactor:-1});
for(const z of [-1.55,-1.75]){const l=mesh(new THREE.PlaneGeometry(40,0.12),lineM,false);l.rotation.x=-PI/2;l.position.set(0,0.002,z);scene.add(l);}
{const wm=new THREE.MeshStandardMaterial({color:0xf2efe6,roughness:0.7,polygonOffset:true,polygonOffsetFactor:-1});for(let x=-14;x<14;x+=2.4){const l=mesh(new THREE.PlaneGeometry(1.3,0.12),wm,false);l.rotation.x=-PI/2;l.position.set(x,0.002,2.6);scene.add(l);}}
// passeio e lancil
{const kerbM=new THREE.MeshStandardMaterial({color:0xb8b2a6,roughness:0.8});const k=mesh(new THREE.BoxGeometry(40,0.2,0.3),kerbM);k.position.set(0,0.1,-3.2);scene.add(k);
  const sw=tex(canvas(512,512,(g)=>{g.fillStyle='#e9d3a8';g.fillRect(0,0,512,512);g.strokeStyle='#b99d72';g.lineWidth=4;for(let i=0;i<=512;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(512,i);g.stroke();}
    for(let i=0;i<5000;i++){g.fillStyle=`rgba(${120+rnd()*80|0},${100+rnd()*60|0},70,0.15)`;g.fillRect(rnd()*512,rnd()*512,2,2);}}));sw.wrapS=sw.wrapT=THREE.RepeatWrapping;sw.repeat.set(20,2.2);
  const s=mesh(new THREE.BoxGeometry(40,0.18,4.3),new THREE.MeshStandardMaterial({map:sw,roughness:0.85}));s.position.set(0,0.09,-5.5);scene.add(s);}
// ---------- câmara e luzes (sol do meio-dia, quente) ----------
const CAMP=new THREE.Vector3(-0.25,1.5,11.0),LOOK=new THREE.Vector3(-0.8,0.7,0);const cam=new THREE.PerspectiveCamera(36,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
scene.add(new THREE.HemisphereLight(0xfff0d0,0x6a5440,1.0));
const key=new THREE.DirectionalLight(0xfff1d6,3.4);key.position.set(-4,10,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:0.5,far:30});key.shadow.radius=3;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const rim=new THREE.DirectionalLight(0xffc27a,1.4);rim.position.set(6,3,-6);scene.add(rim);
const fill=new THREE.PointLight(0xffe6c0,14,14,2);fill.position.set(2.5,2.5,5);scene.add(fill);
// ---------- a roda: pneu de borracha com tacos + jante amarela ----------
const RO=1.0,RI=0.62,WD=1.0,NL=26,TZ=0.4;   // raio exterior (tacos), raio da jante, largura, nº de tacos, meia-largura do piso plano
const wheel=new THREE.Group();scene.add(wheel);const spin=new THREE.Group();wheel.add(spin);
{const pr=[[RI,-0.43],[RI+0.06,-0.47],[RI+0.2,-0.5],[RO-0.12,-0.5],[RO-0.05,-0.485],[RO-0.016,-0.455],[RO,-TZ]];for(let i=1;i<20;i++)pr.push([RO,-TZ+2*TZ*i/20]);
  pr.push([RO,TZ],[RO-0.016,0.455],[RO-0.05,0.485],[RO-0.12,0.5],[RI+0.2,0.5],[RI+0.06,0.47],[RI,0.43]);
  const tg=new THREE.LatheGeometry(pr.map(([r,h])=>new THREE.Vector2(r,h)),312);tg.rotateX(PI/2);const p=tg.attributes.position;
  for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const rr=Math.hypot(x,y);if(rr<RO-0.001)continue;const a=Math.atan2(y,x);
    const ph=a*NL+(Math.abs(z)>0.13?(z>0?0.5:-0.5)*0:0);const groove=Math.cos(ph)<-0.15||Math.abs(Math.abs(z)-0.0)<0.035&&Math.cos(ph)<0.4;if(groove){const k=(rr-0.045)/rr;p.setXYZ(q,x*k,y*k,z);}}
  tg.computeVertexNormals();
  const rub=tex(canvas(512,64,(g)=>{g.fillStyle='#808080';g.fillRect(0,0,512,64);for(let i=0;i<3000;i++){g.fillStyle=rnd()<0.5?'#707070':'#909090';g.fillRect(rnd()*512,rnd()*64,2,2);}}),false);
  const tyre=mesh(tg,new THREE.MeshStandardMaterial({color:0x1c1b1b,roughness:0.88,bumpMap:rub,bumpScale:0.6,envMapIntensity:0.5}));spin.add(tyre);
  // anéis no flanco
  const ringM=new THREE.MeshStandardMaterial({color:0x262525,roughness:0.75});for(const z of [-0.5,0.5])for(const r of [0.74,0.86]){const t=mesh(new THREE.TorusGeometry(r,0.008,6,120),ringM,false);t.position.z=z*0.995;spin.add(t);}
  // jante amarela de aço com furos, parafusos e cubo cromado
  const yM=new THREE.MeshPhysicalMaterial({color:0xffb81a,metalness:0.35,roughness:0.38,clearcoat:0.6,clearcoatRoughness:0.25});
  const rimC=mesh(new THREE.CylinderGeometry(RI+0.005,RI+0.005,WD*0.84,64,1,true),yM);rimC.rotation.x=PI/2;spin.add(rimC);
  for(const s of [1,-1]){const disc=mesh(new THREE.CylinderGeometry(RI-0.01,RI-0.01,0.04,64),yM);disc.rotation.x=PI/2;disc.position.z=s*0.36;spin.add(disc);
    const lip=mesh(new THREE.TorusGeometry(RI-0.01,0.025,10,96),yM);lip.position.z=s*0.42;spin.add(lip);}
  const holeM=new THREE.MeshStandardMaterial({color:0x140f08,roughness:0.9});for(let k=0;k<6;k++){const a=k/6*2*PI;const h=mesh(new THREE.CircleGeometry(0.085,28),holeM,false);h.position.set(Math.cos(a)*0.4,Math.sin(a)*0.4,0.381);spin.add(h);}
  const chM=new THREE.MeshPhysicalMaterial({color:0xe8e8ea,metalness:1,roughness:0.18});
  const hub=mesh(new THREE.CylinderGeometry(0.2,0.22,0.12,40),chM);hub.rotation.x=PI/2;hub.position.z=0.41;spin.add(hub);
  const cap=mesh(new THREE.SphereGeometry(0.12,24,12,0,2*PI,0,PI/2),chM);cap.rotation.x=PI/2;cap.position.z=0.47;spin.add(cap);
  for(let k=0;k<8;k++){const a=k/8*2*PI;const b=mesh(new THREE.CylinderGeometry(0.028,0.028,0.05,6),chM);b.rotation.x=PI/2;b.position.set(Math.cos(a)*0.27,Math.sin(a)*0.27,0.4);spin.add(b);}
  // risca vermelha na jante para se ver a rotação
  const st=mesh(new THREE.RingGeometry(0.5,0.56,64),new THREE.MeshStandardMaterial({color:0xd8261a,roughness:0.5}),false);st.position.z=0.382;spin.add(st);}
// ---------- objetos (no chão, centrados em x=0, z=0) ----------
const OBJ={};const BOT={};
{// garrafa de água deitada ao longo de x (tampa azul para +x), plástico transparente, água, rótulo sem marca
  const o=new THREE.Group();const L=1.08,r=0.2;const pr=[[0.001,0],[0.11,0],[0.16,0.012],[0.19,0.04],[0.2,0.08]];
  for(let i=0;i<=24;i++){const y=0.1+i*0.012;pr.push([0.2-0.012*Math.pow(Math.sin(i/24*PI*4),2),y]);}
  pr.push([0.2,0.42],[0.2,0.74],[0.196,0.78],[0.18,0.83],[0.15,0.875],[0.11,0.91],[0.08,0.935],[0.078,0.95],[0.095,0.952],[0.095,0.962],[0.078,0.964],[0.078,0.975]);
  const g=new THREE.LatheGeometry(pr.map(([a,b])=>new THREE.Vector2(a,b)),64);g.translate(0,-L/2,0);g.rotateZ(-PI/2);
  const shell=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:0xe6f6ff,roughness:0.04,metalness:0,transparent:true,opacity:0.3,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:2.2,depthWrite:false,side:THREE.DoubleSide}));shell.castShadow=true;shell.renderOrder=3;o.add(shell);
  const wg=new THREE.LatheGeometry(pr.slice(0,-6).map(([a,b])=>new THREE.Vector2(Math.max(0.001,a-0.012),Math.min(b,0.9))),48);wg.translate(0,-L/2,0);wg.rotateZ(-PI/2);
  const water=new THREE.Mesh(wg,new THREE.MeshPhysicalMaterial({color:0x6cc4f2,roughness:0.08,transparent:true,opacity:0.5,envMapIntensity:1.5,depthWrite:false}));water.renderOrder=2;water.userData.noHit=true;o.add(water);
  const lab=tex(canvas(1024,256,(x)=>{const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#1e8fe0');gr.addColorStop(1,'#0b5fb0');x.fillStyle=gr;x.fillRect(0,0,1024,256);
    x.fillStyle='#ffffff';x.beginPath();x.moveTo(0,190);for(let i=0;i<=1024;i+=8)x.lineTo(i,175+18*Math.sin(i*0.025));x.lineTo(1024,256);x.lineTo(0,256);x.fill();
    x.fillStyle='#7fd0ff';x.beginPath();x.moveTo(0,215);for(let i=0;i<=1024;i+=8)x.lineTo(i,205+14*Math.sin(i*0.03+2));x.lineTo(1024,256);x.lineTo(0,256);x.fill();
    x.fillStyle='rgba(255,255,255,0.9)';for(const [px,py] of [[200,90],[620,70],[880,110]]){x.beginPath();x.moveTo(px,py-34);x.bezierCurveTo(px+26,py,px+22,py+30,px,py+30);x.bezierCurveTo(px-22,py+30,px-26,py,px,py-34);x.fill();}}));
  const lg=new THREE.CylinderGeometry(0.203,0.203,0.3,64,1,true);lg.rotateZ(-PI/2);const lb=new THREE.Mesh(lg,new THREE.MeshPhysicalMaterial({map:lab,roughness:0.35,clearcoat:0.5}));lb.position.x=0.58-L/2;lb.castShadow=true;o.add(lb);
  const capM=new THREE.MeshPhysicalMaterial({color:0x1d5fe6,roughness:0.3,clearcoat:0.6});const cg=new THREE.CylinderGeometry(0.088,0.088,0.11,32);cg.rotateZ(-PI/2);
  const cap=mesh(cg,capM);cap.position.x=0.975+0.055-L/2;o.add(cap);
  for(let k=0;k<24;k++){const a=k/24*2*PI;const rb=mesh(new THREE.BoxGeometry(0.1,0.008,0.008),capM,false);rb.position.set(cap.position.x,Math.cos(a)*0.089,Math.sin(a)*0.089);rb.userData.noHit=true;o.add(rb);}
  o.position.y=r;o.rotation.y=0.08;BOT.cap=cap;OBJ.bottle=o;}
{// pacote de batatas fritas em pé (genérico, sem logótipo): almofada metalizada laranja/vermelha com batatas desenhadas
  const o=new THREE.Group();const hw=0.42,hh=0.52;const g=new THREE.BoxGeometry(2*hw,2*hh,0.04,48,56,4);const P=g.attributes.position;
  for(let q=0;q<P.count;q++){let x=P.getX(q),y=P.getY(q),z=P.getZ(q);const ax=Math.abs(x)/hw,ay=Math.abs(y)/hh;let inf=Math.pow(Math.max(0,1-Math.pow(ax,4)),0.6)*Math.pow(Math.max(0,1-Math.pow(Math.min(1,ay/0.86),6)),0.6);
    if(ay>0.86)inf=0;const cr=0.006*Math.sin(x*61+y*13)*Math.sin(y*47)+0.004*Math.sin(x*23-y*71);const zz=Math.sign(z)*(0.012+0.19*inf+cr*inf);
    if(ay>0.88&&Math.abs(z)>0){y+=0;}x*=1-0.05*Math.pow(ay,3);P.setXYZ(q,x,y,zz);}
  g.computeVertexNormals();
  const front=tex(canvas(512,640,(x)=>{const gr=x.createLinearGradient(0,0,0,640);gr.addColorStop(0,'#ff6a1a');gr.addColorStop(0.5,'#f2380f');gr.addColorStop(1,'#b81c0a');x.fillStyle=gr;x.fillRect(0,0,512,640);
    x.fillStyle='#c41a0a';x.fillRect(0,0,512,60);x.fillRect(0,580,512,60);for(let i=0;i<512;i+=12){x.fillStyle='rgba(255,255,255,0.25)';x.fillRect(i,0,4,52);x.fillRect(i,588,4,52);}
    for(let i=0;i<16;i++){const a=i/16*2*PI;x.fillStyle=i%2?'rgba(255,220,60,0.55)':'rgba(255,240,120,0.35)';x.beginPath();x.moveTo(256,330);x.arc(256,330,250,a,a+2*PI/16);x.fill();}
    const rg=x.createRadialGradient(256,330,10,256,330,170);rg.addColorStop(0,'#fff3a0');rg.addColorStop(1,'#ffc21a');x.fillStyle=rg;x.beginPath();x.arc(256,330,165,0,2*PI);x.fill();
    for(let i=0;i<11;i++){const cx=150+((i*73)%220),cy=250+((i*41)%170),rr=46+(i%3)*10,ro=i*0.7;const cg=x.createRadialGradient(cx-10,cy-10,4,cx,cy,rr);cg.addColorStop(0,'#ffe9a0');cg.addColorStop(0.7,'#f5bd3a');cg.addColorStop(1,'#c98414');
      x.fillStyle=cg;x.beginPath();x.ellipse(cx,cy,rr,rr*0.72,ro,0,2*PI);x.fill();x.strokeStyle='rgba(150,80,10,0.5)';x.lineWidth=3;x.stroke();x.fillStyle='rgba(170,90,20,0.45)';for(let k=0;k<4;k++){x.beginPath();x.arc(cx+(k-1.5)*12,cy+((k*7)%9)-4,3,0,2*PI);x.fill();}}
    x.fillStyle='rgba(255,255,255,0.18)';x.fillRect(40,60,30,520);}));
  const back=tex(canvas(256,320,(x)=>{x.fillStyle='#d82a0e';x.fillRect(0,0,256,320);}));
  const mk=(m)=>new THREE.MeshPhysicalMaterial({map:m,metalness:0.35,roughness:0.28,clearcoat:0.8,clearcoatRoughness:0.15,envMapIntensity:1.3});
  const side=new THREE.MeshPhysicalMaterial({color:0xd82a0e,metalness:0.35,roughness:0.3,clearcoat:0.8});
  const bag=mesh(g,[side,side,side,side,mk(front),mk(back)]);o.add(bag);o.position.y=hh;o.rotation.y=0.22;
  // as faces de cima/baixo da caixa ficam como selagem fina
  OBJ.chips=o;}
{// caixa de ovos aberta (cartão moldado) com 6 ovos castanhos/brancos
  const o=new THREE.Group();const pulp=tex(canvas(256,256,(x)=>{x.fillStyle='#bfb3a0';x.fillRect(0,0,256,256);for(let i=0;i<6000;i++){x.fillStyle=rnd()<0.5?'rgba(150,140,125,0.5)':'rgba(220,212,198,0.5)';x.fillRect(rnd()*256,rnd()*256,2,2);}}));
  const pm2=new THREE.MeshStandardMaterial({color:0xd9cdb8,map:pulp,bumpMap:pulp,bumpScale:1.5,roughness:1});
  const TW=1.1,TD=0.76,TH=0.16;const tr=mesh(new THREE.BoxGeometry(TW,TH,TD),pm2);tr.position.y=TH/2;o.add(tr);
  const lip=mesh(new THREE.BoxGeometry(TW+0.06,0.025,TD+0.06),pm2);lip.position.y=TH;o.add(lip);
  for(const xx of [-0.17,0.17])for(const zz of [0]){const cone=mesh(new THREE.ConeGeometry(0.06,0.14,12),pm2);cone.position.set(xx,TH+0.07,zz);o.add(cone);}
  for(const xx of [-0.17,0.17])for(const zz of [-0.38,0.38]){const cone=mesh(new THREE.ConeGeometry(0.045,0.1,10),pm2);cone.position.set(xx,TH+0.05,zz*0.98);cone.userData.noHit=true;o.add(cone);}
  const pr=[];const EH=0.34,ER=0.135;for(let i=0;i<=40;i++){const t=i/40;const y=t*EH;const rr=ER*Math.sin(Math.acos(1-2*t))*(1-0.16*t);pr.push(new THREE.Vector2(Math.max(0.0005,rr),y));}
  const eg=new THREE.LatheGeometry(pr,40);const eggs=[];const ecol=[0xd9a26e,0xf3ece0,0xcf9663,0xe2b384,0xf5efe5,0xd49a66];let n=0;
  for(const zz of [-0.19,0.19])for(const xx of [-0.36,0,0.36]){const e=mesh(eg,new THREE.MeshPhysicalMaterial({color:ecol[n++],roughness:0.45,clearcoat:0.15,sheen:0.3}));e.position.set(xx,TH-0.07,zz);o.add(e);eggs.push(e);
    const cup=mesh(new THREE.CylinderGeometry(0.16,0.13,0.06,24,1,true),pm2,false);cup.position.set(xx,TH-0.0,zz);cup.userData.noHit=true;o.add(cup);}
  const kids=[...o.children];const inner=new THREE.Group();kids.forEach(k=>inner.add(k));inner.scale.setScalar(1.6);o.add(inner);o.userData.eggs=eggs;OBJ.eggs=o;}
{// bola de praia às riscas (gomos vermelho, branco, amarelo, azul, branco, laranja) com tampas brancas
  const o=new THREE.Group();const bt=tex(canvas(1024,512,(x)=>{const cols=['#ff2a2a','#ffffff','#ffd21a','#1f6fff','#ffffff','#ff8a1a'];for(let i=0;i<6;i++){x.fillStyle=cols[i];x.fillRect(i*1024/6,0,1024/6+1,512);}
    x.fillStyle='#ffffff';x.fillRect(0,0,1024,34);x.fillRect(0,478,1024,34);x.fillStyle='rgba(0,0,0,0.12)';for(let i=0;i<6;i++)x.fillRect(i*1024/6-1,34,2,444);}));
  const g=new THREE.SphereGeometry(0.5,96,64);const b=mesh(g,new THREE.MeshPhysicalMaterial({map:bt,roughness:0.22,clearcoat:1,clearcoatRoughness:0.08,envMapIntensity:1.1}));o.add(b);
  const vl=mesh(new THREE.CylinderGeometry(0.035,0.035,0.03,16),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.4}));vl.position.set(0,0.5,0);o.add(vl);
  b.rotation.y=-0.35;b.rotation.x=0.18;vl.position.set(0,0.5*Math.cos(0.18),0.5*Math.sin(0.18));vl.rotation.x=0.18;
  o.position.y=0.5;OBJ.ball=o;}
for(const k in OBJ){OBJ[k].visible=false;scene.add(OBJ[k]);}
// pontos do objeto (x,y,z mundo) para a folga exata e para o esmagamento
const PTS={};for(const k in OBJ){const o=OBJ[k];o.visible=true;o.updateMatrixWorld(true);const P=[];const v=new THREE.Vector3();
  o.traverse(m=>{if(!m.isMesh||m.userData.noHit)return;const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);if(Math.abs(v.z)<TZ)P.push(v.x,v.y,v.z);}});
  PTS[k]=new Float32Array(P);o.visible=false;}
function gapAt(x,P){let m=1e9,bi=0;for(let q=0;q<P.length;q+=3){const dx=P[q]-x,dy=P[q+1]-RO;const d=dx*dx+dy*dy;if(d<m){m=d;bi=q;}}return {g:Math.sqrt(m)-RO,bi};}
// esmagamento: escala vertical máxima para nenhum ponto ficar dentro do pneu (superfície de baixo da roda em x)
function squashAt(wx,P){let s=1;for(let q=0;q<P.length;q+=3){const vx=P[q],vy=P[q+1];if(vy<0.02)continue;const dx=vx-wx;if(Math.abs(dx)>=RO)continue;const hw=RO-Math.sqrt(RO*RO-dx*dx);const r=hw/vy;if(r<s)s=r;}return Math.max(0,s);}
// ---------- partículas ----------
class Parts{constructor(N,geo,mat,seed=5){this.N=N;this.m=new THREE.InstancedMesh(geo,mat,N);this.m.castShadow=true;this.m.visible=false;scene.add(this.m);let s=seed*7919;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
    this.L=[];for(let i=0;i<N;i++)this.L.push({a:r()*PI*2,sp:r(),up:r(),s:r(),ci:Math.floor(r()*6),td:r()*0.04,spin:2+r()*12,ph:r()});
    this._m=new THREE.Matrix4();this._q=new THREE.Quaternion();this._e=new THREE.Euler();this._p=new THREE.Vector3();this._s=new THREE.Vector3();}
  colors(cols){const cc=new THREE.Color();for(let i=0;i<this.N;i++){cc.set(cols[this.L[i].ci%cols.length]);this.m.setColorAt(i,cc);}this.m.instanceColor.needsUpdate=true;}
  update(o){const n=Math.min(this.N,o.n??this.N);this.m.visible=o.t>0;if(o.t<=0)return;
    for(let i=0;i<this.N;i++){const d=this.L[i];const tt=Math.max(0,o.t-d.td);if(i>=n||tt<=0){this._m.makeScale(1e-4,1e-4,1e-4);this.m.setMatrixAt(i,this._m);continue;}
      const sp=o.speed[0]+(o.speed[1]-o.speed[0])*d.sp,vu=o.up[0]+(o.up[1]-o.up[0])*d.up,s=o.size[0]+(o.size[1]-o.size[0])*d.s*d.s;
      let x=o.origin[0]+(o.spread?Math.cos(d.a)*o.spread:0),y=o.origin[1],z=o.origin[2]+(o.spread?Math.sin(d.a)*o.spread*0.6:0),vx=Math.cos(d.a)*sp+(o.bias?o.bias[0]:0),vy=vu,vz=Math.sin(d.a)*sp*(o.zk??1)+(o.bias?o.bias[1]:0);const dt=1/120;let landed=false;
      for(let k=0;k<tt;k+=dt){vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fl=s*(o.flat?0.2:0.5);if(y<fl&&vy<0){y=fl;vy=-vy*(o.bounce??0.2);vx*=0.5;vz*=0.5;landed=true;}}
      const sc=o.shrink?Math.max(0,1-tt*o.shrink):1;
      this._e.set(landed&&o.flat?0:d.spin*tt,d.spin*tt*0.7,landed&&o.flat?0:d.ph*6);this._q.setFromEuler(this._e);const fx=o.flat?[1,0.25,0.8]:[1,1,1];this._s.set(s*fx[0]*sc,s*fx[1]*sc,s*fx[2]*sc);this._m.compose(this._p.set(x,y,z),this._q,this._s);this.m.setMatrixAt(i,this._m);}
    this.m.instanceMatrix.needsUpdate=true;}}
const drops=new Parts(90,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.05,transparent:true,opacity:0.75,clearcoat:1,envMapIntensity:2}),3);
const chipsP=new Parts(46,new THREE.SphereGeometry(1,14,6,0,2*PI,0,0.75),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.55,side:THREE.DoubleSide}),7);
const crumbs=new Parts(60,new THREE.TetrahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.7}),9);
const shells=new Parts(48,new THREE.SphereGeometry(1,8,5,0,1.6,0,1.1),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.5,side:THREE.DoubleSide}),11);
const yolkP=new Parts(36,new THREE.IcosahedronGeometry(1,2),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.1,clearcoat:1}),13);
const shreds=new Parts(40,new THREE.CircleGeometry(1,3),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.3,clearcoat:0.8,side:THREE.DoubleSide}),17);
drops.colors(['#bfe6ff','#8fd2ff','#e8f7ff']);chipsP.colors(['#f5c040','#ffd76a','#e8a52a','#f7cc55']);crumbs.colors(['#f2b83a','#ffd76a','#d89428']);
shells.colors(['#d9a26e','#f3ece0','#cf9663','#e2b384','#f5efe5','#d49a66']);yolkP.colors(['#ffb000','#ff9a00','#fff4e0']);shreds.colors(['#ff2a2a','#ffffff','#ffd21a','#1f6fff','#ffffff','#ff8a1a']);
// tampa que salta da garrafa
const flyCap=BOT.cap.clone();flyCap.visible=false;scene.add(flyCap);
// manchas no chão
function blob(col,seed,{n=30,spread=140,drops=true,whites=false}={}){let s=seed;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};return tex(canvas(512,512,(g)=>{
  if(whites){g.fillStyle='rgba(255,250,235,0.75)';for(let i=0;i<14;i++){const a=r()*PI*2,d=r()*150;g.beginPath();g.ellipse(256+Math.cos(a)*d,256+Math.sin(a)*d*0.8,50+r()*50,35+r()*40,r()*3,0,2*PI);g.fill();}}
  g.fillStyle=col;for(let i=0;i<n;i++){const a=r()*PI*2,d=r()*spread,rr=18+r()*60*(1-d/(spread+50));g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,rr,0,2*PI);g.fill();}
  if(drops)for(let i=0;i<40;i++){const a=r()*PI*2,d=spread+20+r()*80;g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,3+r()*9,0,2*PI);g.fill();}}));}
const SPL={bottle:blob('rgba(40,38,40,0.55)',3,{n:40,spread:170}),chips:blob('rgba(240,180,50,0.9)',5,{n:0,spread:170}),eggs:blob('rgba(255,170,0,0.95)',7,{n:9,spread:110,whites:true})};
{// migalhas: pontinhos dourados
  const g=SPL.chips.image.getContext('2d');let s=99;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};for(let i=0;i<260;i++){const a=r()*PI*2,d=r()*220;g.fillStyle=['#f5c040','#ffd76a','#d89428'][i%3];g.beginPath();g.ellipse(256+Math.cos(a)*d,256+Math.sin(a)*d,3+r()*9,2+r()*6,r()*3,0,2*PI);g.fill();}SPL.chips.needsUpdate=true;}
const splM=new THREE.MeshPhysicalMaterial({transparent:true,roughness:0.15,clearcoat:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
const spl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),splM);spl.rotation.x=-PI/2;spl.position.y=0.004;spl.receiveShadow=true;spl.renderOrder=1;spl.visible=false;scene.add(spl);
// palavra secreta (decal projetada no objeto por raycast, só no 0ms)
const decalM=new THREE.MeshStandardMaterial({transparent:true,roughness:0.35,metalness:0,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decal=new THREE.Mesh(new THREE.BufferGeometry(),decalM);decal.renderOrder=6;
const DCEN={bottle:new THREE.Vector3(-0.04,0.2,0.2),chips:new THREE.Vector3(0.02,0.52,0.2),eggs:new THREE.Vector3(-0.58,0.46,0.5),ball:new THREE.Vector3(0.0,0.5,0.5)};
// ---------- níveis ----------
let cur=-1,XC=-1.4,ROTC=0,CPT=new THREE.Vector3();const X0=-3.6;const ray=new THREE.Raycaster();
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in OBJ)OBJ[k].visible=k===A.kind;const O=OBJ[A.kind];O.scale.setScalar(1);O.updateMatrixWorld(true);const P=PTS[A.kind];
  let a=X0,b=0.0;for(let it=0;it<60;it++){const m=(a+b)/2;if(gapAt(m,P).g>0)a=m;else b=m;}XC=a;const {g,bi}=gapAt(XC,P);CPT.set(P[bi],P[bi+1],P[bi+2]);
  ROTC=Math.atan2(CPT.y-RO,CPT.x-XC);{const a0=window.__TL.attempts[i];VA=Math.max(1.8,(XC-X0)/((a0.contact-a0.start)/30));}   // taco do piso centrado no ponto do toque
  // decal
  if(decal.parent)decal.parent.remove(decal);const C0=DCEN[A.kind].clone();const d=CAMP.clone().sub(C0).normalize();const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),d).normalize();const upv=new THREE.Vector3().crossVectors(d,right);
  const NX=48,NY=18,pw=A.dw,ph=A.dh;const meshes=[];O.traverse(m=>{if(m.isMesh&&m.visible&&!(A.kind==='bottle'&&m.material.opacity<0.6&&m.material.transparent&&!m.material.map&&m.renderOrder===2))meshes.push(m);});
  const pos=[],uv=[],idx=[];const inv=new THREE.Matrix4().copy(O.matrixWorld).invert();let miss=0;
  for(let a2=0;a2<=NX;a2++)for(let b2=0;b2<=NY;b2++){const o=C0.clone().addScaledVector(right,(a2/NX-0.5)*pw).addScaledVector(upv,(b2/NY-0.5)*ph).addScaledVector(d,4);ray.set(o,d.clone().negate());
    const hits=ray.intersectObjects(meshes,false);const hit=hits[0];if(!hit)miss++;const p=hit?hit.point.clone().addScaledVector(d,0.004):o.clone().addScaledVector(d,-4);p.applyMatrix4(inv);pos.push(p.x,p.y,p.z);uv.push(a2/NX,b2/NY);}
  for(let a2=0;a2<NX;a2++)for(let b2=0;b2<NY;b2++){const p=a2*(NY+1)+b2,q=p+1,r2=p+NY+1,s=r2+1;idx.push(p,r2,q,q,r2,s);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();decal.geometry.dispose();decal.geometry=geo;O.add(decal);
  const cw=1024,ch=Math.round(1024*ph/pw);const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const x=cv.getContext('2d');
  x.textAlign='center';x.textBaseline='middle';let fu=ch*0.62;x.font=`400 ${fu}px Anton`;const w0=x.measureText(A.word).width;if(w0>cw*0.86)fu*=cw*0.86/w0;x.font=`400 ${fu}px Anton`;
  x.lineJoin='round';x.lineWidth=fu*0.14;x.strokeStyle=A.ink;x.strokeText(A.word,cw/2,ch*0.6);x.fillStyle=A.inkFill;x.fillText(A.word,cw/2,ch*0.6);
  x.font=`700 ${Math.round(fu*0.2)}px Mono`;x.lineWidth=fu*0.05;x.strokeText('★ 0 ms ★',cw/2,ch*0.13);x.fillText('★ 0 ms ★',cw/2,ch*0.13);
  if(decalM.map)decalM.map.dispose();decalM.map=tex(cv);decalM.needsUpdate=true;
  if(SPL[A.kind]){splM.map=SPL[A.kind];splM.needsUpdate=true;}
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,xc:+XC.toFixed(5),gap:+g.toFixed(6),cpt:[+CPT.x.toFixed(3),+CPT.y.toFixed(3),+CPT.z.toFixed(3)],miss,kb:burstFrame()}));}
// velocidade da roda: aproximação com a duração do nível; depois do toque continua (mín. 3.4 u/s) por cima do objeto
let VA=3;function wx(kf){return XC+VA*kf/30;}
function burstFrame(){const P=PTS[A.kind];for(let q=1;q<40;q++)if(squashAt(wx(q),P)<A.burst)return q;return 40;}
function setWheel(x){wheel.position.set(x,RO,0);spin.rotation.z=-(x-XC)/RO+ROTC;wheel.updateMatrixWorld(true);}
let handleOn=true;
function draw(st){const T=st.f/st.fps;
  setLevel(st.i);
  let u=0,kf=0;
  if(st.phase==='approach'||st.phase==='contact')u=st.u;
  else if(st.phase==='next')u=0;
  else if(st.phase==='after'){u=1;kf=st.k;}
  else{const p=st.rw/0.7;if(p<0.5){u=1;kf=1+24*(1-p/0.5);}else u=1-K.inout((p-0.5)/0.5);}
  const O=OBJ[A.kind];const P=PTS[A.kind];O.visible=true;O.scale.setScalar(1);if(A.kind==='ball')O.position.x=0;if(O.userData.eggs)O.userData.eggs.forEach(e=>e.visible=true);
  BOT.cap.visible=true;flyCap.visible=false;spl.visible=false;
  for(const p of [drops,chipsP,crumbs,shells,yolkP,shreds])p.m.visible=false;
  let x;
  if(kf<=0){x=X0+(XC-X0)*u;if(st.phase==='contact')x=XC;
    if(st.phase==='next'){x=X0;O.scale.setScalar(Math.max(0.001,K.ease(Math.min(1,st.w*1.3))));}}
  else{x=wx(kf);const kb=burstFrame();
    let sm=1;for(let q=1;q<=Math.ceil(kf);q++)sm=Math.min(sm,squashAt(wx(Math.min(q,kf)),P));
    const burst=kf>=kb;const tb=burst?(kf-kb)/30:0;const s=burst?Math.max(A.floor,sm):Math.max(sm,A.burst);
    const ex=1+(1-s)*(A.kind==='ball'?0.55:0.3);
    const bx=Math.min(0.35,Math.max(-0.4,wx(kb)+0.0));   // ponto onde rebenta (debaixo do pneu)
    if(A.kind==='bottle'){O.scale.set(ex,s,ex*1.15);
      if(burst){BOT.cap.visible=false;flyCap.visible=true;const t=tb;let cx=0.6+2.6*t,cy=0.2+2.4*t-4.9*t*t;if(cy<0.09){cy=0.09;}flyCap.position.set(cx,cy,0.25+0.8*t);flyCap.rotation.set(t*14,t*5,t*9);
        drops.update({origin:[bx,0.12,0],t:tb,speed:[0.8,4.2],up:[0.6,3.6],size:[0.02,0.06],n:90,bias:[0.8,0],zk:1.3,bounce:0.05,spread:0.15});
        spl.visible=true;const sc=1.6+2.2*Math.min(1,tb*2.5);spl.scale.set(sc*1.3,sc,1);spl.position.set(0.15,0.004,0.1);}}
    if(A.kind==='chips'){O.scale.set(ex,s,1+(1-s)*0.8);
      if(burst){chipsP.update({origin:[bx,0.15,0],t:tb,speed:[1.2,3.6],up:[1.2,3.4],size:[0.05,0.1],n:46,bias:[0.9,0.3],zk:1.2,bounce:0.15,spread:0.12});
        crumbs.update({origin:[bx,0.12,0],t:tb,speed:[0.8,3.0],up:[0.6,2.4],size:[0.012,0.03],n:60,bias:[0.7,0.2],bounce:0.1});
        spl.visible=true;const sc=1.2+1.5*Math.min(1,tb*3);spl.scale.set(sc*1.3,sc,1);spl.position.set(0.1,0.004,0.15);}}
    if(A.kind==='eggs'){O.scale.set(1+(1-s)*0.1,s,1+(1-s)*0.1);
      if(burst){O.userData.eggs.forEach(e=>e.visible=false);
        shells.update({origin:[bx,0.25,0],t:tb,speed:[0.8,3.2],up:[1,3.2],size:[0.04,0.09],n:48,bias:[0.7,0.2],bounce:0.2,spread:0.3});
        yolkP.update({origin:[bx,0.2,0],t:tb,speed:[0.8,3.4],up:[0.6,2.6],size:[0.025,0.06],n:36,bias:[0.9,0.2],bounce:0.05,spread:0.2});
        spl.visible=true;const sc=1.3+1.1*Math.min(1,tb*3);spl.scale.set(sc*1.35,sc,1);spl.position.set(0.05,TOPY(s),0.05);}}
    if(A.kind==='ball'){if(!burst)O.scale.set(ex,s,ex);else{O.scale.set(1.1,0.035,1.1);O.position.set(wx(kb)+0.75,0.03,0);
        shreds.update({origin:[bx,0.4,0.1],t:tb,speed:[1.5,4.5],up:[2.0,5.0],size:[0.1,0.22],n:40,bias:[1.0,1.3],bounce:0.2,spread:0.25});
        drops.m.visible=false;}}}
  if(A.kind==='ball'&&!(kf>0&&kf>=burstFrame()))O.position.y=0.5*O.scale.y;
  setWheel(x);
  decal.visible=st.phase==='contact';
  const kb0=kf>0?burstFrame():99;const shk=kf>=kb0&&kf<kb0+8?(kb0+8-kf)/8*0.05:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  scene.environmentRotation.y=0.4;
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  R.render(scene,cam);paint();
  if(st.phase==='after'&&kf>=kb0&&kf<=kb0+1){c.fillStyle=`rgba(255,250,230,${0.14*(1-(kf-kb0)/2)})`;c.fillRect(0,0,W,H);}}
function TOPY(s){return 0.16*1.6*s+0.006;}
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=W-50-w,y=605,h=70;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle=A.lc;c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(40,16,0,0.55)');g.addColorStop(0.22,'rgba(40,16,0,0.08)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,0,0.6)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
const TLp=fetch('/timeline.json').then(r=>r.json()).then(t=>{window.__TL=t;});
async function drawA(st){if(!window.__TL)await TLp;draw(st);}
return {tag:'CHALLENGE #80',series:'WHEEL TEST',tension:true,h2:'BEFORE THE WHEEL TOUCHES IT 💥',ask:'WHICH SOUND IS BEST? 🔊<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw:drawA};};
