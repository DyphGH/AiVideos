// Mundo 8 "THE WHEEL" (níveis 71–80) — uma roda gigante de monster truck vem a rolar pela estrada e passa por cima:
// melancia, frasco de ketchup, lata de refrigerante; boss = abóbora dourada (letra I). Cena nova (kit.js).
// 0ms = posição x da roda em que o piso do pneu toca exatamente no objeto (heightmap do objeto + bisseção nos vértices do pneu).
import {THREE,PI,rng,tex,canvas,mesh,setup,keyLight,heightmap,gap,bisect,Parts,splatTex,decal,wordTex,sticker,painter,flash,phase} from './kit.js';
export default (K)=>{const {W,H}=K;
const CFG={"levels": ["melon", "ketchup", "can", "boss"], "letter": "I", "fake": [], "series": "SECRET LETTER 8 / 10", "ask": "CAN YOU FIND LETTER 8? \ud83d\udd0d<br><span style=\"font-size:32px\">full 100-level video on our channel \ud83d\udc49</span>"};
const attempts=CFG.levels.map((k,i)=>({kind:k,word:(i===CFG.levels.length-1&&CFG.letter)?CFG.letter:'PERFECT'}));
const {R,scene,cam,CAMP,LOOK,LAND}=setup(K,{land:{pos:[0.6,1.9,8.6],look:[0.35,1.0,0],fov:33},port:{pos:[0.2,2.2,11.5],look:[0.1,1.4,0],fov:40},exposure:0.95});
const r=rng(81);
scene.background=tex(canvas(512,512,(g)=>{const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#3a7ad8');gr.addColorStop(.55,'#ffb874');gr.addColorStop(.75,'#ff8a5a');gr.addColorStop(1,'#5a3a4a');g.fillStyle=gr;g.fillRect(0,0,512,512);
  g.fillStyle='#4a3a52';g.beginPath();g.moveTo(0,330);for(let x=0;x<=512;x+=16)g.lineTo(x,300+Math.sin(x*0.02)*18+Math.sin(x*0.05)*8);g.lineTo(512,512);g.lineTo(0,512);g.fill();}));
keyLight(scene,{pos:[-6,7,6],int:3.2,col:0xffe0c0,box:7});scene.add(new THREE.HemisphereLight(0xa8c8ff,0x3a3020,0.9));
const road=tex(canvas(2048,512,(g)=>{g.fillStyle='#3a3a3c';g.fillRect(0,0,2048,512);for(let i=0;i<20000;i++){const v=40+r()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(r()*2048,r()*512,2,2);}
  g.fillStyle='#ffc400';for(let x=0;x<2048;x+=180)g.fillRect(x,236,110,14);g.fillStyle='#eeeeee';g.fillRect(0,24,2048,10);g.fillRect(0,478,2048,10);
  g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<14;i++){g.fillRect(r()*2048,60+r()*400,80+r()*200,3);}}));
const rd=mesh(new THREE.PlaneGeometry(30,7.5),new THREE.MeshStandardMaterial({map:road,roughness:0.85}),false);rd.rotation.x=-PI/2;scene.add(rd);
const grass=mesh(new THREE.PlaneGeometry(80,40),new THREE.MeshStandardMaterial({color:0x4a6a2a,roughness:1}),false);grass.rotation.x=-PI/2;grass.position.set(0,-0.01,-20);scene.add(grass);
// ---------- roda ----------
const RW=1.55,WD=1.15;const wheel=new THREE.Group();scene.add(wheel);const spin=new THREE.Group();wheel.add(spin);
{const pr=[];const N=40;for(let i=0;i<=N;i++){const a=-PI/2+PI*i/N;pr.push(new THREE.Vector2(RW-0.18+0.18*Math.cos(a),WD/2*Math.sin(a)));}
  const tg=new THREE.LatheGeometry(pr,96);tg.rotateX(PI/2);const p=tg.attributes.position;   // piso com relevo (blocos)
  for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const rr=Math.hypot(x,y);if(rr<RW-0.06)continue;const a=Math.atan2(y,x);const lug=Math.cos(a*24+(z>0?0.6:0))>0.2?0.06:0;const k=(rr+lug)/rr;p.setXYZ(q,x*k,y*k,z);}
  tg.computeVertexNormals();const tyre=mesh(tg,new THREE.MeshStandardMaterial({color:0x1b1b1d,roughness:0.85}));spin.add(tyre);
  const rimM=new THREE.MeshPhysicalMaterial({color:0xd0d4dc,metalness:1,roughness:0.2});const rim=mesh(new THREE.CylinderGeometry(RW*0.62,RW*0.62,WD*0.9,48),rimM);rim.rotation.x=PI/2;rim.userData.noHit=true;spin.add(rim);
  for(let k=0;k<6;k++){const sp=mesh(new THREE.BoxGeometry(0.16,RW*1.1,0.1),new THREE.MeshPhysicalMaterial({color:0x222,metalness:0.6,roughness:0.4}));sp.rotation.z=k*PI/6;sp.position.z=WD*0.46;sp.userData.noHit=true;spin.add(sp);}
  const hub=mesh(new THREE.CylinderGeometry(0.28,0.28,WD+0.1,24),rimM);hub.rotation.x=PI/2;hub.userData.noHit=true;spin.add(hub);}
