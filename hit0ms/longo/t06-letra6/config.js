// Mundo 6 "THE HAMMER" (níveis 51–60) — martelo a bater numa bancada de oficina: tablete de chocolate, ovo, copo de vidro;
// boss = ovo de chocolate embrulhado em folha dourada (letra H). Cena nova (kit.js).
// O martelo roda à volta da mão (pivot). 0ms = ângulo em que a face do martelo toca exatamente no topo do objeto
// (heightmap do objeto + bisseção). Twist "FAKE-OUT" (níveis com fake:true): o martelo pára um instante logo acima e depois bate.
import {THREE,PI,rng,tex,canvas,mesh,setup,keyLight,heightmap,gap,bisect,Parts,splatTex,decal,wordTex,sticker,painter,flash,phase} from './kit.js';
export default (K)=>{const {W,H}=K;
const CFG={"levels": ["choc", "egg", "glass", "boss"], "letter": "H", "fake": [], "series": "SECRET LETTER 6 / 10", "ask": "CAN YOU FIND LETTER 6? \ud83d\udd0d<br><span style=\"font-size:32px\">full 100-level video on our channel \ud83d\udc49</span>"};
const attempts=CFG.levels.map((k,i)=>({kind:k,fake:CFG.fake.includes(i),word:(i===CFG.levels.length-1&&CFG.letter)?CFG.letter:'PERFECT'}));
const {R,scene,cam,CAMP,LOOK,LAND}=setup(K,{land:{pos:[1.3,3.0,8.4],look:[0.7,1.15,0],fov:31},port:{pos:[0.6,3.2,10.6],look:[0.5,1.3,0],fov:35}});
const r=rng(61);
scene.background=tex(canvas(512,512,(g)=>{g.fillStyle='#3a2a1e';g.fillRect(0,0,512,512);}));
keyLight(scene,{pos:[-3,8,5],int:3.2,col:0xffe6c8});
const lamp=new THREE.PointLight(0xffc890,45,16,2);lamp.position.set(1.5,3.6,2.5);scene.add(lamp);
const rim=new THREE.DirectionalLight(0xa8c8ff,1.6);rim.position.set(5,4,-4);scene.add(rim);
// parede de painel perfurado com silhuetas de ferramentas
const peg=tex(canvas(1024,512,(g)=>{g.fillStyle='#a98a62';g.fillRect(0,0,1024,512);g.fillStyle='rgba(40,25,10,.8)';for(let y=16;y<512;y+=32)for(let x=16;x<1024;x+=32){g.beginPath();g.arc(x,y,4,0,PI*2);g.fill();}
  g.fillStyle='rgba(30,30,34,.9)';const tools=[[120,120,18,170],[220,100,60,40],[330,140,14,190],[470,90,90,30],[620,130,16,160],[760,110,70,26],[880,140,12,180]];for(const [x,y,w,h] of tools){g.fillRect(x,y,w,h);}}));
const wall=mesh(new THREE.PlaneGeometry(16,8),new THREE.MeshStandardMaterial({map:peg,roughness:0.9}),false);wall.position.set(0,3,-2.4);scene.add(wall);
// bancada
const woodT=tex(canvas(1024,512,(g)=>{g.fillStyle='#7a4e2a';g.fillRect(0,0,1024,512);for(let i=0;i<160;i++){g.strokeStyle=r()<.5?'rgba(40,20,8,.35)':'rgba(170,110,60,.3)';g.lineWidth=1+r()*3;const y=r()*512;g.beginPath();g.moveTo(0,y);for(let x=0;x<=1024;x+=24)g.lineTo(x,y+Math.sin(x*0.01+i)*5);g.stroke();}
  for(let i=0;i<40;i++){g.fillStyle='rgba(20,10,5,.25)';g.fillRect(r()*1024,r()*512,20+r()*80,2);}}));
const bench=mesh(new THREE.BoxGeometry(9,0.35,3.6),new THREE.MeshStandardMaterial({map:woodT,roughness:0.6}));bench.position.y=-0.175;scene.add(bench);
const floor=mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({color:0x2a2622,roughness:0.95}),false);floor.rotation.x=-PI/2;floor.position.y=-2.2;scene.add(floor);
// martelo: pivot = mão; cabo ao longo de −x; cabeça vertical com a face para baixo
const steel=new THREE.MeshPhysicalMaterial({color:0xc8ccd4,metalness:1,roughness:0.22,envMapIntensity:1.6,clearcoat:0.3});
const handleM=new THREE.MeshPhysicalMaterial({color:0xb07a3a,roughness:0.45,clearcoat:0.6});
const PV=new THREE.Vector3(3.3,1.75,0.15);const hammer=new THREE.Group();hammer.position.copy(PV);scene.add(hammer);
const HL=3.2;{const hd=mesh(new THREE.CylinderGeometry(0.075,0.09,HL,24),handleM);hd.rotation.z=PI/2;hd.position.x=-HL/2;hammer.add(hd);hd.userData.noHit=true;
  const grip=mesh(new THREE.CylinderGeometry(0.1,0.1,0.9,24),new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:0.8}));grip.rotation.z=PI/2;grip.position.x=-0.3;hammer.add(grip);grip.userData.noHit=true;}
