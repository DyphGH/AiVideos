// Mundo 9 "THE GLASS" (níveis 81–90) — vidro e gelo em câmara lenta, fundo preto e luz forte: uma bola de aço cai em cima de
// um copo de vinho, um cubo de gelo, uma garrafa de vidro; boss = diamante gigante (letra N). Cena nova (kit.js).
// 0ms = altura da bola em que a superfície toca exatamente no objeto (heightmap + bisseção nos vértices da bola).
// Depois do toque o tempo abranda (SLOW-MO ×4): estilhaços translúcidos a brilhar contra o preto.
import {THREE,PI,rng,tex,canvas,mesh,setup,heightmap,gap,bisect,Parts,wordTex,sticker,painter,flash,phase} from './kit.js';
export default (K)=>{const {W,H,c}=K;
const CFG={"levels": ["wine", "ice", "bottle", "boss"], "letter": "N", "fake": [], "series": "SECRET LETTER 9 / 10", "ask": "CAN YOU FIND LETTER 9? \ud83d\udd0d<br><span style=\"font-size:32px\">full 100-level video on our channel \ud83d\udc49</span>"};
const attempts=CFG.levels.map((k,i)=>({kind:k,word:(i===CFG.levels.length-1&&CFG.letter)?CFG.letter:'PERFECT'}));
const {R,scene,cam,CAMP,LOOK,LAND}=setup(K,{land:{pos:[0.7,2.3,7.6],look:[0.4,1.15,0],fov:31},port:{pos:[0.3,2.6,10.4],look:[0.15,1.5,0],fov:37},env:0.55,exposure:1.0});
const r=rng(91);scene.background=new THREE.Color(0x020203);
const spot=new THREE.SpotLight(0xffffff,90,20,0.45,0.5,1.4);spot.position.set(-1.5,7,3);spot.target.position.set(0,0.6,0);spot.castShadow=true;spot.shadow.mapSize.set(2048,2048);scene.add(spot,spot.target);
const rimL=new THREE.DirectionalLight(0x9fd0ff,3.2);rimL.position.set(4,3,-5);scene.add(rimL);const rimR=new THREE.DirectionalLight(0xff9fd0,1.6);rimR.position.set(-5,2,-4);scene.add(rimR);
const flr=mesh(new THREE.CircleGeometry(9,64),new THREE.MeshPhysicalMaterial({color:0x070709,roughness:0.12,metalness:0.4,clearcoat:1}),false);flr.rotation.x=-PI/2;scene.add(flr);
// bola de aço
const ball=mesh(new THREE.SphereGeometry(0.32,48,32),new THREE.MeshPhysicalMaterial({color:0xd8dde6,metalness:1,roughness:0.06,envMapIntensity:2.2}));scene.add(ball);
// ---------- objetos ----------
const glassM=(col,tr=0.9)=>new THREE.MeshPhysicalMaterial({color:col,transmission:tr,thickness:0.15,roughness:0.02,ior:1.5,clearcoat:1,side:THREE.DoubleSide,envMapIntensity:3,specularIntensity:1});
const O={};
{const G=new THREE.Group();const pr=[[0.001,0],[0.42,0],[0.42,0.03],[0.06,0.06],[0.04,0.12],[0.04,0.75],[0.12,0.82],[0.34,0.98],[0.46,1.25],[0.44,1.6],[0.43,1.6],[0.45,1.25],[0.33,0.99],[0.11,0.84],[0.001,0.84]].map(([a,b])=>new THREE.Vector2(a,b));
  G.add(mesh(new THREE.LatheGeometry(pr,64),glassM(0xeaf6ff)));const wine=mesh(new THREE.LatheGeometry([[0.001,0.86],[0.12,0.86],[0.33,1.0],[0.43,1.22],[0.001,1.22]].map(([a,b])=>new THREE.Vector2(a,b)),48),new THREE.MeshPhysicalMaterial({color:0x8a0820,transmission:0.5,roughness:0.05,thickness:0.4}));G.add(wine);
  O.wine={G,hitX:0.44,cols:['#eaf6ff','#ffffff','#8a0820'],n:80};}
{const G=new THREE.Group();const m=mesh(new THREE.BoxGeometry(1.1,1.1,1.1,6,6,6),new THREE.MeshPhysicalMaterial({color:0xcfeeff,transmission:0.75,thickness:1,roughness:0.12,ior:1.31,clearcoat:1,envMapIntensity:2.5}));
  const p=m.geometry.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),y=p.getY(q),z=p.getZ(q);const k=1-0.06*Math.max(Math.abs(x),Math.abs(y),Math.abs(z))/0.55*((Math.abs(x)>0.5)+(Math.abs(y)>0.5)+(Math.abs(z)>0.5)>1?1:0);p.setXYZ(q,x*k,y*k,z*k);}
  m.geometry.computeVertexNormals();m.position.y=0.55;m.rotation.y=0.5;G.add(m);O.ice={G,hitX:0,cols:['#cfeeff','#ffffff','#9fdcff'],n:60,chunky:true};}
{const G=new THREE.Group();const pr=[[0.001,0],[0.4,0],[0.42,0.04],[0.42,1.0],[0.36,1.2],[0.16,1.45],[0.14,1.85],[0.16,1.9],[0.001,1.9]].map(([a,b])=>new THREE.Vector2(a,b));
  G.add(mesh(new THREE.LatheGeometry(pr,64),glassM(0x2a9a4a,0.75)));O.bottle={G,hitX:0,cols:['#2a9a4a','#6ad08a','#1a6a2a'],n:80};}
{const G=new THREE.Group();const pr=[[0.001,0],[0.85,0.75],[0.62,1.05],[0.001,1.05]].map(([a,b])=>new THREE.Vector2(a,b));
  const g=new THREE.LatheGeometry(pr,10);const m=mesh(g,new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:0.92,thickness:1.2,roughness:0,ior:2.42,dispersion:3,clearcoat:1,envMapIntensity:4,flatShading:true}));G.add(m);
  O.boss={G,hitX:0,cols:['#ffffff','#bfe6ff','#ffd6f4','#fff4c0'],n:120,gem:true};}
