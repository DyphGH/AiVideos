// Hit0Ms "aprox" #32 (CHALLENGE #84, 22/12/2026 18:00, Trial Reel, série DOMINO EFFECT) — DOMINÓ (mecânica nova): uma fila de
// peças em pé num tapete azul de um quarto de criança cai em cadeia (cada peça empurra a seguinte e fica encostada a ela).
// No fim da fila há uma campainha de balcão cromada. 0ms = o frame exato em que a ÚLTIMA peça toca no botão da campainha
// (contacto calculado por bisseção entre o retângulo da peça e a esfera do botão / a cúpula). Nesse frame — e só nesse — a
// palavra secreta aparece impressa na face da última peça. Depois a campainha toca (ding, cúpula a vibrar, anéis de som) e a
// última peça ressalta. Rewind: as peças voltam a pôr-se de pé; o nível seguinte cai mais depressa. A câmara acompanha a cadeia
// e acaba perto da campainha.
// Níveis: dominós pretos (CHAIN), livros coloridos (STORY), caixas de cereais genéricas (FLAKES), telemóveis genéricos (DREAMS, IMPOSSIBLE).
// Pergunta: WHERE DOES IT STOP?
// Motor: renderer/paint baseados no v30; cena, objetos, cores, câmara e física da cadeia novos.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;
// h altura, t espessura, w largura, sp distância entre peças, d distância da última peça à campainha, n número de peças
const attempts=[
  {word:'CHAIN',name:'⚫ DOMINOES',kind:'domino',rr:0.035,h:1.0,t:0.16,w:0.56,sp:0.58,d:0.78,n:7,lab:'#0d0d10',ink:'#ffffff',stroke:'#0d0d10'},
  {word:'STORY',name:'📚 BOOKS',kind:'book',rr:0.01,h:1.0,t:0.22,w:0.72,sp:0.6,d:0.8,n:6,lab:'#fff6e0',ink:'#1747b8',stroke:'#ffffff'},
  {word:'FLAKES',name:'🥣 CEREAL BOXES',kind:'cereal',rr:0,h:1.15,t:0.3,w:0.82,sp:0.72,d:0.9,n:5,lab:'#ffffff',ink:'#ffcc1f',stroke:'#c8102e'},
  {word:'DREAMS',name:'📱 PHONES',kind:'phone',rr:0.03,h:0.95,t:0.07,w:0.54,sp:0.5,d:0.72,n:6,lab:'#05070c',ink:'#ffffff',stroke:'#2f7bff'}];
