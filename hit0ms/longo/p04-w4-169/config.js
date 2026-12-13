// Mundo 4 "THE PRESS" do vídeo longo (níveis 31–40) — PRENSA HIDRÁULICA em 3D (three.js). Cena nova (não vem do aprox).
// Uma prensa industrial (colunas de aço, cabeça com riscas amarelas/pretas, pistão) desce sobre um objeto numa bigorna de aço.
// 0ms = o frame em que a face de baixo da cabeça toca exatamente no topo do objeto (topo medido pela bounding box).
// Nesse frame a letra/palavra aparece num autocolante na bigorna. Depois a prensa continua até baixo e o objeto esmaga:
//   tomate → rebenta (polpa achatada + sementes/sumo a voar + mancha), gelatina → achata e treme, lata → amarrota e espirra,
//   ovo dourado (boss) → casca estilhaça, gema escorre.
// LEVELS mapeia os 10 níveis nos tipos de objeto; usado também no short vertical (W<H → câmara de retrato).
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export default (K)=>{const {c,W,H}=K;const PI=Math.PI;const LAND=W>H;
const LEVELS=(window.__LEVELS||['tomato','jelly','can','tomato','jelly','can','tomato','jelly','can','egg']);
const LETTER=window.__LETTER||'I';
const attempts=LEVELS.map((k,i)=>({kind:k,word:i===LEVELS.length-1?LETTER:'PERFECT'}));
const JCOL=[['#ff2a6a','#c0003a'],['#2ad4ff','#0080c0'],['#8aff2a','#30a000']];
// ---------- renderer / cena ----------
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.8;
const rnd=(()=>{let s=31;return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};})();
function tex(cv,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#1a1d24');gr.addColorStop(.6,'#2a2620');gr.addColorStop(1,'#0c0b0a');g.fillStyle=gr;g.fillRect(0,0,512,512);
  for(let i=0;i<26;i++){const x=rnd()*512,y=60+rnd()*220,r=8+rnd()*26;const rg=g.createRadialGradient(x,y,0,x,y,r);const a=0.05+rnd()*0.12;rg.addColorStop(0,`rgba(255,190,110,${a})`);rg.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();}
  scene.background=tex(cv);}
const CAMP=LAND?new THREE.Vector3(0,2.9,11.6):new THREE.Vector3(0,3.6,12.2),LOOK=LAND?new THREE.Vector3(0,1.25,0):new THREE.Vector3(0,0.75,0);
const cam=new THREE.PerspectiveCamera(LAND?23:27,W/H,0.1,100);cam.position.copy(CAMP);cam.lookAt(LOOK);
const key=new THREE.DirectionalLight(0xfff0dc,3.2);key.position.set(-4,9,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-5,right:5,top:6,bottom:-3});key.shadow.radius=4;key.shadow.bias=-0.0004;scene.add(key);
const rim=new THREE.DirectionalLight(0x9fc4ff,2.0);rim.position.set(5,4,-5);scene.add(rim);
const fill=new THREE.DirectionalLight(0xffd8b0,0.6);fill.position.set(3,1,7);scene.add(fill);
const warn=new THREE.PointLight(0xff5a1a,0,8,2);warn.position.set(0,2.6,1.6);scene.add(warn);
const mesh=(g,m,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o;};
// ---------- prensa ----------
let brushed;{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');g.fillStyle='#6a6a6a';g.fillRect(0,0,512,512);
  for(let i=0;i<900;i++){const v=60+Math.floor(rnd()*120);g.fillStyle=`rgba(${v},${v},${v},${0.15+rnd()*0.3})`;g.fillRect(rnd()*600-80,rnd()*512,60+rnd()*300,0.7+rnd()*1.2);}brushed=tex(cv,false);brushed.wrapS=brushed.wrapT=THREE.RepeatWrapping;}
const steel=new THREE.MeshPhysicalMaterial({color:0xb8bec8,metalness:1,roughness:0.28,roughnessMap:brushed,envMapIntensity:1.6,clearcoat:0.3});
const dark=new THREE.MeshPhysicalMaterial({color:0x2a2d33,metalness:0.8,roughness:0.45,envMapIntensity:1.2});
let hazard;{const cv=document.createElement('canvas');cv.width=1024;cv.height=180;const g=cv.getContext('2d');g.fillStyle='#ffc400';g.fillRect(0,0,1024,180);g.fillStyle='#111';
  for(let x=-200;x<1200;x+=110){g.beginPath();g.moveTo(x,180);g.lineTo(x+55,180);g.lineTo(x+55+90,0);g.lineTo(x+90,0);g.closePath();g.fill();}
  g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<300;i++)g.fillRect(rnd()*1024,rnd()*180,2+rnd()*6,1+rnd()*3);hazard=tex(cv);}
