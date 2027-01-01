// Hit0Ms · kit comum das cenas 3D (dez. 2026). Cada vídeo = config.js pequeno: makeKit(K,{cenário}) → obj() x4 → finish({mech}).
// mech: knife (metades + recheio) · spoon (gomos + recheio) · drop · press · hammer · inflate · dart. frac: halves|wedge|chunk|none.
// O 0ms é exato: ferramentas verticais calibradas por raycast; queda = base no chão; insuflar = tamanho máximo; dardo = ponta na superfície.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {MarchingCubes} from 'three/addons/objects/MarchingCubes.js';
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js';
export {THREE,RoundedBoxGeometry};
export function makeKit(K,O){const {c,W,H}=K;const PI=Math.PI;
const D=O.D??0.72;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.localClippingEnabled=true;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=O.exposure??1.08;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=O.env??0.55;
const rnd=(()=>{let s=O.seed||77;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const mkcv=(w,h=w)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')];};
const hsh=(x,y,z)=>{const h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h);};
function vn(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);let a=x-xi,b=y-yi,d=z-zi;a=a*a*(3-2*a);b=b*b*(3-2*b);d=d*d*(3-2*d);const M=(p,q,t)=>p+(q-p)*t;
  return M(M(M(hsh(xi,yi,zi),hsh(xi+1,yi,zi),a),M(hsh(xi,yi+1,zi),hsh(xi+1,yi+1,zi),a),b),M(M(hsh(xi,yi,zi+1),hsh(xi+1,yi,zi+1),a),M(hsh(xi,yi+1,zi+1),hsh(xi+1,yi+1,zi+1),a),b),d);}
const fbm=(x,y,z,o=4)=>{let s=0,m=0.5;for(let i=0;i<o;i++){s+=m*(vn(x,y,z)*2-1);x=x*2.03+1.7;y=y*2.03+3.1;z=z*2.03+0.6;m*=0.5;}return s;};
const cl=x=>Math.max(0,Math.min(1,x)),sst=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t);};
function crack(x,y,z){let d1=9,d2=9;const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const a=xi+i,b=yi+j,e=zi+k;const dx=a+hsh(a,b,e)-x,dy=b+hsh(a+7,b,e)-y,dz=e+hsh(a,b+5,e)-z;const d=Math.sqrt(dx*dx+dy*dy+dz*dz);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return d2-d1;}
const C1=new THREE.Color(),C2=new THREE.Color();const mix=(a,b,t)=>C1.set(a).lerp(C2.set(b),cl(t)).clone();
const phys=o=>new THREE.MeshPhysicalMaterial(o),vc=o=>phys({vertexColors:true,roughness:0.5,...o});
function woodTex(base,dark,light,n,rep=1){const [cv,g]=mkcv(1024);g.fillStyle=base;g.fillRect(0,0,1024,1024);
  for(let i=0;i<n;i++){const y0=rnd()*1024,a=3+rnd()*10,f=0.002+rnd()*0.008,ph=rnd()*9;g.strokeStyle=rnd()<.65?dark:light;g.globalAlpha=0.05+rnd()*0.16;g.lineWidth=0.6+rnd()*2.4;g.beginPath();
    for(let x=0;x<=1024;x+=8){const y=y0+Math.sin(x*f+ph)*a;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}

// ---------- fundos pintados (desfocados) ----------
const BW=1200,BH=1400;
function dots(g,n,cols,y0,y1,r0,r1,a0,a1){for(let i=0;i<n;i++){const x=rnd()*BW,y=y0+rnd()*(y1-y0),r=r0+rnd()*(r1-r0),a=a0+rnd()*(a1-a0),q=cols[Math.floor(rnd()*cols.length)];const b=g.createRadialGradient(x,y,r*0.2,x,y,r);b.addColorStop(0,`rgba(${q},${a})`);b.addColorStop(0.82,`rgba(${q},${a*0.85})`);b.addColorStop(1,`rgba(${q},0)`);g.fillStyle=b;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();}}
function radial(g,a,b,d,x=600,y=840,r=820){const rg=g.createRadialGradient(x,y,20,x,y,r);rg.addColorStop(0,a);rg.addColorStop(0.45,b);rg.addColorStop(1,d);g.fillStyle=rg;g.fillRect(0,0,BW,BH);}
const BG={
 bokeh(g,o){radial(g,...o.c);dots(g,o.n||26,o.dots||['255,196,110'],340,980,20,66,0.10,0.32);},
 studio(g,o){radial(g,...o.c);},
 tree(g,o){radial(g,...(o.c||['#7a2a1c','#3a1210','#140607']));// árvores de Natal desfocadas com luzes
  for(const [tx,s] of [[250,1],[960,1.15],[620,0.72]]){for(let k=0;k<5;k++){const w=(90+k*62)*s,y=430+k*105*s-(s-1)*200;g.fillStyle=k%2?'#0f4a26':'#125a2e';g.beginPath();g.moveTo(tx,y-120*s);g.lineTo(tx+w,y+90*s);g.lineTo(tx-w,y+90*s);g.fill();}
   for(let i=0;i<46;i++){const t=rnd(),w=(60+t*300)*s;const x=tx+(rnd()-.5)*2*w*0.8,y=370+t*560*s;g.fillStyle=['#ffd76a','#ff5a4a','#7ad0ff','#ffe9b0'][i%4];g.globalAlpha=0.9;g.beginPath();g.arc(x,y,9+rnd()*8,0,2*PI);g.fill();g.globalAlpha=0.25;g.beginPath();g.arc(x,y,30,0,2*PI);g.fill();g.globalAlpha=1;}
   g.fillStyle='#ffe27a';g.beginPath();g.arc(tx,300-(s-1)*200,24*s,0,2*PI);g.fill();}
  dots(g,18,['255,190,100','255,110,90'],300,960,18,50,0.12,0.3);},
 fireplace(g,o){g.fillStyle='#5a2a20';g.fillRect(0,0,BW,BH);for(let y=0;y<BH;y+=46)for(let x=-(y/46%2)*50;x<BW;x+=100){const t=rnd();g.fillStyle=`rgb(${116+t*34|0},${54+t*20|0},${42+t*14|0})`;g.fillRect(x+3,y+3,94,40);}
  g.fillStyle='#3a1c10';g.fillRect(60,470,1080,54);g.fillStyle='#e9e4da';for(let i=0;i<30;i++){g.beginPath();g.arc(70+i*37,470,26,0,2*PI);g.fill();}
  const f=g.createRadialGradient(600,880,20,600,880,430);f.addColorStop(0,'#fff0b0');f.addColorStop(0.25,'#ffb040');f.addColorStop(0.6,'#c2410c');f.addColorStop(1,'#1a0a06');g.fillStyle=f;g.beginPath();g.roundRect(240,600,720,500,[160,160,0,0]);g.fill();
  for(const [x,k] of [[170,'#c81e2a'],[1030,'#1f7a3c']]){g.fillStyle=k;g.beginPath();g.roundRect(x-46,520,92,190,20);g.fill();g.beginPath();g.ellipse(x+34,700,82,44,0,0,2*PI);g.fill();g.fillStyle='#fff';g.fillRect(x-54,510,108,44);}
  dots(g,16,['255,200,120'],250,700,16,40,0.15,0.4);},
 snowwin(g,o){const lg=g.createLinearGradient(0,0,0,BH);lg.addColorStop(0,'#0d1f4a');lg.addColorStop(0.7,'#3f6fb0');lg.addColorStop(1,'#a8c8ea');g.fillStyle=lg;g.fillRect(0,0,BW,BH);
  g.fillStyle='#dcebfa';g.beginPath();g.moveTo(0,940);g.bezierCurveTo(300,850,600,960,1200,870);g.lineTo(1200,1400);g.lineTo(0,1400);g.fill();for(const [x,s] of [[180,1],[420,.7],[860,.8],[1060,1.1]])for(let k=0;k<4;k++){g.fillStyle='#24507a';g.beginPath();g.moveTo(x,650+k*64*s);g.lineTo(x+(50+k*28)*s,770+k*64*s);g.lineTo(x-(50+k*28)*s,770+k*64*s);g.fill();}
  for(let i=0;i<170;i++){g.fillStyle=`rgba(255,255,255,${0.4+rnd()*0.6})`;g.beginPath();g.arc(rnd()*BW,rnd()*BH,3+rnd()*9,0,2*PI);g.fill();}
  if(o.frame!==false){g.fillStyle=o.frame||'#f3ece0';for(const x of [0,586,1172])g.fillRect(x,0,30,BH);for(const y of [300,680])g.fillRect(0,y,BW,24);}},
 tiles(g,o){const s=o.s||120;for(let y=0;y<BH;y+=s)for(let x=0;x<BW;x+=s){const t=rnd();g.fillStyle=o.c[t<0.5?0:1];g.fillRect(x,y,s,s);const sh=g.createLinearGradient(x,y,x+s,y+s);sh.addColorStop(0,'rgba(255,255,255,0.28)');sh.addColorStop(1,'rgba(0,0,0,0.10)');g.fillStyle=sh;g.fillRect(x,y,s,s);g.strokeStyle=o.grout||'rgba(255,255,255,0.7)';g.lineWidth=7;g.strokeRect(x,y,s,s);}},
 stripes(g,o){const s=o.s||110;for(let i=0;i*s<BW;i++){g.fillStyle=o.c[i%o.c.length];g.fillRect(i*s,0,s,BH);}const v=g.createRadialGradient(600,800,150,600,800,950);v.addColorStop(0,'rgba(255,255,255,0.18)');v.addColorStop(1,'rgba(0,0,0,0.42)');g.fillStyle=v;g.fillRect(0,0,BW,BH);},
 rays(g,o){const n=22;for(let i=0;i<n;i++){g.fillStyle=o.c[i%2];g.beginPath();g.moveTo(600,860);g.arc(600,860,1500,i/n*2*PI,(i+1)/n*2*PI);g.fill();}const v=g.createRadialGradient(600,860,60,600,860,1000);v.addColorStop(0,'rgba(255,255,255,0.35)');v.addColorStop(1,'rgba(0,0,0,0.45)');g.fillStyle=v;g.fillRect(0,0,BW,BH);},
 skyline(g,o){const lg=g.createLinearGradient(0,0,0,BH);lg.addColorStop(0,'#080a24');lg.addColorStop(0.6,'#241a56');lg.addColorStop(1,'#6a3a7a');g.fillStyle=lg;g.fillRect(0,0,BW,BH);
  const fw=(x,y,r,q)=>{for(let k=0;k<26;k++){const a=k/26*2*PI;const l=g.createLinearGradient(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r);l.addColorStop(0,`rgba(${q},0)`);l.addColorStop(0.7,`rgba(${q},0.8)`);l.addColorStop(1,`rgba(255,255,255,0.95)`);g.strokeStyle=l;g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r+r*0.12);g.stroke();}};
  (o.fw||[[240,470,150,'255,200,80'],[930,420,180,'255,90,160'],[640,330,120,'90,220,255']]).forEach(a=>fw(...a));
  for(let i=0;i<17;i++){const x=i*74-20,h=180+rnd()*330;g.fillStyle=i%2?'#0c0e2a':'#12143a';g.fillRect(x,960-h,78,h+500);for(let yy=960-h+16;yy<1000;yy+=26)for(let xx=x+10;xx<x+66;xx+=18)if(rnd()<0.55){g.fillStyle=rnd()<.7?'rgba(255,214,120,0.85)':'rgba(160,210,255,0.7)';g.fillRect(xx,yy,9,14);}}},
 party(g,o){radial(g,...(o.c||['#ff8ac2','#c2337e','#4a0f3a']));for(let r=0;r<2;r++){for(let i=0;i<14;i++){const x=i*92-20,y=330+r*110+Math.sin(i/13*PI)*70;g.fillStyle=['#ffd23f','#2bd6c8','#ffffff','#7a5cff','#ff5a5a'][(i+r)%5];g.beginPath();g.moveTo(x,y);g.lineTo(x+78,y+4);g.lineTo(x+39,y+92);g.fill();}}
  for(let i=0;i<120;i++){g.fillStyle=['#ffd23f','#2bd6c8','#ffffff','#7a5cff','#ff5a5a'][i%5];g.save();g.translate(rnd()*BW,300+rnd()*700);g.rotate(rnd()*6);g.fillRect(-8,-4,16,8);g.restore();}}};
{const o=O.bg||{type:'studio',c:['#444','#222','#111']};const [cv,g]=mkcv(BW,BH);BG[o.type](g,o);const [c2,g2]=mkcv(BW,BH);g2.filter=`blur(${o.blur??5}px)`;g2.drawImage(cv,0,0);g2.filter='none';if(o.dim){g2.fillStyle=`rgba(0,0,0,${o.dim})`;g2.fillRect(0,0,BW,BH);}
 const wall=new THREE.Mesh(new THREE.PlaneGeometry(9,10.5),new THREE.MeshBasicMaterial({map:tex(c2),toneMapped:false}));wall.position.set(0,1.6,-4.6);scene.add(wall);}
// ---------- mesa ----------
const TB=O.table||{};const TY=-0.14;
const TABLE={wood:t=>woodTex(t.c[0],t.c[1],t.c[2],260,3),
 marble:t=>{const [cv,g]=mkcv(1024);g.fillStyle=t.c[0];g.fillRect(0,0,1024,1024);g.filter='blur(3px)';for(let i=0;i<34;i++){g.strokeStyle=t.c[1];g.globalAlpha=0.12+rnd()*0.35;g.lineWidth=1+rnd()*7;g.beginPath();let x=rnd()*1024,y=rnd()*1024,a=rnd()*6;g.moveTo(x,y);for(let q=0;q<40;q++){a+=(rnd()-.5)*0.8;x+=Math.cos(a)*24;y+=Math.sin(a)*24;g.lineTo(x,y);}g.stroke();}const x=tex(cv);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(4,2);return x;},
 check:t=>{const [cv,g]=mkcv(512);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=t.c[(i+j)%2];g.fillRect(i*128,j*128,128,128);}const x=tex(cv);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(t.rep||8,(t.rep||8)*14/30);return x;},
 cloth:t=>{const [cv,g]=mkcv(512);g.fillStyle=t.c[0];g.fillRect(0,0,512,512);g.fillStyle=t.c[1];g.globalAlpha=0.55;for(let i=0;i<4;i++){g.fillRect(i*128,0,64,512);g.fillRect(0,i*128,512,64);}const x=tex(cv);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(12,6);return x;},
 snow:t=>{const [cv,g]=mkcv(1024);g.fillStyle=t.c[0];g.fillRect(0,0,1024,1024);for(let i=0;i<5000;i++){g.fillStyle=rnd()<.5?'rgba(255,255,255,0.7)':'rgba(120,160,210,0.13)';g.beginPath();g.arc(rnd()*1024,rnd()*1024,1+rnd()*7,0,2*PI);g.fill();}const x=tex(cv);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(6,3);return x;}};