let A=attempts[0];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const rnd=(()=>{let s=3284;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function canvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return cv;}
function blurCv(cv,px){const c2=document.createElement('canvas');c2.width=cv.width;c2.height=cv.height;const g=c2.getContext('2d');g.filter=`blur(${px}px)`;g.drawImage(cv,0,0);return c2;}
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- geometria do mundo: a fila vai na direção D (para o fundo e um pouco para a direita), campainha em B ----------
const BETA=0.42;const D=new THREE.Vector3(Math.sin(BETA),0,-Math.cos(BETA));const LAT=new THREE.Vector3(Math.cos(BETA),0,Math.sin(BETA));
const B=new THREE.Vector3(0.6,0,-1.0);const P=(s,out=new THREE.Vector3())=>out.copy(B).addScaledVector(D,s);
// ambiente (reflexos do cromado e dos ecrãs): quarto branco/azul com janela clara
{const pm=new THREE.PMREMGenerator(R);const et=tex(blurCv(canvas(1024,512,(g,w,h)=>{
    const sk=g.createLinearGradient(0,0,0,h*0.55);sk.addColorStop(0,'#ffffff');sk.addColorStop(1,'#dce9fb');g.fillStyle=sk;g.fillRect(0,0,w,h*0.55);
    g.fillStyle='#fffdf4';g.fillRect(w*0.12,h*0.14,w*0.16,h*0.3);g.fillStyle='#bfd6f5';g.fillRect(w*0.55,h*0.3,w*0.3,h*0.2);
    g.fillStyle='#f4f7fb';g.fillRect(0,h*0.5,w,h*0.06);g.fillStyle='#2d66c9';g.fillRect(0,h*0.56,w,h*0.44);
    g.fillStyle='#8fb6f0';for(let i=0;i<30;i++){g.beginPath();g.arc(rnd()*w,h*0.6+rnd()*h*0.38,8+rnd()*14,0,2*PI);g.fill();}}),8));
  et.mapping=THREE.EquirectangularReflectionMapping;scene.environment=pm.fromEquirectangular(et).texture;scene.environmentIntensity=0.85;}
scene.background=new THREE.Color(0xe6eefb);
// ---------- fundo pintado: parede do quarto (branco + azul claro), janela com luz da manhã, prateleiras brancas com brinquedos genéricos ----------
{const BW=26,BH=14;const cw=2048,ch=Math.round(2048*BH/BW);const cv=canvas(cw,ch,(g)=>{
    const wl=g.createLinearGradient(0,0,0,ch);wl.addColorStop(0,'#f3f7fd');wl.addColorStop(0.7,'#e2ecfa');wl.addColorStop(1,'#d6e4f8');g.fillStyle=wl;g.fillRect(0,0,cw,ch);
    // lambrim azul claro com friso branco
    const wy=ch*0.7;g.fillStyle='#b9d2f3';g.fillRect(0,wy,cw,ch-wy);g.strokeStyle='rgba(255,255,255,0.8)';g.lineWidth=6;for(let x=0;x<cw;x+=90){g.beginPath();g.moveTo(x,wy);g.lineTo(x,ch);g.stroke();}
    g.fillStyle='#ffffff';g.fillRect(0,wy-14,cw,18);
    // janela grande com luz da manhã (à esquerda)
    {const x=160,y=ch*0.12,w=520,h=ch*0.48;g.fillStyle='#ffffff';g.fillRect(x-24,y-24,w+48,h+48);
      const sg=g.createLinearGradient(0,y,0,y+h);sg.addColorStop(0,'#bfe3ff');sg.addColorStop(0.7,'#fff6dc');sg.addColorStop(1,'#fffaf0');g.fillStyle=sg;g.fillRect(x,y,w,h);
      g.fillStyle='#ffffff';g.fillRect(x+w/2-8,y,16,h);g.fillRect(x,y+h/2-8,w,16);
      const rg=g.createRadialGradient(x+w/2,y+h/2,40,x+w/2,y+h/2,700);rg.addColorStop(0,'rgba(255,250,225,0.85)');rg.addColorStop(1,'rgba(255,250,225,0)');g.fillStyle=rg;g.fillRect(0,0,cw,ch);}
    // prateleiras brancas com cubos
    const sx=860,sw=1100;for(const [yy,hh] of [[ch*0.18,ch*0.17],[ch*0.4,ch*0.17]]){g.fillStyle='#ffffff';g.fillRect(sx,yy+hh,sw,18);g.fillStyle='rgba(120,150,200,0.25)';g.fillRect(sx,yy+hh+18,sw,8);
      for(let k=0;k<=4;k++){g.fillStyle='#ffffff';g.fillRect(sx+k*(sw/4)-8,yy,16,hh+18);}}
    // brinquedos genéricos (blocos, bolas, torre de argolas, carrinho, peluche redondo sem cara, avião de papel)
    const toy=(k,x,y)=>{switch(k){
      case 0:for(const [dx,dy,c1] of [[0,0,'#ff5a4e'],[70,0,'#ffc93c'],[35,-66,'#3cbf7a']]){g.fillStyle=c1;g.fillRect(x+dx,y+dy-64,64,64);g.fillStyle='rgba(255,255,255,0.35)';g.fillRect(x+dx+8,y+dy-56,20,20);}break;
      case 1:for(const [dx,r,c1] of [[0,46,'#ff7a3d'],[100,34,'#2f8cff']]){const rg=g.createRadialGradient(x+dx-r*0.3,y-r-r*0.3,4,x+dx,y-r,r);rg.addColorStop(0,'#ffffff');rg.addColorStop(0.25,c1);rg.addColorStop(1,'#333');g.fillStyle=rg;g.beginPath();g.arc(x+dx,y-r,r,0,2*PI);g.fill();}break;
      case 2:{const cs=['#e8423b','#ff9f1c','#ffd23f','#3cbf7a','#2f8cff'];g.fillStyle='#d9b38c';g.fillRect(x+44,y-190,12,190);cs.forEach((c1,j)=>{g.fillStyle=c1;g.beginPath();g.ellipse(x+50,y-18-j*34,60-j*9,18,0,0,2*PI);g.fill();});break;}
      case 3:g.fillStyle='#e8423b';g.beginPath();g.roundRect(x,y-70,170,46,12);g.fill();g.fillStyle='#ffd23f';g.beginPath();g.roundRect(x+30,y-110,80,46,10);g.fill();g.fillStyle='#bfe3ff';g.fillRect(x+44,y-102,52,30);
        g.fillStyle='#222';for(const dx of [36,134]){g.beginPath();g.arc(x+dx,y-22,22,0,2*PI);g.fill();}break;
      case 4:g.fillStyle='#c9a27a';g.beginPath();g.arc(x+60,y-60,58,0,2*PI);g.fill();g.beginPath();g.arc(x+18,y-112,24,0,2*PI);g.arc(x+102,y-112,24,0,2*PI);g.fill();break;
      case 5:g.fillStyle='#7f5af0';for(let j=0;j<4;j++){g.fillRect(x+j*36,y-150+j*8,30,150-j*8);}break;}};
    let j=0;for(const yy of [ch*0.35,ch*0.57])for(let k=0;k<4;k++){toy((j++)%6,sx+k*(sw/4)+50,yy);}
    // caixa de brinquedos e almofadas no chão
    g.fillStyle='#ffffff';g.beginPath();g.roundRect(1900,ch*0.6,360,ch*0.3,20);g.fill();g.fillStyle='#4f8ff0';g.fillRect(1900,ch*0.64,360,26);
    g.fillStyle='#8fc1ff';g.beginPath();g.ellipse(120,ch*0.86,170,70,0,0,2*PI);g.fill();});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(BW,BH),new THREE.MeshBasicMaterial({map:tex(blurCv(cv,7)),fog:false}));
  P(3.6,back.position);back.position.addScaledVector(LAT,-1.5);back.position.y=-4.2+BH/2;back.rotation.y=-BETA;scene.add(back);}
