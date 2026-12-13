# Cria os segmentos dos mundos 6–10 do vídeo longo a partir de cenas "aprox" que já existem (hit0ms/aprox/vNN).
# python3 build_rest.py  → pastas pNN*-169 (16:9) + sNN-letraN (short vertical da letra), com config.js adaptado, spec.json, timeline.json, áudio.
import json,os,re,shutil,subprocess
HERE=os.path.dirname(os.path.abspath(__file__));APROX=os.path.join(HERE,'..','aprox')
HANDLE="""const __handle=()=>{if(window.__noHandle)return;c.save();c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=12;c.font='800 34px Inter';c.fillStyle='#2bff7a';c.fillText('@hit0ms',W/2,W>H?H-62:1790);c.font='800 27px Inter';c.fillStyle='#ffffff';c.fillText('FOLLOW FOR DAILY CHALLENGES',W/2,W>H?H-24:1834);c.restore();};
if(!window.__hp){window.__hp=true;const h0=window.hideUI;window.hideUI=()=>{window.__noHandle=true;h0&&h0();};}
"""
ASK_LONG='WHAT LEVEL WILL YOU REACH? 👀<br><span style="font-size:32px">secret LETTERS only show at <b style="color:#d6141f">0ms</b> 👀</span>'
def ask_short(n):return f'CAN YOU FIND LETTER {n}? 🔍<br><span style="font-size:32px">full 100-level video on our channel 👉</span>'
def patch(src,dst,MAP,letter,series,ask):
    s=open(os.path.join(APROX,src,'config.js')).read()
    i=s.index('const attempts=[');j=s.index('];',i)+2;orig=s[i+len('const attempts='):j-1]
    w=f"i===MAP.length-1?'{letter}':'PERFECT'" if letter else "'PERFECT'"
    s=s[:i]+f"const _A={orig};const MAP={json.dumps(MAP)};const attempts=MAP.map((m,i)=>({{..._A[m],word:{w}}}));"+s[j:]
    s=re.sub(r"PerspectiveCamera\(([0-9.]+),",lambda m:f"PerspectiveCamera((W>H?{m.group(1)}*0.84:{m.group(1)}),",s,count=1)
    s=s.replace(',1790)',',W>H?H-62:1790)').replace(',1834)',',W>H?H-24:1834)')
    m=re.search(r"return \{tag:'[^']*',",s);assert m,src
    ret=s[m.start():]
    ret=re.sub(r"^return \{tag:'[^']*',",f"return {{tag:'HIT0MS · 100 LEVELS',series:'{series}',tension:true,",ret)
    ret=re.sub(r"ask:'(?:[^'\\]|\\.)*'",lambda _:"ask:'"+ask.replace("'","\\'")+"'",ret,count=1)
    ret=re.sub(r"series:'[^']*',tension:true,(.*?)series:'[^']*',",r"series:'"+series+r"',tension:true,\1",ret)   # se a cena já tinha series
    if '@hit0ms' not in s:
        ret=ret.replace(',attempts,draw}',',attempts,draw:async(st)=>{await draw(st);__handle();}}')
        s=s[:m.start()]+HANDLE+ret
    else:s=s[:m.start()]+ret
    os.makedirs(dst,exist_ok=True);open(os.path.join(dst,'config.js'),'w').write(s)
    if os.path.isdir(os.path.join(dst,'fonts')):shutil.rmtree(os.path.join(dst,'fonts'))
    shutil.copytree(os.path.join(APROX,src,'fonts'),os.path.join(dst,'fonts'))
def audio(src,dst,kind):
    if os.path.exists(os.path.join(APROX,src,'audio.py')):shutil.copy(os.path.join(APROX,src,'audio.py'),os.path.join(dst,'audio.py'));return
    a=open(os.path.join(APROX,'audio.py')).read().replace("KIND=sys.argv[2] if len(sys.argv)>2 else 'balao'",f"KIND=sys.argv[2] if len(sys.argv)>2 else '{kind}'")
    open(os.path.join(dst,'audio.py'),'w').write(a)