const counter=new THREE.Mesh(new THREE.PlaneGeometry(30,14),phys({map:TABLE[TB.type||'wood']({c:['#3a241a','#1c0f0a','#6a4630'],...TB}),roughness:TB.rough??0.5,metalness:TB.metal||0,clearcoat:TB.coat??0.3,clearcoatRoughness:0.35,envMapIntensity:0.4}));
counter.rotation.x=-PI/2;counter.position.set(0,TY,2.4);counter.receiveShadow=true;scene.add(counter);
const rig=new THREE.Group();rig.rotation.y=O.yaw??0.62;rig.position.x=O.rigX||0;scene.add(rig);
{const b=O.board||{};if(b.type!=='none'){const r=b.r||1.86;let m;if(b.type==='plate')m=phys({color:b.c||0xffffff,roughness:0.14,clearcoat:1,clearcoatRoughness:0.05});
  else if(b.type==='wood')m=phys({map:woodTex(...(b.w||['#a8703c','#6e4420','#d49a5c']),200,1),roughness:0.55,clearcoat:0.15});
  else if(b.type==='metal')m=phys({color:b.c||0x9aa2aa,metalness:0.9,roughness:0.32});
  else{const [cv,g]=mkcv(1024);g.fillStyle=b.c||'#2b3136';g.fillRect(0,0,1024,1024);for(let i=0;i<2600;i++){g.fillStyle=rnd()<.5?'rgba(150,165,175,0.07)':'rgba(0,0,0,0.12)';g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,4+rnd()*46,1+rnd()*7,-0.3+rnd()*0.4,0,2*PI);g.fill();}m=phys({map:tex(cv),roughness:0.55,clearcoat:0.25,clearcoatRoughness:0.45,envMapIntensity:0.6});}
  const s=new THREE.Mesh(new THREE.CylinderGeometry(r,r*(b.type==='plate'?0.7:1.02),0.14,120),m);s.position.y=-0.07;s.receiveShadow=true;s.castShadow=true;rig.add(s);
  if(b.type==='plate'){const l=new THREE.Mesh(new THREE.TorusGeometry(r-0.03,0.035,16,140),b.rim?phys({color:b.rim,metalness:0.7,roughness:0.25}):m);l.rotation.x=PI/2;l.position.y=0.01;l.castShadow=true;rig.add(l);}}
  else counter.position.y=-0.001;}
const CAMY=O.camY??3.3,CAMZ=13.2,LOOKY=O.lookY??0.74;const cam=new THREE.PerspectiveCamera(O.fov??22.5,W/H,0.1,100);cam.position.set(0,CAMY,CAMZ);cam.lookAt(0,LOOKY,0);
const Lt={key:[0xfff0dc,3.4],rim:[0x7fe6f2,2.4],fill:[0xffe2c0,0.75],...(O.light||{})};
const key=new THREE.DirectionalLight(...Lt.key);key.position.set(...(O.keyPos||[-4,7,5.5]));key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-3.4,right:3.4,top:3.4,bottom:-3.4});key.shadow.radius=6;key.shadow.bias=-0.0005;key.shadow.normalBias=0.012;scene.add(key);
const rim=new THREE.DirectionalLight(...Lt.rim);rim.position.set(4.5,3.5,-5);scene.add(rim);const fill=new THREE.DirectionalLight(...Lt.fill);fill.position.set(3,1.5,7);scene.add(fill);
// ---------- adereços ----------
const floorY0=O.board?.type==='none'?0:TY;
const put=(m,x,y,z,g=scene)=>{m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;};
const props={
 fir(x,z,s=1,snow=true){const g=new THREE.Group();for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.ConeGeometry(0.5-k*0.1,0.5,20),phys({color:0x1d6b36,roughness:0.8}));put(m,0,0.3+k*0.27,0,g);if(snow){const w=new THREE.Mesh(new THREE.ConeGeometry(0.3-k*0.06,0.28,20),phys({color:0xffffff,roughness:0.8}));put(w,0,0.44+k*0.27,0,g);}}g.position.set(x,floorY0,z);g.scale.setScalar(s);scene.add(g);},
 gift(x,z,s,a,b,ry=0.3){const g=new THREE.Group();put(new THREE.Mesh(new RoundedBoxGeometry(0.7,0.6,0.7,3,0.03),phys({color:a,roughness:0.4,clearcoat:0.4})),0,0.3,0,g);const m=phys({color:b,roughness:0.3,clearcoat:0.6});put(new THREE.Mesh(new THREE.BoxGeometry(0.72,0.62,0.13),m),0,0.3,0,g);put(new THREE.Mesh(new THREE.BoxGeometry(0.13,0.62,0.72),m),0,0.3,0,g);for(const k of [-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(0.12,0.04,12,30),m);t.rotation.set(0,0.4,k*0.9);t.scale.set(1.3,0.8,1);put(t,k*0.12,0.68,0,g);}g.position.set(x,floorY0,z);g.rotation.y=ry;g.scale.setScalar(s);scene.add(g);},
 baub(x,z,r,col){put(new THREE.Mesh(new THREE.SphereGeometry(r,40,28),phys({color:col,metalness:0.55,roughness:0.12,clearcoat:1})),x,floorY0+r,z);const k=put(new THREE.Mesh(new THREE.CylinderGeometry(r*0.2,r*0.2,r*0.25,16),phys({color:0xe8c050,metalness:0.9,roughness:0.25})),x+r*0.4,floorY0+r*1.92,z);k.rotation.z=-0.4;},
 candle(x,z,h=0.8,col=0xf4e6cc){put(new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.14,h,28),phys({color:col,roughness:0.5,emissive:0x5a2a00,emissiveIntensity:0.35})),x,floorY0+h/2,z);const f=new THREE.Mesh(new THREE.SphereGeometry(0.06,16,12),new THREE.MeshBasicMaterial({color:0xffe08a,toneMapped:false}));f.scale.set(1,2.2,1);f.position.set(x,floorY0+h+0.14,z);scene.add(f);},
 cane(x,z,s=1,rz=0.2){const g=new THREE.Group();const [cv,q]=mkcv(256);q.fillStyle='#fff';q.fillRect(0,0,256,256);q.fillStyle='#d61a2a';for(let i=-4;i<8;i++){q.beginPath();q.moveTo(i*64,0);q.lineTo(i*64+32,0);q.lineTo(i*64+32+128,256);q.lineTo(i*64+128,256);q.fill();}const t=tex(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,1);
  const cu=new THREE.CatmullRomCurve3([[0,0],[0,0.4],[0,0.9],[0.06,1.12],[0.22,1.2],[0.38,1.1],[0.42,0.92]].map(([a,b])=>new THREE.Vector3(a,b,0)));put(new THREE.Mesh(new THREE.TubeGeometry(cu,80,0.075,16),phys({map:t,roughness:0.25,clearcoat:1})),0,0,0,g);g.position.set(x,floorY0,z);g.rotation.z=rz;g.scale.setScalar(s);scene.add(g);},
 star(x,y,z,s,col=0xffd24a){const h=new THREE.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?0.42:1;i?h.lineTo(Math.cos(a)*r,Math.sin(a)*r):h.moveTo(Math.cos(a)*r,Math.sin(a)*r);}const m=new THREE.Mesh(new THREE.ExtrudeGeometry(h,{depth:0.12,bevelEnabled:true,bevelThickness:0.1,bevelSize:0.06,bevelSegments:3}),phys({color:col,metalness:0.8,roughness:0.22}));m.scale.setScalar(s);put(m,x,y,z);},
 add(m,x,y,z){return put(m,x,y,z);}};
