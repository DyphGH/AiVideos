// Mundo 7 "THE FALL" (níveis 61–70) — queda de altura vista de cima: ovo / balão de água / melancia largados do 10.º andar
// para a rua; boss = ovo de avestruz gigante (letra K). Câmara quase a pique; a sombra do objeto fecha-se com ele no 0ms.
// 0ms = o ponto mais baixo do objeto (bounding box) toca exatamente no chão (y=0). Cena nova (kit.js).
import {THREE,PI,rng,tex,canvas,mesh,setup,keyLight,Parts,splatTex,decal,wordTex,sticker,painter,flash,phase} from './kit.js';
export default (K)=>{const {W,H}=K;
const CFG={"levels": ["egg", "balloon", "melon", "boss"], "letter": "K", "fake": [], "series": "SECRET LETTER 7 / 10", "ask": "CAN YOU FIND LETTER 7? \ud83d\udd0d<br><span style=\"font-size:32px\">full 100-level video on our channel \ud83d\udc49</span>"};
const attempts=CFG.levels.map((k,i)=>({kind:k,word:(i===CFG.levels.length-1&&CFG.letter)?CFG.letter:'PERFECT'}));
const {R,scene,cam,CAMP,LOOK,LAND}=setup(K,{land:{pos:[0.6,7.4,6.2],look:[0.35,0.7,0],fov:38},port:{pos:[0.3,8.6,6.8],look:[0.1,1.0,0],fov:46},env:0.5,exposure:0.85});
const r=rng(71);scene.background=new THREE.Color(0x203040);
const sun=keyLight(scene,{pos:[-7,11,2.5],int:3.6,col:0xfff0d8,box:7});sun.shadow.radius=2;
scene.add(new THREE.HemisphereLight(0xcfe4ff,0x404040,0.9));
// rua: passeio (baixo), lancil, alcatrão com passadeira e linha amarela (cima)
const street=tex(canvas(2048,2048,(g)=>{g.fillStyle='#6c6c68';g.fillRect(0,1100,2048,948);
  for(let y=1100;y<2048;y+=120)for(let x=(y/120)%2?0:-60;x<2048;x+=120){g.fillStyle=`rgb(${100+r()*25|0},${100+r()*22|0},${96+r()*20|0})`;g.fillRect(x+3,y+3,114,114);}
  g.fillStyle='#b9b6ae';g.fillRect(0,1060,2048,44);g.fillStyle='#2e2e30';g.fillRect(0,0,2048,1060);
  for(let i=0;i<26000;i++){const v=30+r()*40|0;g.fillStyle=`rgb(${v},${v},${v+2})`;g.fillRect(r()*2048,r()*1060,2,2);}
  g.fillStyle='#ece9e0';for(let x=280;x<1800;x+=190)g.fillRect(x,120,110,820);g.fillStyle='#ffc400';g.fillRect(0,40,2048,22);
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(1600,1500,90,0,PI*2);g.fill();g.strokeStyle='#555';g.lineWidth=10;g.beginPath();g.arc(1600,1500,90,0,PI*2);g.stroke();
  g.fillStyle='rgba(20,20,20,.18)';for(let i=0;i<30;i++){g.beginPath();g.ellipse(r()*2048,1100+r()*940,10+r()*40,6+r()*20,r()*3,0,PI*2);g.fill();}}));
const ground=mesh(new THREE.PlaneGeometry(14,14),new THREE.MeshStandardMaterial({map:street,roughness:0.85}),false);ground.rotation.x=-PI/2;ground.position.z=-1.2;ground.receiveShadow=true;scene.add(ground);
// adereços: boca de incêndio e caixote do lixo (dão escala e profundidade)
{const red=new THREE.MeshPhysicalMaterial({color:0xd01818,roughness:0.4,clearcoat:0.6});const h=new THREE.Group();h.add(mesh(new THREE.CylinderGeometry(0.22,0.26,0.9,24),red));h.children[0].position.y=0.45;
  const cap=mesh(new THREE.SphereGeometry(0.24,24,12,0,PI*2,0,PI/2),red);cap.position.y=0.9;h.add(cap);h.position.set(-3.6,0,1.9);scene.add(h);
  const bin=mesh(new THREE.CylinderGeometry(0.42,0.36,1.1,24),new THREE.MeshStandardMaterial({color:0x2a6a3a,roughness:0.6}));bin.position.set(3.7,0.55,2.4);scene.add(bin);}
// ---------- objetos ----------
const O={};const eggP=(sc)=>{const pr=[];for(let i=0;i<=60;i++){const a=-PI/2+PI*i/60;const y=Math.sin(a);const rr=Math.cos(a)*(1-0.18*y);pr.push(new THREE.Vector2(Math.max(0.001,rr*0.5*sc),(y+1)*0.66*sc));}return pr;};
{const G=new THREE.Group();const m=new THREE.MeshPhysicalMaterial({color:0xf6ecdc,roughness:0.5,clearcoat:0.2});const e=mesh(new THREE.LatheGeometry(eggP(1),64),m);e.position.y=-0.66;G.add(e);
  O.egg={G,cols:['#fff8ec','#f3e6d0'],splat:'#ffb000',yolk:true,shards:true};}
{const G=new THREE.Group();const g=new THREE.SphereGeometry(0.55,48,32);const p=g.attributes.position;for(let q=0;q<p.count;q++){const y=p.getY(q);const k=y<0?1-0.15*(-y/0.55)**2:1;p.setXYZ(q,p.getX(q)*k,y*1.1,p.getZ(q)*k);}g.computeVertexNormals();
  const m=new THREE.MeshPhysicalMaterial({color:0x4ac0ff,transmission:0.6,thickness:0.6,roughness:0.05,clearcoat:1,emissive:0x0a3050});G.add(mesh(g,m));const kn=mesh(new THREE.ConeGeometry(0.07,0.14,12),m);kn.position.y=0.66;G.add(kn);
  O.balloon={G,cols:['#9fe0ff','#4ac0ff','#e0f6ff'],splat:'rgba(20,40,60,0.55)',water:true};}
{const G=new THREE.Group();const stripes=tex(canvas(512,256,(g)=>{g.fillStyle='#2f8a2a';g.fillRect(0,0,512,256);g.fillStyle='#1a5a18';for(let x=0;x<512;x+=48){g.beginPath();g.moveTo(x,0);for(let y=0;y<=256;y+=16)g.lineTo(x+Math.sin(y*0.08+x)*7,y);g.lineTo(x+18,256);for(let y=256;y>=0;y-=16)g.lineTo(x+18+Math.sin(y*0.08+x)*7,y);g.fill();}}));
  const m=mesh(new THREE.SphereGeometry(0.85,64,40),new THREE.MeshPhysicalMaterial({map:stripes,roughness:0.35,clearcoat:0.6}));m.scale.set(1.25,0.95,0.95);G.add(m);
  O.melon={G,cols:['#e8203a','#ff4a5a','#1a1a1a','#2f8a2a'],splat:'#d0102a',chunks:true};}
{const G=new THREE.Group();const sp=tex(canvas(512,256,(g)=>{g.fillStyle='#f4ead6';g.fillRect(0,0,512,256);for(let i=0;i<220;i++){g.fillStyle=`rgba(150,110,70,${0.3+r()*0.5})`;g.beginPath();g.arc(r()*512,r()*256,1+r()*5,0,PI*2);g.fill();}}));
  const e=mesh(new THREE.LatheGeometry(eggP(1.7),72),new THREE.MeshPhysicalMaterial({map:sp,roughness:0.45,clearcoat:0.3}));e.position.y=-0.66*1.7;G.add(e);
  O.boss={G,cols:['#fff8ec','#f4ead6','#c89a6a'],splat:'#ffa000',yolk:true,shards:true,big:true};}
for(const k in O){scene.add(O[k].G);O[k].G.visible=false;}
const shards=new Parts(scene,60,new THREE.TetrahedronGeometry(1,0),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.5}),3);
const drops=new Parts(scene,90,null,new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.1,clearcoat:1,transmission:0.3}),5);
const chunks=new Parts(scene,40,new THREE.TetrahedronGeometry(1,1),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.4,clearcoat:0.6}),7);
const yolk=mesh(new THREE.SphereGeometry(1,40,20),new THREE.MeshPhysicalMaterial({color:0xffa400,roughness:0.1,clearcoat:1}));yolk.visible=false;scene.add(yolk);
const white=decal(scene,{y:0.003});white.material.map=splatTex('rgba(255,252,240,0.9)',4);const spl=decal(scene,{y:0.005});const SPL={};for(const k in O)SPL[k]=splatTex(O[k].splat,9+k.length);
const stk=sticker(scene,2.5,0.8);stk.rotation.x=-PI/2;stk.position.set(0,0.008,1.75);const words=attempts.map(a=>wordTex(a.word));
const paint=painter(K,R,{vignette:0.45});
const HD=5.0;let cur=-1,A=null,o=null,b0=0;
function pose(u,spin){const y=HD*(1-u*u);o.G.position.set(0,0,0);o.G.rotation.set(spin*(1-u)*2.2,spin*(1-u)*1.3,0.25*spin*(1-u));o.G.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o.G);o.G.position.y=y-b.min.y;}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in O)O[k].G.visible=false;o=O[A.kind];o.G.visible=true;
  shards.colors(o.cols);drops.colors(o.cols);chunks.colors(o.cols);spl.material.map=SPL[A.kind];spl.material.needsUpdate=true;stk.material.map=words[i];stk.material.needsUpdate=true;
  pose(1,1);o.G.updateMatrixWorld(true);console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,gap0:+new THREE.Box3().setFromObject(o.G).min.y.toFixed(6)}));}