const head=new THREE.Group();head.position.x=-HL;hammer.add(head);
{const body=mesh(new THREE.CylinderGeometry(0.3,0.3,1.05,48),steel);head.add(body);const face=mesh(new THREE.CylinderGeometry(0.34,0.3,0.12,48),steel);face.position.y=-0.585;head.add(face);
  const claw=mesh(new THREE.CylinderGeometry(0.2,0.27,0.32,32),steel);claw.position.y=0.68;claw.userData.noHit=true;head.add(claw);body.userData.noHit=true;}
const faceMesh=head.children[1];
// ---------- objetos ----------
const O={};const put=(k,G,h)=>{scene.add(G);G.visible=false;O[k]=Object.assign(O[k]||{},{G});};
{// tablete de chocolate (quadradinhos), em pé ligeiramente inclinada para se ver a frente
  const G=new THREE.Group();const m=new THREE.MeshPhysicalMaterial({color:0x4a2412,roughness:0.35,clearcoat:0.5});
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){const b=mesh(new THREE.BoxGeometry(0.38,0.38,0.2),m);b.position.set(-0.6+i*0.4,0.21+j*0.4,0);G.add(b);const t=mesh(new THREE.BoxGeometry(0.3,0.3,0.06),m);t.position.set(b.position.x,b.position.y,0.12);G.add(t);}
  const back=mesh(new THREE.BoxGeometry(1.62,0.82,0.1),m);back.position.set(0,0.42,-0.1);G.add(back);G.rotation.x=-0.08;
  put('choc',G);O.choc.cols=['#4a2412','#6a3a1e','#2e1408'];O.choc.fin=0.1;O.choc.burst=0.85;O.choc.splat=null;O.choc.chunks=true;}