def lin(a,b,n):return [round(a+(b-a)*k/(n-1),3) for k in range(n)]
def seg(dst,src,kind,MAP,levels,secs,found,letter=None,pre=None,banners=(),series=''):
    patch(src,dst,MAP,letter,series,ASK_LONG);audio(src,dst,kind)
    L=[{'level':l,'secs':s,'hold':24} for l,s in zip(levels,secs)]
    if letter:L[-1].update(hold=60,letter=letter,imp=True)
    spec={'pre':pre[0] if pre else 0,'phrase':'SQUISHKING','found':found,'levels':L,'banners':list(banners)}
    if pre:spec['overlays']=[{'from':0,'to':pre[0],'dim':True,'html':pre[1]}]
    json.dump(spec,open(f'{dst}/spec.json','w'),indent=1)
    subprocess.run(['python3','mktl_longo.py',dst,f'{dst}/spec.json'],check=True)
    t=json.load(open(f'{dst}/timeline.json'));t['w']=1920;t['h']=1080;json.dump(t,open(f'{dst}/timeline.json','w'),indent=1)
def short(dst,src,kind,MAP,levels,found,letter,n):
    patch(src,dst,MAP,letter,f'SECRET LETTER {n} / 10',ask_short(n));audio(src,dst,kind)
    subprocess.run(['python3',os.path.join(APROX,'mktl.py'),dst,'0.9','0.75','0.62','0.5'],check=True,stdout=subprocess.DEVNULL)
    t=json.load(open(f'{dst}/timeline.json'))
    for a,l in zip(t['attempts'],levels):a['level']=l
    t['attempts'][-1].update(letter=letter,imp=True);t.update(offset=0,levels=100,longo=dict(found=found,total=10,phrase='SQUISHKING'),overlays=[],banners=[])
    json.dump(t,open(f'{dst}/timeline.json','w'),indent=1)
def card(n,name,sub):return f"<div class='pill'>WORLD {n} / 10</div><div class='big'>THE <b>{name}</b></div><div class='mid'>{sub}</div>"
B=lambda lv,html,dur=24,when='start':{'level':lv,'html':html,'dur':dur,'when':when}
os.chdir(HERE)
# ---- mundo 6 THE HAMMER (51–60) · letra H · música 2 entra aqui
seg('p06a-w6-169','v10-martelo-chocolate-3d','bomb',[0,1,2,3,0],range(51,56),lin(0.62,0.54,5),5,pre=(45,card(6,'HAMMER','LEVELS 51–60 · SECOND HALF · IT GETS FASTER 🔨')),
    banners=[B(52,'HALFWAY CLUB 🏁<br>ONLY 8% ARE HERE'),B(54,'CRIME OR NOT?<br>SMASHING CHOCOLATE 🍫')],series='WORLD 6 · THE HAMMER')
seg('p06b-w6-169','v06-martelo-globo-neve-3d','globo',[1,2,0,1,3],range(56,61),lin(0.53,0.46,5),5,letter='H',
    banners=[B(56,'NOW IT\'S GLASS ❄️<br>DON\'T BLINK'),B(59,'NEXT LEVEL HIDES<br>LETTER 6 🔍',20),B(60,'WORLD 7: THE SPOON 🥄<br>CRACK IT…',59,'after')],series='WORLD 6 · THE HAMMER')
short('s06-letra6','v06-martelo-globo-neve-3d','globo',[0,1,2,3],[57,58,59,60],5,'H',6)
# ---- mundo 7 THE SPOON (61–70) · letra K
seg('p07a-w7-169','v05-colher-ovo-3d','ovo',[0,1,2,3,0],range(61,66),lin(0.56,0.5,5),6,pre=(45,card(7,'SPOON','LEVELS 61–70 · PAUSE BEFORE IT CRACKS 🥄')),
    banners=[B(62,'6 LETTERS FOUND…<br>CAN YOU READ IT YET? 🤔'),B(64,'REMEMBER<br>YOUR LEVEL 👀')],series='WORLD 7 · THE SPOON')
seg('p07b-w7-169','v07-colher-creme-brulee-3d','brulee',[1,2,0,1,3],range(66,71),lin(0.49,0.43,5),6,letter='K',
    banners=[B(66,'NOW IT\'S<br>CRÈME BRÛLÉE 🍮'),B(69,'NEXT LEVEL HIDES<br>LETTER 7 🔍',20),B(70,'WORLD 8: THE MELT 🍫<br>ONLY 3% GET HERE',59,'after')],series='WORLD 7 · THE SPOON')