// ---------- faca (lâmina do v15; cabo japonês) ----------
let brushed;{const [cv,g]=mkcv(1024,256);g.fillStyle='#3a3a3a';g.fillRect(0,0,1024,256);
  for(let i=0;i<900;i++){const y=rnd()*256;g.fillStyle=`rgba(${rnd()<.5?90:20},${rnd()<.5?90:20},${rnd()<.5?90:20},${0.15+rnd()*0.3})`;g.fillRect(rnd()*1024-200,y,200+rnd()*600,0.6+rnd()*1.2);}
  brushed=new THREE.CanvasTexture(cv);}
const L=2.75,HB=0.54,S0=0.40*L,TMAX=0.034;
const edgeY=s=>s<S0?0.07*((S0-s)/S0)**1.6:0.30*((s-S0)/(L-S0))**2.1;
const spineY=s=>s<0.62*L?HB:HB-(HB-edgeY(L))*((s-0.62*L)/(0.38*L))**1.9;
function bladeGeo(){const N=120,M=24,pos=[],uv=[],idx=[];const thick=(s,h)=>TMAX*(1-0.65*(s/L)**2)*Math.pow(Math.min(1,h/0.42),0.85);
  for(const sg of [1,-1])for(let i=0;i<=N;i++){const s=L*i/N,e=edgeY(s),sp=Math.max(e+1e-4,spineY(s));for(let j=0;j<=M;j++){const h=j/M,t=e+(sp-e)*h;pos.push(sg*thick(s,h)/2,t,S0-s);uv.push(s/L,t/HB);}}
  const NV=(N+1)*(M+1),id=(sd,i,j)=>sd*NV+i*(M+1)+j;
  for(let sd=0;sd<2;sd++)for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=id(sd,i,j),b=id(sd,i+1,j),cc=id(sd,i,j+1),d=id(sd,i+1,j+1);if(sd===0)idx.push(a,b,cc,b,d,cc);else idx.push(a,cc,b,b,cc,d);}
  for(let i=0;i<N;i++){const a=id(0,i,M),b=id(0,i+1,M),cc=id(1,i,M),d=id(1,i+1,M);idx.push(a,cc,b,b,cc,d);}
  for(let j=0;j<M;j++){const a=id(0,0,j),b=id(0,0,j+1),cc=id(1,0,j),d=id(1,0,j+1);idx.push(a,b,cc,b,d,cc);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
const steel=new THREE.MeshPhysicalMaterial({color:0xeef1f5,metalness:1,roughness:0.06,roughnessMap:brushed,envMapIntensity:4.0,clearcoat:0.4,clearcoatRoughness:0.05,side:THREE.DoubleSide});
const knife=new THREE.Group();rig.add(knife);
const blade=new THREE.Mesh(bladeGeo(),steel);blade.castShadow=true;knife.add(blade);
const HL=1.25,HY=HB-0.15;
const collar=new THREE.Mesh(new THREE.CylinderGeometry(0.118,0.118,0.2,8),new THREE.MeshPhysicalMaterial({color:0x141012,roughness:0.18,clearcoat:1}));collar.rotation.x=PI/2;collar.rotation.y=PI/8;collar.position.set(0,HY,S0+0.1);collar.castShadow=true;knife.add(collar);
const handle=new THREE.Mesh(new THREE.CylinderGeometry(0.112,0.124,HL,8),new THREE.MeshPhysicalMaterial({map:woodTex('#d9bc8c','#a8844f','#f4e2c0',140,1),roughness:0.5,clearcoat:0.25}));
handle.rotation.x=PI/2;handle.position.set(0,HY,S0+0.2+HL/2);handle.castShadow=true;knife.add(handle);
knife.rotation.x=-Math.atan(Math.cos(O.yaw??0.62)*(CAMY-1.07)/CAMZ);

if(O.cleaver){blade.scale.set(1.2,1.25,0.92);}
if(O.katana){blade.scale.set(0.9,0.62,1.5);handle.material=phys({color:0x16161c,roughness:0.6});collar.material=phys({color:0xd8a428,metalness:0.9,roughness:0.25});}
if(O.hot){const [cv,g]=mkcv(512,128);const l=g.createLinearGradient(0,128,0,0);l.addColorStop(0,'#fff0a0');l.addColorStop(0.25,'#ffb020');l.addColorStop(0.6,'#ff4a08');l.addColorStop(1,'#a01404');g.fillStyle=l;g.fillRect(0,0,512,128);for(let i=0;i<160;i++){g.fillStyle=`rgba(90,10,0,${rnd()*0.16})`;g.fillRect(rnd()*512,rnd()*128,20+rnd()*90,1+rnd()*3);}const t=tex(cv);blade.material=phys({color:0x401004,emissive:0xffffff,emissiveMap:t,emissiveIntensity:1.5,roughness:0.5,metalness:0.2,side:THREE.DoubleSide});blade.castShadow=false;const pl=new THREE.PointLight(0xff5a10,9,3.2,1.6);pl.position.set(0.25,0.1,0.5);knife.add(pl);handle.material=phys({color:0x1a1a1e,roughness:0.5,metalness:0.3});}
knife.visible=false;
// ---------- colher ----------
const spoon=new THREE.Group();rig.add(spoon);spoon.visible=false;{const S_=new THREE.Group();S_.rotation.set(0,0.95-(O.yaw??0.62),0.4);S_.scale.setScalar(1.18);spoon.add(S_);const BA=0.47,BC=0.17,BB=0.33;
  const bg=new THREE.SphereGeometry(1,80,32,0,2*PI,PI/2,PI/2);const p=bg.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q);p.setXYZ(q,x*BA,p.getY(q)*BC+BC,p.getZ(q)*BB*(1-0.16*x));}bg.computeVertexNormals();const st=O.spoonCol?phys({color:O.spoonCol,metalness:1,roughness:0.14,side:THREE.DoubleSide,envMapIntensity:2.6}):steel;put(new THREE.Mesh(bg,st),0,0,0,S_);
  const pts=[];for(let i=0;i<=128;i++){const t=i/128*2*PI,x=Math.cos(t);pts.push(new THREE.Vector3(x*BA,BC,Math.sin(t)*BB*(1-0.16*x)));}put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),140,0.014,10,true),st),0,0,0,S_);
  const s=new THREE.Shape(),N=40,X1=1.95;const wd=t=>t<0.14?0.05-0.018*(t/0.14):0.032+0.11*Math.pow((t-0.14)/0.86,1.6);for(let i=0;i<=N;i++)i?s.lineTo(X1*i/N,wd(i/N)):s.moveTo(0,wd(0));s.absarc(X1,0,wd(1),PI/2,-PI/2,true);for(let i=N;i>=0;i--)s.lineTo(X1*i/N,-wd(i/N));
  const hg=new THREE.ExtrudeGeometry(s,{depth:0.028,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:3,curveSegments:24});hg.rotateX(-PI/2);const hgp=new THREE.Group();hgp.position.set(BA-0.05,BC-0.02,0);hgp.rotation.z=0.34;put(new THREE.Mesh(hg,st),0,0,0,hgp);S_.add(hgp);}
if(O.fork||O.wood){const S_=spoon.children[0];S_.clear();if(O.fork){const st=O.spoonCol?phys({color:O.spoonCol,metalness:1,roughness:0.14,envMapIntensity:2.6}):steel;S_.rotation.set(0,1.05-(O.yaw??0.62),0.30);
   for(let i=0;i<4;i++){const z=(i-1.5)*0.115;const cu=new THREE.CatmullRomCurve3([[-0.10,0.0,z],[-0.02,0.18,z],[0.07,0.40,z],[0.17,0.60,z*0.95]].map(a=>new THREE.Vector3(...a)));const g=new THREE.TubeGeometry(cu,30,0.030,12);put(new THREE.Mesh(g,st),0,0,0,S_);const t=new THREE.Mesh(new THREE.ConeGeometry(0.030,0.10,12),st);t.rotation.set(PI,0,0);t.rotation.z=PI-0.42;put(t,-0.125,-0.04,z,S_);}
   const s=new THREE.Shape();s.moveTo(0,-0.205);s.lineTo(0.16,-0.205);s.bezierCurveTo(0.34,-0.2,0.40,-0.05,0.62,-0.042);s.lineTo(1.5,-0.075);s.absarc(1.95,0,0.095,-PI/2,PI/2,false);s.lineTo(1.5,0.075);s.lineTo(0.62,0.042);s.bezierCurveTo(0.40,0.05,0.34,0.2,0.16,0.205);s.lineTo(0,0.205);const hg=new THREE.ExtrudeGeometry(s,{depth:0.035,bevelEnabled:true,bevelThickness:0.01,bevelSize:0.01,bevelSegments:3,curveSegments:24});hg.rotateX(-PI/2);const hp=new THREE.Group();hp.position.set(0.15,0.57,0);hp.rotation.z=0.95;put(new THREE.Mesh(hg,st),0,0,0,hp);S_.add(hp);}
  else{const wm=phys({map:woodTex('#c08a4e','#8a5a2a','#e0b47a',160,1),roughness:0.55,clearcoat:0.15});const b=new THREE.SphereGeometry(1,60,40);b.scale(0.46,0.15,0.33);put(new THREE.Mesh(b,wm),0,0.15,0,S_);const h=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,2.0,20),wm);h.rotation.z=-PI/2+0.34;put(h,1.3,0.50,0,S_);}}
