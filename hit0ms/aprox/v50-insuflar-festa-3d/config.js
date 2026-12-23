// #50 · 01/01/2027 15:00 · INSUFLAR balões de festa até rebentar em confetti. Motor: comum/kit.js
import {makeKit} from '/comum/kit.js';
export default K=>{const k=makeKit(K,{seed:115,yaw:0.0,camY:2.6,fov:23.5,lookY:0.80,bg:{type:'party'},blur:3,table:{type:'marble',c:['#fff4fa','#ffc0dc'],rough:0.25,coat:0.7},board:{type:'none'},light:{key:[0xffffff,3.2],rim:[0xffe08a,2.6],fill:[0xfff0f8,0.8]}});
const {obj,body,mix,sst,vc,phys,at,THREE,props,vn,PI}=k;const Col=x=>new THREE.Color(x);const G={roughness:0.10,clearcoat:1,clearcoatRoughness:0.05,envMapIntensity:1.5};const F={metalness:0.75,roughness:0.16,clearcoat:1,envMapIntensity:1.8};
props.gift(-1.4,-2.2,0.95,0x2bd6c8,0xffffff,0.4);props.gift(1.35,-2.4,1.05,0xffd23f,0xff4d8d,-0.3);
const S={frac:'chunk',shard:'flat',nc:250,cs:0.12,shardMat:{roughness:0.12,clearcoat:1},confetti:true,drops:false,colsOnly:true,S2:2.0};
const ex=(h,d=0.34,b=0.22)=>{const g=new THREE.ExtrudeGeometry(h,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b*0.9,bevelSegments:10,curveSegments:40});g.computeBoundingBox();const q=g.boundingBox;g.translate(-(q.min.x+q.max.x)/2,-q.min.y,-(q.min.z+q.max.z)/2);return g;};
// 1 balão sorridente
{const g=body(0.86,0.92,0.86,(x,y,z)=>-0.10*sst(-0.2,-1,y),()=>Col('#ffcf1e'),1,1,[300,200]);const bk=phys({color:0x20160a,...G});const sm=new THREE.TorusGeometry(0.34,0.045,14,40,PI);sm.rotateZ(PI);
 obj({...S,geo:g,mat:vc(G),parts:[{geo:new THREE.SphereGeometry(0.085,24,18).scale(1,1.5,0.6),mat:bk,mat4:at(-0.27,1.30,0.74)},{geo:new THREE.SphereGeometry(0.085,24,18).scale(1,1.5,0.6),mat:bk,mat4:at(0.27,1.30,0.74)},{geo:sm,mat:bk,mat4:at(0,1.08,0.80)}],cols:['#ffcf1e','#ffe27a','#20160a'],word:'HELLO',name:'1 · HAPPY BALLOON',wordY:1.50,S2:1.35,edge:'rgba(120,60,0,0.98)'});}
// 2 coração
{const h=new THREE.Shape();h.moveTo(0,-0.72);h.bezierCurveTo(-0.95,-0.05,-0.80,0.72,-0.36,0.70);h.bezierCurveTo(-0.12,0.69,0,0.50,0,0.38);h.bezierCurveTo(0,0.50,0.12,0.69,0.36,0.70);h.bezierCurveTo(0.80,0.72,0.95,-0.05,0,-0.72);obj({...S,geo:ex(h),mat:phys({color:0xff2458,...F,metalness:0.45}),shardMat:{metalness:0.6,roughness:0.14},cols:['#ff2458','#ff7a9a','#ffffff'],word:'LOVED',name:'2 · FOIL HEART',cy:0.95,wordY:1.0,edge:'rgba(110,0,30,0.98)'});}
// 3 estrela
{const h=new THREE.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?0.46:0.86;i?h.lineTo(Math.cos(a)*r,Math.sin(a)*r):h.moveTo(Math.cos(a)*r,Math.sin(a)*r);}obj({...S,geo:ex(h,0.30,0.20),mat:phys({color:0x8a4aff,...F,metalness:0.55}),shardMat:{metalness:0.6,roughness:0.14},cols:['#8a4aff','#b48aff','#ffffff'],word:'LUCKY',name:'3 · FOIL STAR',cy:0.9,wordY:0.88,S2:1.8,edge:'rgba(30,0,90,0.98)'});}
// 4 bola de espelhos
{const tl=(x,y,z)=>{const b=Math.asin(Math.max(-1,Math.min(1,y)))/PI*16,c=Math.cos((Math.floor(b)+0.5)/16*PI);const a=Math.atan2(z,x)/(2*PI)*Math.max(6,Math.round(30*c));const p=((a%1)+1)%1,q=((b%1)+1)%1;return [Math.min(p,1-p,q,1-q),Math.floor(a),Math.floor(b)];};
 const g=body(0.92,0.92,0.92,(x,y,z)=>0.014*sst(0.03,0.09,tl(x,y,z)[0]),(x,y,z)=>{const [d,i,j]=tl(x,y,z);const h=vn(i*1.7+0.5,j*2.3+0.5,7.5);return mix('#8a2a6a',['#ff6ab8','#ffffff','#ffd23f','#6ae0ff'][Math.floor(h*3.99)],sst(0.02,0.08,d));},1,1,[440,300]);
 obj({...S,geo:g,mat:vc({metalness:0.6,roughness:0.10,clearcoat:1,envMapIntensity:1.9}),shard:'flat',nc:300,cols:['#ff6ab8','#ffffff','#ffd23f','#6ae0ff'],word:'KAPOW',name:'4 · DISCO BALLOON',edge:'rgba(70,0,60,0.98)'});}
return k.finish({mech:'inflate',s0:0.5,tag:'HAPPY 2027',h2:'BEFORE THE FIRST POP',ask:'HOW LOUD WAS IT? 1–10',vig:'50,6,40',askStyle:{background:'#6a2ae0',color:'#fff'},zc:'#ffe04a'});};