// ---------- objetos ----------
const O={};
{const G=new THREE.Group();const st=tex(canvas(512,256,(g)=>{g.fillStyle='#2f8a2a';g.fillRect(0,0,512,256);g.fillStyle='#1a5a18';for(let x=0;x<512;x+=48){g.fillRect(x,0,18,256);}}));
  const m=mesh(new THREE.SphereGeometry(0.7,64,40),new THREE.MeshPhysicalMaterial({map:st,roughness:0.35,clearcoat:0.6}));m.scale.set(1.2,0.9,0.95);m.position.y=0.63;G.add(m);
  O.melon={G,cols:['#e8203a','#ff4a5a','#1a1a1a','#2f8a2a'],splat:'#d0102a',burst:0.8};}
{const G=new THREE.Group();const pr=[[0.001,0],[0.42,0],[0.45,0.05],[0.45,0.95],[0.38,1.15],[0.2,1.32],[0.17,1.42],[0.001,1.42]].map(([a,b])=>new THREE.Vector2(a,b));
  const lab=tex(canvas(512,256,(g)=>{g.fillStyle='#d6141f';g.fillRect(0,0,512,256);g.fillStyle='#fff';g.beginPath();g.ellipse(256,128,150,80,0,0,PI*2);g.fill();g.fillStyle='#d6141f';g.font='900 64px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText('KETCHUP',256,130);}));
  const b=mesh(new THREE.LatheGeometry(pr,48),new THREE.MeshPhysicalMaterial({color:0xc80a14,roughness:0.2,clearcoat:1}));G.add(b);const l=mesh(new THREE.CylinderGeometry(0.455,0.455,0.55,48,1,true),new THREE.MeshPhysicalMaterial({map:lab,roughness:0.3,clearcoat:0.8}));l.position.y=0.55;G.add(l);
  const cap=mesh(new THREE.CylinderGeometry(0.19,0.19,0.18,24),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.4}));cap.position.y=1.5;G.add(cap);
  O.ketchup={G,cols:['#c80a14','#e01a1a','#900008'],splat:'#b00010',burst:0.75,squirt:true};}
{const G=new THREE.Group();const lab=tex(canvas(1024,512,(g)=>{const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#2ad4ff');gr.addColorStop(1,'#0070c0');g.fillStyle=gr;g.fillRect(0,0,1024,512);g.fillStyle='#fff';g.font='900 180px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText('FIZZ!',512,256);}));
  const b=mesh(new THREE.CylinderGeometry(0.48,0.48,1.4,64),[new THREE.MeshPhysicalMaterial({map:lab,metalness:0.5,roughness:0.25,clearcoat:1}),new THREE.MeshPhysicalMaterial({color:0xcfd4da,metalness:1,roughness:0.25}),new THREE.MeshPhysicalMaterial({color:0xcfd4da,metalness:1,roughness:0.25})]);
  b.position.y=0.7;G.add(b);O.can={G,cols:['#2ad4ff','#ffffff','#cfd4da'],splat:'rgba(120,70,20,0.6)',burst:0.55,can:true};}
{const G=new THREE.Group();const g=new THREE.SphereGeometry(0.85,72,48);const p=g.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const a=Math.atan2(z,x);const k=1+0.07*Math.cos(a*8);p.setXYZ(q,x*k,y*0.82,z*k);}g.computeVertexNormals();
  const m=mesh(g,new THREE.MeshPhysicalMaterial({color:0xffc83a,metalness:1,roughness:0.18,clearcoat:1,envMapIntensity:2}));m.position.y=0.7;G.add(m);const stem=mesh(new THREE.CylinderGeometry(0.08,0.12,0.35,12),new THREE.MeshStandardMaterial({color:0x4a6a1a}));stem.position.y=1.5;G.add(stem);
  O.boss={G,cols:['#ffc83a','#ff8a10','#ffe27a'],splat:'#ff8a10',burst:0.8,gold:true};}
const RO=RW+0.06;   // raio exterior do pneu (com os blocos)
for(const k in O){scene.add(O[k].G);O[k].G.visible=true;O[k].G.updateMatrixWorld(true);O[k].hm=heightmap(O[k].G);O[k].top=O[k].hm.top;
  const P=[];const v=new THREE.Vector3();O[k].G.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;for(let q=0;q<p.count;q+=1){v.fromBufferAttribute(p,q).applyMatrix4(m.matrixWorld);if(Math.abs(v.z)<WD/2)P.push(v.x,v.y);}});
  O[k].P=new Float32Array(P);O[k].G.visible=false;}
// distância do eixo da roda (cx, RW) ao vértice mais próximo do objeto, menos o raio exterior → 0 no toque
function dist(x,P){let m=1e9;for(let q=0;q<P.length;q+=2){const dx=P[q]-x,dy=P[q+1]-RW;const d=dx*dx+dy*dy;if(d<m)m=d;}return Math.sqrt(m)-RO;}
const chunks=new Parts(scene,50,new THREE.TetrahedronGeometry(1,1),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.3,clearcoat:0.8}),3);
const drops=new Parts(scene,80,null,new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.1,clearcoat:1}),5);
const spl=decal(scene,{y:0.006});const SPL={};for(const k in O)SPL[k]=splatTex(O[k].splat,k.length+4);
const flat=mesh(new THREE.CylinderGeometry(1,1,1,32),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:0.3,clearcoat:0.8}));flat.visible=false;scene.add(flat);
const stk=sticker(scene,2.4,0.78);stk.rotation.x=-PI/2+0.5;stk.position.set(0.2,0.22,1.9);const words=attempts.map(a=>wordTex(a.word));
const paint=painter(K,R,{vignette:0.4});
let cur=-1,A=null,o=null,XC=0;const X0=-5.2,XE=3.2;
function setX(x){wheel.position.set(x,RW,0);spin.rotation.z=-(x-X0)/RW;wheel.updateMatrixWorld(true);}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in O)O[k].G.visible=false;o=O[A.kind];o.G.visible=true;o.G.scale.set(1,1,1);
  XC=bisect(x=>dist(x,o.P),X0,0.0);setX(XC);
  chunks.colors(o.cols);drops.colors(o.cols);spl.material.map=SPL[A.kind];spl.material.needsUpdate=true;stk.material.map=words[i];stk.material.needsUpdate=true;
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,xc:+XC.toFixed(5),gap0:+dist(XC,o.P).toFixed(6)}));}
function draw(st){const i=st.i;setLevel(i);const {u,kf}=phase(st,K);
  o.G.visible=true;o.G.scale.set(1,1,1);o.G.position.set(0,0,0);spl.visible=false;flat.visible=false;chunks.m.visible=false;drops.m.visible=false;
  let x;
  if(kf<0){x=X0+(XC-X0)*u;if(st.phase==='next'){x=X0;const s=0.4+0.6*K.ease(Math.min(1,st.w*1.4));o.G.scale.setScalar(s);}if(st.phase==='contact')x=XC;}
  else{const t=kf/30;x=XC+(XE-XC)*Math.min(1,t/0.75);
    const bot=Math.abs(x)<RW?RW-Math.sqrt(RW*RW-x*x):RW;const passed=x>0.15;const sy=passed?0.06:Math.max(0.06,Math.min(1,bot/o.top));
    let kb=0;for(let q=0;q<=kf;q++){const xx=XC+(XE-XC)*Math.min(1,q/30/0.75);const bb=Math.abs(xx)<RW?RW-Math.sqrt(RW*RW-xx*xx):RW;if(bb/o.top<o.burst||xx>0.15){kb=q;break;}}
    const burst=sy<o.burst||passed;const tb=burst?(kf-kb)/30:0;
    if(!burst){o.G.scale.set(1+(1-sy)*0.4,sy,1+(1-sy)*0.25);}
    else{o.G.visible=false;flat.visible=true;flat.material.color.set(o.cols[0]);flat.scale.set(0.7+0.5*Math.min(1,tb*4),0.04,0.55);flat.position.set(0.05,0.02,0);
      spl.visible=true;const s=(o.squirt?3.4:2.6)*Math.min(1,0.3+tb*5);spl.scale.set(s*(o.squirt?1.6:1.1),s*0.8,1);spl.position.set(o.squirt?0.9:0,0.006,0.1);
      chunks.update({origin:[0,0.4,0],t:tb,speed:[1.2,3.8],up:[1.0,3.4],size:[0.07,0.2],n:o.can?20:40,bias:[0.8,0.5],bounce:0.25});
      drops.update({origin:[0.2,0.3,0],t:tb,speed:[1,4],up:[0.4,2.6],size:[0.03,0.08],n:o.can?60:50,bias:[o.squirt?3:1.2,0.6],bounce:0.1});}}
  setX(x);
  stk.visible=st.phase==='contact';
  const shk=kf>=1&&kf<10?(10-kf)/9*0.06:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  R.render(scene,cam);paint();flash(K,st);}
return {tag:'HIT0MS · 100 LEVELS',series:CFG.series,tension:true,h2:'BEFORE THE WHEEL TOUCHES IT 🚙',
  ask:CFG.ask||'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