// ---------- prensa ----------
const press=new THREE.Group();rig.add(press);press.visible=false;{const pq=O.pressR||0.84;const pc=O.pressCol||0xd23a2a;const m1=phys({color:0xc9ced4,metalness:0.95,roughness:0.26}),m2=phys({color:pc,roughness:0.35,clearcoat:0.6});
  put(new THREE.Mesh(new THREE.CylinderGeometry(1.28,1.28,0.16,100),m1),0,0.08,0,press);put(new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.24,0.12,100),m2),0,0.22,0,press);
  const [cv,g]=mkcv(1024,64);for(let i=0;i<32;i++){g.fillStyle=i%2?'#111':'#ffc81e';g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+32,0);g.lineTo(i*32+16,64);g.lineTo(i*32-16,64);g.fill();}const t=tex(cv);t.wrapS=THREE.RepeatWrapping;put(new THREE.Mesh(new THREE.CylinderGeometry(1.285,1.285,0.1,100,1,true),phys({map:t,roughness:0.4})),0,0.08,0,press);
  put(new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,4,60),phys({color:0xf2f5f8,metalness:1,roughness:0.08,envMapIntensity:2})),0,2.2,0,press);put(new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.62,0.3,60),m2),0,0.42,0,press);press.scale.set(pq,1,pq);}
// ---------- martelo ----------
const hammer=new THREE.Group();rig.add(hammer);hammer.visible=false;{const hc=O.hammerCol||0x3a3f46;const hm=phys({color:hc,metalness:0.85,roughness:0.28,clearcoat:0.4});const h=new THREE.Group();h.rotation.y=-0.25;hammer.add(h);
  put(new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.36,0.34,60),hm),0,0.17,0,h);put(new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.36,0.1,60),hm),0,0.39,0,h);put(new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.27,0.5,60),hm),0,0.66,0,h);put(new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.27,0.12,60),hm),0,0.95,0,h);put(new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.22,60),hm),0,1.1,0,h);
  const hd=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.13,3.0,24),phys({map:woodTex('#b5793e','#7a4a20','#e0aa6a',150,1),roughness:0.45,clearcoat:0.3}));hd.rotation.z=-PI/2+0.12;put(hd,1.5,0.84,0,h);}
// ---------- dardo ----------
const dart=new THREE.Group();rig.add(dart);dart.visible=false;{const st=phys({color:0xe6eaee,metalness:1,roughness:0.12,envMapIntensity:2});const ax=(m,x)=>{m.rotation.z=-PI/2;put(m,x,0,0,dart);};ax(new THREE.Mesh(new THREE.ConeGeometry(0.035,0.42,20),st),-0.21);ax(new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.07,0.6,24),phys({color:0xd8a428,metalness:0.9,roughness:0.3})),-0.72);ax(new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.6,20),phys({color:0x1a1c22,roughness:0.4})),-1.3);
  for(let k=0;k<4;k++){const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-0.5,0.26);s.lineTo(-0.62,0.26);s.lineTo(-0.5,0);const f=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.01,bevelEnabled:false}),phys({color:O.dartCol||0xff2d55,roughness:0.4,side:THREE.DoubleSide}));f.rotation.x=k*PI/2;put(f,-1.2,0,0,dart);}}
// corte da malha no plano x=0 → envolvente convexa (z,y) para a tampa
function sliceHull(mesh){mesh.updateMatrix();const g=mesh.geometry,p=g.attributes.position,ix=g.index;const v=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];const pts=[];
  const nT=ix?ix.count/3:p.count/3;for(let t=0;t<nT;t++){for(let k=0;k<3;k++){const id=ix?ix.getX(t*3+k):t*3+k;v[k].fromBufferAttribute(p,id).applyMatrix4(mesh.matrix);}
    for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if((a.x<=0&&b.x>0)||(a.x>0&&b.x<=0)){const s=a.x/(a.x-b.x);pts.push([a.z+(b.z-a.z)*s,a.y+(b.y-a.y)*s]);}}}
  pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],hi=[];
  for(const q of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q);}
  for(let i=pts.length-1;i>=0;i--){const q=pts[i];while(hi.length>=2&&cr(hi[hi.length-2],hi[hi.length-1],q)<=0)hi.pop();hi.push(q);}
  hi.pop();lo.pop();return lo.concat(hi);}
function capGeo(hull,bb,sg){const shp=new THREE.Shape();hull.forEach(([z,y],q)=>{const X=sg>0?z:-z;q?shp.lineTo(X,y):shp.moveTo(X,y);});
  const cg=new THREE.ShapeGeometry(shp,1);const p=cg.attributes.position,uv=cg.attributes.uv;for(let q=0;q<p.count;q++){const z=sg>0?p.getX(q):-p.getX(q);uv.setXY(q,(z-bb[0])/(bb[1]-bb[0]),(p.getY(q)-bb[2])/(bb[3]-bb[2]));}return cg;}
// ---------- os 4 objetos (cada um: grupo inteiro + 2 metades) ----------
const LV=[];
function cull(g,mat,pls){const p=g.attributes.position,ix=g.index;if(!ix||ix.count<3000)return g;const v=new THREE.Vector3(),n=p.count,ok=new Uint8Array(n);for(let q=0;q<n;q++){v.fromBufferAttribute(p,q).applyMatrix4(mat);ok[q]=pls.every(P=>P.distanceToPoint(v)>-0.02)?1:0;}const a=ix.array,o=[];for(let t=0;t<a.length;t+=3)if(ok[a[t]]||ok[a[t+1]]||ok[a[t+2]])o.push(a[t],a[t+1],a[t+2]);if(!o.length)return g;const h=new THREE.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(o);return h;}
function makeLevel(i,parts,body,capCanvas,bb,extra={}){// parts: [{geo,mat,cast}] — body: índice da parte principal (corte + decalque)
  const whole=new THREE.Group();rig.add(whole);const meshes=parts.map(pp=>{const m=new THREE.Mesh(pp.geo,pp.mat);if(pp.pos)m.position.copy(pp.pos);if(pp.mat4){m.matrixAutoUpdate=false;m.matrix.copy(pp.mat4);}m.castShadow=pp.cast!==false;m.receiveShadow=true;whole.add(m);return m;});
  const hull=sliceHull(meshes[body]);const capM=new THREE.MeshPhysicalMaterial({map:tex(capCanvas),roughness:extra.capRough??0.45,clearcoat:extra.capCoat??0.3,clearcoatRoughness:0.3,side:THREE.DoubleSide,envMapIntensity:0.6});
  const halves=[];for(const sg of [1,-1]){const grp=new THREE.Group();rig.add(grp);const plane=new THREE.Plane(new THREE.Vector3(sg,0,0),0);const local=plane.clone();
    meshes.forEach((m,q)=>{const mat=(Array.isArray(m.material)?m.material.map(x=>x.clone()):m.material.clone());(Array.isArray(mat)?mat:[mat]).forEach(x=>{x.clippingPlanes=[plane];x.clipShadows=true;});
      if(m.matrixAutoUpdate)m.updateMatrix();const mm=new THREE.Mesh(cull(m.geometry,m.matrix,[plane]),mat);mm.matrixAutoUpdate=false;mm.matrix.copy(m.matrix);mm.castShadow=m.castShadow;mm.receiveShadow=true;grp.add(mm);});
    const cap=new THREE.Mesh(capGeo(hull,bb,sg),capM);cap.rotation.y=sg>0?-PI/2:PI/2;cap.position.x=sg*0.0008;cap.receiveShadow=true;cap.castShadow=true;grp.add(cap);
    grp.visible=false;halves.push({grp,sg,plane,local});}
  whole.visible=false;const lv={whole,meshes,body:meshes[body],halves,hull,...extra};LV[i]=lv;return lv;}

// ---------- construção de objetos ----------
// corpo: esfera deformada, base achatada (flat 0..1; 1 = redonda). disp(x,y,z), paint(x,y,z)->Color; pw = expoente (<1 mais quadrada)
function body(rx,ry,rz,disp,paint,flat=0.74,pw=1,sg=[260,160]){const g=new THREE.SphereGeometry(1,sg[0],sg[1]);g.deleteAttribute('uv');const P=g.attributes.position,col=new Float32Array(P.count*3);const v=new THREE.Vector3();const base=ry*flat;const q_=(t)=>Math.sign(t)*Math.pow(Math.abs(t),pw);
  for(let q=0;q<P.count;q++){v.fromBufferAttribute(P,q);const n=v.clone();const k=1+disp(n.x,n.y,n.z);let y=q_(n.y)*ry*k;if(y<-base)y=-base+(y+base)*0.06;const bulge=y<0&&flat<1?1+0.05*(y/base)**2:1;const r=Math.hypot(n.x,n.z)||1e-6,rr=q_(r)/r;
    P.setXYZ(q,n.x*rr*rx*k*bulge,y+base+0.004,n.z*rr*rz*k*bulge);const cc=paint(n.x,n.y,n.z,k);col[q*3]=cc.r;col[q*3+1]=cc.g;col[q*3+2]=cc.b;}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const N=g.attributes.normal,w=sg[0];for(let j=0;j<=sg[1];j++){const a=j*(w+1),b=a+w;const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l);}
  g.userData={rx,ry,rz,base};return g;}