const eggProfile=(sc)=>{const pr=[];for(let i=0;i<=60;i++){const a=-PI/2+PI*i/60;const y=Math.sin(a);const rr=Math.cos(a)*(1-0.18*y);pr.push(new THREE.Vector2(Math.max(0.001,rr*0.5*sc),(y+1)*0.66*sc));}return pr;};
{const G=new THREE.Group();const m=new THREE.MeshPhysicalMaterial({color:0xf3e6d0,roughness:0.55,clearcoat:0.2});G.add(mesh(new THREE.LatheGeometry(eggProfile(1),72),m));
  put('egg',G);O.egg.cols=['#fff6e6','#f3e6d0','#ffb400'];O.egg.fin=0.08;O.egg.burst=0.9;O.egg.splat='#ffb400';O.egg.yolk=true;}
{const G=new THREE.Group();const gm=new THREE.MeshPhysicalMaterial({color:0xd8f0ff,transmission:0.8,thickness:0.25,roughness:0.03,ior:1.5,clearcoat:1,side:THREE.DoubleSide,envMapIntensity:3,emissive:0x0a1a28,specularIntensity:1});
  const wallG=mesh(new THREE.CylinderGeometry(0.44,0.36,1.2,64,1,true),gm);wallG.position.y=0.6;G.add(wallG);const base=mesh(new THREE.CylinderGeometry(0.36,0.36,0.1,64),gm);base.position.y=0.05;G.add(base);
  const rimR=mesh(new THREE.TorusGeometry(0.44,0.015,8,64),gm);rimR.rotation.x=PI/2;rimR.position.y=1.2;G.add(rimR);
  put('glass',G);O.glass.cols=['#e8f6ff','#ffffff','#bfe6ff'];O.glass.fin=0.08;O.glass.burst=0.97;O.glass.splat=null;O.glass.shards=true;}
{const G=new THREE.Group();const foil=tex(canvas(512,256,(g)=>{const gr=g.createLinearGradient(0,0,512,256);gr.addColorStop(0,'#ffd86a');gr.addColorStop(.5,'#c88a10');gr.addColorStop(1,'#ffe8a0');g.fillStyle=gr;g.fillRect(0,0,512,256);
    g.strokeStyle='rgba(120,70,0,.5)';for(let i=0;i<60;i++){g.lineWidth=1+r()*2;g.beginPath();g.moveTo(r()*512,r()*256);g.lineTo(r()*512,r()*256);g.stroke();}g.fillStyle='#d6141f';g.fillRect(0,110,512,36);}));
  const m=new THREE.MeshPhysicalMaterial({map:foil,metalness:0.9,roughness:0.3,clearcoat:0.6,envMapIntensity:1.8});G.add(mesh(new THREE.LatheGeometry(eggProfile(1.25),72),m));
  put('boss',G);O.boss.cols=['#ffd23f','#c88a10','#4a2412','#6a3a1e'];O.boss.fin=0.1;O.boss.burst=0.9;O.boss.splat=null;O.boss.chunks=true;O.boss.shards=true;O.boss.gold=true;}
