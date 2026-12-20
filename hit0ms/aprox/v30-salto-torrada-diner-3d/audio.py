# Som do v30 (salto da torradeira para o prato): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v26)
# Sem música: tique-taque, a torradeira a disparar (clack da alavanca + mola "boing"), whoosh do voo, "ding" no 0ms e a aterragem:
# tinido de loiça do prato + som de cada pão (torrada = crunch seco, waffle = thud fofo + squish do xarope, bagel = thump grave a
# ressaltar, torrada queimada = crack de carvão + chiar do fumo). Ressaltos mais pequenos, migalhas e pingos. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['toast','waffle','bagel','burnt']
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(30)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.2)
def pop(t):   # alavanca a soltar (clack metálico) + mola
    w=tt(.05);add(bp(noise(.05),1500,6000)*np.exp(-w*120),t,0.7)
    w=tt(.25);add(sum(np.sin(2*np.pi*f0*w)*g0 for f0,g0 in ((1250,.5),(2710,.3),(4100,.15)))*np.exp(-w*28),t,0.35)
    w=tt(.4);f=520*np.exp(-w*2.5)+180;add(np.sin(2*np.pi*np.cumsum(f*(1+0.06*np.sin(2*np.pi*28*w)))/SR)*np.exp(-w*9),t+0.01,0.35)   # boing
def whoosh(t,dur):
    w=tt(dur);n=noise(dur);x=bp(n,500,3500)*(0.5+0.5*np.abs(np.sin(2*np.pi*w*5)))   # a rodar: whoosh pulsado
    env=np.minimum(1,w/0.08)*(0.35+0.65*(w/dur)**1.5)*np.minimum(1,(dur-w)/0.02)
    add(x*env,t,0.3)
def clink(t,g=1.0):   # loiça do prato
    w=tt(.6);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((2150,.5,9),(3320,.35,12),(5240,.2,16),(7380,.12,22))),t,0.45*g)
    w=tt(.02);add(hp(noise(.02),2000)*np.exp(-w*250),t,0.5*g)
def crackle(t,n,L,lo,hi,g,dmin=.004,dmax=.014):
    for _ in range(n):dd=rng.uniform(dmin,dmax);w=tt(dd);add(bp(noise(dd),lo,hi)*np.exp(-w*250),t+rng.uniform(0,L),rng.uniform(.4,1)*g)
def thud(t,f0=110,g=0.8,dec=18):
    w=tt(.3);add(np.sin(2*np.pi*np.cumsum(f0*1.8*np.exp(-w*25)+f0)/SR)*np.exp(-w*dec),t,g)
def drips(t,n=6):
    for j in range(n):w=tt(.05);f0=rng.uniform(800,1400);add(np.sin(2*np.pi*np.cumsum(f0*(1+2*np.exp(-w*60)))/SR)*np.exp(-w*55),t+0.12+j*0.06+rng.uniform(0,.03),0.1)
def toast(t):
    clink(t,1.0);thud(t,140,0.5,25);crackle(t,26,0.12,1200,7000,0.55);crackle(t+0.1,14,0.5,2000,8000,0.2)   # crunch + migalhas
    for k,b in ((0.24,0.45),(0.48,0.2)):clink(t+k,b);crackle(t+k,6,0.05,1500,7000,0.2*b)
    drips(t,5)
def waffle(t):
    clink(t,0.7);thud(t,95,0.8,14)
    w=tt(.35);add(bp(noise(.35),150,1800)*(0.6+0.4*np.sin(2*np.pi*w*(20+30*w)))*np.exp(-w*10),t+0.01,0.6)   # squish do xarope
    for k,b in ((0.24,0.4),(0.48,0.18)):clink(t+k,b*0.7);thud(t+k,95,0.4*b,16)
    drips(t,7)
def bagel(t):
    clink(t,0.8);thud(t,75,1.0,12)
    for k,b in ((0.24,0.55),(0.48,0.28),(0.66,0.12)):clink(t+k,b*0.8);thud(t+k,80,0.7*b,14)
    w=tt(.3);add(bp(noise(.3),200,2000)*np.exp(-w*14),t+0.02,0.4);drips(t,6)   # compota
def burnt(t):
    clink(t,1.0);w=tt(.06);add(hp(noise(.06),800)*np.exp(-w*70),t,0.9)   # crack de carvão
    crackle(t,40,0.18,900,6000,0.6);thud(t,160,0.5,30)
    w=tt(1.2);add(hp(noise(1.2),3500)*np.exp(-w*2.2)*(0.6+0.4*rng.random(len(w))),t+0.02,0.18)   # chiar do fumo
    for k,b in ((0.24,0.4),(0.48,0.18)):clink(t+k,b);crackle(t+k,8,0.05,1200,6000,0.25*b)
SND={'toast':toast,'waffle':waffle,'bagel':bagel,'burnt':burnt}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    pop(vf(s));whoosh(vf(s)+0.05,dur-0.05)
    if KINDS[i]=='burnt':w=tt(dur);add(hp(noise(dur),4000)*0.5*np.minimum(1,w/0.1),vf(s),0.08)   # fumo a chiar no voo
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.2)   # ding 0ms
    SND[KINDS[i]](vf(cf+1))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