// chão de madeira clara (desfocado) e tapete azul com padrão
{const t=tex(blurCv(canvas(512,512,(g)=>{g.fillStyle='#e9d6bb';g.fillRect(0,0,512,512);for(let i=0;i<8;i++){g.fillStyle=i%2?'#e2cdaf':'#eedcc4';g.fillRect(0,i*64,512,62);g.fillStyle='rgba(150,110,70,0.25)';g.fillRect(0,i*64+62,512,2);}}),3));
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,6);const fl=mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({map:t,roughness:0.55,envMapIntensity:0.5}),false);fl.rotation.x=-PI/2;fl.position.y=-0.005;scene.add(fl);}
{const cw=2048;const cv=canvas(cw,cw,(g,w,h)=>{g.fillStyle='#2a62c6';g.fillRect(0,0,w,h);
    // pelo do tapete
    for(let i=0;i<60000;i++){g.fillStyle=rnd()<0.5?'rgba(20,60,150,0.35)':'rgba(120,170,245,0.25)';g.fillRect(rnd()*w,rnd()*h,2,2);}
    // borda branca dupla
    g.strokeStyle='#f4f8ff';g.lineWidth=40;g.strokeRect(70,70,w-140,h-140);g.lineWidth=12;g.strokeRect(150,150,w-300,h-300);
    // padrão: estrelas brancas e círculos azul-claro em grelha
    const star=(x,y,r)=>{g.beginPath();for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,rr=k%2?r*0.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();};
    for(let y=0;y<9;y++)for(let x=0;x<9;x++){const px=250+x*195,py=250+y*195;if((x+y)%2){g.fillStyle='rgba(244,248,255,0.85)';star(px,py,34);}else{g.strokeStyle='rgba(140,190,255,0.9)';g.lineWidth=10;g.beginPath();g.arc(px,py,36,0,2*PI);g.stroke();}}
  });
  const t=tex(blurCv(cv,1.5));const rug=mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshStandardMaterial({map:t,roughness:0.95,envMapIntensity:0.3}),false);
  rug.rotation.x=-PI/2;rug.rotation.z=BETA;P(-2.2,rug.position);rug.position.y=0.0;scene.add(rug);}
