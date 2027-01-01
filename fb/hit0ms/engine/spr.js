// Sprites 3D das comidas (motor dos vídeos) para os desafios em imagem. Cada um = linha de food.js.
const DK={ink:'#000'};
const bun=(a,b,ears,face=['face'],o={})=>({p:[['plain',a,b],face],t:ears?[ears]:[],...o});
const sad=(c='#2a1a1a',k='#ff8aa8')=>['face',c,k,1];
const dz=(top,zig,base=['#dca05a','#a85f22'])=>({p:[['bake',...base],['drip',top,0.15,0.6],['zig',zig,6,0.024,0.2]]});
const flan=(a,b,d,t=[])=>({s:'flan',sz:[1.0,0.80],p:[['plain',a,b],['drip',d,0.35,0.9]],t,m:'glaze'});
const mac=(a,b,f)=>({s:'puck',sz:[1.02,0.74],p:[['plain',a,b],['band',f,-0.20,0.16,-0.05]]});
const cup=(top,wr,wr2,t)=>({s:'flan',sh:{tp:-0.16,e:4},sz:[0.90,0.92],p:[['puffs',30,0.06],['plain',top,top],['wrap',wr,-0.05,26,wr2]],t});
const sil=(s,sz,t=[],sh)=>({s,sz,sh,p:[['plain','#ffffff']],t});
export const S={
cat:bun('#fff4e6','#ffe6cc',['ears',0xfff0e0,0xff9ab0]),catsad:bun('#fff4e6','#ffe6cc',['ears',0xfff0e0,0xff9ab0],sad()),
gcat:bun('#a8b0bc','#8e98a6',['ears',0x98a2b0,0xffb0c0]),
bunny:bun('#ffffff','#fff0f4',['ears',0xffffff,0xffb0c8,2.0,0.26]),bunnyshort:bun('#ffffff','#fff0f4',['ears',0xffffff,0xffb0c8,1.2,0.26]),
frog:bun('#8ad85a','#6cc03e',['rears',0x8ad85a,0xffffff,0.2,0.4],['face','#1a2a10','#ffb0a0']),frognc:bun('#8ad85a','#6cc03e',['rears',0x8ad85a,0xffffff,0.2,0.4],['face','#1a2a10','#7ccc4c']),
greenbear:bun('#8ad85a','#6cc03e',['rears',0x74c846,0xd8f4b0,0.21,0.55],['face','#1a2a10','#ffb0a0']),
bear:bun('#c8884a','#b0703a',['rears',0xc08040,0xf0c8a0,0.21,0.55]),bearsmall:bun('#c8884a','#b0703a',['rears',0xc08040,0xf0c8a0,0.13,0.50]),
dog:bun('#c8884a','#b0703a',['ears',0x8a5426,0xf0c8a0,1.1,0.5]),
pig:bun('#ffb0c4','#ff9ab4',['ears',0xffa0b8,0xff7a98,0.85,0.45],['face','#5a1a2a','#ff6a8a']),pigsad:bun('#ffb0c4','#ff9ab4',['ears',0xffa0b8,0xff7a98,0.85,0.45],sad('#5a1a2a','#ff6a8a')),
pinkbear:bun('#ffb0c4','#ff9ab4',['rears',0xffa0b8,0xffd8e2,0.2,0.52],['face','#5a1a2a','#ff6a8a']),
chick:bun('#ffe45a','#ffd63a',['crown',0xffc82a,5,0.22],['face','#4a2a08','#ff9a5a']),chicksad:bun('#ffe45a','#ffd63a',['crown',0xffc82a,5,0.22],sad('#4a2a08','#ff9a5a')),
ybear:bun('#ffe45a','#ffd63a',['rears',0xffd030,0xfff4b0,0.19,0.5],['face','#4a2a08','#ff9a5a']),
koala:bun('#b0b8c4','#9aa4b2',['rears',0xa4aebc,0xff9ab8,0.27,0.62],['face','#1a1e26','#ffb0c0']),koalab:bun('#b0b8c4','#9aa4b2',['rears',0xa4aebc,0x8ac0ff,0.27,0.62],['face','#1a1e26','#ffb0c0']),
mouse:bun('#b0b8c4','#9aa4b2',['rears',0xa4aebc,0xff9ab8,0.20,0.46],['face','#1a1e26','#ffb0c0']),
penguin:bun('#2a3448','#1c2434',null,['face','#ffffff','#ff9ab0']),penguinnc:bun('#2a3448','#1c2434',null,['face','#ffffff','#1e2638']),
blob:{s:'dome',sh:{flat:0.5},sz:[0.96,0.96],p:[['plain','#5ae08a','#2ac060'],['face','#0a2a14','#a0ffb8']],m:'jelly',fy:0.3},
grump:{s:'cube',sz:[0.80,0.80],p:[['plain','#c04aff','#9a2ae0'],['face','#1a0428','#ffa0f0',1]],m:'jelly'},grumphappy:{s:'cube',sz:[0.80,0.80],p:[['plain','#c04aff','#9a2ae0'],['face','#1a0428','#ffa0f0']],m:'jelly'},
seg:{s:'egg',sz:[0.80,1.0],p:[['plain','#f0304a','#c8102c'],['seeds','#ffe08a',110]],m:'glaze',t:[['leaf']]},segnl:{s:'egg',sz:[0.80,1.0],p:[['plain','#f0304a','#c8102c'],['seeds','#ffe08a',110]],m:'glaze'},
dchoc:dz('#5a2a12','#ffffff'),dchocp:dz('#5a2a12','#ff9ac0'),dmat:dz('#8ac04a','#ffffff'),dpink:dz('#ff8ab4','#ffffff'),dblue:dz('#4ab0ff','#ffffff'),dyel:dz('#ffd23f','#ffffff'),dwhite:dz('#fffaf2','#ff5a8a'),
dspr:{p:[['bake','#dca05a','#a85f22'],['drip','#ff8ab4',0.15,0.6],['rods',['#ffd23f','#ffffff','#4ad0ff'],120,0.05,0.017,0]]},
mango:flan('#ffb42a','#ff9a10','#e05a08'),mangod:flan('#ffb42a','#ff9a10','#a83a04'),taro:flan('#b08ae0','#9a70d0','#4a1a7a'),berryf:flan('#ffc4d2','#ffb0c2','#e01a3a',[['berry']]),caramel:flan('#ffdf8a','#ffcf66','#a8480a'),matchaf:flan('#b8d88a','#9cc266','#5a8a2a'),
mpink:mac('#ff9ab8','#ff84a8','#fff4f0'),mpinkc:mac('#ff9ab8','#ff84a8','#5a2c14'),mblue:mac('#8ac8f4','#70b4e8','#fff8e0'),mgreen:mac('#b0d87a','#98c460','#5a2c14'),myel:mac('#ffe07a','#ffd050','#fff8e0'),mviol:mac('#b89af0','#a080e4','#fff4f8'),
cherrycup:cup('#fffaf2','#c01a2a','#8a0c18',[['cherry']]),berrycup:cup('#fffaf2','#c01a2a','#8a0c18',[['berry']]),bluecup:cup('#a0a8f4','#f4f4ff','#c8ccf0',[['blue']]),mintcup:cup('#a4f0d0','#4a2a1a','#2a140a',[['cookie']]),
heart:{s:'heart',sz:[1.04,0.98],p:[['plain','#f0304a','#d01030']],m:'glaze'},heartcr:{s:'heart',sz:[1.04,0.98],p:[['plain','#f0304a','#d01030'],['crackle','#8a0418',2.2,0.05,0.02]],m:'glaze'},
swl:{s:'puck',sz:[0.98,0.72],p:[['swirl',['#ffffff','#e0142c','#ffffff','#e0142c','#ffffff','#e0142c'],0.45]],m:'glaze'},swr:{s:'puck',sz:[0.98,0.72],p:[['swirl',['#ffffff','#e0142c','#ffffff','#e0142c','#ffffff','#e0142c'],-0.45]],m:'glaze'},
cactus:{s:'egg',sz:[0.82,0.98],p:[['plain','#4aa84a','#2e8636'],['ridge',14,0.05],['seeds','#fffbe0',150,0.02,-0.03]],t:[['ringp',0.06,5,0xff6ab0,0.09]]},cactusnf:{s:'egg',sz:[0.82,0.98],p:[['plain','#4aa84a','#2e8636'],['ridge',14,0.05],['seeds','#fffbe0',150,0.02,-0.03]]},
lemcake:{s:'cyl',sz:[1.0,0.72],p:[['plain','#fff6b8','#ffee94'],['wrap','#d0a05a',-0.60,1,'#b8864a'],['drip','#ffd81a',0.55,0.7]],m:'glaze',t:[['cookie',0,0.05,0xffd81a]]},limecake:{s:'cyl',sz:[1.0,0.72],p:[['plain','#fff6b8','#ffee94'],['wrap','#d0a05a',-0.60,1,'#b8864a'],['drip','#ffd81a',0.55,0.7]],m:'glaze',t:[['cookie',0,0.05,0x6ac02a]]},
melon:{p:[['plain','#3a9a3a','#2c8030'],['stripes','#12501c',9,0.05,0.42]],m:'glaze'},orange:{p:[['plain','#ff9a1a','#f07e04'],['seeds','#d86a00',420,0.022,0.012]],t:[['leaf']]},kiwi:{s:'pillow',sh:{m:2,e:2},sz:[1.0,0.84],p:[['fur','#a07a44','#6a4a22',30]],m:'matte'},coco:{p:[['fur','#6a4424','#3e2410',20],['rings','#2c180a',12,0.14]],m:'matte'},
dragonf:{s:'egg',sz:[0.86,0.98],p:[['plain','#f02a7a','#d01460'],['scales','#ff5a9a',5,'#8ad04a']]},canta:{p:[['plain','#d8c890','#c0ac6c'],['crackle','#f4ecd0',9,0.14,-0.015]],m:'matte'},rasp:{s:'dome',sh:{flat:0.6},sz:[0.90,0.98],p:[['plain','#f03a68','#d01c4c'],['puffs',150,0.13,'#a01038']],m:'glaze'},straw:{s:'egg',sh:{tp:-0.35},sz:[0.92,0.98],p:[['plain','#e8182e','#c00c20'],['seeds','#ffe08a',130,0.03]],m:'glaze',t:[['crown',0x4aa83a,9,0.34]]},
basket:{p:[['plain','#f07a24','#d86414'],['glit',['#b84e0c'],60,0.72],['hoop']],m:'matte'},tennis:{p:[['fur','#d8f03a','#b8d820',40],['stitch','#ffffff',0.035,0]],m:'matte'},base:{p:[['plain','#f8f4ea','#ece4d4'],['stitch','#d01a2a',0.014]]},dice:{s:'cube',sz:[0.80,0.80],p:[['plain','#e01a2a','#c40c1c'],['pips']],m:'glaze'},
cookie:{s:'puck',sh:{flat:0.85},sz:[1.04,0.64],p:[['bake','#dca860','#b47c38',4],['nuts',['#3a1c0c','#4a2612'],46,0.11,0.06]]},earth:{p:[['plain','#1a6ad0','#0a4aa8',2],['flakes','#4ab04a',1.5,0.54,0.012],['flakes','#ffffff',2.6,0.66,0.006]]},moon:{p:[['plain','#d4d4d8','#a8a8b0',2.4],['spots','#8a8a94',2.2,0.62],['seeds','#90909a',40,0.09,0.05]],m:'matte'},
galaxyc:{s:'puck',sz:[1.02,0.72],p:[['galaxy','#0c0a2a','#4a2ad8','#ff4ab0']],m:'glaze'},dragonegg:{s:'egg',sz:[0.82,1.0],p:[['scales','#7a1ac0',11,'#2a0a4a'],['toast','#ff5a1a',-0.1,0.9,0.55]],m:'metal'},rollc:{s:'cyl',sz:[0.94,0.76],p:[['swirl',['#eab458','#e02a5a','#eab458','#e02a5a','#eab458','#e02a5a'],0.5],['rings','#8a4e18',9,0.10,0.02],['drip','#ff5a8a',0.6,0.5]],m:'glaze'},
burger:{s:'pillow',sh:{m:2,e:2.8},sz:[1.0,0.86],p:[['bake','#e8a850','#c07c30'],['band','#6ac03a',-0.34,-0.16,0.05],['band','#ffc42a',-0.16,-0.02,0.07],['band','#5a2a16',-0.02,0.14,0.03],['rods',['#fff4d8'],46,0.03,0.022,0.35]]},
};
// silhuetas: [forma, tamanho, topos]
const T={no:[],ch:[['cherry']],cr:[['cream']],cc:[['cream'],['cherry',0,0.0]],be:[['berry']],ca:[['candle']],c2:[['candle',-0.25,-0.15],['candle',0.25,0.15]],ea:[['ears',0xffffff,0xffffff]],be2:[['rears',0xffffff,0xffffff,0.2,0.5]],co:[['cookie']],le:[['leaf']],st:[['stem']],cw:[['crown',0xffffff,7,0.4]],bu:[['ears',0xffffff,0xffffff,1.25,0.28]],sk:[['stick']]};
for(const [n,s,sz,sh] of [['ball','ball',[0.95,0.88]],['cyl','cyl',[0.95,0.76]],['flan','flan',[1.0,0.80]],['cup','flan',[0.9,0.92],{tp:-0.16,e:4}],['cube','cube',[0.8,0.8]],['heart','heart',[1.04,0.98]],['star','star',[1.12,1.10]],['egg','egg',[0.8,1.0]],['pear','pear',[0.98,1.06]]])for(const t in T)S[`s_${n}_${t}`]=sil(s,sz,T[t],sh);
Object.assign(S,{catcake:{...S.cat,t:[['ears',0xfff0e0,0xff9ab0],['cherry']]}});