const hazM=new THREE.MeshPhysicalMaterial({map:hazard,roughness:0.5,metalness:0.2,clearcoat:0.4});
const floor=mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x2c2a28,roughness:0.9}),false);floor.rotation.x=-PI/2;floor.position.y=-0.42;scene.add(floor);
const BW=4.2,BD=3.0;const base=mesh(new THREE.BoxGeometry(BW,0.42,BD),steel);base.position.y=-0.21;scene.add(base);   // topo da bigorna = y 0
for(const sx of [-1,1]){const col=mesh(new THREE.CylinderGeometry(0.2,0.2,7,32),steel);col.position.set(sx*1.85,3.0,-0.6);scene.add(col);
  const nut=mesh(new THREE.CylinderGeometry(0.32,0.32,0.18,6),dark);nut.position.set(sx*1.85,0.09,-0.6);scene.add(nut);}
const head=new THREE.Group();scene.add(head);
const HW=3.3,HT=0.5,HD=1.75;
{const mats=[dark,dark,dark,dark,hazM,dark];const b=mesh(new RoundedBoxGeometry(HW,HT,HD,4,0.04),dark);head.add(b);b.position.y=HT/2;
  const strip=mesh(new THREE.PlaneGeometry(HW-0.1,HT-0.12),hazM,false);strip.position.set(0,HT/2,HD/2+0.003);head.add(strip);
  const plate=mesh(new THREE.BoxGeometry(HW-0.2,0.06,HD-0.2),steel);plate.position.y=0.03;head.add(plate);
  const pis=mesh(new THREE.CylinderGeometry(0.42,0.42,6,48),steel);pis.position.y=HT+3;head.add(pis);
  for(const sx of [-1,1]){const sl=mesh(new THREE.CylinderGeometry(0.27,0.27,HT+0.1,24),dark);sl.position.set(sx*1.85,HT/2,-0.6);head.add(sl);}}