short('s07-letra7','v07-colher-creme-brulee-3d','brulee',[0,1,2,3],[67,68,69,70],6,'K',7)
# ---- mundo 8 THE MELT (71–80) · letra I
seg('p08a-w8-169','v09-colher-lava-cake-3d','lava',[0,1,2,3,0],range(71,76),lin(0.5,0.45,5),7,pre=(45,card(8,'MELT','LEVELS 71–80 · PAUSE BEFORE THE SPOON GOES IN 🍫')),
    banners=[B(72,'ONLY 3%<br>GET HERE 😳'),B(74,'WOULD YOU<br>EAT IT? 🤤')],series='WORLD 8 · THE MELT')
seg('p08b-w8-169','v14-colher-cocoa-bomb-3d','bomb',[1,2,0,1,3],range(76,81),lin(0.44,0.4,5),7,letter='I',
    banners=[B(76,'NOW IT\'S A<br>COCOA BOMB 💣'),B(79,'NEXT LEVEL HIDES<br>LETTER 8 🔍',20),B(80,'WORLD 9: THE POP 🎈<br>NOBODY IS THIS FAST',59,'after')],series='WORLD 8 · THE MELT')
short('s08-letra8','v14-colher-cocoa-bomb-3d','bomb',[0,1,2,3],[77,78,79,80],7,'I',8)
# ---- mundo 9 THE POP (81–90) · letra N
seg('p09a-w9-169','v02-agulha-balao-3d','balao',[0,1,2,3,0],range(81,86),lin(0.45,0.4,5),8,pre=(45,card(9,'POP','LEVELS 81–90 · PAUSE BEFORE IT POPS 🎈')),
    banners=[B(82,'8 LETTERS…<br>2 TO GO 🔥'),B(84,'ONLY 1%<br>GET HERE 😳')],series='WORLD 9 · THE POP')
seg('p09b-w9-169','v03-vaso-pedra-3d','porcelana',[1,2,0,1,3],range(86,91),lin(0.39,0.35,5),8,letter='N',
    banners=[B(86,'NOW IT\'S<br>PORCELAIN 🏺'),B(89,'NEXT LEVEL HIDES<br>LETTER 9 🔍',20),B(90,'FINAL WORLD 💀<br>THE BOSS',59,'after')],series='WORLD 9 · THE POP')
short('s09-letra9','v03-vaso-pedra-3d','porcelana',[0,1,2,3],[87,88,89,90],8,'N',9)
# ---- mundo 10 THE BOSS (91–100) · letra G · 5 cenas × 2 níveis, cada vez mais rápido
boss=[('v13-garfo-tomate-3d','tomate',[1,3]),('v12-colher-gelado-casca-3d','brulee',[1,3]),('v16-colher-pudim-3d','pudim',[1,3]),('v08-garfo-gema-3d','gema',[1,3]),('v11-colher-ovo-quente-3d','quente',[2,3])]
sec=lin(0.4,0.3,10)
for k,(src,kind,MAP) in enumerate(boss):
    lv=[91+2*k,92+2*k];last=k==len(boss)-1
    bn=[]
    if k==0:bn=[B(92,'EVERY 2 LEVELS<br>A NEW CHALLENGE 💀')]
    if k==2:bn=[B(95,'5 LEVELS LEFT…<br>DON\'T GIVE UP 🔥')]
    if k==4:bn=[B(99,'LAST LETTER<br>IS NEXT 🔍',18)]
    seg(f'p10{"abcde"[k]}-w10-169',src,kind,MAP,lv,sec[2*k:2*k+2],9,letter='G' if last else None,
        pre=(60,card(10,'BOSS','LEVELS 91–100 · EVERYTHING · FASTER 💀')) if k==0 else None,banners=bn,series='WORLD 10 · THE BOSS')
    for d in ['p10'+"abcde"[k]+'-w10-169']:
        t=json.load(open(f'{d}/timeline.json'))
        for a in t['attempts']:a['imp']=True
        json.dump(t,open(f'{d}/timeline.json','w'),indent=1)
short('s10-letra10','v11-colher-ovo-quente-3d','quente',[0,1,2,3],[97,98,99,100],9,'G',10)
print('ok')