scene.fog=new THREE.Fog(0xe6eefb,10,24);
// ---------- luzes: sol da manhã pela janela (esquerda/fundo), céu azul suave ----------
scene.add(new THREE.HemisphereLight(0xf4f8ff,0x6f8fd0,1.05));
const key=new THREE.DirectionalLight(0xfff1dc,2.6);key.position.set(-5,8,-2);key.target.position.set(-0.5,0,0.5);scene.add(key.target);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:0.5,far:30});key.shadow.radius=5;key.shadow.bias=-0.0004;key.shadow.normalBias=0.01;scene.add(key);
const fill=new THREE.DirectionalLight(0xdfeaff,0.9);fill.position.set(4,4,6);scene.add(fill);
// ---------- campainha de balcão: base azul-marinho, cúpula cromada, botão ----------
const YB=0.12,DR=0.36,KH=YB+DR+0.09,KR=0.065;   // topo da base, raio da cúpula, centro do botão, raio do botão (igual ao audio.py)
const bell=new THREE.Group();const dome=new THREE.Group();const knob=new THREE.Group();
{const chrome=new THREE.MeshStandardMaterial({color:0xf3f5f9,metalness:1,roughness:0.08});
  const navy=new THREE.MeshPhysicalMaterial({color:0x14234d,roughness:0.3,clearcoat:0.9,clearcoatRoughness:0.1});
  const base=mesh(new THREE.CylinderGeometry(0.43,0.46,YB,64),navy);base.position.y=YB/2;bell.add(base);
  const rim=mesh(new THREE.TorusGeometry(0.445,0.012,12,64),chrome,false);rim.rotation.x=PI/2;rim.position.y=YB;bell.add(rim);
  const dm=mesh(new THREE.SphereGeometry(DR,96,48,0,2*PI,0,PI/2),chrome);dome.add(dm);dome.position.y=YB;bell.add(dome);
  const stem=mesh(new THREE.CylinderGeometry(0.018,0.018,0.1,16),chrome);stem.position.y=KH-0.05-YB-KR*0.4;dome.add(stem);
  const kb=mesh(new THREE.SphereGeometry(KR,32,20),chrome);knob.add(kb);const kc=mesh(new THREE.CylinderGeometry(KR*0.98,KR*0.98,0.02,32),chrome);kc.position.y=-0.01;knob.add(kc);
  knob.position.y=KH;bell.add(knob);}
bell.position.copy(B);bell.rotation.y=-BETA;scene.add(bell);
// anéis de som (depois do toque)
const ringM=[];const rings=[];for(let i=0;i<3;i++){const m=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false});ringM.push(m);
  const r=new THREE.Mesh(new THREE.TorusGeometry(1,0.012,8,96),m);r.rotation.x=PI/2;r.position.copy(B);r.position.y=YB+DR*0.7;r.visible=false;scene.add(r);rings.push(r);}
// ---------- texturas das peças ----------
function pipFace(a,b){return tex(canvas(256,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#f6f6f2';g.fillRect(28,h/2-5,w-56,10);
    const L={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
    for(const [n,cy] of [[a,h*0.25],[b,h*0.75]])for(const [x,y] of (L[n]||[])){const px=w/2+x*68,py=cy+y*68;const rg=g.createRadialGradient(px-5,py-5,2,px,py,24);rg.addColorStop(0,'#ffffff');rg.addColorStop(0.8,'#e9e9e4');rg.addColorStop(1,'#b8b8b2');g.fillStyle=rg;g.beginPath();g.arc(px,py,23,0,2*PI);g.fill();}}));}
const BOOKC=['#e8423b','#ffb81c','#2fae6a','#7a4fe0','#ff7a2f','#19a7c4'];
function bookCover(col,j){return tex(canvas(360,512,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);const sh=g.createLinearGradient(0,0,w,0);sh.addColorStop(0,'rgba(0,0,0,0.25)');sh.addColorStop(0.08,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(255,255,255,0.08)');g.fillStyle=sh;g.fillRect(0,0,w,h);
    g.strokeStyle='rgba(255,255,255,0.8)';g.lineWidth=6;g.strokeRect(34,34,w-68,h-68);g.fillStyle='rgba(255,255,255,0.85)';
    if(j%3===0){g.beginPath();g.arc(w/2,h*0.42,70,0,2*PI);g.fill();}else if(j%3===1){g.beginPath();for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,r=k%2?34:80;g.lineTo(w/2+Math.cos(a)*r,h*0.42+Math.sin(a)*r);}g.fill();}
    else{g.beginPath();g.moveTo(w/2,h*0.25);g.lineTo(w/2+80,h*0.55);g.lineTo(w/2-80,h*0.55);g.closePath();g.fill();}
    g.fillRect(70,h*0.72,w-140,10);g.fillRect(100,h*0.77,w-200,8);}));}
