// #36 · 25/12/2026 15:00 · COLHER em 4 sobremesas de Natal recheadas, à lareira. Motor: comum/kit.js
import {makeKit} from '/comum/kit.js';
export default K=>{const k=makeKit(K,{seed:2512,bg:{type:'fireplace'},blur:6,table:{type:'cloth',c:['#8f1220','#5f0a14']},board:{type:'plate',c:0xfbf6ec,rim:0xe0b24a},light:{key:[0xffe2b8,3.3],rim:[0xff9a4a,2.6],fill:[0xffd9b0,0.8]},spoonCol:0xe9b84a});
const {obj,body,mix,fbm,vn,crack,sst,vc,phys,pores,at,THREE,rbox,props}=k;const Col=x=>new THREE.Color(x);
props.fir(-1.35,-2.3,1.15);props.gift(1.35,-2.0,0.95,0xb3142a,0xf3d27a);props.candle(0.72,-2.6,0.95);
const holly=y=>{const lf=new THREE.SphereGeometry(1,36,20);{const p=lf.attributes.position;for(let q=0;q<p.count;q++){const x=p.getX(q),a=Math.atan2(p.getZ(q),x);p.setXYZ(q,x*0.24*(1+0.1*Math.cos(a*8)),p.getY(q)*0.014+0.05*x*x,p.getZ(q)*0.11*(1+0.35*Math.cos(a*8)));}lf.computeVertexNormals();}
  const lm=phys({color:0x1f7a34,roughness:0.3,clearcoat:0.8,side:THREE.DoubleSide}),bm=phys({color:0xd4142a,roughness:0.12,clearcoat:1}),bg=new THREE.SphereGeometry(0.07,24,16);
  return [{geo:lf,mat:lm,mat4:at(0.24,y+0.03,0.12,0,-0.5,0.15)},{geo:lf,mat:lm,mat4:at(-0.24,y+0.03,0.12,0,0.5,-0.15)},...[[0.06,0.13],[-0.07,0.12],[0,0.25]].map(([x,z])=>({geo:bg,mat:bm,mat4:at(x,y+0.05,z)}))];};
// 1 pudim de Natal com glacé branco
{const ic=(x,y,z)=>{const a=Math.atan2(z,x);return sst(-0.035,0.035,y-0.34+0.26*Math.max(0,Math.sin(a*5+1))**2+0.1*Math.sin(a*3));};
 const g=body(0.9,0.78,0.9,(x,y,z)=>0.03*fbm(x*4,y*4,z*4,4)+0.05*ic(x,y,z)+0.012*fbm(x*16,y*16,z*16,2),(x,y,z)=>{let q=mix('#3a180a','#6b3314',0.5+0.7*fbm(x*6,y*6,z*6,3));const b=vn(x*13,y*13,z*13);if(b>0.74)q=mix('#8a1220','#d9a030',vn(x*3+5,y*3,z*3)>0.5?1:0);return q.lerp(mix('#fffdf8','#f0e8da',0.4*vn(x*5,y*5,z*5)),ic(x,y,z));});
 obj({geo:g,mat:vc({roughness:0.42,clearcoat:0.5}),parts:holly(1.375),frac:'wedge',n:4,layers:[[1,'#3a180a'],[0.96,'#5c2c12'],[0.68,'#f1c24a',0.02],[0.6,'#ffd96a',0.02]],extra:pores(['rgba(150,20,30,0.9)','rgba(225,170,60,0.9)','rgba(30,10,4,0.7)'],260,26),lava:0xffd25a,pal:[0xffdf80,0x5c2c12,0xffffff],word:'JOLLY',name:'1 · XMAS PUDDING',edge:'rgba(60,10,0,0.95)'});}
// 2 bola de neve de coco com mirtilo
{const g=body(0.92,0.86,0.92,(x,y,z)=>0.05*fbm(x*9,y*9,z*9,3)+0.03*(vn(x*34,y*34,z*34)-0.5),(x,y,z)=>mix('#ffffff','#cfe0f4',0.25+0.5*fbm(x*8,y*8,z*8,3)),0.7);
 obj({geo:g,mat:vc({roughness:0.8,sheen:0.6,sheenColor:Col(0xffffff)}),frac:'wedge',n:4,layers:[[1,'#ffffff'],[0.93,'#eef3fb'],[0.66,'#3b2a9a',0.02],[0.6,'#5a3fd0',0.02]],extra:pores(['rgba(200,215,235,0.8)','rgba(255,255,255,0.9)'],700,14),lava:0x5236c8,glow:0.2,pal:[0x6a4ae0,0xffffff,0xffffff],word:'FROSTY',name:'2 · SNOWBALL CAKE',ink:'#2a4fb0',edge:'rgba(255,255,255,0.95)'});}
// 3 cúpula de gengibre com desenhos de glacé
{const ln=(x,y,z)=>{const a=Math.atan2(z,x);const zz=Math.abs(y-0.12-0.12*Math.abs(((a*8/6.2832)%1+1)%1*2-1));const zz2=Math.abs(y-0.62-0.05*Math.sin(a*12));return sst(0.045,0.022,Math.min(zz,zz2));};
 const g=body(0.92,0.80,0.92,(x,y,z)=>0.012*fbm(x*12,y*12,z*12,3)+0.028*ln(x,y,z),(x,y,z)=>mix('#8f4a18','#c2742c',0.5+0.7*fbm(x*5,y*5,z*5,4)).lerp(Col('#fffdf6'),ln(x,y,z)));
 const gd=[['#e02a3a',0],['#2fa84a',1.26],['#f3c22a',2.5],['#3a7ae0',3.77],['#e02a3a',5.0]].map(([cc,a])=>({geo:new THREE.SphereGeometry(0.085,24,16),mat:phys({color:cc,roughness:0.12,clearcoat:1}),mat4:at(Math.cos(a+0.9)*0.70,1.20,Math.sin(a+0.9)*0.70)}));
 obj({geo:g,mat:vc({roughness:0.62,clearcoat:0.15}),parts:gd,frac:'wedge',n:4,layers:[[1,'#8f4a18'],[0.93,'#b5692a'],[0.72,'#7a3a08',0.015],[0.68,'#d98a1e',0.02]],extra:pores(['rgba(110,56,18,0.6)','rgba(214,150,80,0.6)'],900,14),lava:0xd67f14,glow:0.16,pal:[0xe08a1a,0xb5692a,0x8f4a18],word:'GINGER',name:'3 · GINGERBREAD',edge:'rgba(60,22,0,0.95)'});}
// 4 enfeite espelhado vermelho e dourado, chocolate branco e pistácio
{const g=body(0.94,0.9,0.94,()=>0,(x,y,z)=>{const a=Math.atan2(z,x);const b=Math.abs(y-0.16)<0.13;let q=mix('#c40a24','#8a0418',0.4+0.5*fbm(x*2,y*2,z*2,2));if(b){const s=Math.abs(((a*7/3.1416)%1+1)%1-0.5)*2;q=Math.abs(y-0.16)<0.11*(1-s)?Col('#fff3d0'):Col('#e2ac2c');}return q;},0.72);
 const cp=new THREE.CylinderGeometry(0.17,0.19,0.16,40),gm=phys({color:0xe6b43a,metalness:0.95,roughness:0.2});
 obj({geo:g,mat:vc({roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:1.4}),parts:[{geo:cp,mat:gm,mat4:at(0,1.60,0)}],frac:'wedge',n:4,layers:[[1,'#a00820'],[0.95,'#fff6ea'],[0.66,'#4f8a18',0.015],[0.63,'#8fd02e',0.02]],extra:pores(['rgba(240,225,200,0.8)','rgba(255,255,255,0.9)'],500,12),lava:0x86c92c,pal:[0x9ad83a,0xd8123c,0xe6b43a],word:'MAGIC',name:'4 · BAUBLE CAKE',edge:'rgba(80,0,14,0.95)'});}
return k.finish({mech:'spoon',tag:'CHRISTMAS SPECIAL',h2:'BEFORE THE SPOON TOUCHES IT',ask:'WHICH ONE IS YOUR DESSERT? 1–4',vig:'20,4,2'});};
