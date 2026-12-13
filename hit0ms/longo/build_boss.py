# Mundo 10 "THE BOSS" (níveis 91–100): cada nível é um mundo diferente (todas as mecânicas misturadas), cada vez mais rápido.
# E os shorts verticais das letras 6–10 a partir das cenas novas. python3 build_boss.py
import json,os,re,shutil,subprocess
HERE=os.path.dirname(os.path.abspath(__file__));os.chdir(HERE)
SER='WORLD 10 · THE BOSS'
def cp(src,dst):
    if os.path.isdir(dst):shutil.rmtree(dst)
    os.makedirs(dst);
    for f in os.listdir(src):
        if f in('config.js','audio.py','kit.js','sfxlib.py') or f=='fonts':
            (shutil.copytree if f=='fonts' else shutil.copy)(os.path.join(src,f),os.path.join(dst,f))
def cfg_new(dst,levels,letter,series,ask=None):   # cenas novas (n06–n09): troca o window.__CFG||{...}
    p=f'{dst}/config.js';s=open(p).read();i=s.index('window.__CFG||{');j=s.index('};',i)+1
    lit=json.dumps({'levels':levels,'letter':letter or '','fake':[],'series':series,'ask':ask})
    s=s[:i]+lit+s[j:];s=s.replace("word:i===CFG.levels.length-1?CFG.letter:'PERFECT'","word:(i===CFG.levels.length-1&&CFG.letter)?CFG.letter:'PERFECT'")
    open(p,'w').write(s)
    a=open(f'{dst}/audio.py').read();a=re.sub(r"else \[[^\]]*\]\)",f"else {json.dumps(levels)})",a,count=1);open(f'{dst}/audio.py','w').write(a)
def rep(p,a,b):
    s=open(p).read();assert a in s,(p,a[:60]);open(p,'w').write(s.replace(a,b))
def series(p,new):s=open(p).read();s=re.sub(r"series:'[^']*'",f"series:'{new}'",s,count=1);open(p,'w').write(s)
def spec(dst,level,secs,letter=None,pre=None,banner=None,hold=24):
    L={'level':level,'secs':secs,'hold':hold,'imp':True}
    if letter:L.update(letter=letter,hold=70)
    sp={'pre':pre[0] if pre else 0,'phrase':'SQUISHKING','found':9,'levels':[L],'banners':[]}
    if pre:sp['overlays']=[{'from':0,'to':pre[0],'dim':True,'html':pre[1]}]
    if banner:sp['banners']=[{'level':level,'html':banner,'dur':int(secs*30)-2}]
    if letter:sp['banners'].append({'level':level,'when':'after','html':'YOU MADE IT! 🏆<br>LEVEL 100','dur':69})
    json.dump(sp,open(f'{dst}/spec.json','w'),indent=1)
    subprocess.run(['python3','mktl_longo.py',dst,f'{dst}/spec.json'],check=True)
    t=json.load(open(f'{dst}/timeline.json'));t['w']=1920;t['h']=1080;json.dump(t,open(f'{dst}/timeline.json','w'),indent=1)