function paintGeo(g,fn){const P=g.attributes.position,col=new Float32Array(P.count*3);for(let q=0;q<P.count;q++){const cc=fn(P.getX(q),P.getY(q),P.getZ(q));col[q*3]=cc.r;col[q*3+1]=cc.g;col[q*3+2]=cc.b;}g.setAttribute('color',new THREE.BufferAttribute(col,3));return g;}
const lathe=(pts,paint,n=160)=>{const g=new THREE.LatheGeometry(pts.map(([a,b])=>new THREE.Vector2(a,b)),n);return paint?paintGeo(g,paint):g;};
const rbox=(w,h,d,r=0.08)=>{const g=new RoundedBoxGeometry(w,h,d,6,r);g.translate(0,h/2,0);return g;};
const at=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(s,s,s));
// face do corte: contorno em escalas sucessivas [[escala,cor,ondulação],...]
function face(geo,layers,extra){const hull=sliceHull(new THREE.Mesh(geo));let a=1e9,b=-1e9,d=1e9,e=-1e9;hull.forEach(([z,y])=>{a=Math.min(a,z);b=Math.max(b,z);d=Math.min(d,y);e=Math.max(e,y);});const bb=[a,b,d,e];const S=1024;const [cv,g]=mkcv(S);
  const cz=(a+b)/2,cy=(d+e)/2;const path=(s,wob=0)=>{g.beginPath();hull.forEach(([z,y],i)=>{const an=Math.atan2(y-cy,z-cz);const w=s+wob*Math.sin(an*5+1)+wob*0.7*Math.sin(an*9);const X=(cz+(z-cz)*w-a)/(b-a)*S,Y=(1-(cy+(y-cy)*w-d)/(e-d))*S;i?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();};
  g.fillStyle=layers[0][1];g.fillRect(0,0,S,S);for(const [s,colr,wob] of layers){path(s,wob||0);g.fillStyle=colr;g.fill();}if(extra)extra(g,S,path);return {cv,bb};}
const pores=(cols,n,rmax,rin=0.6)=>(g,S,path)=>{g.save();path(0.95);g.clip();for(let i=0;i<n;i++){const x=rnd()*S,y=rnd()*S,r=2+rnd()*rnd()*rmax;const dd=Math.hypot(x-S/2,y-S/2)/(S/2);if(dd<rin)continue;g.fillStyle=cols[i%cols.length];g.beginPath();g.ellipse(x,y,r*1.2,r,rnd()*3,0,2*PI);g.fill();}g.restore();};
const attempts=[];
function rotSlice(geo,a){const g=geo.clone();g.rotateY(a-PI/2);return sliceHull(new THREE.Mesh(g)).filter(([z])=>z>=-1e-3);}
function obj(s){const i=attempts.length;attempts.push(s);s.lc='#ffd23f';s.ink=s.ink||'#ffffff';s.edge=s.edge||'rgba(20,10,10,0.95)';s.pal=s.pal||[s.lava||0xffffff];
  const bbx=(s.geo.computeBoundingBox(),s.geo.boundingBox);const top=bbx.max.y;const meta={wordY:s.wordY??top*0.52,wordDX:s.wordDX||0,top,cy:s.cy??top*0.5,cr:s.cr||[0.4,0.5],S2:s.S2??2.2,rad:s.rad??Math.max(bbx.max.x,bbx.max.z),capRough:s.capRough??0.42,capCoat:s.capCoat??0.45};
  const ps=[{geo:s.geo,mat:s.mat},...(s.parts||[])];const frac=s.frac||'none';
  if(frac==='halves'){const f=face(s.geo,s.layers,s.extra);makeLevel(i,ps,0,f.cv,f.bb,meta);}
  else{const whole=new THREE.Group();rig.add(whole);const meshes=ps.map(p=>{const m=new THREE.Mesh(p.geo,p.mat);if(p.mat4){m.matrixAutoUpdate=false;m.matrix.copy(p.mat4);}if(p.pos)m.position.copy(p.pos);m.castShadow=p.cast!==false;m.receiveShadow=true;whole.add(m);return m;});whole.visible=false;
    const lv={whole,meshes,body:meshes[s.decal||0],halves:[],...meta};LV[i]=lv;
    if(frac==='wedge'){const f=face(s.geo,s.layers,s.extra),bb=f.bb;const capM=phys({map:tex(f.cv),roughness:meta.capRough,clearcoat:meta.capCoat,clearcoatRoughness:0.3,side:THREE.DoubleSide,envMapIntensity:0.6});const n=s.n||4;const yaw=O.yaw??0.62;const a0=PI/2+yaw+(s.gap??0.12);
      lv.th=[];for(let k=0;k<n;k++)lv.th.push(a0+(k+(k?(rnd()-.5)*0.25:0))/n*2*PI);lv.wedges=[];
      for(let k=0;k<n;k++){const a=lv.th[k],b=k===n-1?lv.th[0]+2*PI:lv.th[k+1];const grp=new THREE.Group();rig.add(grp);const pl=[new THREE.Plane(new THREE.Vector3(-Math.sin(a),0,Math.cos(a)),0),new THREE.Plane(new THREE.Vector3(Math.sin(b),0,-Math.cos(b)),0)],lc=pl.map(p=>p.clone());
        meshes.forEach((m,mi)=>{if(ps[mi].noFrac)return;const mt=x=>{const y=x.clone();y.clippingPlanes=pl;y.clipShadows=true;y.side=THREE.DoubleSide;return y;};if(m.matrixAutoUpdate)m.updateMatrix();const mm=new THREE.Mesh(cull(m.geometry,m.matrix,pl),Array.isArray(m.material)?m.material.map(mt):mt(m.material));mm.matrixAutoUpdate=false;mm.matrix.copy(m.matrix);mm.castShadow=m.castShadow;mm.receiveShadow=true;grp.add(mm);});
        for(const an of [a,b]){const h=rotSlice(s.geo,an);if(h.length<3)continue;const sh=new THREE.Shape();const ys=h.map(q=>q[1]);const pts=[[0,(t=>t.length?Math.max(...t):Math.max(...ys))(ys.filter((_,q)=>h[q][0]<0.12))],...h.slice().sort((p,q)=>Math.atan2(q[1]-meta.cy,q[0])-Math.atan2(p[1]-meta.cy,p[0])),[0,Math.min(...ys)]];pts.forEach(([x,y],q)=>q?sh.lineTo(Math.max(0,x),y):sh.moveTo(x,y));
          const cg=new THREE.ShapeGeometry(sh,1);const cp=cg.attributes.position,uv=cg.attributes.uv;for(let q=0;q<cp.count;q++)uv.setXY(q,(cp.getX(q)-bb[0])/(bb[1]-bb[0]),(cp.getY(q)-bb[2])/(bb[3]-bb[2]));const cap=new THREE.Mesh(cg,capM);cap.rotation.y=-an;cap.receiveShadow=true;cap.castShadow=true;grp.add(cap);}
        grp.visible=false;const mid=(a+b)/2;lv.wedges.push({grp,pl,lc,dir:new THREE.Vector3(Math.cos(mid),0,Math.sin(mid)),j:rnd()});}}
    if(frac==='chunk'||s.shards){const N=s.nc||240;const geo=s.shard==='flat'?new THREE.TetrahedronGeometry(1,0):s.shard==='slab'?new RoundedBoxGeometry(1.7,0.6,1.3,2,0.12):new THREE.IcosahedronGeometry(1,0);if(!s.shard){const p=geo.attributes.position;for(let q=0;q<p.count;q++){const h=0.72+0.5*hsh(Math.round(p.getX(q)*9),Math.round(p.getY(q)*9),Math.round(p.getZ(q)*9));p.setXYZ(q,p.getX(q)*h,p.getY(q)*h,p.getZ(q)*h);}geo.computeVertexNormals();}
      const im=new THREE.InstancedMesh(geo,phys({roughness:0.4,clearcoat:0.4,flatShading:s.shard!=='slab',side:THREE.DoubleSide,...(s.shardMat||{})}),N);im.frustumCulled=false;im.castShadow=true;im.receiveShadow=true;im.visible=false;rig.add(im);const cq=new THREE.Color(),hasC=!!s.geo.attributes.color;const src=s.geo.index?s.geo:s.geo;const sm=new MeshSurfaceSampler(new THREE.Mesh(src)).setRandomGenerator?new MeshSurfaceSampler(new THREE.Mesh(src)).setRandomGenerator(rnd).build():new MeshSurfaceSampler(new THREE.Mesh(src)).build();
      const pd=[];const p=new THREE.Vector3(),nn=new THREE.Vector3();for(let q=0;q<N;q++){sm.sample(p,nn,cq);const dp=s.shard==='flat'?1:Math.cbrt(rnd());const pp=new THREE.Vector3(p.x*dp,meta.cy+(p.y-meta.cy)*dp,p.z*dp);const o=new THREE.Vector3(pp.x,(pp.y-meta.cy)*0.8,pp.z);if(o.lengthSq()<1e-4)o.set(rnd()-.5,rnd(),rnd()-.5);o.normalize();
        pd.push({p:pp,v:o.multiplyScalar(0.5+rnd()*1.3).add(new THREE.Vector3((rnd()-.5)*0.6,0.5+rnd()*1.5,(rnd()-.5)*0.6)),s:(s.cs||0.085)*(0.45+1.25*rnd()*rnd()+0.2),r:[rnd()*6,rnd()*6,rnd()*6],w:[(rnd()-.5)*16,(rnd()-.5)*16,(rnd()-.5)*16]});
        if(s.cols&&(!hasC||dp<0.9||s.colsOnly)){cq.set(s.cols[Math.floor(rnd()*s.cols.length)]);}im.setColorAt(q,cq);}
      im.instanceColor.needsUpdate=true;lv.chunks={im,pd,flat:s.shard==='flat'};}}
  if(s.spill){const q=s.spill,N=q.n||70;const geo=q.geo==='cube'?new RoundedBoxGeometry(1.5,1.5,1.5,2,0.3):q.geo==='gem'?new THREE.OctahedronGeometry(1.15,0):new THREE.SphereGeometry(1,20,14);const im=new THREE.InstancedMesh(geo,phys({roughness:0.12,clearcoat:1,flatShading:q.geo==='gem',...(q.mat||{})}),N);im.frustumCulled=false;im.castShadow=im.receiveShadow=true;im.visible=false;rig.add(im);const pd=[],cq=new THREE.Color();for(let j=0;j<N;j++){const a=rnd()*2*PI,rr=Math.sqrt(rnd())*0.38;pd.push({p:new THREE.Vector3(-0.05+(rnd()-.5)*0.2,LV[i].cy+(rnd()-.5)*0.5,Math.cos(a)*rr),v:new THREE.Vector3(-0.35-rnd()*1.1,0.2+rnd()*1.5,0.1+(rnd()-.4)*1.4),s:(q.r||0.07)*(0.75+0.5*rnd()),r:[rnd()*6,rnd()*6,rnd()*6],w:[(rnd()-.5)*9,(rnd()-.5)*9,(rnd()-.5)*9],d:1+rnd()*9});im.setColorAt(j,cq.set(q.cols[j%q.cols.length]));}im.instanceColor.needsUpdate=true;LV[i].spill={im,pd};}
  return LV[i];}
// ---------- decalque da palavra (projeção a partir da câmara) ----------
const camPos=new THREE.Vector3(0,CAMY,CAMZ);
function makeDecal(lv,A){rig.updateMatrixWorld(true);lv.whole.updateMatrixWorld(true);const body=lv.body;
  // ponto da palavra: raio da câmara para o centro do objeto à altura wordY
  const tgt=new THREE.Vector3(0,lv.wordY,0).applyMatrix4(rig.matrixWorld);tgt.x+=lv.wordDX||0;const rc=new THREE.Raycaster(camPos.clone(),tgt.clone().sub(camPos).normalize());lv.whole.visible=true;
  const hit=rc.intersectObject(body,false)[0];const CC=hit?hit.point:tgt;const VD=camPos.clone().sub(CC).normalize();const RT=new THREE.Vector3(1,0,0);RT.addScaledVector(VD,-VD.x).normalize();const UP=new THREE.Vector3().crossVectors(VD,RT).negate();
  const S2=lv.S2||2.4;const geo=body.geometry.clone();const p=geo.attributes.position,uv=new Float32Array(p.count*2);const v=new THREE.Vector3();
  for(let q=0;q<p.count;q++){v.fromBufferAttribute(p,q).applyMatrix4(body.matrixWorld).sub(CC);uv[q*2]=v.dot(RT)/S2+0.5;uv[q*2+1]=-v.dot(UP)/S2+0.5;}geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.clearGroups();
  const [cv,g]=mkcv(1024,1024);g.clearRect(0,0,1024,1024);let fpx=230;g.font=`400 ${fpx}px Anton`;const mw=1024*0.6,w0=g.measureText(A.word).width;if(w0>mw)fpx*=mw/w0;
  g.font=`400 ${fpx}px Anton`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=fpx*0.13;g.strokeStyle=A.edge;g.strokeText(A.word,512,512);g.fillStyle=A.ink;g.fillText(A.word,512,512);
  const t=tex(cv);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  const m=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({map:t,transparent:true,roughness:0.35,clearcoat:0.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
  m.matrixAutoUpdate=false;if(body.matrixAutoUpdate)body.updateMatrix();m.matrix.copy(body.matrix);m.renderOrder=3;lv.whole.add(m);lv.decal=m;m.visible=false;lv.whole.visible=false;}

// ---------- líquido (campo de distâncias → marching cubes) ----------
const lavaM=phys({color:0xffffff,roughness:0.16,clearcoat:1,clearcoatRoughness:0.05,envMapIntensity:0.9,side:THREE.DoubleSide});let mc=null,MR=88,MS=0.98,MC0=[-0.52,0.80,0.02];
function mkMC(res,s,ctr){MR=res;MS=s;MC0=ctr;mc=new MarchingCubes(res,lavaM,false,false,180000);mc.isolation=80;mc.scale.setScalar(s);mc.position.set(...ctr);mc.castShadow=true;mc.receiveShadow=true;mc.frustumCulled=false;rig.add(mc);}
const smn=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*0.25;};
const sEl=(x,y,z,a,b,d)=>{const k0=Math.sqrt((x/a)**2+(y/b)**2+(z/d)**2),k1=Math.sqrt((x/a/a)**2+(y/b/b)**2+(z/d/d)**2);return k1<1e-6?-Math.min(a,b,d):k0*(k0-1)/k1;};
const sCap=(x,y,z,A0,B0,ra,rb)=>{const bx=B0[0]-A0[0],by=B0[1]-A0[1],bz=B0[2]-A0[2],px=x-A0[0],py=y-A0[1],pz=z-A0[2];const h=cl((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz+1e-9));return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-(ra+(rb-ra)*h);};
function field(fn){const F=mc.field,S=MR,hs=S/2,cell=MS/hs;for(let k=0;k<S;k++){const z=MC0[2]+(k-hs)*cell;for(let j=0;j<S;j++){const y=MC0[1]+(j-hs)*cell;for(let i=0;i<S;i++){const id=S*S*k+S*j+i;if(i<2||j<2||k<2||i>S-3||j>S-3||k>S-3||y<-0.12){F[id]=0;continue;}const d=fn(MC0[0]+(i-hs)*cell,y,z),v=80-d*420;F[id]=v;let n=Math.floor(Math.abs(d)*0.55/cell)-1;while(n-->0&&i+1<=S-3){i++;F[S*S*k+S*j+i]=v;}}}}mc.update();}
const pud=(x,y,z,R_,h,sd)=>{const a=Math.atan2(z,x);const rr=R_*(1+0.10*Math.sin(a*3+sd)+0.07*Math.sin(a*5+sd*2.1)+0.05*Math.sin(a*8+sd));return sEl(x,y,z,rr,h,rr);};
function ooze(lv,kf,seed){const t=Math.max(0,(kf-2)/30);const yc=lv.cy*0.98,[ry,rz]=lv.cr;const e1=K.ease(cl(t/0.28));
  const run=[[-0.24,0.09,0.07],[0.03,0.0,0.13],[0.27,0.05,0.085],[-0.07,0.14,0.06]].map(([z,dl,r])=>{const tt=Math.max(0,t-dl-0.03);const y=Math.max(0.03,yc-ry*0.55-(1.1*tt+3.2*tt*tt));return {a:[-0.05,yc-ry*0.3,z],b:[-0.10-0.05*cl(tt*3),y,z*1.08],r:r*(0.4+0.6*cl(tt*6)),on:tt>0};});
  const pt=Math.max(0,t-0.24);const PRd=0.02+0.70*(1-Math.exp(-pt*2.6)),PH=0.085*cl(pt*8);
  field((x,y,z)=>{let d=sEl(x,y-yc+0.05*e1,z,0.03+0.12*e1,ry*(0.86+0.08*e1),rz*(0.86+0.06*e1));if(x>-0.4)for(const s of run)if(s.on)d=smn(d,sCap(x,y,z,s.a,s.b,s.r,s.r*1.1),0.12);if(PH>0.004&&y<0.35)d=smn(d,pud(x+0.26+0.2*PRd,y,z-0.06,PRd,PH,seed),0.10);return d;});}
// gomos: monte ao centro que abate + línguas a sair pelas fendas + poça
function mound(lv,kf,seed){const t=Math.max(0,(kf-1)/30);const yc=lv.cy,[ry,rz]=lv.cr;const e1=K.ease(cl(t/0.9));const h=ry*(1.35-0.70*e1),r=rz*(0.80+0.55*e1);const Rr=lv.rad;
  const tg=lv.th.map((a,q)=>{const tt=Math.max(0,t-0.06-q%3*0.05);const L=Rr*(q?1.28:1.62)*(1-Math.exp(-tt*4.2));const x=Math.cos(a)*L,z=Math.sin(a)*L;return {a:[0,h*1.1,0],m:[x*0.62,Math.max(0.07,h*0.9*(1-L/(Rr*1.3))),z*0.62],b:[x,0.05,z],r:q?0.11+0.05*Math.sin(q*2.3+seed):0.21,on:tt>0};});
  const pt=Math.max(0,t-0.22),PRd=Rr*0.7+Rr*0.62*(1-Math.exp(-pt*2.4)),PH=0.075*cl(pt*7);
  field((x,y,z)=>{let d=sEl(x,y-h*0.85,z,r,h,r);for(const s of tg)if(s.on)d=smn(d,Math.min(sCap(x,y,z,s.a,s.m,s.r*0.9,s.r*1.1),sCap(x,y,z,s.m,s.b,s.r*1.1,s.r)),0.14);if(PH>0.004&&y<0.3)d=smn(d,pud(x,y,z,PRd,PH,seed),0.1);return d;});}
const BS=[];for(let q=0;q<13;q++)BS.push({a:q/13*2*PI+rnd()*0.4,h:rnd(),v:0.7+rnd()*0.9,r:0.10+rnd()*0.10});
// salpico: gotas balísticas + poça (y0 altura, sp velocidade, up impulso, R raio final)
function burst(lv,kf,seed,{y0=0.3,sp=1.6,up=1.8,R:RR=1.15,k0=1,core=0.4}={}){const t=Math.max(0,(kf-k0)/30);const B=BS.map(b=>{const land=(b.h*up+Math.sqrt((b.h*up)**2+19.6*y0))/9.8;const tl=Math.min(t,land);const x=Math.cos(b.a)*b.v*sp*(tl+0.04),z=Math.sin(b.a)*b.v*sp*(tl+0.04),y=Math.max(0.03,y0+b.h*up*tl-4.9*tl*tl);const g=cl((t-land)/0.25);return [x,y,z,b.r*(1-0.35*g),b.r*(1-0.75*g)];});
  const co=core*Math.exp(-t*5),PRd=0.1+RR*(1-Math.exp(-t*4.6)),PH=0.10*cl(t*14)*(0.75+0.25*Math.exp(-t*3));
  field((x,y,z)=>{let d=pud(x,y,z,PRd,Math.max(0.02,PH),seed);if(co>0.05)d=smn(d,Math.hypot(x,y-y0*Math.exp(-t*4),z)-co,0.15);for(const b of B){const e=sEl(x-b[0],y-b[1],z-b[2],b[3],b[4],b[3]);if(e<d+0.2)d=smn(d,e,0.13);}return d;});}
const STR=[[0.16,0.17,0.0,0.055],[-0.10,-0.08,0.10,0.07],[0.03,-0.24,0.18,0.045]].map(q=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),lavaM);m.castShadow=true;m.frustumCulled=false;m.visible=false;rig.add(m);return {q,m};});
function strands(lv,kf,e){const t=Math.max(0,(kf-2)/30);const L=lv.halves[1].grp,Rg=lv.halves[0].grp;for(const {q:[dy,z,dl,r0],m} of STR){const p=cl(t/(0.42+dl));m.visible=p<1&&e>0.05;if(!m.visible)continue;
    const a=Rg.localToWorld(new THREE.Vector3(-0.02,lv.cy+dy,z)),b=L.localToWorld(new THREE.Vector3(-0.02,lv.cy+dy*0.8,z*0.8));rig.worldToLocal(a);rig.worldToLocal(b);const sag=0.04+0.55*p*p;const pts=[];for(let i=0;i<=10;i++){const u=i/10;const v=a.clone().lerp(b,u);v.y=Math.max(0.03,v.y-sag*4*u*(1-u));pts.push(v);}
    const cv=new THREE.CatmullRomCurve3(pts),NS=60,NR=14;const g=new THREE.TubeGeometry(cv,NS,1,NR,false);const P=g.attributes.position,N=g.attributes.normal;for(let i=0;i<=NS;i++){const u=i/NS,c0=cv.getPointAt(u);const w=2*Math.abs(u-0.5);const rr=Math.max(0.0004,r0*((1-p)*(1-p)*(0.55-0.25*p)+(w**3)*(1-0.55*p)*0.9));for(let j2=0;j2<=NR;j2++){const id=i*(NR+1)+j2;P.setXYZ(id,c0.x+N.getX(id)*rr,c0.y+N.getY(id)*rr,c0.z+N.getZ(id)*rr);}}m.geometry.dispose();m.geometry=g;}}