function draw(st){const i=st.i;setLevel(i);const {u,kf}=phase(st,K);const sp=(i%2?-1:1);
  o.G.visible=true;o.G.scale.set(1,1,1);yolk.visible=false;spl.visible=false;white.visible=false;[shards,drops,chunks].forEach(p=>p.m.visible=false);
  if(kf<0){pose(u,sp);if(st.phase==='next'){pose(0,sp);}}
  else{pose(1,sp);const t=kf/30;const e=Math.min(1,kf/2);const big=o.big?1.6:1;
    if(A.kind==='balloon'){o.G.visible=kf<1;drops.update({origin:[0,0.3,0],t,speed:[1.5,4.5],up:[0.8,3.2],size:[0.04,0.11],bounce:0.1});spl.visible=true;const s=3.2*Math.min(1,0.3+t*5);spl.scale.set(s,s,1);}
    else{o.G.scale.set(1+0.5*e,1-0.75*e,1+0.5*e);o.G.position.y=0;if(kf>=2)o.G.visible=false;
      if(o.yolk){yolk.visible=kf>=2;const rr=(0.42+0.5*Math.min(1,t*4))*big;yolk.scale.set(rr,0.07*big,rr*0.9);yolk.position.set(0.05,0.05,0.05);white.visible=true;const s=2.2*big*Math.min(1,0.35+t*5);white.scale.set(s*1.15,s,1);
        shards.update({origin:[0,0.25,0],t,speed:[1,3.4],up:[1,3],size:[0.06,0.17].map(x=>x*big),n:45,flat:true,bounce:0.3});}
      if(o.chunks){chunks.update({origin:[0,0.4,0],t,speed:[1.5,4.2],up:[1.2,3.6],size:[0.1,0.28],n:34,bounce:0.25});drops.update({origin:[0,0.3,0],t,speed:[1,3.5],up:[0.6,2.8],size:[0.03,0.08],n:50,bounce:0.1});
        spl.visible=true;const s=3.0*Math.min(1,0.3+t*5);spl.scale.set(s,s,1);}}}
  stk.visible=st.phase==='contact';
  const shk=kf>=1&&kf<7?(7-kf)/6*0.06:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y,CAMP.z+Math.cos(st.f*2.7)*shk);cam.lookAt(LOOK);
  R.render(scene,cam);paint();flash(K,st);}
return {tag:'HIT0MS · 100 LEVELS',series:CFG.series,tension:true,h2:'BEFORE IT HITS THE STREET 🏢',
  ask:CFG.ask||'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