for(const k in O){O[k].G.updateMatrixWorld(true);O[k].hm=heightmap(O[k].G);O[k].top=O[k].hm.top;}
// pedaços / estilhaços
const chunks=new Parts(scene,40,new THREE.BoxGeometry(1,0.6,0.5),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.35,clearcoat:0.5}),7);
const shards=new Parts(scene,70,new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({color:0xe0f4ff,transmission:0.55,roughness:0.05,ior:1.5,thickness:0.1,clearcoat:1,envMapIntensity:3.5,emissive:0x203040,metalness:0.1}),9);
const goldSh=new Parts(scene,40,new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({color:0xffc83a,metalness:1,roughness:0.2}),11);
const crumbs=new Parts(scene,70,null,null,13);
const yolk=mesh(new THREE.SphereGeometry(1,40,20),new THREE.MeshPhysicalMaterial({color:0xffa400,roughness:0.12,clearcoat:1}));yolk.visible=false;scene.add(yolk);
const spl=decal(scene,{y:0.004});const SPL={egg:splatTex('#ffb400',5),white:splatTex('rgba(255,250,235,0.85)',8)};
const stk=sticker(scene,2.7,0.86);stk.rotation.x=-PI/2+0.45;stk.position.set(-0.1,0.2,1.45);const words=attempts.map(a=>wordTex(a.word));
const paint=painter(K,R);
// ---------- nível ----------
let cur=-1,A=null,o=null,TH0=0,THC=0,THE=0;
function setAng(t){hammer.rotation.z=t;hammer.updateMatrixWorld(true);}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in O)O[k].G.visible=false;o=O[A.kind];o.G.visible=true;o.G.scale.set(1,1,1);
  THC=bisect(t=>{setAng(t);return gap(head,o.hm);},-1.2,0.7);
  THE=bisect(t=>{setAng(t);faceMesh.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(faceMesh);return b.min.y-o.fin;},THC,0.9);
  TH0=THC-1.15;setAng(THC);
  chunks.colors(o.cols);crumbs.colors(o.cols);shards.colors(o.cols);
  stk.material.map=words[i];stk.material.needsUpdate=true;
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,thc:+THC.toFixed(5),gap0:+gap(head,o.hm).toFixed(6)}));}
function faceY(){faceMesh.updateMatrixWorld(true);return new THREE.Box3().setFromObject(faceMesh).min.y;}
function draw(st){const i=st.i;setLevel(i);const {u,kf}=phase(st,K);const k=A.kind;
  o.G.visible=true;o.G.scale.set(1,1,1);yolk.visible=false;spl.visible=false;[chunks,shards,goldSh,crumbs].forEach(p=>p.m.visible=false);
  let th;
  if(kf<0){if(A.fake){const ST=THC-0.07;if(u<0.55)th=TH0+(ST-TH0)*(1-Math.pow(1-u/0.55,2));else if(u<0.78)th=ST+0.006*Math.sin((u-0.55)*60);else th=ST+(THC-ST)*((u-0.78)/0.22)**2;}
    else th=TH0+(THC-TH0)*(u*u);
    if(st.phase==='next'){const s=0.4+0.6*K.ease(Math.min(1,st.w*1.4));o.G.scale.setScalar(s);th=TH0;}
    if(st.phase==='contact')th=THC;}
  else{const e=K.ease(Math.min(1,kf/3));th=THC+(THE-THC)*e;if(kf>6)th=THE-Math.min(0.35,(kf-6)*0.03);
    setAng(th);const fy=Math.max(o.fin,Math.min(o.top,faceY()));const sy=Math.max(0.05,fy/o.top);const burst=sy<o.burst;
    let kb=0;for(let q=0;q<=kf;q++){const ee=K.ease(Math.min(1,q/3));const yy=o.top-(o.top-o.fin)*ee;if(yy/o.top<o.burst){kb=q;break;}}const tb=burst?Math.max(0,(kf-kb)/30):0;
    if(!burst)o.G.scale.set(1+(1-sy)*0.3,sy,1+(1-sy)*0.3);else{o.G.visible=false;}
    const org=[0,Math.max(0.15,o.top*0.5),0];
    if(burst&&o.chunks){chunks.update({origin:org,t:tb,speed:[1.0,3.0],up:[1.0,3.2],size:[0.12,0.3],n:28,bias:[-0.3,0.6]});crumbs.update({origin:org,t:tb,speed:[0.8,3.5],up:[0.6,3.6],size:[0.02,0.07],bias:[0,0.6]});}
    if(burst&&o.shards){(o.gold?goldSh:shards).update({origin:org,t:tb,speed:[1.2,4.0],up:[0.8,3.8],size:[0.07,0.24],n:o.gold?40:70,bias:[0,0.8],flat:true,bounce:0.35});}
    if(burst&&o.yolk){yolk.visible=true;const rr=0.45+0.5*Math.min(1,tb*4);yolk.scale.set(rr,0.06+0.1*(1-Math.min(1,tb*3)),rr*0.9);yolk.position.set(0,0.06,0.05);
      spl.visible=true;spl.material.map=SPL.white;spl.material.needsUpdate=true;const s=1.9*Math.min(1,0.4+tb*4);spl.scale.set(s*1.2,s,1);shards.colors(['#fff6e6','#f3e6d0']);shards.update({origin:org,t:tb,speed:[0.8,2.6],up:[0.8,2.6],size:[0.05,0.14],n:30,flat:true,bias:[0,0.5]});}}
  setAng(th);
  stk.visible=st.phase==='contact';
  const shk=kf>=1&&kf<7?(7-kf)/6*0.05:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  R.render(scene,cam);paint();flash(K,st);}
return {tag:'HIT0MS · 100 LEVELS',series:CFG.series,tension:true,h2:'BEFORE THE HAMMER HITS IT 🔨',
  ask:CFG.ask||'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