// ---------- salpicos pequenos e confetti ----------
const NP=34;const pmt=phys({roughness:0.16,clearcoat:1});const parts=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,3),pmt,NP);parts.frustumCulled=false;parts.castShadow=true;rig.add(parts);const PD=[];for(let q=0;q<NP;q++)PD.push({z:(rnd()-.5)*1.0,vx:(rnd()-.55)*2.8,vy:0.8+rnd()*2.4,vz:(rnd()-.4)*2,y:rnd(),td:1+rnd()*4,s:rnd()*rnd(),c:rnd()});
const NC=200;const conf=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,0.55),new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:0.35,metalness:0.2}),NC);conf.frustumCulled=false;conf.visible=false;scene.add(conf);const CD=[];{const cc=(O.confetti||['#ffd23f','#ff4d8d','#2bd6c8','#7a5cff','#ffffff','#ff7a2b']).map(x=>new THREE.Color(x));for(let q=0;q<NC;q++){const a=rnd()*2*PI,e=rnd()*1.3-0.25,v=2.2+rnd()*4.2;CD.push({v:[Math.cos(a)*Math.cos(e)*v,Math.sin(e)*v+1.6,Math.sin(a)*Math.cos(e)*v*0.8],r:[rnd()*6,rnd()*6,rnd()*6],w:[(rnd()-.5)*14,(rnd()-.5)*14,(rnd()-.5)*8],s:0.05+rnd()*0.06});conf.setColorAt(q,cc[q%cc.length]);}}
const DM=new THREE.Object3D(),col=new THREE.Color();
function confetti(kf,y0){const t=Math.max(0,kf/30);const k=3.0,dr=(1-Math.exp(-k*t))/k;CD.forEach((d,q)=>{const y=y0+d.v[1]*dr-1.15*t-0.4*t*t;const fl=y<0.02;DM.position.set(d.v[0]*dr+0.05*Math.sin(t*7+q),Math.max(0.02,y),d.v[2]*dr);if(fl)DM.rotation.set(-PI/2,0,d.r[2]);else DM.rotation.set(d.r[0]+d.w[0]*t,d.r[1]+d.w[1]*t,d.r[2]+d.w[2]*t);DM.scale.setScalar(d.s);DM.updateMatrix();conf.setMatrixAt(q,DM.matrix);});conf.instanceMatrix.needsUpdate=true;}
function chunks(lv,kf,{k0=1,sp=1,up=1,drag=0.8,y0=0}={}){const {im,pd,flat}=lv.chunks;const t=Math.max(0,(kf-k0)/30);im.visible=kf>=k0;if(!im.visible)return;pd.forEach((d,q)=>{const s=d.s,vy=d.v.y*up,py=d.p.y+y0;const land=(vy+Math.sqrt(Math.max(0,vy*vy+19.6*Math.max(0.001,py-s*0.4))))/9.8;const tl=Math.min(t,land),dr=(1-Math.exp(-drag*tl))/drag;
    DM.position.set(d.p.x+d.v.x*sp*dr,Math.max(s*0.35,py+vy*tl-4.9*tl*tl),d.p.z+d.v.z*sp*dr);DM.rotation.set(d.r[0]+d.w[0]*tl,d.r[1]+d.w[1]*tl,d.r[2]+d.w[2]*tl);DM.scale.set(s,flat?s*0.9:s,flat?s*0.18:s);DM.updateMatrix();im.setMatrixAt(q,DM.matrix);});im.instanceMatrix.needsUpdate=true;}