CARD="<div class='pill'>WORLD 10 / 10</div><div class='big'>THE <b>BOSS</b></div><div class='mid'>LEVELS 91–100 · EVERY LEVEL A DIFFERENT WORLD 💀</div>"
secs=[0.5,0.47,0.44,0.42,0.4,0.38,0.36,0.34,0.32,0.3]
# 91 FORK (mochi)
d='b091';cp('p01-w1-169',d);s=open(f'{d}/config.js').read();i=s.index('const attempts=[');j=s.index('];',i)+2
s=s[:i]+"const attempts=[{word:'PERFECT',col:'#a873ec',ice:'#8a52d6',ink:'#ffffff',inkE:'rgba(50,10,90,0.9)'}];"+s[j:];open(f'{d}/config.js','w').write(s);series(f'{d}/config.js',SER)
spec(d,91,secs[0],pre=(60,CARD),banner='EVERY LEVEL A<br>DIFFERENT WORLD 💀')
# 92 DROP (donut)
d='b092';cp('p02-w2-169',d);rep(f'{d}/config.js',"const FOOD=[0,1,2,3,0,1,2,3,0,3];","const FOOD=[1];");rep(f'{d}/config.js',"word:i===9?'Q':'PERFECT'","word:'PERFECT'");series(f'{d}/config.js',SER)
rep(f'{d}/audio.py',"else ['crunch','splat','snap','burst','crunch','splat','snap','burst','crunch','burst'])","else ['splat'])");spec(d,92,secs[1])
# 93 KNIFE (melancia)
d='b093';cp('p03a-w3-169',d);rep(f'{d}/config.js',"const MAP=[0,1,2,0,1];","const MAP=[3];");series(f'{d}/config.js',SER);spec(d,93,secs[2])
# 94 THROW (balão de tinta)
d='b094';cp('p05-w5-169',d);rep(f'{d}/config.js',"const LEVELS=['pie','water','paint','pie','water','paint','pie','water','paint','gold'];","const LEVELS=['paint'];")
rep(f'{d}/config.js',"word:i===LEVELS.length-1?LETTER:'PERFECT'","word:'PERFECT'");series(f'{d}/config.js',SER)
rep(f'{d}/audio.py',"else ['pie','water','paint','pie','water','paint','pie','water','paint','gold'])","else ['paint'])");spec(d,94,secs[3])
# 95 HAMMER (copo)
d='b095';cp('n06-w6',d);cfg_new(d,['glass'],None,SER);spec(d,95,secs[4],banner='5 LEVELS LEFT…<br>DON\'T BLINK 🔥')
# 96 FALL (ovo)
d='b096';cp('n07-w7',d);cfg_new(d,['egg'],None,SER);spec(d,96,secs[5])
# 97 PRESS (tomate)
d='b097';cp('p04-w4-169',d);rep(f'{d}/config.js',"(window.__LEVELS||['tomato','jelly','can','tomato','jelly','can','tomato','jelly','can','egg'])","['tomato']")
rep(f'{d}/config.js',"word:i===LEVELS.length-1?LETTER:'PERFECT'","word:'PERFECT'");rep(f'{d}/config.js',"window.__SERIES||'WORLD 4 · THE PRESS'",f"'{SER}'")
rep(f'{d}/audio.py',"else ['tomato','jelly','can','tomato','jelly','can','tomato','jelly','can','egg'])","else ['tomato'])");spec(d,97,secs[6])
# 98 WHEEL (lata)
d='b098';cp('n08-w8',d);cfg_new(d,['can'],None,SER);spec(d,98,secs[7])
# 99 GLASS (copo de vinho)
d='b099';cp('n09-w9',d);cfg_new(d,['wine'],None,SER);spec(d,99,secs[8],banner='LAST LETTER<br>IS NEXT 🔍')
# 100 THE PRESS + ovo dourado — letra G
d='b100';cp('p04-w4-169',d);rep(f'{d}/config.js',"(window.__LEVELS||['tomato','jelly','can','tomato','jelly','can','tomato','jelly','can','egg'])","['egg']")
rep(f'{d}/config.js',"window.__LETTER||'I'","'G'");rep(f'{d}/config.js',"window.__SERIES||'WORLD 4 · THE PRESS'",f"'{SER}'")
rep(f'{d}/audio.py',"else ['tomato','jelly','can','tomato','jelly','can','tomato','jelly','can','egg'])","else ['egg'])");spec(d,100,secs[9],letter='G')
# ---- shorts verticais das letras 6–10 (sem contador de letras, para não revelar a frase) ----
def short(dst,src,levels,lv,letter,n,kind='new'):
    cp(src,dst);ask=f'CAN YOU FIND LETTER {n}? 🔍<br><span style="font-size:32px">full 100-level video on our channel 👉</span>'
    if kind=='new':cfg_new(dst,levels,letter,f'SECRET LETTER {n} / 10',ask)
    subprocess.run(['python3',os.path.join(HERE,'..','aprox','mktl.py'),dst,'0.9','0.75','0.62','0.5'],check=True,stdout=subprocess.DEVNULL)
    t=json.load(open(f'{dst}/timeline.json'))
    for a,l in zip(t['attempts'],lv):a['level']=l
    t['attempts'][-1].update(letter=letter,imp=True);t.update(offset=0,levels=100,hideLetters=True,longo=dict(found=n-1,total=10,phrase='SQUISHKING'),overlays=[],banners=[])
    json.dump(t,open(f'{dst}/timeline.json','w'),indent=1)
short('t06-letra6','n06-w6',['choc','egg','glass','boss'],[57,58,59,60],'H',6)
short('t07-letra7','n07-w7',['egg','balloon','melon','boss'],[67,68,69,70],'K',7)
short('t08-letra8','n08-w8',['melon','ketchup','can','boss'],[77,78,79,80],'I',8)
short('t09-letra9','n09-w9',['wine','ice','bottle','boss'],[87,88,89,90],'N',9)
# 10: prensa (lata, gelatina, tomate, ovo dourado) com a letra G
d='t10-letra10';cp('p04-w4-169',d);rep(f'{d}/config.js',"(window.__LEVELS||['tomato','jelly','can','tomato','jelly','can','tomato','jelly','can','egg'])","['can','jelly','tomato','egg']")
rep(f'{d}/config.js',"window.__LETTER||'I'","'G'");rep(f'{d}/config.js',"window.__SERIES||'WORLD 4 · THE PRESS'","'SECRET LETTER 10 / 10'")
rep(f'{d}/config.js',"ask:window.__ASK||'WHAT LEVEL WILL YOU REACH? 👀<br><span style=\"font-size:32px\">secret LETTERS only show at <b style=\"color:#d6141f\">0ms</b> 👀</span>'","ask:'CAN YOU FIND LETTER 10? 🔍<br><span style=\"font-size:32px\">full 100-level video on our channel 👉</span>'")
rep(f'{d}/audio.py',"else ['tomato','jelly','can','tomato','jelly','can','tomato','jelly','can','egg'])","else ['can','jelly','tomato','egg'])")
short(d,d,None,[97,98,99,100],'G',10,kind='old') if False else None
subprocess.run(['python3',os.path.join(HERE,'..','aprox','mktl.py'),d,'0.9','0.75','0.62','0.5'],check=True,stdout=subprocess.DEVNULL)
t=json.load(open(f'{d}/timeline.json'))
for a,l in zip(t['attempts'],[97,98,99,100]):a['level']=l
t['attempts'][-1].update(letter='G',imp=True);t.update(offset=0,levels=100,hideLetters=True,longo=dict(found=9,total=10,phrase='SQUISHKING'),overlays=[],banners=[])
json.dump(t,open(f'{d}/timeline.json','w'),indent=1)
print('ok')