// cabeça: y = face de baixo
// ---------- objetos ----------
const objs={};
{// tomate
  const G=new THREE.Group();const m=new THREE.MeshPhysicalMaterial({color:0xe0200c,roughness:0.22,clearcoat:1,clearcoatRoughness:0.08,sheen:0.2});
  const g=new THREE.SphereGeometry(0.78,96,64);{const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const a=Math.atan2(z,x);const lobe=1+0.035*Math.cos(5*a)*(1-Math.abs(y)/0.78);p.setXYZ(q,x*lobe,y*0.82,z*lobe);}g.computeVertexNormals();}
  const body=mesh(g,m);body.position.y=0.78*0.82;G.add(body);
  const sm=new THREE.MeshStandardMaterial({color:0x2e7a1e,roughness:0.6});for(let k=0;k<6;k++){const l=mesh(new THREE.ConeGeometry(0.06,0.38,6),sm);l.rotation.z=PI/2-0.25;l.rotation.y=k*PI/3;l.position.y=1.28;const gg=new THREE.Group();gg.add(l);gg.rotation.y=k*PI/3;l.position.set(0.16,1.27,0);G.add(gg);}
  const st=mesh(new THREE.CylinderGeometry(0.035,0.05,0.22,8),sm);st.position.y=1.38;G.add(st);
  const pulp=mesh(new THREE.SphereGeometry(1,48,24),new THREE.MeshPhysicalMaterial({color:0xd81a0a,roughness:0.35,clearcoat:0.8}));pulp.visible=false;scene.add(pulp);
  objs.tomato={G,body,pulp,h:0,partCols:['#ff2a10','#ffd040','#c01008','#ff6a40'],fin:0.12,burst:0.72,splat:'#b80c04'};}
{// gelatina
  const G=new THREE.Group();const m=new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:0.55,thickness:0.6,ior:1.36,roughness:0.08,clearcoat:1,attenuationDistance:1.2,attenuationColor:0xff0000,envMapIntensity:1.6,emissive:0x000000});
  const body=mesh(new RoundedBoxGeometry(1.35,1.15,1.35,6,0.16),m);body.position.y=1.15/2;G.add(body);
  objs.jelly={G,body,mat:m,h:0,partCols:['#ff4a8a'],fin:0.3,burst:9,splat:null};}
{// lata
  const G=new THREE.Group();let lab;{const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#ff2a2a');gr.addColorStop(1,'#a8000a');g.fillStyle=gr;g.fillRect(0,0,1024,512);
    g.fillStyle='#fff';g.font='900 190px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText('FIZZ!',512,250);g.fillStyle='#ffd23f';for(let i=0;i<30;i++){g.beginPath();g.arc(rnd()*1024,rnd()*512,4+rnd()*12,0,PI*2);g.fill();}lab=tex(cv);}
  const sideM=new THREE.MeshPhysicalMaterial({map:lab,metalness:0.55,roughness:0.25,clearcoat:1,clearcoatRoughness:0.05});
  const g=new THREE.CylinderGeometry(0.52,0.52,1.55,96,40,true);const body=mesh(g,sideM);body.position.y=1.55/2;G.add(body);
  const top=mesh(new THREE.CylinderGeometry(0.48,0.52,0.06,64),steel);top.position.y=1.55+0.03;G.add(top);const bot=mesh(new THREE.CylinderGeometry(0.52,0.46,0.06,64),steel);bot.position.y=-0.0;G.add(bot);
  objs.can={G,body,top,bot,base:Float32Array.from(g.attributes.position.array),h:0,partCols:['#a0521a','#ffe2b0','#c87830'],fin:0.32,burst:0.8,splat:'#7a3a10'};}
{// ovo dourado (boss)
  const G=new THREE.Group();const pr=[];for(let i=0;i<=60;i++){const t=i/60;const a=-PI/2+PI*t;const y=Math.sin(a);const r=Math.cos(a)*(1-0.18*y);pr.push(new THREE.Vector2(Math.max(0.001,r*0.62),(y+1)*0.78));}
  const m=new THREE.MeshPhysicalMaterial({color:0xffc83a,metalness:1,roughness:0.12,clearcoat:1,envMapIntensity:2.2});
  const body=mesh(new THREE.LatheGeometry(pr,96),m);G.add(body);
  const yolk=mesh(new THREE.SphereGeometry(1,48,24),new THREE.MeshPhysicalMaterial({color:0xffa400,roughness:0.15,clearcoat:1}));yolk.visible=false;scene.add(yolk);
  objs.egg={G,body,pulp:yolk,h:0,partCols:['#ffd23f','#ffb000','#fff2c0'],fin:0.1,burst:0.9,splat:'#fff4e0',shards:true};}
for(const k in objs){const o=objs[k];scene.add(o.G);o.G.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o.G);o.h=b.max.y;o.G.visible=false;}
// ---------- autocolante com a palavra/letra (na bigorna, à frente) ----------
const wordM=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false});
const sticker=new THREE.Mesh(new THREE.PlaneGeometry(2.7,0.92),wordM);sticker.rotation.x=-PI/2+0.35;sticker.position.set(0,0.17,1.42);sticker.renderOrder=5;scene.add(sticker);
const wordTex=w=>{const cv=document.createElement('canvas');cv.width=1024;cv.height=348;const g=cv.getContext('2d');g.fillStyle='#ffd23f';g.strokeStyle='#111';g.lineWidth=14;
  g.beginPath();g.roundRect(10,10,1004,328,46);g.fill();g.stroke();let fs=w.length<=1?250:200;g.font=`400 ${fs}px Anton`;const mw=900;const ww=g.measureText(w).width;if(ww>mw){fs*=mw/ww;g.font=`400 ${fs}px Anton`;}
  g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(w,512,150);g.font='700 44px Mono';g.fillStyle='#d6141f';g.fillText('★  0 ms  ★',512,292);return tex(cv);};
const words=attempts.map(a=>wordTex(a.word));
// ---------- splat (mancha) ----------
const splatTex=col=>{const cv=document.createElement('canvas');cv.width=512;cv.height=512;const g=cv.getContext('2d');g.fillStyle=col;
  for(let i=0;i<34;i++){const a=rnd()*PI*2,d=rnd()*150,r=20+rnd()*70*(1-d/200);g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,r,0,PI*2);g.fill();}
  for(let i=0;i<40;i++){const a=rnd()*PI*2,d=170+rnd()*80;g.beginPath();g.arc(256+Math.cos(a)*d,256+Math.sin(a)*d,3+rnd()*10,0,PI*2);g.fill();}return tex(cv);};