const TOOL={knife,spoon,press,hammer};
function calib(lv,i,tool,mechName){const T=TOOL[tool];T.position.set(0,0,0);T.visible=true;rig.updateMatrixWorld(true);T.updateMatrixWorld(true);lv.whole.visible=true;lv.whole.updateMatrixWorld(true);const rc=new THREE.Raycaster();const v=new THREE.Vector3(),o=new THREE.Vector3(),dn=new THREE.Vector3(0,-1,0);let g=1e9,cp=null,kmin=1e9;
  if(tool==='press'){let m=-1e9;lv.whole.traverse(q=>{if(q.isMesh&&q.geometry.attributes.position){q.geometry.computeBoundingBox();const b=q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld);m=Math.max(m,b.max.y);}});g=-m;kmin=0;cp=new THREE.Vector3(0,m,0);}
  else{const src=tool==='knife'?[blade]:[];if(!src.length)T.traverse(q=>{if(q.isMesh)src.push(q);});const cand=[];for(const m of src){const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){if(tool==='knife'&&q%25>2)continue;v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);kmin=Math.min(kmin,v.y);cand.push([v.x,v.y,v.z]);}}
    cand.sort((a,b)=>a[1]-b[1]);const use=tool==='knife'?cand:cand.filter((_,q)=>q<900&&q%2===0);for(const [x,y,z] of use){o.set(x,20,z);rc.set(o,dn);const h=rc.intersectObjects(lv.meshes,false)[0];if(!h)continue;const gap=y-h.point.y;if(gap<g){g=gap;cp=h.point.clone();}}}
  lv.YC=-g;lv.KMIN=kmin;lv.whole.visible=false;T.visible=false;console.error('CAL '+JSON.stringify({i,YC:+lv.YC.toFixed(3),top:+lv.top.toFixed(3)}));}