const CERC=[['#ff4f3a','#ffd23f'],['#2fae6a','#fff2b0'],['#7a4fe0','#ff9fd0'],['#ff9f1c','#ffffff'],['#1f8fe0','#ffe066']];
function cerealArt([c1,c2],j){return tex(canvas(420,600,(g,w,h)=>{const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,c1);bg.addColorStop(1,new THREE.Color(c1).multiplyScalar(0.8).getStyle());g.fillStyle=bg;g.fillRect(0,0,w,h);
    // raios de sol
    g.save();g.translate(w/2,h*0.62);g.fillStyle='rgba(255,255,255,0.18)';for(let k=0;k<16;k++){g.rotate(PI/8);g.beginPath();g.moveTo(0,0);g.lineTo(-30,-400);g.lineTo(30,-400);g.fill();}g.restore();
    // faixa ondulada e "logotipo" abstrato (só formas, sem letras)
    g.fillStyle=c2;g.beginPath();g.moveTo(0,h*0.08);for(let x=0;x<=w;x+=10)g.lineTo(x,h*0.2+Math.sin(x/40+j)*12);g.lineTo(w,h*0.08);g.closePath();g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.roundRect(60,h*0.25,w-120,46,23);g.fill();g.fillStyle=c1;for(let k=0;k<5;k++){g.beginPath();g.arc(100+k*55,h*0.25+23,12,0,2*PI);g.fill();}
    // taça com flocos
    g.fillStyle='rgba(0,0,0,0.18)';g.beginPath();g.ellipse(w/2,h*0.9,150,20,0,0,2*PI);g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.moveTo(w/2-150,h*0.66);g.quadraticCurveTo(w/2,h*1.0,w/2+150,h*0.66);g.closePath();g.fill();
    g.fillStyle='#e8eef8';g.beginPath();g.ellipse(w/2,h*0.66,150,30,0,0,2*PI);g.fill();
    for(let k=0;k<40;k++){const x=w/2+(rnd()-0.5)*270,y=h*0.66-rnd()*60+Math.abs(x-w/2)*0.25;g.fillStyle=['#f2b33d','#e8962a','#ffd36b'][k%3];g.beginPath();g.ellipse(x,y,18,11,rnd()*PI,0,2*PI);g.fill();}
    g.fillStyle=c2;g.beginPath();g.arc(w*0.82,h*0.4,34,0,2*PI);g.fill();}));}
function screenTex(){return tex(canvas(256,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#05070b';g.beginPath();g.roundRect(0,0,w,h,34);g.fill();
    const sh=g.createLinearGradient(0,0,w,h);sh.addColorStop(0,'rgba(255,255,255,0.10)');sh.addColorStop(0.45,'rgba(255,255,255,0.0)');sh.addColorStop(1,'rgba(120,160,255,0.06)');g.fillStyle=sh;g.beginPath();g.roundRect(0,0,w,h,34);g.fill();
    g.fillStyle='#1a1d24';g.beginPath();g.arc(w/2,26,8,0,2*PI);g.fill();}));}