const splatM=new THREE.MeshPhysicalMaterial({transparent:true,roughness:0.15,clearcoat:1,depthWrite:false});const splat=new THREE.Mesh(new THREE.PlaneGeometry(1,1),splatM);splat.rotation.x=-PI/2;splat.position.y=0.006;splat.renderOrder=4;scene.add(splat);
const splatT={};for(const k in objs)if(objs[k].splat)splatT[k]=splatTex(objs[k].splat);
// ---------- partículas ----------
const NP=90;const pM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.25,clearcoat:1});
const parts=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),pM,NP);parts.castShadow=true;scene.add(parts);
const shardG=new THREE.InstancedMesh(new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({color:0xffc83a,metalness:1,roughness:0.15,clearcoat:1,envMapIntensity:2.2}),40);shardG.castShadow=true;scene.add(shardG);
const PL=[];for(let i=0;i<NP;i++){const a=rnd()*PI*2,sp=1.6+rnd()*3.2;PL.push({a,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp*0.7+1.3,vy:1.0+rnd()*3.6,s:0.05+Math.pow(rnd(),2)*0.11,ci:Math.floor(rnd()*4),td:rnd()*0.06,spin:rnd()*10});}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=new THREE.Vector3(),_s=new THREE.Vector3();
function ball(d,t,y0){let x=0,y=y0,z=0,vx=d.vx,vy=d.vy,vz=d.vz;const dt=1/120;for(let k=0;k<t;k+=dt){vy-=9.8*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;const fl=(Math.abs(x)<BW/2&&Math.abs(z)<BD/2)?0:-0.42;if(y<fl+d.s*0.5&&vy<0){y=fl+d.s*0.5;vy=-vy*0.28;vx*=0.6;vz*=0.6;}}return [x,y,z];}
// ---------- nível ----------
let cur=-1,O=null,TOP=1;const D=1.5;
function setLevel(i){if(cur===i)return;cur=i;const A=attempts[i];for(const k in objs){objs[k].G.visible=false;if(objs[k].pulp)objs[k].pulp.visible=false;}O=objs[A.kind];O.G.visible=true;TOP=O.h;
  if(A.kind==='jelly'){const jc=JCOL[i%3];O.mat.color.set(jc[0]);O.mat.attenuationColor.set(jc[1]);O.mat.emissive.set(jc[1]).multiplyScalar(0.35);O.partCols=[jc[0]];}
  const cols=O.partCols;for(let q=0;q<NP;q++)parts.setColorAt(q,new THREE.Color(cols[PL[q].ci%cols.length]));parts.instanceColor.needsUpdate=true;
  wordM.map=words[i];wordM.needsUpdate=true;if(O.splat){splatM.map=splatT[A.kind];splatM.needsUpdate=true;}
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,top:+TOP.toFixed(4)}));}
function squash(kind,sy,t){const o=objs[kind];const burst=sy<o.burst;let bt=-1;
  if(kind==='can'){const cr=1-sy;const p=o.body.geometry.attributes.position,b=o.base;for(let q=0;q<p.count;q++){const x=b[q*3],y=b[q*3+1],z=b[q*3+2];const a=Math.atan2(z,x);
      const n=Math.sin(a*7+y*9)*0.5+Math.sin(a*13-y*17)*0.3+Math.sin(y*31)*0.2;const r=1+cr*(0.28+0.14*n);p.setXYZ(q,x*r,y,z*r);}p.needsUpdate=true;o.body.geometry.computeVertexNormals();
    o.G.scale.set(1,sy,1);o.top.scale.set(1+cr*0.2,1,1+cr*0.2);}
  else if(kind==='jelly'){const w=t>0.12?Math.exp(-3*(t-0.12))*Math.sin(2*PI*6*(t-0.12))*0.08:0;const s=sy*(1+w);o.G.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s));}
  else{if(!burst){const s=sy;o.G.scale.set(1/Math.pow(s,0.6),s,1/Math.pow(s,0.6));o.G.visible=true;o.pulp.visible=false;}
    else{o.G.visible=false;o.pulp.visible=true;const hh=Math.max(0.03,sy*TOP*0.5);const rr=kind==='egg'?0.75+0.55*(1-sy):1.1+0.9*(1-sy);o.pulp.scale.set(rr,hh,rr*0.9);o.pulp.position.set(0,hh*0.95,0);}}
  return burst;}