const disp=(s,sz,t,p,sh)=>({s,sz,sh,t,p,m:'glaze'});
Object.assign(S,{h1:disp('flan',[1.0,0.80],T.ch,[['rain',['#ffc4d2','#ffc4d2','#ffb0c2','#e01a3a','#e01a3a'],-1,1]]),h2:disp('cube',[0.8,0.8],T.c2,[['rain',['#ff8ab4','#fff4e0','#8ac8ff','#fff4e0','#ffe14a'],-1,1]]),h3:disp('heart',[1.04,0.98],T.co,[['plain','#ff6a9a','#f04a80'],['dots',['#ffffff'],40,0.05]]),h4:disp('ball',[0.95,0.88],T.ea,[['plain','#ffb04a','#f09020'],['face']]),h5:disp('star',[1.12,1.10],T.ch,[['plain','#ffd23f','#f0b020'],['glit',['#ffffff'],40,0.8]]),h6:disp('cup',[0.9,0.92],T.cr,[['plain','#8a5cff','#7a4af0'],['rain',['#4a2aa0','#4a2aa0','#b89aff','#b89aff'],-1,1]],{tp:-0.16,e:4}),h7:disp('pear',[0.98,1.06],T.le,[['plain','#c8e04a','#98c02a',2]]),h8:disp('egg',[0.8,1.0],T.bu,[['plain','#8ad8ff','#5ab8f0'],['dots',['#ffffff'],50,0.07]])});
S.h6.s='flan';