// ---------- peças de cada nível ----------
const LEV=attempts.map((a,li)=>{const root=new THREE.Group();root.visible=false;scene.add(root);const pieces=[];
  const {h,t,w}=a;
  for(let j=0;j<a.n;j++){const outer=new THREE.Group();const inner=new THREE.Group();outer.add(inner);outer.rotation.y=PI/2-BETA;root.add(outer);
    const back=(map,sw=0.94,sh=0.94,trans=true)=>{const m=mesh(new THREE.PlaneGeometry(w*sw,h*sh),new THREE.MeshStandardMaterial({map,transparent:trans,roughness:0.35}),false);m.position.set(-t-0.003,h/2,0);m.rotation.y=-PI/2;inner.add(m);return m;};
    if(a.kind==='domino'){const body=mesh(new RoundedBoxGeometry(t,h,w,4,0.035),new THREE.MeshPhysicalMaterial({color:0x0a0a0c,roughness:0.3,clearcoat:1,clearcoatRoughness:0.08,envMapIntensity:0.35}));body.position.set(-t/2,h/2,0);inner.add(body);
      const pp=[[6,4],[3,5],[2,6],[5,1],[4,4],[6,3],[1,2]][j];back(pipFace(pp[0],pp[1]),0.92,0.94);
      const fr=mesh(new THREE.PlaneGeometry(w*0.92,h*0.94),new THREE.MeshStandardMaterial({map:pipFace(pp[1],pp[0]),transparent:true,roughness:0.35}),false);fr.position.set(0.003,h/2,0);fr.rotation.y=PI/2;inner.add(fr);}
    else if(a.kind==='book'){const col=BOOKC[j%BOOKC.length];const cm=new THREE.MeshPhysicalMaterial({color:col,roughness:0.5,clearcoat:0.3});const ct=0.03;
      for(const x of [-t+ct/2,-ct/2]){const cv=mesh(new RoundedBoxGeometry(ct,h,w,2,0.01),cm);cv.position.set(x,h/2,0);inner.add(cv);}
      const sp=mesh(new RoundedBoxGeometry(t,h,0.04,3,0.015),cm);sp.position.set(-t/2,h/2,-w/2+0.02);inner.add(sp);
      const pg=tex(canvas(64,256,(g)=>{g.fillStyle='#fbf3df';g.fillRect(0,0,64,256);for(let y=0;y<256;y+=3){g.fillStyle='rgba(170,150,110,0.25)';g.fillRect(0,y,64,1);}}));
      const pm=new THREE.MeshStandardMaterial({color:0xfbf3df,roughness:0.85});const pages=mesh(new THREE.BoxGeometry(t-2*ct,h-0.04,w-0.05),pm);pages.position.set(-t/2,h/2,0.005);inner.add(pages);
      back(bookCover(col,j),0.96,0.98,false);}
    else if(a.kind==='cereal'){const [c1,c2]=CERC[j%CERC.length];const body=mesh(new THREE.BoxGeometry(t,h,w),new THREE.MeshStandardMaterial({color:c1,roughness:0.6}));body.position.set(-t/2,h/2,0);inner.add(body);
      const top=mesh(new THREE.PlaneGeometry(t*0.96,w*0.96),new THREE.MeshStandardMaterial({color:c2,roughness:0.6}),false);top.rotation.x=-PI/2;top.position.set(-t/2,h+0.002,0);inner.add(top);
      back(cerealArt(CERC[j%CERC.length],j),1.0,1.0,false);}
    else{const body=mesh(new RoundedBoxGeometry(t,h,w,5,0.03),new THREE.MeshStandardMaterial({color:0x3a3f48,metalness:0.85,roughness:0.28}));body.position.set(-t/2,h/2,0);inner.add(body);
      const sc=mesh(new THREE.PlaneGeometry(w*0.94,h*0.96),new THREE.MeshPhysicalMaterial({map:screenTex(),transparent:true,roughness:0.05,clearcoat:1,clearcoatRoughness:0.02,envMapIntensity:1.2}),false);sc.position.set(-t-0.002,h/2,0);sc.rotation.y=-PI/2;inner.add(sc);
      const cam=mesh(new RoundedBoxGeometry(0.02,0.16,0.16,3,0.03),new THREE.MeshStandardMaterial({color:0x22262d,metalness:0.6,roughness:0.3}));cam.position.set(0.005,h-0.14,w/2-0.13);inner.add(cam);}
    pieces.push({outer,inner,s:-a.d-(a.n-1-j)*a.sp});
    P(pieces[j].s,outer.position);}
  // palavra secreta impressa na face de trás da última peça (só no 0ms)
  const vert=false;
  // vert: a palavra corre ao comprido da peça (de cima para baixo), letras maiores nas peças estreitas
  const lw=vert?w*0.86:w*0.94,lh=vert?h*0.52:Math.min(h*0.3,lw*0.6);const cw=vert?1024:1024,ch=Math.round(1024*lh/lw);
  const dm=new THREE.MeshStandardMaterial({transparent:true,roughness:0.4,polygonOffset:true,polygonOffsetFactor:-4,depthWrite:false});
  const decal=new THREE.Mesh(new THREE.PlaneGeometry(lw,lh),dm);decal.position.set(-t-0.008,h-lh/2-h*0.04,0);decal.rotation.y=-PI/2;decal.renderOrder=5;decal.visible=false;pieces[a.n-1].inner.add(decal);
  return {root,pieces,decal,dm,cw,ch,vert,chain:null,drawn:false};});