function resetObj(kind){const o=objs[kind];o.G.scale.set(1,1,1);if(kind==='can'){const p=o.body.geometry.attributes.position;p.array.set(o.base);p.needsUpdate=true;o.body.geometry.computeVertexNormals();o.top.scale.set(1,1,1);}if(o.pulp)o.pulp.visible=false;}
let handleOn=true;
function draw(st){const i=st.i;setLevel(i);const kind=attempts[i].kind;
  if(!window.__patched){window.__patched=true;const h0=window.hideUI;window.hideUI=()=>{h0&&h0();handleOn=false;R.render(scene,cam);paint();};}
  let hy=TOP+D,kf=-1;
  if(st.phase==='approach'){const u=st.u;hy=TOP+D*(1-u*u*0.35-u*0.65);}
  else if(st.phase==='contact'){hy=TOP;}
  else if(st.phase==='after')kf=st.k;
  else if(st.phase==='rewind'){const p=st.rw/0.7;if(p<0.5)kf=1+(24)*(1-p/0.5);else hy=TOP+D*K.inout((p-0.5)/0.5);}
  else hy=TOP+D;
  resetObj(kind);let burst=false,tb=0;splat.visible=false;parts.visible=false;shardG.visible=false;
  if(kf>=0){const o=objs[kind];const e=K.ease(Math.min(1,kf/5));const fin=o.fin;hy=TOP-(TOP-fin)*e;const sy=Math.max(0.04,hy/TOP);
    burst=squash(kind,sy,kf/30);
    // tempo desde o rebentamento (o frame em que sy passa o limiar)
    let kb=0;for(let k=0;k<=kf;k++){const yy=TOP-(TOP-fin)*K.ease(Math.min(1,k/5));if(yy/TOP<o.burst){kb=k;break;}}
    tb=burst?(kf-kb)/30:0;
    if((burst||kind==='jelly')&&kf>=1){const t=kind==='jelly'?Math.max(0,(kf-2)/30):tb;const nUse=kind==='jelly'?24:NP;parts.visible=t>0;
      for(let q=0;q<NP;q++){const d=PL[q];const tt=Math.max(0,t-d.td);if(q>=nUse||tt<=0){_m.makeScale(1e-4,1e-4,1e-4);parts.setMatrixAt(q,_m);continue;}
        const [x,y,z]=ball(d,tt,Math.max(0.1,hy*0.5));const s=d.s*(kind==='jelly'?1.6:1);_e.set(d.spin*tt,d.spin*tt*0.7,0);_q.setFromEuler(_e);_s.set(s,s*(y<=s*0.6?0.55:1),s);_m.compose(_p.set(x,y,z),_q,_s);parts.setMatrixAt(q,_m);}
      parts.instanceMatrix.needsUpdate=true;}
    if(burst&&o.splat){splat.visible=true;const r=(kind==='egg'?2.2:2.8)*Math.min(1,0.35+tb*4);splat.scale.set(r*1.25,r,1);}
    if(burst&&o.shards){shardG.visible=true;for(let q=0;q<40;q++){const d=PL[q*2];const [x,y,z]=ball(d,tb,0.3);const s=0.07+d.s;_e.set(d.spin*tb,d.a,d.spin*tb*0.5);_q.setFromEuler(_e);_s.set(s,s*0.35,s*0.8);_m.compose(_p.set(x,y,z),_q,_s);shardG.setMatrixAt(q,_m);}shardG.instanceMatrix.needsUpdate=true;}}
  // próxima: aparece com bounce
  if(st.phase==='next'){const w=st.w;const s=0.5+0.5*K.ease(Math.min(1,w*1.5));const sq=0.12*Math.exp(-4*w)*Math.cos(2*PI*2.2*w);objs[kind].G.scale.set(s*(1+sq),s*(1-sq),s*(1+sq));}
  head.position.y=hy;
  sticker.visible=st.phase==='contact';
  warn.intensity=(st.phase==='approach'&&st.u>0.6)?8*Math.abs(Math.sin(st.f*0.9)):0;
  const shk=kf>=1&&kf<8?(8-kf)/7*0.05:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  R.render(scene,cam);paint();
  if(st.phase==='after'&&st.k>=1&&st.k<=2){c.fillStyle=`rgba(255,240,230,${0.16*(1-(st.k-1)/2)})`;c.fillRect(0,0,W,H);}}
function paint(){c.drawImage(R.domElement,0,0);
  {const g=c.createRadialGradient(W/2,H*0.5,Math.min(W,H)*0.25,W/2,H*0.5,Math.max(W,H)*0.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.55)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(handleOn){c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=10;
    c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,LAND?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,LAND?H-24:1834);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:window.__SERIES||'WORLD 4 · THE PRESS',tension:true,h2:'BEFORE THE PRESS TOUCHES IT 🏭',
  ask:window.__ASK||'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