// ---------- final ----------
function finish(F){const mech=F.mech;const T=TOOL[mech];cam.updateMatrixWorld(true);LV.forEach((lv,i)=>{makeDecal(lv,attempts[i]);if(T)calib(lv,i,mech);});
  if(mech==='knife')mkMC(88,0.98,[-0.52,0.80,0.02]);else mkMC(96,F.mcS||1.55,[0,(F.mcS||1.55)-0.16,0]);
  let cur=-1,lv=null,A=attempts[0],handleOn=true;
  function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];LV.forEach((l,q)=>{l.whole.visible=q===i;l.halves.forEach(h=>h.grp.visible=false);(l.wedges||[]).forEach(h=>h.grp.visible=false);if(l.chunks)l.chunks.im.visible=false;if(l.spill)l.spill.im.visible=false;});lv=LV[i];if(mech==='knife'&&lv.halves[0])lv.halves[0].grp.add(mc);
    if(A.lava!==undefined){lavaM.color.setHex(A.lava);lavaM.emissive.setHex(A.lava);lavaM.emissiveIntensity=A.glow??0.12;lavaM.roughness=A.lr??0.16;lavaM.metalness=A.lm||0;}
    for(let q=0;q<NP;q++){col.setHex(A.pal[PD[q].c<0.7?0:PD[q].c<0.87?1%A.pal.length:2%A.pal.length]);parts.setColorAt(q,col);}parts.instanceColor.needsUpdate=true;}
  const DH=F.dropH||1.25,s0=F.s0||0.55;
  function draw(st){const Tm=st.f/st.fps,i=st.i;setLevel(i);if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
    scene.environmentRotation.y=0.6+Math.sin(Tm/10*2*PI)*0.35;
    let mode='whole',u=0,kf=0;// u: 0 longe → 1 toque
    if(st.phase==='approach')u=st.u;else if(st.phase==='contact')u=1;else if(st.phase==='next')u=0;else if(st.phase==='after'){mode='cut';kf=st.k;}
    else{const p=st.rw/0.7,kfs=st.k-st.rw*11;if(p<0.5){kf=1+(Math.min(kfs,26)-1)*(1-p/0.5);mode='cut';}else u=1-K.inout((p-0.5)/0.5);}
    const cut=mode==='cut';const W_=lv.whole;W_.position.set(0,0,0);W_.rotation.set(0,0,0);let sc=st.phase==='next'?0.7+0.3*K.ease(st.w):1;W_.scale.setScalar(sc);W_.visible=true;lv.decal.visible=st.phase==='contact';
    mc.visible=false;conf.visible=false;for(const s of STR)s.m.visible=false;lv.halves.forEach(h=>h.grp.visible=false);(lv.wedges||[]).forEach(h=>h.grp.visible=false);if(lv.chunks)lv.chunks.im.visible=false;
    const hasL=A.lava!==undefined;const frac=A.frac||'none';
    if(T){T.visible=true;let y=lv.YC+D*(1-u);const fl=0.003-lv.KMIN,TL_={knife:[1,5,6,9],spoon:[1,6,17,12],press:[1,11,18,10],hammer:[0,3,7,10]}[mech];const low=mech==='knife'?fl:mech==='spoon'?fl+(lv.YC-fl)*0.42:mech==='press'?fl+(frac==='chunk'?0.10:0.17):fl+0.06;
      if(cut){const [a,b,h,l]=TL_;if(kf<=a)y=lv.YC-(mech==='knife'?0.12*kf:0);else if(kf<=b)y=lv.YC-(lv.YC-low)*(mech==='press'?K.inout((kf-a)/(b-a)):K.ease((kf-a)/(b-a)));else if(kf<=h)y=low;else y=low+(lv.YC+D-low)*K.inout(Math.min(1,(kf-h)/l));}
      T.position.set(0,y,0);if(mech==='hammer')T.rotation.z=cut?0.35*K.inout(cl((kf-7)/10)):0.35*(1-u);if(mech==='spoon')T.rotation.z=cut?0.10*K.ease(cl(kf/8)):0;T.updateMatrixWorld(true);
      if(mech==='press'&&cut&&frac!=='chunk'){const sy=Math.max(0.1,(y-fl)/lv.YC);const sx=1+(1-sy)*0.42;W_.scale.set(sx,sy,sx);}
      if(mech==='press'&&cut&&frac==='chunk'&&kf<3){const sy=(y-fl)/lv.YC;W_.scale.set(1+(1-sy)*0.3,sy,1+(1-sy)*0.3);}}
    if(mech==='drop'){const y=DH*(1-u*u);if(!cut){W_.position.y=y;W_.rotation.set((A.tilt||0.5)*(1-u),0,(A.tilt||0.5)*0.7*(1-u));if(st.phase==='next')W_.position.y=DH;}
      else if(frac==='none'){const q=0.32*Math.exp(-kf/9)*Math.sin(kf*0.5);W_.scale.set(1+q*0.5,1-q,1+q*0.5);}}
    if(mech==='ball'){W_.position.y=(F.base||0)+(cut?0:DH*(1-u));W_.rotation.y=Tm*0.6;if(st.phase==='contact')W_.rotation.y=0;}
    if(mech==='inflate'){const g=s0+(1-s0)*u;const pu=st.phase==='approach'?0.02*Math.sin(st.k*1.1)*(1-u):0;if(!cut)W_.scale.setScalar(sc*(st.phase==='next'?s0/1*(0.7+0.3*K.ease(st.w)):1)*(st.phase==='next'?1:(g+pu)));}
    if(mech==='dart'){dart.visible=true;const yh=lv.cy,X0=-(lv.hx||lv.rad);if(cut)dart.position.set(X0+Math.min(3.4,0.35*kf),yh-0.004*kf*kf,0);else dart.position.set(X0-1.05*(1-u)*(1.0),yh+0.0,0);if(cut&&kf>9)dart.visible=false;}
    // ----- partir -----
    const kb={knife:2,spoon:1,press:frac==='chunk'?3:99,hammer:1,drop:0,inflate:0,dart:1}[mech];
    if(cut&&kf>kb&&frac!=='none'){W_.visible=false;
      if(frac==='halves'){const e=K.ease(Math.min(1,(kf-2)/10));for(const h of lv.halves){h.grp.visible=true;if(h.sg<0){h.grp.position.set(-0.58*e,0,-0.46*e);h.grp.rotation.set(0,-0.25*e,0);}else{h.grp.position.set(0.36*e,0,0);h.grp.rotation.set(0,0.5*e,0);}h.grp.updateMatrixWorld(true);h.plane.copy(h.local).applyMatrix4(h.grp.matrixWorld);}rig.updateMatrixWorld(true);if(hasL){ooze(lv,kf,i*1.7+0.6);mc.visible=true;strands(lv,kf,e);}}
      if(frac==='wedge'){const e=K.ease(cl((kf-kb)/(mech==='drop'?7:12)));const op=A.open??(mech==='drop'?1:0.62);for(const w of lv.wedges){w.grp.visible=true;const pv=lv.rad*0.45;const ax=new THREE.Vector3(w.dir.z,0,-w.dir.x);const M=new THREE.Matrix4().makeTranslation(w.dir.x*(pv+0.42*op*e*(0.8+0.4*w.j)),0,w.dir.z*(pv+0.42*op*e*(0.8+0.4*w.j))).multiply(new THREE.Matrix4().makeRotationAxis(ax,(0.55+0.2*w.j)*op*e)).multiply(new THREE.Matrix4().makeTranslation(-w.dir.x*pv,0.03*e,-w.dir.z*pv));w.grp.matrixAutoUpdate=false;w.grp.matrix.copy(M);w.grp.updateMatrixWorld(true);w.pl.forEach((p,q)=>p.copy(w.lc[q]).applyMatrix4(w.grp.matrixWorld));}
        if(hasL){if(mech==='drop')burst(lv,kf,i*1.7+0.6,{y0:lv.cy*0.7,sp:1.9,up:2.4,R:1.2,k0:0,core:lv.cr[1]*0.9});else mound(lv,kf,i*1.7+0.6);mc.visible=true;}}
      if(frac==='chunk'){chunks(lv,kf,{k0:kb,...({hammer:{sp:1.5,up:1.15},press:{sp:2.1,up:0.55},drop:{sp:1.35,up:1.1},inflate:{sp:3.6,up:1.5,drag:2.6},dart:{sp:2.4,up:1.0,drag:2}}[mech]),...(A.ck||{})});
        if(hasL){burst(lv,kf,i*1.7+0.6,{y0:mech==='press'?0.2:lv.cy*0.8,sp:mech==='press'?2.0:1.5,up:mech==='press'?0.9:1.9,R:A.pR||1.05,k0:kb,core:A.core??0.45});mc.visible=true;}}}
    if(mech==='press'&&cut&&frac!=='chunk'&&hasL&&kf>=3){burst(lv,kf,i*1.7+0.6,{y0:0.24,sp:3.1,up:1.1,R:1.55,k0:3,core:0.05});mc.visible=true;}
    if(lv.spill){const {im,pd}=lv.spill;im.visible=cut&&kf>2;if(im.visible){pd.forEach((d,q)=>{const t=Math.max(0,(kf-2-d.d)/30);const land=(d.v.y+Math.sqrt(d.v.y*d.v.y+19.6*Math.max(0.01,d.p.y-d.s)))/9.8,tl=Math.min(t,land);DM.position.set(d.p.x+d.v.x*tl,Math.max(d.s,d.p.y+d.v.y*tl-4.9*tl*tl),d.p.z+d.v.z*tl);DM.rotation.set(d.r[0]+d.w[0]*tl,d.r[1]+d.w[1]*tl,d.r[2]);DM.scale.setScalar(d.s);DM.updateMatrix();im.setMatrixAt(q,DM.matrix);});im.instanceMatrix.needsUpdate=true;}}
    if(cut&&A.confetti){confetti(kf,lv.cy+0.1);conf.visible=true;}
    parts.visible=cut&&kf>=1&&A.drops!==false;
    if(parts.visible){PD.forEach((d,q)=>{const tt=Math.max(0,(kf-d.td)/30),born=kf>=d.td;const s=0.010+0.034*d.s;const y0=lv.cy*(0.8+0.6*d.y);let y=y0+d.vy*tt-4.9*tt*tt,tl=tt;if(y<s*0.4){tl=(d.vy+Math.sqrt(d.vy*d.vy+19.6*y0))/9.8;y=s*0.35;}const land=tl<tt;const fx=mech==='knife'?0.8:1.25;DM.position.set(-0.1+d.vx*tl*fx,born?y:-5,d.z*0.6+d.vz*tl*fx);DM.rotation.set(0,0,0);DM.scale.set(s*(land?1.7:1),s*(land?0.45:1+Math.min(0.8,tt*2)),s*(land?1.7:1));DM.updateMatrix();parts.setMatrixAt(q,DM.matrix);});parts.instanceMatrix.needsUpdate=true;}
    if(F.tick)F.tick(st,{cut,kf,u,lv,T:Tm});
    const sa={hammer:0.06,drop:0.045,press:0.02}[mech]||0.02;const shk=cut&&kf>=1&&kf<7?(7-kf)/6*sa:0;let pz=1,pl=0;if(F.push){const far=1.07,nr=F.near??0.84;const ek=K.inout(cl((kf-2)/16));if(mode==='whole')pz=far+(1-far)*u*u;else pz=1+(nr-1)*ek;if(st.phase==='rewind'){const p=st.rw/0.7;const z0=nr;pz=z0+(far-z0)*K.inout(cl(p));}if(st.phase==='next')pz=far;pl=pz<1?(1-pz)/(1-nr)*(F.dip??-0.16):0;}
    cam.position.set(Math.sin(st.f*2.1)*shk,LOOKY+pl+(CAMY-LOOKY)*pz+Math.cos(st.f*2.7)*shk,CAMZ*pz);cam.lookAt(0,LOOKY+pl,0);R.render(scene,cam);paint();
    if(mech==='inflate'&&cut&&kf<=2&&st.phase==='after'){c.fillStyle=`rgba(255,255,255,${0.35*(1-(kf-1)/2)})`;c.fillRect(0,0,W,H);}}
  const LC=F.label||['#ffd23f','#111'];
  function paint(){c.drawImage(R.domElement,0,0);const v=F.vig||'0,8,12';{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(${v},0.55)`);g.addColorStop(0.22,`rgba(${v},0.10)`);g.addColorStop(0.62,`rgba(${v},0)`);g.addColorStop(1,`rgba(${v},0.6)`);c.fillStyle=g;c.fillRect(0,0,W,H);}
    if(!handleOn)return;c.save();c.font='400 50px Anton';const t=A.name,w=c.measureText(t).width+52,x=(W-w)/2,y=1228,h=76;c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=16;c.fillStyle=LC[0];c.beginPath();c.roundRect(x,y,w,h,16);c.fill();c.shadowBlur=0;c.fillStyle=LC[1];c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,y+h/2+3);c.restore();
    c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,1834);c.restore();}
  const q=F.askStyle||{};return {badge:F.badge,slots:F.slots,tag:F.tag,tension:true,clean:true,h2:F.h2,askStyle:q,ask:`${F.ask}<br><span style="font-size:32px">${F.sub||`the secret word only shows at <b style="color:${F.zc||'#d6141f'}">0ms</b> 👀`}</span>`,attempts,draw};}
return {yaw:O.yaw??0.62,THREE,obj,finish,body,paintGeo,lathe,rbox,at,pores,phys,vc,mix,fbm,vn,crack,sst,cl,rnd,props,rig,scene,mkcv,tex,LV,cam,R,put,woodTex,PI};}