function paintDecal(L,a){const cv=canvas(L.cw,L.ch,(x,CW,CH)=>{x.fillStyle=a.lab;x.beginPath();x.roundRect(6,6,CW-12,CH-12,Math.min(CW,CH)*0.14);x.fill();
    let cw=CW,ch=CH;if(L.vert){x.translate(CW/2,CH/2);x.rotate(PI/2);x.translate(-CH/2,-CW/2);cw=CH;ch=CW;}
    x.textAlign='center';x.textBaseline='middle';let fu=ch*0.8;x.font=`400 ${fu}px Anton`;const w0=x.measureText(a.word).width;if(w0>cw*0.88)fu*=cw*0.88/w0;x.font=`400 ${fu}px Anton`;
    x.lineJoin='round';x.lineWidth=fu*0.14;x.strokeStyle=a.stroke;x.strokeText(a.word,cw/2,ch*0.55);x.fillStyle=a.ink;x.fillText(a.word,cw/2,ch*0.55);});
  if(L.dm.map)L.dm.map.dispose();L.dm.map=tex(cv);L.dm.needsUpdate=true;L.drawn=true;}
// ---------- física da cadeia (2D no plano da fila; igual no audio.py) ----------
// Peça: pivô na aresta de baixo da frente (x=s), ocupa a∈[-t,0], y∈[0,h]; roda para a frente θ: (a,y)→(a cosθ + y sinθ, y cosθ − a sinθ).
function rect(th,h,t,x0,r=0){const cs=Math.cos(th),sn=Math.sin(th);return [[-t+r,r],[-r,r],[-r,h-r],[-t+r,h-r]].map(([a,y])=>[x0+a*cs+y*sn,y*cs-a*sn]);}
function dseg(px,py,[ax,ay],[bx,by]){const dx=bx-ax,dy=by-ay;const u=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(ax+u*dx-px,ay+u*dy-py);}
function dpoly(px,py,Q){let m=1e9;for(let i=0;i<4;i++)m=Math.min(m,dseg(px,py,Q[i],Q[(i+1)%4]));return m;}
function bis(f,lo,hi){for(let k=0;k<60;k++){const m=(lo+hi)/2;if(f(m)>0)lo=m;else hi=m;}return (lo+hi)/2;}
const ALPHA=8,W0=0.3,W1=1.5,TH0=0.02;
function freeA(i,tau,t0){const q=tau-t0;if(q<=0)return i===0?TH0:0;return Math.min(PI/2,(i===0?TH0+W0*q:W1*q)+0.5*ALPHA*q*q);}
function rootT(i,th){return bis(q=>th-freeA(i,q,0),0,5);}
// ângulo de uma peça encostada (canto de cima à frente) à face de trás da seguinte, que está inclinada φ
function leanOf(a,phi){const {h,t,sp}=a;const cs=Math.cos(phi),sn=Math.sin(phi);const qx=sp-t*cs,qy=t*sn;
  return bis(th=>-((h*Math.sin(th)-qx)*cs-(h*Math.cos(th)-qy)*sn),0,PI/2);}
function chainOf(a){const thc=leanOf(a,0);const thb=bis(th=>{const Q=rect(th,a.h,a.t,0,a.rr);return Math.min(dpoly(a.d,KH,Q)-KR-a.rr,dpoly(a.d,YB,Q)-DR-a.rr);},0,1.45);
  const t0=[0];for(let i=1;i<a.n;i++)t0.push(t0[i-1]+rootT(i-1,thc));const Tc=t0[a.n-1]+rootT(a.n-1,thb);
  console.error(`chain ${a.kind} thc=${(thc*180/PI).toFixed(1)} thb=${(thb*180/PI).toFixed(1)} t0=${t0.map(v=>v.toFixed(3))} Tc=${Tc.toFixed(3)}`);return {thc,thb,t0,Tc};}
function angles(a,ch,tau,kf){const n=a.n;const th=new Array(n);
  if(kf>0){const t=kf/30;th[n-1]=ch.thb-0.13*Math.exp(-3.2*t)*Math.abs(Math.sin(PI*t/0.26));}
  else th[n-1]=Math.min(ch.thb,freeA(n-1,tau,ch.t0[n-1]));
  for(let i=n-2;i>=0;i--){th[i]=Math.min(freeA(i,tau,ch.t0[i]),leanOf(a,th[i+1]));}
  return th;}
