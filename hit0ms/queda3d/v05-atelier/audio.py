# v05-atelier: impactos novos shatter (cerâmica), sand (vidro + areia), paint (splash de tinta), marbles (vidro + berlindes a saltar/rolar).
# Som do motor "queda 3D": python3 audio.py <pasta> [KIND] → <pasta>/audio.wav
# Sem música: tique-taque, whoosh da queda (sobe até ao toque), "ding" no 0ms, impacto satisfatório por nível, rewind baixinho.
# KIND 'queda' (padrão): impacto por comida, ordem dos níveis em IMP (ex.: v01 = crunch, splat, snap, burst).
#   crunch = bolacha a partir (estalos secos + migalhas) · splat = coisa mole/glaceada a esmagar (squish molhado + blop)
#   snap = tablete de chocolate a partir (snap agudo + lascas) · burst = copo de plástico a rebentar (crack + splash + pérolas a saltar)
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];KIND=sys.argv[2] if len(sys.argv)>2 else 'queda'
IMP=(sys.argv[3].split(',') if len(sys.argv)>3 else ['crunch','splat','snap','burst'])
TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL['offset']
N=int(T/fps*SR);out=np.zeros(N);rng=np.random.default_rng(65)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
def thump(t,f0=90,g=0.8,dec=12):w=tt(.3);add(np.sin(2*np.pi*np.cumsum(f0*np.exp(-w*6)+35)/SR)*np.exp(-w*dec),t,g)
def clicks(t,n,dur,lo,hi,g,spread=0.25):
    for _ in range(n):dd=rng.uniform(.004,.015);w=tt(dd);add(bp(noise(dd),lo,hi)*np.exp(-w*400),t+abs(rng.normal(0,spread)),rng.uniform(.3,1)*g)
for k in range(int(T/fps*2)):   # tique-taque
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.28)
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    w=tt(dur);wh=bp(noise(dur),300,2500)*(w/dur)**2.2;add(wh,vf(s),0.35)                                   # whoosh da queda (acelera)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.22)           # ding 0ms
    p=vf(cf+1);kind=IMP[i%len(IMP)]
    if kind=='crunch':
        thump(p,110,0.7,14);w=tt(.18);add(bp(noise(.18),900,6000)*np.exp(-w*22),p,0.7)
        clicks(p+0.02,40,0,1500,7000,0.35,0.08);clicks(p+0.25,30,0,2500,8000,0.18,0.18)             # migalhas a cair
    elif kind=='splat':
        w=tt(.4);sq=bp(noise(.4),200,2000)*(0.6+0.4*np.sin(2*np.pi*w*(26+30*w)));add(sq*np.minimum(1,w/0.006)*np.exp(-w*9),p,0.9)
        w=tt(.25);add(np.sin(2*np.pi*np.cumsum(220*np.exp(-w*9)+60)/SR)*np.exp(-w*12),p,0.6);thump(p,80,0.5,14)
        clicks(p+0.1,24,0,3000,9000,0.12,0.15)                                                           # granulado a saltar
    elif kind=='snap':
        w=tt(.06);add(bp(noise(.06),1800,9000)*np.exp(-w*90),p,1.0);thump(p,140,0.5,18)
        w=tt(.05);add(bp(noise(.05),1500,8000)*np.exp(-w*100),p+0.07,0.7)                                # 2.º estalo
        clicks(p+0.08,30,0,1200,6000,0.3,0.12);clicks(p+0.3,20,0,2000,7000,0.15,0.15)
    elif kind=='burst':
        w=tt(.12);add(bp(noise(.12),1200,8000)*np.exp(-w*40),p,0.9);thump(p,70,0.9,9)                  # plástico a estalar
        w=tt(.6);sp=bp(noise(.6),250,3500)*(0.55+0.45*np.sin(2*np.pi*w*(20+25*w)));add(sp*np.minimum(1,w/0.01)*np.exp(-w*5),p+0.01,0.85)  # splash
        for _ in range(60):                                                                             # pérolas a saltar no chão
            t0=p+abs(rng.normal(0.35,0.2));f0=rng.uniform(700,1500);dd=.03;w=tt(dd)
            for b in range(3):add(np.sin(2*np.pi*f0*w)*np.exp(-w*160)*0.6**b,t0+b*rng.uniform(.08,.16)*0.7**b,rng.uniform(.05,.12))
    elif kind=='shatter':
        w=tt(.08);add(bp(noise(.08),2500,11000)*np.exp(-w*60),p,1.0);thump(p,160,0.45,20)
        for _ in range(70):                                                                             # cacos de cerâmica a tilintar
            t0=p+abs(rng.normal(0.12,0.18));f0=rng.uniform(2500,6000);dd=.05;w=tt(dd);add(np.sin(2*np.pi*f0*w)*np.exp(-w*90),t0,rng.uniform(.04,.12))
        clicks(p+0.05,40,0,3000,10000,0.25,0.15)
    elif kind=='sand':
        w=tt(.1);add(bp(noise(.1),2000,10000)*np.exp(-w*45),p,0.9);thump(p,100,0.6,14)                  # vidro a partir + madeira
        w=tt(.9);add(bp(noise(.9),3000,12000)*np.minimum(1,w/0.02)*np.exp(-w*4.5),p+0.02,0.35)          # areia a espalhar (hiss)
        for _ in range(35):t0=p+abs(rng.normal(0.1,0.15));f0=rng.uniform(3000,7000);w=tt(.04);add(np.sin(2*np.pi*f0*w)*np.exp(-w*110),t0,rng.uniform(.04,.1))
        thump(p+0.32,130,0.3,18)
    elif kind=='paint':
        thump(p,65,0.9,8);w=tt(.7);sp=bp(noise(.7),200,3000)*(0.55+0.45*np.sin(2*np.pi*w*(18+22*w)));add(sp*np.minimum(1,w/0.008)*np.exp(-w*4.5),p,1.0)
        w=tt(.3);add(np.sin(2*np.pi*np.cumsum(180*np.exp(-w*8)+50)/SR)*np.exp(-w*10),p+0.03,0.5)        # blop
        for _ in range(30):t0=p+abs(rng.normal(0.35,0.2));dd=.05;w=tt(dd);add(bp(noise(dd),400,2500)*np.exp(-w*70),t0,rng.uniform(.08,.2))  # gotas a cair
        thump(p+0.4,120,0.25,16)                                                                         # lata a bater de lado
    elif kind=='marbles':
        w=tt(.12);add(bp(noise(.12),1800,11000)*np.exp(-w*38),p,1.0);thump(p,80,0.8,10)
        for _ in range(85):                                                                             # berlindes a saltar no cimento
            t0=p+abs(rng.normal(0.25,0.2));f0=rng.uniform(1800,3800);dd=.025;w=tt(dd)
            for b in range(4):add(np.sin(2*np.pi*f0*w)*np.exp(-w*200)*0.62**b,t0+b*rng.uniform(.1,.18)*0.7**b,rng.uniform(.05,.12))
        w=tt(1.2);add(bp(noise(1.2),600,2500)*np.minimum(1,w/0.2)*np.exp(-w*2.2),p+0.2,0.12)             # rolar
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16))
print('audio',len(out)/SR)
