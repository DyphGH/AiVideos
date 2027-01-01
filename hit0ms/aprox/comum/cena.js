// Cena do mês: cena({tool,bg,table,board,light,tag,h2,ask,badge,foods:[4 comidas de food.js]}) → config pronta.
import {makeKit} from '/comum/kit.js';import {makeFood} from '/comum/food.js';
const TOOLS={knife:['knife','halves',{},'THE KNIFE TOUCHES IT'],hot:['knife','halves',{hot:true},'THE HOT KNIFE TOUCHES IT'],cleaver:['knife','halves',{cleaver:true},'THE CLEAVER LANDS'],katana:['knife','halves',{katana:true},'THE KATANA LANDS'],
 spoon:['spoon','wedge',{},'THE SPOON TOUCHES IT'],gold:['spoon','wedge',{spoonCol:0xf0b83a},'THE SPOON TOUCHES IT'],wood:['spoon','wedge',{wood:true},'THE SPOON TOUCHES IT'],fork:['spoon','wedge',{fork:true},'THE FORK TOUCHES IT'],
 press:['press','none',{},'THE PRESS TOUCHES IT'],hammer:['hammer','chunk',{},'THE HAMMER HITS']};
export const cena=V=>K=>{const [mech,frac,ex,h2]=TOOLS[V.tool];const yaw=V.yaw??0.62;const k=makeKit(K,{seed:V.seed||7,yaw,fov:V.fov??20.6,lookY:V.lookY??0.70,blur:4,...ex,...V});const F=makeFood(k,frac);V.foods.forEach((f,i)=>F({...f,open:f.open??V.open,n:`${i+1} · ${f.n}`}));
 return k.finish({mech,push:true,slots:true,tag:V.tag||'DAILY CHALLENGE',h2:V.h2||'BEFORE '+h2,ask:V.ask,badge:V.badge,sub:'4 pauses = 1 secret message 👀',vig:V.vig||'0,8,12',label:V.label,near:V.near??(mech==='spoon'?0.95:mech==='hammer'?0.94:undefined),dip:mech==='spoon'||mech==='hammer'?0:undefined,askStyle:V.askStyle,zc:V.zc});};