// ---------- câmara ----------
const cam=new THREE.PerspectiveCamera(40,W/H,0.1,100);const tmp=new THREE.Vector3(),tmp2=new THREE.Vector3();
const UP=new THREE.Vector3(0,1,0);const CW={d0:3.6,dk:0.75,d1:4.1,e0:0.42,e1:0.34,a0:0.55,a1:1.22};
function camAt(a,u,front,kf,st){// front: posição (s) da frente da onda
  const sStart=-a.d-(a.n-1)*a.sp;const span=-sStart;
  const z=K.inout(Math.max(0,Math.min(1,(u-0.2)/0.8)));
  const sW=THREE.MathUtils.lerp(sStart*0.45,front,0.5);const sC=-a.d*0.4;
  P(THREE.MathUtils.lerp(sW,sC,z),tmp);tmp.y=THREE.MathUtils.lerp(0.3,0.36+Math.max(0,a.h-1)*1.0,z);
  const dist=THREE.MathUtils.lerp(CW.d0+span*CW.dk,CW.d1,z),el=THREE.MathUtils.lerp(CW.e0,CW.e1,z),az=THREE.MathUtils.lerp(CW.a0,CW.a1,z);
  cam.position.copy(tmp).addScaledVector(D,-dist*Math.cos(el)*Math.cos(az)).addScaledVector(LAT,-dist*Math.cos(el)*Math.sin(az)).addScaledVector(UP,dist*Math.sin(el));
  let shk=kf>0&&kf<7?(7-kf)/7*0.03:0;if(st.i===3&&kf===0&&u>0.55&&u<1)shk+=0.012*(u-0.55)/0.45;
  cam.position.x+=Math.sin(st.f*2.1)*shk;cam.position.y+=Math.cos(st.f*2.7)*shk;cam.lookAt(tmp);}
// ---------- desenhar ----------
let handleOn=true,cur=-1;
function draw(st){if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  const i=st.i;A=attempts[i];const L=LEV[i];if(!L.drawn)paintDecal(L,A);if(!L.chain)L.chain=chainOf(A);
  if(cur!==i){cur=i;LEV.forEach((l,k)=>l.root.visible=k===i);}
  let u=0,kf=0;if(st.phase==='approach'||st.phase==='contact'||st.phase==='rewind')u=st.u;else if(st.phase==='after'){u=1;kf=st.k;}
  const ch=L.chain;const tau=u*ch.Tc;const th=angles(A,ch,tau,kf);
  let front=L.pieces[0].s;for(let j=0;j<A.n;j++){if(tau>=ch.t0[j])front=L.pieces[j].s;}
  L.pieces.forEach((p,j)=>{p.inner.rotation.z=-th[j];let sc=1;if(st.phase==='next'){const q=Math.max(0,Math.min(1,st.w*1.8-j/A.n*0.8));sc=Math.max(0.001,1-Math.pow(1-q,3)+0.15*Math.sin(PI*q));}p.outer.scale.setScalar(sc);});
  L.decal.visible=st.phase==='contact';
  // campainha: botão afunda e a cúpula vibra depois do toque; anéis de som
  const t=kf/30;knob.position.y=KH-(kf>0?0.035*Math.exp(-t*9)*Math.min(1,kf/1.5):0);
  const vib=kf>0?0.022*Math.exp(-t*2.2)*Math.sin(t*70):0;dome.scale.set(1+vib,1-vib*0.6,1+vib);
  rings.forEach((r,k)=>{const tt=t-k*0.12;if(kf<=0||tt<0){r.visible=false;return;}r.visible=true;const rr=0.45+tt*1.6;r.scale.setScalar(rr);ringM[k].opacity=Math.max(0,0.75*(1-tt/0.7));});
  camAt(A,u,front,kf,st);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(240,246,255,${0.14*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function LBL(){if(!handleOn)return;c.save();c.font='400 46px Anton';const t=A.name;const w=c.measureText(t).width+48;const x=W-50-w,y=605,h=70;
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=16;c.fillStyle='#111';c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;
  c.lineWidth=5;c.strokeStyle='#4f8ff0';c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,25,60,0.55)');g.addColorStop(0.22,'rgba(10,25,60,0.1)');g.addColorStop(0.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(5,15,40,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  LBL();
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}}
return {tag:'CHALLENGE #84',series:'DOMINO EFFECT',tension:true,h2:'BEFORE IT RINGS THE BELL 🛎️',askStyle:{background:'#bcd6ff',color:'#0b2350'},
  ask:'WHERE DOES IT STOP? 🛎️<br><span style="font-size:32px">the secret word only shows at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
