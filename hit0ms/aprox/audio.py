# Som do motor "aprox": python3 audio.py <pasta>  → <pasta>/audio.wav (tensão na aproximação, POP no toque+1, rewind)
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];KIND=sys.argv[2] if len(sys.argv)>2 else 'balao';TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL['offset']
N=int(T/fps*SR);out=np.zeros(N);rng=np.random.default_rng(7)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps   # frame da timeline → segundos do vídeo
# batida de fundo (pulso grave + hi-hat) a 120 bpm
for k in range(int(T/fps*2)):
    t0=k*0.5
    if KIND in ('brulee','gema','lava','bomb','quente','tomate','liquido'):   # tique-taque de relógio (sem música)
        w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),t0,0.3);continue
    w=tt(.18);add(np.sin(2*np.pi*55*w*(1-w))*np.exp(-w*18),t0,0.35)
    add(hp(noise(.03),7000)*np.exp(-tt(.03)*120),t0+0.25,0.06)
for a in TL['attempts']:
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    # tensão: tom que sobe + ticks cada vez mais rápidos
    w=tt(dur);f=np.linspace(220,660,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,w/0.3)*0.10,vf(s))
    n=int(6+a['level']*4)
    for j in range(n):
        tj=dur*(1-(1-j/n)**1.6);add(bp(noise(.02),2500,6000)*np.exp(-tt(.02)*200),vf(s)+tj,0.22)
    # borracha a esticar (a agulha a entrar): rangido que sobe de tom
    ps=s+0.62*(cf-s);pd=(cf-ps)/fps
    if pd>0.05 and KIND=='balao':
        w=tt(pd);f=np.linspace(180,900,len(w));car=np.sin(2*np.pi*np.cumsum(f)/SR)*(0.6+0.4*np.sign(np.sin(2*np.pi*np.cumsum(f*0.12)/SR)))
        add(bp(car+0.3*noise(pd),150,2500)*np.minimum(1,w/0.05)*(0.4+0.6*w/pd),vf(ps),0.22)
    # 0ms: "ding" curtinho
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.25)
    if KIND=='porcelana':
        # pedra a voar: zumbido grave que cresce
        w=tt(dur);add(lp(noise(dur),400)*np.minimum(1,w/0.2)*(0.2+0.8*(w/dur)**2),vf(s),0.35)
        p=vf(cf+1)
        add(hp(noise(.05),1500)*np.exp(-tt(.05)*60),p,1.0)                                     # estalo
        w=tt(.3);add(np.sin(2*np.pi*np.cumsum(70*np.exp(-w*8)+50)/SR)*np.exp(-w*14),p,0.8)       # pancada
        add(bp(noise(.8),2000,9000)*np.exp(-tt(.8)*5),p+0.01,0.5)                              # vidrado a partir
        for _ in range(60):                                                                       # cacos a tilintar e a cair
            f0=rng.uniform(2500,7500);dd=rng.uniform(.04,.12);w=tt(dd);add(np.sin(2*np.pi*f0*w)*np.exp(-w*(40+rng.uniform(0,60))),p+abs(rng.normal(0.25,0.3)),rng.uniform(.05,.18))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.18,rw)
        continue
    if KIND=='globo':
        # martelo a balançar: sopro que cresce + caixinha de música (notas agudas) durante a aproximação
        w=tt(dur);add(lp(noise(dur),500)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.28)
        for j,f0 in enumerate([1568,1319,1175,1047,1175,1319,1568,2093][:max(3,int(dur*3))]):
            w=tt(.5);add(sum(np.sin(2*np.pi*f0*m*w)*g0 for m,g0 in ((1,.6),(2,.25),(3,.1)))*np.exp(-w*7),vf(s)+j*0.33,0.06)
        p=vf(cf+1)
        w=tt(.4);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((3200,.6,12),(4870,.4,16),(7150,.25,22))),p,0.4)   # "tink" do vidro
        add(hp(noise(.04),2500)*np.exp(-tt(.04)*120),p,1.0)                                        # estalo
        for j in range(18):                                                                          # racha a correr
            dd=rng.uniform(.004,.012);add(hp(noise(dd),3000)*np.exp(-tt(dd)*400),p+0.005+j*0.0035,rng.uniform(.25,.6))
        q=vf(cf+3)
        w=tt(.3);add(np.sin(2*np.pi*np.cumsum(80*np.exp(-w*9)+45)/SR)*np.exp(-w*13),q,0.8)             # pancada grave
        add(bp(noise(1.0),2500,11000)*np.exp(-tt(1.0)*4.5),q,0.6)                                     # vidro a estilhaçar
        w=tt(.6);sp=bp(noise(.6),300,2600)*(0.6+0.4*np.sin(2*np.pi*w*(14+25*w)));add(sp*np.exp(-w*5)*np.minimum(1,w/0.02),q+0.01,0.6)   # água a rebentar
        for _ in range(70):                                                                           # cacos a tilintar
            f0=rng.uniform(3000,9000);dd=rng.uniform(.04,.12);w=tt(dd);add(np.sin(2*np.pi*f0*w)*np.exp(-w*(40+rng.uniform(0,60))),q+abs(rng.normal(0.3,0.25)),rng.uniform(.04,.15))
        for _ in range(20):                                                                           # gotas
            dd=rng.uniform(.02,.05);add(bp(noise(dd),600,2500)*np.exp(-tt(dd)*120),q+abs(rng.normal(0.35,0.15)),rng.uniform(.06,.15))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.18,rw)
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.15)
        continue
    if KIND=='melancia':
        # faca a descer: aço a vibrar (parciais agudos) + sopro grave que cresce
        w=tt(dur);add(lp(noise(dur),500)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.25)
        add(sum(np.sin(2*np.pi*f0*w)*g0 for f0,g0 in ((3150,.5),(4720,.3),(6280,.2)))*np.minimum(1,w/0.4)*(0.3+0.7*w/dur),vf(s),0.05)
        p=vf(cf+1)
        add(hp(noise(.04),2500)*np.exp(-tt(.04)*90),p,0.9)                                         # casca a estalar
        w=tt(.35);add(np.sin(2*np.pi*np.cumsum(95*np.exp(-w*9)+45)/SR)*np.exp(-w*12),p,0.9)          # chop grave
        w=tt(.45);sq=bp(noise(.45),300,2200)*(0.6+0.4*np.sin(2*np.pi*w*(18+30*w)));add(sq*np.exp(-w*6),p+0.01,0.55)   # polpa sumarenta
        w=tt(.18);add(np.sin(2*np.pi*np.cumsum(220*np.exp(-w*14)+120)/SR)*np.exp(-w*25),vf(cf+2),0.7) # faca bate na tábua
        add(bp(noise(.6),1500,7000)*np.exp(-tt(.6)*7),p+0.02,0.25)                                 # spray
        for _ in range(26):                                                                         # gotas a cair
            dd=rng.uniform(.02,.05);add(bp(noise(dd),600,2500)*np.exp(-tt(dd)*120),p+abs(rng.normal(0.3,0.15)),rng.uniform(.08,.2))
        w=tt(.3);add(lp(noise(.3),700)*np.exp(-tt(.3)*14),p+0.28,0.5)                               # metades a tombar
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.18,rw)
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.15)
        continue
    if KIND=='brulee':
        # colher a descer: sopro suave que cresce
        w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.2)
        p=vf(cf+1)
        w=tt(.35);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((2900,.6,16),(4300,.35,24),(6800,.2,34))),p,0.4)   # "tink" da colher no caramelo duro
        add(hp(noise(.03),2500)*np.exp(-tt(.03)*140),p,1.0)                                         # CRACK seco
        w=tt(.12);add(np.sin(2*np.pi*np.cumsum(180*np.exp(-w*20)+90)/SR)*np.exp(-w*30),p,0.5)        # corpo do estalo
        for j in range(34):                                                                          # crosta a estalar (crepitar crocante, satisfatório)
            dd=rng.uniform(.003,.012);add(hp(noise(dd),1800+rng.uniform(0,3000))*np.exp(-tt(dd)*380),p+0.008+j*0.0075+rng.uniform(0,.006),rng.uniform(.25,.7)*(1-j/50))
        for _ in range(22):                                                                          # cacos de caramelo a tilintar
            f0=rng.uniform(3000,8000);dd=rng.uniform(.03,.09);w=tt(dd);add(np.sin(2*np.pi*f0*w)*np.exp(-w*(50+rng.uniform(0,60))),p+abs(rng.normal(0.32,0.16)),rng.uniform(.05,.14))
        w=tt(.45);sq=bp(noise(.45),200,1500)*(0.6+0.4*np.sin(2*np.pi*w*(8+20*w)));add(sq*np.exp(-w*7)*np.minimum(1,w/0.04),vf(cf+3),0.45)   # colher a entrar no creme
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
        continue
    if KIND=='lava':
        # colher a descer: sopro suave que cresce
        w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.18)
        p=vf(cf+1)
        add(hp(noise(.035),1500)*np.exp(-tt(.035)*120),p,0.8)                                       # crosta fina do bolo a estalar
        for j in range(12):                                                                          # migalhas a ceder (crepitar macio)
            dd=rng.uniform(.004,.012);add(bp(noise(dd),1200,5000)*np.exp(-tt(dd)*350),p+0.01+j*0.012+rng.uniform(0,.006),rng.uniform(.15,.4))
        w=tt(.2);add(np.sin(2*np.pi*np.cumsum(160*np.exp(-w*14)+70)/SR)*np.exp(-w*18),vf(cf+2),0.55)   # colher a afundar (thud macio)
        q=vf(cf+3)
        w=tt(.16);add(np.sin(2*np.pi*np.cumsum(380*np.exp(-w*22)+100)/SR)*np.exp(-w*22),q,0.75)        # GLOOP do chocolate a sair
        w=tt(1.3);oz=lp(noise(1.3),600)*(0.55+0.45*np.sin(2*np.pi*w*(4+7*w)));add(oz*np.minimum(1,w/0.06)*np.exp(-w*2.0),q+0.02,0.8)   # chocolate a escorrer (ooze grosso)
        for j in range(10):                                                                         # bolhas viscosas
            w=tt(.1);f0=rng.uniform(110,260);add(np.sin(2*np.pi*np.cumsum(f0*np.exp(-w*16)+50)/SR)*np.exp(-w*36),q+0.1+j*0.08+rng.uniform(0,.04),rng.uniform(.12,.26))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
        continue
    if KIND=='bomb':
        # martelo a balançar: sopro que cresce
        w=tt(dur);add(lp(noise(dur),500)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.22)
        p=vf(cf+1)
        w=tt(.12);add(np.sin(2*np.pi*np.cumsum(260*np.exp(-w*25)+120)/SR)*np.exp(-w*35),p,0.6)       # "toc" do aço na casca
        add(hp(noise(.03),2000)*np.exp(-tt(.03)*150),p,1.0)                                         # SNAP seco do chocolate temperado
        w=tt(.08);add(bp(noise(.08),1400,3200)*np.exp(-w*60),p,0.6)                                 # corpo do snap
        for j in range(16):                                                                          # rachas a correr (crepitar)
            dd=rng.uniform(.003,.01);add(hp(noise(dd),2200+rng.uniform(0,2500))*np.exp(-tt(dd)*400),p+0.01+j*0.012+rng.uniform(0,.006),rng.uniform(.25,.6))
        q=vf(cf+3)
        add(hp(noise(.05),1200)*np.exp(-tt(.05)*80),q,0.9)                                          # CRACK grande (casca a abrir)
        for j in range(30):                                                                          # lascas a partir (crunch crocante)
            dd=rng.uniform(.004,.015);add(bp(noise(dd),1500,7000)*np.exp(-tt(dd)*320),q+0.005+j*0.009+rng.uniform(0,.007),rng.uniform(.25,.65)*(1-j/45))
        w=tt(.5);add(lp(noise(.5),900)*np.exp(-w*6)*np.minimum(1,w/0.02),q+0.01,0.35)               # puff de cacau
        for _ in range(26):                                                                          # lascas a cair na porcelana (tic-tic)
            f0=rng.uniform(2200,5000);dd=rng.uniform(.02,.05);w=tt(dd);add((np.sin(2*np.pi*f0*w)*0.6+bp(noise(dd),1500,5000)*0.4)*np.exp(-w*(80+rng.uniform(0,60))),q+abs(rng.normal(0.32,0.15)),rng.uniform(.06,.16))
        for _ in range(14):                                                                          # marshmallows a cair (thud fofo)
            w=tt(.07);add(lp(noise(.07),500)*np.exp(-w*45),q+abs(rng.normal(0.4,0.15)),rng.uniform(.15,.3))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
        continue
    if KIND=='gema':
        # garfo a descer: sopro suave que cresce
        w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.18)
        w=tt(.12);add(bp(noise(.12),200,900)*np.exp(-w*30),vf(cf+1),0.35)                         # dentes a carregar na membrana (squish curto)
        p=vf(cf+2)
        w=tt(.14);add(np.sin(2*np.pi*np.cumsum(420*np.exp(-w*28)+110)/SR)*np.exp(-w*26),p,0.9)        # POP molhado da membrana
        add(bp(noise(.05),600,3500)*np.exp(-tt(.05)*90),p,0.55)                                    # estalido húmido
        w=tt(1.1);oz=lp(noise(1.1),700)*(0.55+0.45*np.sin(2*np.pi*w*(5+9*w)));add(oz*np.minimum(1,w/0.05)*np.exp(-w*2.6),p+0.03,0.7)   # gema a escorrer (gooey ooze)
        for j in range(9):                                                                          # bolhinhas viscosas
            w=tt(.09);f0=rng.uniform(140,320);add(np.sin(2*np.pi*np.cumsum(f0*np.exp(-w*18)+60)/SR)*np.exp(-w*40),p+0.08+j*0.09+rng.uniform(0,.04),rng.uniform(.12,.28))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
        continue
    if KIND=='tomate':
        # garfo a descer: sopro suave que cresce
        w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.18)
        w=tt(.1);f=np.linspace(260,520,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.1)*0.6+bp(noise(.1),300,1500)*0.4,vf(cf+1),0.3)   # pele a esticar (rangido curto)
        p=vf(cf+2)
        add(hp(noise(.02),2500)*np.exp(-tt(.02)*200),p,0.9)                                         # pele a rebentar (estalo)
        w=tt(.12);add(np.sin(2*np.pi*np.cumsum(380*np.exp(-w*30)+120)/SR)*np.exp(-w*30),p,0.85)        # POP molhado
        w=tt(.5);sq=bp(noise(.5),1200,6500)*(0.7+0.3*np.sin(2*np.pi*w*(30+40*w)));add(sq*np.minimum(1,w/0.01)*np.exp(-w*6),p+0.005,0.6)   # SQUIRT (jato de sumo)
        w=tt(.35);sq=bp(noise(.35),300,1800)*(0.6+0.4*np.sin(2*np.pi*w*(14+20*w)));add(sq*np.exp(-w*8),p+0.01,0.45)   # polpa a espremer
        for _ in range(30):                                                                         # gotas a salpicar na tábua
            dd=rng.uniform(.01,.03);add(bp(noise(dd),700,3500)*np.exp(-tt(dd)*150),p+abs(rng.normal(0.32,0.14)),rng.uniform(.06,.18))
        for j in range(6):                                                                          # bolhinhas do sumo (blop)
            w=tt(.08);f0=rng.uniform(180,360);add(np.sin(2*np.pi*np.cumsum(f0*np.exp(-w*18)+70)/SR)*np.exp(-w*40),p+0.15+j*0.1+rng.uniform(0,.04),rng.uniform(.1,.22))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
        continue
    if KIND=='quente':
        # colher de chá a descer: sopro suave que cresce
        w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.2)
        p=vf(cf+1)
        w=tt(.3);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((2500,.6,18),(4100,.35,26),(6300,.2,40))),p,0.38)   # "tink" da colher na casca
        add(hp(noise(.025),3000)*np.exp(-tt(.025)*160),p,1.0)                                       # estalo seco
        for j in range(26):                                                                         # racha a correr à volta do topo (crepitar)
            dd=rng.uniform(.003,.011);add(hp(noise(dd),2200+rng.uniform(0,2500))*np.exp(-tt(dd)*400),p+0.01+j*0.0055+rng.uniform(0,.004),rng.uniform(.25,.6)*(1-j/40))
        q=vf(cf+3)
        w=tt(.1);add(np.sin(2*np.pi*np.cumsum(300*np.exp(-w*25)+140)/SR)*np.exp(-w*40),q,0.55)        # tampinha a saltar (toc)
        add(bp(noise(.06),1500,6000)*np.exp(-tt(.06)*70),q,0.4)
        w=tt(.22);add(np.sin(2*np.pi*np.cumsum(420*np.exp(-w*20)+110)/SR)*np.exp(-w*16),vf(cf+5),0.6)  # GLOOP da gema a subir
        w=tt(1.2);oz=lp(noise(1.2),650)*(0.55+0.45*np.sin(2*np.pi*w*(5+8*w)));add(oz*np.minimum(1,w/0.06)*np.exp(-w*2.2),vf(cf+6),0.75)   # gema a escorrer (ooze)
        for j in range(10):                                                                         # bolhas da gema (blop)
            w=tt(.09);f0=rng.uniform(150,340);add(np.sin(2*np.pi*np.cumsum(f0*np.exp(-w*18)+60)/SR)*np.exp(-w*40),vf(cf+6)+j*0.075+rng.uniform(0,.04),rng.uniform(.14,.3))
        w=tt(.25);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((3100,.5,30),(5200,.3,40))),vf(cf+19),0.2)   # tampinha cai no pires (tic)
        for _ in range(10):                                                                          # lascas a tilintar na porcelana
            dd=rng.uniform(.01,.03);w=tt(dd);add(bp(noise(dd),2500,7000)*np.exp(-w*180),p+abs(rng.normal(0.35,0.12)),rng.uniform(.06,.16))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
        continue
    if KIND=='liquido':
        # verter: água a correr (ruído filtrado) + "glug" cuja ressonância sobe à medida que o copo enche
        w=tt(dur);n=noise(dur);fr=np.linspace(380,2600,len(w))
        res=np.sin(2*np.pi*np.cumsum(fr)/SR)*(0.5+0.5*np.sin(2*np.pi*w*(7+5*a['level'])))
        pour=bp(n,300,5000)*0.5+res*bp(noise(dur),200,3000)*0.8
        add(pour*np.minimum(1,w/0.08)*(0.5+0.5*w/dur),vf(s),0.35)
        for j in range(int(dur*9)):
            tj=rng.uniform(0,dur);f0=500+2400*(tj/dur)+rng.uniform(-150,150);d0=rng.uniform(.02,.05);ww=tt(d0)
            add(np.sin(2*np.pi*np.cumsum(f0*(1+2*ww/d0))/SR)*np.exp(-ww*90),vf(s)+tj,0.12)   # bolhinhas
        p=vf(cf+1);h=a['hold']/fps
        w=tt(.6);add(bp(noise(.6),400,6000)*np.exp(-w*5)*np.minimum(1,w/0.01),p,0.9)              # SPLASH a transbordar
        w=tt(.25);add(np.sin(2*np.pi*np.cumsum(180*np.exp(-w*14)+70)/SR)*np.exp(-w*15),p,0.6)      # "blop" grave
        w=tt(h);add(bp(noise(h),250,3500)*(0.6+0.4*np.sin(2*np.pi*w*13))*np.minimum(1,w/0.05)*np.exp(-w*1.5),p+0.03,0.45)  # a escorrer
        for _ in range(16):                                                                         # gotas a cair na madeira
            f0=rng.uniform(700,1800);d0=rng.uniform(.03,.07);ww=tt(d0)
            add(np.sin(2*np.pi*np.cumsum(f0*(1+1.5*ww/d0))/SR)*np.exp(-ww*70),p+rng.uniform(0.12,h*0.9),rng.uniform(.12,.3))
        w=tt(.3);add(bp(noise(.3),150,1500)*np.exp(-w*9),vf(cf+8),0.5)                             # splat na mesa
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.1)
        continue
    if KIND=='ovo':
        # colher a descer: sopro grave suave que cresce
        w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.22)
        p=vf(cf+1)
        w=tt(.3);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((2350,.6,18),(3900,.35,26),(6100,.2,40))),p,0.35)   # "tink" da colher na casca
        add(hp(noise(.025),3000)*np.exp(-tt(.025)*160),p,1.0)                                       # estalo seco da casca
        for j in range(14):                                                                         # racha a correr (crepitar curto)
            dd=rng.uniform(.004,.012);add(hp(noise(dd),2500)*np.exp(-tt(dd)*400),p+0.01+j*0.006+rng.uniform(0,.004),rng.uniform(.25,.6))
        w=tt(.2);add(np.sin(2*np.pi*np.cumsum(140*np.exp(-w*12)+70)/SR)*np.exp(-w*20),vf(cf+2),0.45)   # casca a ceder
        w=tt(.5);gl=bp(noise(.5),150,1200)*(0.55+0.45*np.sin(2*np.pi*w*(9+22*w)));add(gl*np.exp(-w*7)*np.minimum(1,w/0.03),vf(cf+3),0.75)   # clara a cair (glop molhado)
        w=tt(.16);add(np.sin(2*np.pi*np.cumsum(260*np.exp(-w*16)+90)/SR)*np.exp(-w*22),vf(cf+6),0.35)  # gema a assentar (blop)
        add(bp(noise(.35),800,4000)*np.exp(-tt(.35)*10),vf(cf+5),0.18)                              # splash
        for _ in range(12):                                                                          # lascas a tilintar na ardósia
            dd=rng.uniform(.01,.03);w=tt(dd);add(bp(noise(dd),2500,7000)*np.exp(-w*180),p+abs(rng.normal(0.3,0.12)),rng.uniform(.08,.2))
        rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.18,rw)
        add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.15)
        continue
    # POP: estalo seco + ar + borracha
    p=vf(cf+1);add(hp(noise(.06),1200)*np.exp(-tt(.06)*70),p,1.0)
    w=tt(.25);add(np.sin(2*np.pi*np.cumsum(90*np.exp(-w*10)+40)/SR)*np.exp(-w*16),p,0.9)
    add(lp(noise(.5),3500)*np.exp(-tt(.5)*7),p+0.01,0.35)
    for _ in range(8):add(bp(noise(.015),800,3000)*np.exp(-tt(.015)*300),p+rng.uniform(.05,.6),rng.uniform(.1,.25))
    # rewind
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.18,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.15)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16))
print('audio',len(out)/SR)