for(const k in O){scene.add(O[k].G);O[k].G.updateMatrixWorld(true);O[k].hm=heightmap(O[k].G,96);O[k].top=O[k].hm.top;O[k].G.visible=false;}
const shardM=new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:0.6,roughness:0.02,ior:1.5,thickness:0.1,clearcoat:1,envMapIntensity:4,emissive:0x101418,metalness:0.1});
const shards=new Parts(scene,120,new THREE.TetrahedronGeometry(1,0),shardM,3);
const chunks=new Parts(scene,40,new THREE.BoxGeometry(1,1,1),new THREE.MeshPhysicalMaterial({color:0xcfeeff,transmission:0.7,roughness:0.1,thickness:0.5,clearcoat:1,envMapIntensity:3}),5);
const wineDrops=new Parts(scene,50,null,new THREE.MeshPhysicalMaterial({color:0x8a0820,roughness:0.05,clearcoat:1}),7);
const stk=sticker(scene,2.4,0.78);stk.rotation.x=-PI/2+0.45;stk.position.set(0,0.2,1.7);const words=attempts.map(a=>wordTex(a.word));
const paint=painter(K,R,{vignette:0.3});
let cur=-1,A=null,o=null,YC=0;const D=3.2,SLOW=0.28;
function setY(y){ball.position.set(o.hitX,y,0);ball.updateMatrixWorld(true);}
function setLevel(i){if(cur===i)return;cur=i;A=attempts[i];for(const k in O)O[k].G.visible=false;o=O[A.kind];o.G.visible=true;
  YC=bisect(y=>{setY(y);return gap(ball,o.hm);},o.top+2,o.top-0.6);setY(YC);
  shards.colors(o.cols);stk.material.map=words[i];stk.material.needsUpdate=true;
  console.error('CAL '+JSON.stringify({lvl:i,kind:A.kind,yc:+YC.toFixed(5),gap0:+gap(ball,o.hm).toFixed(6)}));}
function draw(st){const i=st.i;setLevel(i);const {u,kf}=phase(st,K);
  o.G.visible=true;o.G.scale.set(1,1,1);[shards,chunks,wineDrops].forEach(p=>p.m.visible=false);let y;let slow=false;
  if(kf<0){y=YC+D*(1-u*u);if(st.phase==='next'){y=YC+D;const s=0.4+0.6*K.ease(Math.min(1,st.w*1.4));o.G.scale.setScalar(s);}if(st.phase==='contact')y=YC;}
  else{slow=kf>=1;const t=kf/30*SLOW;y=YC-Math.min(o.top*0.9,t*4.5);   // a bola continua a descer devagar
    const crack=kf<2;if(!crack){o.G.visible=false;const org=[o.hitX*0.6,o.top*0.75,0];
      shards.update({origin:org,t:t+0.02,speed:[0.8,3.6],up:[0.2,2.6],size:o.gem?[0.04,0.16]:[0.05,0.2],n:o.n,g:1,bounce:0.35,flat:!o.gem});
      if(o.chunky)chunks.update({origin:[0,0.6,0],t:t+0.02,speed:[0.6,2.4],up:[0.4,2.2],size:[0.12,0.32],n:24,bounce:0.3});
      if(A.kind==='wine')wineDrops.update({origin:[0,1.05,0],t:t+0.02,speed:[0.5,2.4],up:[0.4,2.4],size:[0.02,0.06],bounce:0.1});}}
  setY(Math.max(0.32,y));
  stk.visible=st.phase==='contact';
  const shk=kf>=1&&kf<5?(5-kf)/4*0.03:0;cam.position.set(CAMP.x+Math.sin(st.f*2.1)*shk,CAMP.y+Math.cos(st.f*2.7)*shk,CAMP.z);cam.lookAt(LOOK);
  R.render(scene,cam);paint();flash(K,st,'200,230,255',0.22);
  if(slow&&st.phase==='after'){c.save();c.font='400 54px Anton';c.textAlign='center';c.fillStyle=`rgba(255,255,255,${0.6+0.4*Math.abs(Math.sin(st.f*0.5))})`;c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=14;
    c.fillText('⏱ SLOW-MO ×4',W/2,LAND?H-120:1300);c.restore();}}
return {tag:'HIT0MS · 100 LEVELS',series:CFG.series,tension:true,h2:'BEFORE THE BALL TOUCHES IT 💎',
  ask:CFG.ask||'WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>',attempts,draw};};
