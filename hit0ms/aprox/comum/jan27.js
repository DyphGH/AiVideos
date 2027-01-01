// Hit0Ms · janeiro de 2027: 60 vídeos (v52–v111). Uma comida por linha; ver comum/food.js para formas, padrões e topos.
const hx=c=>parseInt(c.slice(1),16);
const I=(c,k,l,f2,o={})=>({c,k,...(l?{lava:hx(l),f:[l,f2||l]}:{}),...o});
const bk=(a,b,c,dots)=>({type:'bokeh',c:[a,b,c],dots});const st=(a,b,c)=>({type:'studio',c:[a,b,c]});const ray=(a,b)=>({type:'rays',c:[a,b]});const til=(a,b,g)=>({type:'tiles',c:[a,b],grout:g});const str=(...c)=>({type:'stripes',c});
const mar=(a,b)=>({type:'marble',c:[a,b],rough:0.24,coat:0.7});const wd=(a,b,c)=>({type:'wood',c:[a,b,c]});const chk=(a,b)=>({type:'check',c:[a,b],rough:0.35});const clo=(a,b)=>({type:'cloth',c:[a,b],rough:0.8});
const pl=(c=0xffffff,rim)=>({type:'plate',c,rim});const wb=(...w)=>({type:'wood',w:w.length?w:undefined});const sl=c=>({type:'slate',c});const mt=c=>({type:'metal',c});
const DARK={ink:'#2a1210',edge:'rgba(255,255,255,0.98)'};
export const V={
// ---- 2/1
52:{slug:'ovos-magicos',tool:'spoon',som:'ice+wet',bg:bk('#3a2a6a','#1a1238','#0a0818',['160,120,255','90,220,255']),table:mar('#171226','#4a3a7a'),board:pl(0xf6f4ff,0xe6c050),ask:'WHICH EGG WOULD YOU CRACK? 1–4',badge:'WAIT FOR <b>#4</b> 😳',band:'MAGIC EGGS',h:'the egg cracks',foods:[
 {n:'STRAWBERRY EGG',w:'YOU',s:'egg',sz:[0.80,1.0],p:[['plain','#f0304a','#c8102c'],['seeds','#ffe08a',110]],m:'glaze',t:[['leaf']],in:I('#ffb0bc','#fff0f0','#ff4a6a','#ff8aa0')},
 {n:'OCEAN EGG',w:'CRACK',s:'egg',sz:[0.80,1.0],p:[['marble','#0a5ac0','#5ae0ee'],['glit',['#ffffff'],40,0.86]],m:'glaze',in:I('#0a4a9a','#e0fbff','#16c0e0','#7af0ff')},
 {n:'GOLDEN EGG',w:'ME',s:'egg',sz:[0.80,1.0],p:[['plain','#ffcf4a','#e0a020'],['crackle','#fff2b0',3,0.06,0.01]],m:'metal',in:I('#b87a10','#fff6dc','#ffb400','#ffe066')},
 {n:'DRAGON EGG',w:'UP',s:'egg',sz:[0.82,1.0],p:[['scales','#7a1ac0',11,'#2a0a4a'],['toast','#ff5a1a',-0.1,0.9,0.55]],m:'metal',in:I('#2a0a4a','#4a1a6a','#ff4a08','#ffc030',{g:0.35})}]},
53:{slug:'donut-balls',tool:'hot',som:'fizz+wet',bg:bk('#7a2a4a','#3a1024','#14060c',['255,140,190','255,200,120']),table:mar('#2a141e','#8a4a62'),board:pl(0xfff2f6),ask:'WHICH ONE WOULD YOU BITE? 1–4',band:'HOT KNIFE',h:'the hot knife lands',foods:[
 {n:'CARAMEL DONUT',w:'YOU',p:[['bake','#dca05a','#a85f22'],['drip','#5a2a12',0.15,0.6],['rods',['#ffd23f','#ff5a9a','#4ad0ff','#ffffff'],120,0.05,0.017,0]],in:I('#8a4a1c','#f6dca8','#e8941a','#ffb93c')},
 {n:'MATCHA DONUT',w:'OWE',p:[['bake','#d8a864','#a86a2a'],['drip','#8ac04a',0.2,0.55],['zig','#ffffff',6,0.022,0.25]],in:I('#8a4a1c','#f2e6b0','#6aa82a','#a8d85a')},
 {n:'COOKIES & CREAM',w:'ME',p:[['bake','#dca05a','#a85f22'],['drip','#fffaf2',0.15,0.6],['nuts',['#2a1a16','#3a2620'],60,0.09,0.04,0.1]],in:I('#8a4a1c','#3a2018','#fff6ea','#ffffff')},
 {n:'UNICORN DONUT',w:'DONUTS',p:[['bake','#e8b87a','#b87838'],['drip','#ff9ad8',0.2,0.6,9,'#8ad0ff'],['stars',['#ffe14a','#ffffff'],30,0.09,0.1]],in:I('#b87838','#fff0d8','#b05aff','#ff8ae0')}]},
// ---- 3/1
54:{slug:'squish-animais',tool:'press',som:'squeak+wet',pressCol:0x4a8aff,bg:str('#ffd6e4','#ffc2d6'),table:chk('#ffffff','#ffb8d0'),board:pl(0xffffff,0xff9ac0),ask:'WHO GETS SQUISHED FIRST? 1–4',badge:'DON\'T LOOK <b>AWAY</b> 🙈',band:'SQUISHY BUNS',h:'the press lands',foods:[
 {n:'CAT BUN',w:'SORRY',p:[['plain','#fff4e6','#ffe6cc'],['face']],t:[['ears',0xfff0e0,0xff9ab0]],in:I('#fff','#fff','#ff8ab0','#ffb0c8'),...DARK},
 {n:'FROG BUN',w:'ABOUT',p:[['plain','#8ad85a','#6cc03e'],['face','#1a2a10','#ffb0a0']],t:[['rears',0x8ad85a,0xffffff,0.2,0.4]],in:I('#fff','#fff','#c8f04a','#e4ff8a'),...DARK},
 {n:'BEAR BUN',w:'YOUR',p:[['plain','#c8884a','#b0703a'],['face']],t:[['rears',0xc08040,0xf0c8a0,0.21,0.55]],in:I('#fff','#fff','#5a2a12','#8a4a22'),...DARK},
 {n:'PIG BUN',w:'FACE',p:[['plain','#ffb0c4','#ff9ab4'],['face','#5a1a2a','#ff6a8a']],t:[['ears',0xffa0b8,0xff7a98,0.85,0.45]],in:I('#fff','#fff','#ff3a6a','#ff7a9a'),...DARK}]},
55:{slug:'real-ou-bolo-1',tool:'knife',som:'crunch+wet',bg:st('#3a6a8a','#1c3a52','#0a1620'),table:wd('#6a4428','#3a2212','#9a6c42'),board:wb(),ask:'WHICH ONE IS <u>NOT</u> CAKE? 1–4',badge:'REAL OR <b>CAKE?</b> 🎂',band:'REAL OR CAKE?',h:'the knife tells the truth',foods:[
 {n:'BASEBALL',w:'TRUST',p:[['plain','#f8f4ea','#ece4d4'],['stitch','#d01a2a',0.014]],in:I('#f0e8d8','#ffe9b0','#ff4a5a','#ff8a90'),wy:0.62,...DARK},
 {n:'SOAP BAR',w:'NOBODY',s:'pillow',sz:[1.05,0.62,0.85],p:[['plain','#8ae0c8','#6cd0b6'],['glit',['#ffffff'],30,0.9]],m:'glaze',in:I('#6cd0b6','#fff6e4','#3ac0a0','#9af0dc')},
 {n:'BRICK',w:'WITH',s:'brick',sz:[1.05,0.55,0.72],p:[['bake','#b04a2e','#8a3420',7],['seeds','#5a2014',60,0.03]],m:'matte',in:I('#9a3c24','#a84630',null,null,{pr:['rgba(60,18,10,0.6)','rgba(220,140,110,0.5)'],pn:700,ps:7}),cols:['#9a3c24']},
 {n:'GIFT BOX',w:'CAKE',s:'cube',sz:[0.78,0.78],p:[['plain','#7a3ae0','#6a2ad0'],['band','#ffd23f',-0.12,0.12,0.012]],t:[['square',0xffd23f,0.35]],m:'satin',in:{...I('#5a1ac0','#fff','#ffd23f','#ffe88a'),b:['#ff5a8a','#fff4e0','#ff5a8a','#fff4e0','#ff5a8a']}}]},
// ---- 4/1
56:{slug:'pudim-2',tool:'gold',som:'wet',bg:st('#8a5a2a','#4a2c12','#1a0e06'),table:mar('#2a1c10','#8a6a42'),board:pl(0xfffaf0,0xe0b040),ask:'WHICH ONE IS YOURS? 1–4',band:'PUDDING SQUISH',h:'the spoon sinks in',foods:[
 {n:'MANGO PUDDING',w:'SAVE',s:'flan',sz:[1.0,0.78],p:[['plain','#ffb42a','#ff9a10'],['drip','#e05a08',0.35,0.9]],m:'glaze',in:I('#ffa818','#ffc24a','#ff8a10','#ffc040')},
 {n:'TARO PUDDING',w:'ME',s:'flan',sz:[1.0,0.78],p:[['plain','#b08ae0','#9a70d0'],['drip','#4a1a7a',0.35,0.9]],m:'glaze',in:I('#a07ad6','#c8a8f0','#6a2ab0','#a06ae0')},
 {n:'STRAWBERRY MILK',w:'A',s:'flan',sz:[1.0,0.78],p:[['plain','#ffc4d2','#ffb0c2'],['drip','#e01a3a',0.35,0.9]],t:[['berry',-0.1,0.1]],m:'glaze',in:I('#ffb6c6','#ffe0e8','#f02a4a','#ff6a80')},
 {n:'COFFEE PUDDING',w:'SPOON',s:'flan',sz:[1.0,0.78],p:[['plain','#8a5a34','#6e4426'],['drip','#2a120a',0.35,0.9]],t:[['cream',-0.1,0.1,0xfffaf0,0.8]],m:'glaze',in:I('#7a4c2c','#a87a50','#fff0d8','#ffffff')}]},
57:{slug:'doces-gigantes',tool:'cleaver',som:'ice+crunch',bg:ray('#ffb03a','#ff8a2a'),table:chk('#fff6e0','#ffcf7a'),board:sl('#3a2a4a'),ask:'WHICH CANDY SURVIVES? 1–4',badge:'THE INSIDE OF <b>#4</b> 🤯',band:'GIANT CANDY',h:'the cleaver lands',foods:[
 {n:'GIANT GUMBALL',w:'LIFE',p:[['plain','#ff4aa0','#f02a88']],m:'glaze',in:I('#e02080','#ffd0e6','#ff5ab0','#ff9ad0')},
 {n:'PEPPERMINT',w:'IS',s:'puck',sz:[0.98,0.72],p:[['swirl',['#ffffff','#e0142c','#ffffff','#e0142c','#ffffff','#e0142c','#ffffff','#e0142c'],0.5]],m:'glaze',in:I('#ffffff','#fff4f4','#e0142c','#ff6a78')},
 {n:'SOUR APPLE',w:'SHORT',p:[['plain','#8ae02a','#62c010'],['frost',0.55]],m:'sugar',in:I('#5ab010','#eaffc8','#a0f020','#d8ff6a')},
 {n:'JAWBREAKER',w:'SNACK',p:[['plain','#fff','#f0f0ff'],['dots',['#ff5a6a','#4ab0ff','#ffd23f','#6ad86a','#c07aff'],80,0.075]],m:'glaze',in:{c:'#ffffff',k:'#fff',o:['#ffffff','#ff5a6a','#ffd23f','#6ad86a','#4ab0ff','#c07aff','#ffffff','#ff5a6a','#ffd23f'],cr:[0.4,0.5]},...DARK}]},
// ---- 5/1
58:{slug:'martelo-choco-ovos',tool:'hammer',som:'crunch+wet',hammerCol:0xc8ccd2,bg:bk('#5a3420','#2a160c','#0e0704',['255,190,110','255,120,80']),table:wd('#3a2014','#1c0f08','#6a422a'),board:sl('#2b2320'),ask:'WHAT\'S YOUR FILLING? 1–4',band:'CHOCO SMASH',h:'the hammer hits',foods:[
 {n:'MILK CHOCOLATE',w:'BREAK',s:'egg',sz:[0.80,1.0],p:[['plain','#8a4e28','#743e1e'],['crackle','#5a2c12',3,0.05]],m:'satin',in:I('#743e1e','#8a4e28','#f0a020','#ffc850'),cols:['#743e1e','#8a4e28'],shard:'flat',cs:0.13},
 {n:'RUBY CHOCOLATE',w:'THE',s:'egg',sz:[0.80,1.0],p:[['plain','#e07a92','#c85a78'],['zig','#fff0f4',6]],m:'satin',in:I('#c85a78','#e07a92','#fff0e0','#ffffff'),cols:['#c85a78','#e88aa0'],shard:'flat',cs:0.13},
 {n:'PISTACHIO EGG',w:'ICE',s:'egg',sz:[0.80,1.0],p:[['plain','#f6eeda','#e8dcc0'],['nuts',['#7aa83a','#9ac05a','#5a8a2a'],90,0.07,0.03]],m:'satin',in:I('#f0e6d0','#fff','#7ab82a','#b0e05a'),cols:['#f6eeda','#9ac05a'],shard:'flat',cs:0.13},
 {n:'DARK GALAXY',w:'FRIEND',s:'egg',sz:[0.80,1.0],p:[['galaxy','#1a0c2a','#3a1a7a','#d04ab0']],m:'glaze',in:I('#1a0c2a','#2a1440','#ff3ab0','#ff8ad0'),cols:['#1a0c2a','#3a1a7a','#8a3ab0'],shard:'flat',cs:0.13}]},
59:{slug:'lava-cakes-2',tool:'spoon',som:'crunch+wet',bg:bk('#6a1a1a','#300a0a','#0e0404',['255,110,60','255,190,90']),table:mar('#1c1010','#6a3a30'),board:pl(0xf4f0ec),ask:'BEST LAVA? 1–4',badge:'SOUND <b>ON</b> 🔊',band:'LAVA CAKES',h:'the spoon goes in',foods:[
 {n:'CHOCOLATE LAVA',w:'MY',s:'flan',sz:[0.98,0.80],p:[['bake','#5a2e18','#341608',6],['glit',['#ffffff'],30,0.86]],m:'satin',in:I('#341608','#5a2e18','#3a1204','#7a3010')},
 {n:'MATCHA LAVA',w:'HEART',s:'flan',sz:[0.98,0.80],p:[['bake','#7aa040','#4e7220',6],['glit',['#ffffff'],30,0.86]],m:'satin',in:I('#4e7220','#8ab04a','#a8e02a','#d8ff7a')},
 {n:'RED VELVET LAVA',w:'IS',s:'flan',sz:[0.98,0.80],p:[['bake','#a01a22','#6a0c14',6],['glit',['#ffffff'],30,0.86]],m:'satin',in:I('#6a0c14','#a8202a','#fff2e4','#ffffff')},
 {n:'CHARCOAL LAVA',w:'MELTING',s:'flan',sz:[0.98,0.80],p:[['bake','#2c2a30','#121014',6],['crackle','#ff5a10',3,0.07,0.02]],m:'satin',in:I('#121014','#2a282e','#ff5a08','#ffc030',{g:0.4})}]},
// ---- 6/1
60:{slug:'queijos',tool:'knife',som:'crunch+wet',bg:til('#ffe9a8','#ffdf8a','#ffffff'),table:wd('#a87a46','#7a5228','#d8a86a'),board:wb('#8a5a2e','#5a3616','#b88048'),ask:'WHICH CHEESE WINS? 1–4',band:'CHEESE PULL',h:'the knife goes in',foods:[
 {n:'CHEDDAR BOMB',w:'YOU',p:[['bake','#ffae2a','#f08c10'],['spots','#e07a08',3,0.74]],m:'satin',in:I('#e8840c','#ffc24a','#ffa81a','#ffd060')},
 {n:'BRIE WHEEL',w:'ARE',s:'puck',sz:[1.02,0.68],p:[['plain','#fbf6ea','#ece2cc'],['stripes','#e4d8be',26,0,0.25]],m:'matte',in:I('#f4ecd8','#fff2c8','#ffe89a','#fff4c4'),...DARK},
 {n:'BLUE CHEESE',w:'SO',s:'cyl',sz:[0.90,0.80],p:[['marble','#f4efe2','#5a82a8',1.8]],m:'matte',in:I('#dfe4e4','#f6f2e6','#8ab0d0','#d8ecf8'),...DARK},
 {n:'MAC & CHEESE',w:'CHEESY',p:[['plain','#f0a018','#e08c0c'],['nuts',['#ffb82a','#ffc84a','#f0a018'],260,0.085,0.05]],m:'glaze',in:I('#f0a018','#ffd060','#ff9a0a','#ffc83a')}]},
61:{slug:'cubos-gelatina',tool:'press',som:'squeak+wet',pressCol:0xffb020,bg:st('#1a8a8a','#0a4a52','#041a20'),table:mar('#0c2a30','#3a8a90'),board:mt(0xb8c4cc),ask:'MOST SATISFYING? 1–4',badge:'SOUND <b>ON</b> 🔊',band:'JELLY PRESS',h:'the press lands',foods:[
 {n:'CHERRY JELLY',w:'STOP',s:'cube',sz:[0.80,0.80],p:[['plain','#e81a3a','#c00824']],m:'jelly',in:I('#c00824','#e81a3a','#ff2a4a','#ff6a80')},
 {n:'LIME JELLY',w:'PUSHING',s:'cube',sz:[0.80,0.80],p:[['plain','#8af02a','#5cd010']],m:'jelly',in:I('#5cd010','#8af02a','#90ff2a','#c8ff7a')},
 {n:'COLA JELLY',w:'MY',s:'cube',sz:[0.80,0.80],p:[['plain','#6a2c10','#3c1406'],['dots',['#a05a30'],60,0.04]],m:'jelly',in:I('#3c1406','#6a2c10','#8a3c14','#c07038')},
 {n:'BLUE RASPBERRY',w:'BUTTONS',s:'cube',sz:[0.80,0.80],p:[['plain','#1a8aff','#0a5ae0']],m:'jelly',in:I('#0a5ae0','#1a8aff','#2aa8ff','#8ad8ff')}]},
// ---- 7/1
62:{slug:'gelados-quente',tool:'hot',som:'fizz+wet',bg:bk('#1a5a9a','#0c2a52','#04101f',['150,220,255','255,255,255']),table:mar('#101c2c','#4a7aa8'),board:sl('#22303c'),ask:'WHICH FLAVOR? 1–4',band:'HOT KNIFE VS ICE CREAM',h:'the hot knife melts it',foods:[
 {n:'STRAWBERRY SCOOP',w:'YOU',p:[['plain','#ff9ab4','#ff7a9a',6],['puffs',70,0.05],['spots','#e0304a',5,0.80]],m:'matte',in:I('#ff8aa6','#ffc0d0','#f0304e','#ff7088')},
 {n:'MINT CHIP',w:'MELT',p:[['plain','#a0ecc8','#82dcb2',6],['puffs',70,0.05],['spots','#3a1e14',6,0.80]],m:'matte',in:I('#8ae0ba','#c8f8e2','#4a2414','#7a4224')},
 {n:'COOKIE DOUGH',w:'MY',p:[['plain','#f4e0b8','#e8cc98',6],['puffs',70,0.05],['spots','#a8703a',4,0.74]],m:'matte',in:I('#ecd4a4','#fff2d4','#c8803a','#f0b06a'),...DARK},
 {n:'BUBBLEGUM BLUE',w:'HEART',p:[['plain','#6ac0ff','#4aa4f4',6],['puffs',70,0.05],['dots',['#ff6ab0','#ffe14a','#ffffff'],50,0.06,0.03]],m:'matte',in:I('#4aa4f4','#c0e6ff','#ff5ab0','#ff9ad4')}]},
63:{slug:'mochi-garfo',tool:'fork',som:'wet',bg:bk('#9a4a6a','#4a1e34','#180810',['255,200,220','255,160,190']),table:wd('#4a2a1c','#28140c','#7a4c34'),board:pl(0x2a2a30,0xd8a848),ask:'WHICH MOCHI FIRST? 1–4',band:'MOCHI FORK',h:'the fork sinks in',foods:[
 {n:'PEACH MOCHI',w:'THANK',sz:[1.0,0.80],p:[['plain','#ffc8a0','#ff9a80',1.6],['glit',['#ffffff'],50,0.84]],m:'sugar',t:[['leaf']],in:I('#ffb898','#fff0e0','#ff8a4a','#ffc08a')},
 {n:'BLUEBERRY MOCHI',w:'YOU',sz:[1.0,0.80],p:[['plain','#8a90e8','#6a70d0'],['glit',['#ffffff'],50,0.84]],m:'sugar',t:[['blue',-0.05,0]],in:I('#7a80dc','#f0f0ff','#4a2ab0','#8a6ae0')},
 {n:'BLACK SESAME',w:'SO',sz:[1.0,0.80],p:[['plain','#5a5860','#46444c'],['rods',['#1a181c','#e8e4dc'],160,0.02,0.014]],m:'sugar',in:I('#4a4850','#e8e4e0','#1c1a1e','#4a464e')},
 {n:'CHERRY BLOSSOM',w:'MOCHI',sz:[1.0,0.80],p:[['plain','#ffd0e0','#ffb4cc'],['stars',['#ff7aa8'],22,0.13]],m:'sugar',in:I('#ffbcd0','#fff6fa','#ff4a8a','#ff9abc'),...DARK}]},
// ---- 8/1
64:{slug:'katana-sushi',tool:'katana',som:'crunch',bg:bk('#8a1a24','#3c0a10','#120305',['255,190,90','255,90,90']),table:wd('#2a1a14','#140b08','#5a3a2a'),board:wb('#c89a5a','#9a6c34','#e8c080'),ask:'WHICH ROLL IS YOURS? 1–4',band:'KATANA VS SUSHI',h:'the katana lands',foods:[
 {n:'SALMON ROLL',w:'THATS',s:'cyl',sz:[0.90,0.84],p:[['plain','#e8e0d0','#dcd2be'],['nuts',['#fffdf6','#f6f0e4'],300,0.07,0.035],['band','#1c2a1e',-0.95,0.72,0.01],['toast','#ff8a4a',0.90,0.05,1]],m:'satin',in:{c:'#1c2a1e',k:'#fbf6ea',o:['#fbf6ea','#fbf6ea','#ff8a4a','#ffb07a'],pr:['rgba(210,200,180,0.5)']}},
 {n:'AVOCADO ROLL',w:'HOW',s:'cyl',sz:[0.90,0.84],p:[['plain','#8ac04a','#b8dc7a',2],['rings','#5a8a2a',4,0.15]],m:'satin',in:{c:'#8ac04a',k:'#fbf6ea',o:['#fbf6ea','#1c2a1e','#a8d05a','#e0f0a0'],pr:['rgba(210,200,180,0.5)']}},
 {n:'TOBIKO ROLL',w:'WE',s:'cyl',sz:[0.90,0.84],p:[['plain','#e84a04','#d84000'],['dots',['#ff6a10','#ff8a2a','#ff5208'],520,0.05,0.03]],m:'glaze',in:{c:'#ff6a10',k:'#fbf6ea',o:['#fbf6ea','#1c2a1e','#ff5a5a','#ff9a8a'],pr:['rgba(210,200,180,0.5)']}},
 {n:'RAINBOW ROLL',w:'ROLL',s:'cyl',sz:[0.90,0.84],p:[['swirl',['#ff7a4a','#fff0e4','#e03a4a','#8ac04a','#ffd23f','#fff0e4'],0.35]],m:'glaze',in:{c:'#ff8a5a',k:'#fbf6ea',b:['#fbf6ea','#8ac04a','#fbf6ea','#ff6a4a','#fbf6ea']}}]},
65:{slug:'crimes-3',tool:'spoon',som:'wet',bg:str('#c8e04a','#b4cc34'),table:chk('#ffffff','#d8362a'),board:pl(0xffffff),ask:'WHICH ONE IS A CRIME? 1–4',badge:'FOOD <b>CRIMES</b> 🚨',band:'FOOD CRIMES',h:'the spoon goes in',vig:'20,24,4',foods:[
 {n:'MAYO FLAN',w:'WHO',s:'flan',sz:[1.0,0.78],p:[['plain','#fff6d4','#f4e8b8'],['drip','#d8241c',0.35,0.9]],m:'glaze',in:I('#f8ecc0','#fffbe8','#fff0b8','#fffbe0'),...DARK},
 {n:'ONION CUPCAKE',w:'HURT',s:'flan',sh:{tp:-0.2},sz:[0.92,0.86],p:[['plain','#f0e0f4','#d8b8e0'],['rings','#b070c0',6,0.2],['wrap','#a8d08a',-0.1,26,'#7ab05a']],t:[['ringp',0.42,8,0xf4ecf8,0.09]],in:I('#e0c8e8','#fdf6ff','#c8f07a','#e8ffb8')},
 {n:'SARDINE JELLY',w:'YOU',s:'dome',sz:[1.0,0.95],p:[['plain','#8ab8c8','#6a98ac'],['scales','#b0d0dc',9,'#4a7488']],m:'jelly',in:I('#6a98ac','#a8ccd8','#4a7a90','#9ac4d4')},
 {n:'HOT SAUCE CAKE',w:'CHEF',s:'cyl',sz:[0.95,0.76],p:[['bake','#f0d8a8','#d8b070'],['drip','#e0200a',0.3,0.9]],t:[['stem',0,0,0xe02010],['ringp',0.6,7,0xd81808,0.09]],m:'glaze',in:I('#d8b070','#fff0d0','#f02808','#ff6a2a',{g:0.25})}]},
// ---- 9/1
66:{slug:'paes-recheados',tool:'knife',som:'cookie+wet',bg:bk('#8a5a2a','#402610','#140b04',['255,200,120','255,160,70']),table:wd('#5a3a20','#2e1a0c','#8a6038'),board:wb('#b07a40','#7a4e22','#d8a060'),ask:'WHICH BREAD WINS? 1–4',band:'CHEESY BREAD',h:'the knife cracks the crust',foods:[
 {n:'SOURDOUGH',w:'LETS',sz:[1.0,0.82],p:[['bake','#c8843c','#8a4e1c',4],['crackle','#f4e0b8',2.6,0.09,0.03],['glit',['#fff8e8'],40,0.80]],m:'matte',in:I('#7a4418','#f6e4bc','#ffcf4a','#ffe690')},
 {n:'GARLIC BOMB',w:'GET',sz:[0.98,0.84],p:[['bake','#eab04e','#c07a24'],['puffs',16,0.14,'#a8641c'],['rods',['#3a8a2a','#5aa83a'],130,0.03,0.018,0]],m:'glaze',in:I('#b06a1c','#fbeec8','#fff2c0','#fffbe4')},
 {n:'PRETZEL BUN',w:'THIS',sz:[0.98,0.82],p:[['plain','#8a3e14','#6a2a0a'],['zig','#f0d0a0',2,0.05,0.35,-0.02],['dots',['#ffffff'],90,0.03,0.03,0.1]],m:'glaze',in:I('#6a2a0a','#f8e8c4','#ffb82a','#ffd870')},
 {n:'PIZZA BREAD',w:'BREAD',sz:[0.98,0.82],p:[['bake','#eab860','#c08434'],['drip','#ffd060',0.15,0.5],['dots',['#c0261c','#a81c14'],26,0.15,0.03,0.05]],m:'glaze',in:I('#b87828','#fbecc4','#e0301a','#ffb040')}]},
67:{slug:'bagas-gigantes',tool:'press',som:'splat',pressCol:0x2ac07a,bg:til('#e4f6ff','#d0eefc','#ffffff'),table:mar('#ffffff','#a8c8d8'),board:pl(0xffffff,0x6ab0d0),ask:'JUICIEST SPLASH? 1–4',band:'GIANT BERRIES',h:'the press lands',vig:'10,30,50',foods:[
 {n:'GIANT STRAWBERRY',w:'YOU',s:'egg',sh:{tp:-0.35},sz:[0.92,0.98],p:[['plain','#e8182e','#c00c20'],['seeds','#ffe08a',130,0.03]],m:'glaze',t:[['crown',0x4aa83a,9,0.34]],in:I('#e8182e','#ffb0b8','#f01c38','#ff6a7a')},
 {n:'GIANT BLUEBERRY',w:'ARE',p:[['plain','#4a5ab8','#34408e',2],['frost',0.25]],m:'satin',t:[['ringp',0.14,6,0x2a3474,0.06]],in:I('#34408e','#8a94e0','#4a2ab8','#8060e8')},
 {n:'GIANT RASPBERRY',w:'BERRY',s:'dome',sh:{flat:0.6},sz:[0.90,0.98],p:[['plain','#f03a68','#d01c4c'],['puffs',150,0.13,'#a01038']],m:'glaze',in:I('#d01c4c','#ff8aa8','#ff2a60','#ff7a9c')},
 {n:'GIANT BLACKBERRY',w:'SWEET',s:'dome',sh:{flat:0.6},sz:[0.90,0.98],p:[['plain','#3a1a4a','#200c2c'],['puffs',150,0.13,'#0e0414']],m:'glaze',in:I('#200c2c','#6a3a80','#7a1a8a','#b050c8')}]},
// ---- 10/1
68:{slug:'real-ou-bolo-2',tool:'cleaver',som:'crunch+wet',bg:st('#2a7a4a','#123e24','#06180d'),table:wd('#7a5230','#442a14','#a87a4c'),board:sl('#26302a'),ask:'WHICH ONE IS <u>NOT</u> CAKE? 1–4',badge:'REAL OR <b>CAKE?</b> 🎂',band:'REAL OR CAKE?',h:'the cleaver tells the truth',foods:[
 {n:'TENNIS BALL',w:'I',p:[['fur','#d8f03a','#b8d820',40],['stitch','#ffffff',0.035,0]],m:'matte',in:I('#c0dc28','#fff6e0','#ff6a9a','#ffa0c0'),...DARK},
 {n:'WATERMELON',w:'KNEW',p:[['plain','#3a9a3a','#2c8030'],['stripes','#12501c',9,0.05,0.42]],m:'glaze',in:{c:'#2c8030',k:'#e8f4c8',o:['#e8f4c8','#ff8a8a','#f8364a','#ff4a58'],draw:(G,Z)=>{G.fillStyle='#1c0e0a';for(let i=0;i<26;i++){const a=i*2.4,r=Z*(0.16+0.17*((i*0.618)%1));G.beginPath();G.ellipse(Z/2+Math.cos(a)*r,Z/2+Math.sin(a)*r,9,15,a+1.57,0,7);G.fill();}}},pal:['#f8364a','#ff8a8a']},
 {n:'FLOWER POT',w:'IT',s:'flan',sh:{tp:-0.3},sz:[0.84,0.86],p:[['bake','#d8703a','#b8562a'],['band','#c8602e',0.55,0.92,0.05],['toast','#3a2214',0.93,0.03,1]],m:'matte',t:[['leaf',0,0,0x4aa83a],['leaf',0.1,0.1,0x62c04a]],in:{...I('#b8562a','#fff','#8ae04a','#c8ff8a'),b:['#3a2214','#5a3620','#fff2dc','#5a3620','#fff2dc']}},
 {n:'BASKETBALL',w:'CAKE',p:[['plain','#f07a24','#d86414'],['glit',['#b84e0c'],60,0.72],['hoop']],m:'matte',in:{...I('#d86414','#fff','#ff9a2a','#ffc46a'),b:['#5a2c18','#ffe0a8','#5a2c18','#ffe0a8','#5a2c18']}}]},
69:{slug:'panquecas',tool:'fork',som:'wet',bg:til('#ffd9b0','#ffcf9c','#fff4e4'),table:clo('#fff4e4','#ff9a6a'),board:pl(0xffffff,0xff8a5a),ask:'SWEETEST BITE? 1–4',band:'FLUFFY PANCAKES',h:'the fork sinks in',foods:[
 {n:'SYRUP STACK',w:'GOOD',s:'cyl',sz:[0.98,0.72],p:[['bake','#f0c070','#d89a44'],['rings','#a8621e',5,0.28],['drip','#b85a10',0.5,0.9]],m:'glaze',t:[['square',0xffe88a,0.42]],in:{...I('#a8621e','#fff','#c86a14','#f0a040'),b:['#f8dca0','#d89a44','#f8dca0','#d89a44','#f8dca0','#d89a44','#f8dca0']}},
 {n:'SOUFFLE PANCAKE',w:'THINGS',s:'puck',sz:[0.98,0.80],p:[['plain','#fff0c0','#ffe4a4'],['toast','#d8964a',0.74,0.10,0.95]],t:[['cream',-0.05,0.05]],in:I('#f0c878','#fff8dc','#ffe070','#fff4b8'),...DARK},
 {n:'BERRY STACK',w:'TAKE',s:'cyl',sz:[0.98,0.72],p:[['bake','#f0c070','#d89a44'],['rings','#a8621e',5,0.28],['drip','#7a1a8a',0.5,0.9]],m:'glaze',t:[['blue',-0.05,0.05]],in:{...I('#a8621e','#fff','#8a1a9a','#c860d8'),b:['#f8dca0','#d89a44','#f8dca0','#d89a44','#f8dca0','#d89a44','#f8dca0']}},
 {n:'BIRTHDAY STACK',w:'TIME',s:'cyl',sz:[0.98,0.72],p:[['bake','#ffb8d0','#ff94b8'],['rings','#e0608a',5,0.28],['drip','#ffffff',0.5,0.9],['rods',['#ff5a8a','#4ab0ff','#ffd23f','#6ad86a'],140,0.045,0.016]],m:'glaze',t:[['candle',-0.05,0.05]],in:{...I('#ff94b8','#fff','#ffffff','#ffe8f4'),b:['#ffd0e0','#c0e4ff','#fff0b0','#d0f4c8','#ffd0e0','#c0e4ff']}}]},
// ---- 11/1
70:{slug:'macarons-gigantes',tool:'hot',som:'cookie+wet',bg:bk('#4a7a9a','#1e3c50','#08141c',['255,180,210','190,230,255']),table:mar('#f4f0f4','#c0a8c0'),board:pl(0xfff8fa,0xe0b060),ask:'PICK YOUR MACARON! 1–4',band:'GIANT MACARONS',h:'the hot knife lands',foods:[
 {n:'ROSE MACARON',w:'LIVE',s:'puck',sz:[1.02,0.74],p:[['plain','#ff9ab8','#ff84a8'],['band','#fff4f0',-0.20,0.16,-0.05],['nuts',['#ff84a8'],10,0.01,0]].slice(0,2),m:'satin',in:{...I('#ff84a8','#fff','#ff2a5a','#ff7a98'),b:['#ff9ab8','#ffb0c8','#fff4f0','#ffb0c8','#ff9ab8']}},
 {n:'PISTACHIO',w:'LAUGH',s:'puck',sz:[1.02,0.74],p:[['plain','#b0d87a','#98c460'],['band','#5a2c14',-0.20,0.16,-0.05]],m:'satin',in:{...I('#98c460','#fff','#5a2c14','#8a4a24'),b:['#b0d87a','#c4e498','#5a2c14','#c4e498','#b0d87a']}},
 {n:'BLUE VANILLA',w:'LOVE',s:'puck',sz:[1.02,0.74],p:[['plain','#8ac8f4','#70b4e8'],['band','#fff8e0',-0.20,0.16,-0.05]],m:'satin',in:{...I('#70b4e8','#fff','#ffe9a0','#fff6d0'),b:['#8ac8f4','#a4d8fa','#fff8e0','#a4d8fa','#8ac8f4']}},
 {n:'GOLD MACARON',w:'EAT',s:'puck',sz:[1.02,0.74],p:[['plain','#ffcf5a','#eaae30'],['band','#3a1a10',-0.20,0.16,-0.05]],m:'metal',in:{...I('#eaae30','#fff','#f08a10','#ffc040'),b:['#ffcf5a','#ffe08a','#3a1a10','#ffe08a','#ffcf5a']}}]},
71:{slug:'geodos',tool:'hammer',som:'ice+bell',hammerCol:0x2a2e36,bg:st('#3a3a6a','#1a1a38','#08081a'),table:mar('#14142a','#4a4a8a'),board:sl('#1e1e2e'),ask:'RAREST ONE? 1–4',badge:'WAIT FOR <b>#4</b> 💎',band:'CANDY GEODES',h:'the hammer hits',foods:[
 {n:'AMETHYST',w:'YOU',p:[['bake','#8a8690','#5a5660',5],['spots','#4a4652',3,0.6]],m:'matte',in:I('#5a5660','#b06af0',null),cols:['#8a4ae0','#b06af0','#6a2ac0','#6a6670','#d8a8ff'],nc:320,cs:0.10,shardMat:{}},
 {n:'EMERALD',w:'ROCK',p:[['bake','#8a7a66','#5e5040',5],['spots','#463a2c',3,0.6]],m:'matte',in:I('#5e5040','#2ad07a',null),cols:['#1ab060','#2ad87a','#0a8a44','#6e6050','#a0ffc8'],nc:320,cs:0.10},
 {n:'FIRE OPAL',w:'MY',p:[['bake','#4a4448','#2a2428',5],['crackle','#ff6a1a',3,0.05]],m:'matte',in:I('#2a2428','#ff6a1a',null),cols:['#ff5a10','#ff8a2a','#ffc040','#3a3438','#ff3a3a'],nc:320,cs:0.10},
 {n:'DIAMOND',w:'WORLD',p:[['bake','#3a3e4a','#1e2028',5],['glit',['#ffffff'],40,0.80]],m:'matte',in:I('#1e2028','#d8f4ff',null),cols:['#ffffff','#d8f4ff','#a8e0ff','#2e323c','#eafcff'],nc:320,cs:0.10}]},
};
