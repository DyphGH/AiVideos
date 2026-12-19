# Som do v26 (arremesso contra o vidro): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v23)
# Sem música: tique-taque, whoosh do objeto a voar (cresce até ao vidro), "ding" no 0ms, pancada no vidro (+1) e o splat de cada
# objeto: tomate = squelch molhado, balão de tinta = POP + splash grande, bola de neve = crunch/thud fofo, iogurte = plástico a
# estalar + gloop espesso. Depois pingos dos escorridos. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['tomato','balloon','snow','yogurt']
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(26)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.22)
def whoosh(t,dur):
    w=tt(dur);n=noise(dur);x=np.zeros_like(n)
    for a,b in ((0,0.33),(0.33,0.66),(0.66,1.0)):   # filtro a subir em 3 bandas (cada vez mais agudo)
        m=(w/dur>=a)&(w/dur<b);x[m]=bp(n,300+1500*a,1500+3500*b)[m]
    add(x*(w/dur)**2.2*np.minimum(1,(dur-w)/0.02+0.0),t,0.5)
def knock(t):   # pancada no vidro: tom grave + "tunk" de vidro
    w=tt(.3);add(np.sin(2*np.pi*np.cumsum(90*np.exp(-w*12)+60)/SR)*np.exp(-w*14),t,0.7)
    w=tt(.35);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((820,.5,14),(1730,.3,20),(2950,.18,26))),t,0.25)
def wet(t,g=1.0,lo=150,hi=2500,L=.5):
    w=tt(L);x=bp(noise(L),lo,hi)*(0.6+0.4*np.sin(2*np.pi*w*(25+40*w)));add(x*np.minimum(1,w/0.004)*np.exp(-w*8),t,g*0.9)
    for _ in range(18):dd=rng.uniform(.02,.05);w=tt(dd);add(bp(noise(dd),400,3000)*np.exp(-w*80),t+abs(rng.normal(0.3,0.15)),rng.uniform(.05,.14)*g)
def drips(t,n=5):
    for j in range(n):w=tt(.06);f0=rng.uniform(700,1300);add(np.sin(2*np.pi*np.cumsum(f0*(1+2*np.exp(-w*60)))/SR)*np.exp(-w*50),t+0.35+j*0.09+rng.uniform(0,.04),0.12)
def tomato(t):
    w=tt(.6);add(bp(noise(.6),120,1600)*(0.5+0.5*np.sin(2*np.pi*w*(14+30*w)))*np.exp(-w*6),t,0.9)   # squelch
    wet(t+0.01,1.0,150,2200);drips(t,5)
def balloon(t):
    add(hp(noise(.025),1200)*np.exp(-tt(.025)*140),t,1.2)   # POP
    w=tt(.12);add(np.sin(2*np.pi*np.cumsum(260*np.exp(-w*30)+90)/SR)*np.exp(-w*30),t,0.6)
    w=tt(.8);sp=bp(noise(.8),300,4000)*(0.6+0.4*np.sin(2*np.pi*w*(18+30*w)));add(sp*np.minimum(1,w/0.01)*np.exp(-w*4.5),t+0.01,0.8)   # splash
    wet(t+0.03,0.8,200,3000);drips(t,7)
def snow(t):
    w=tt(.35);add(lp(noise(.35),700)*np.exp(-w*12),t,0.9)   # thud fofo
    for j in range(30):dd=rng.uniform(.006,.018);w=tt(dd);add(bp(noise(dd),800,6000)*np.exp(-w*220),t+j*0.008+rng.uniform(0,.005),rng.uniform(.2,.45))   # crunch
    for j in range(10):dd=rng.uniform(.05,.1);w=tt(dd);add(lp(noise(dd),900)*np.exp(-w*40),t+0.3+abs(rng.normal(0.2,0.15)),rng.uniform(.1,.25))   # bocados a cair na relva
def yogurt(t):
    for j in range(8):dd=rng.uniform(.005,.012);w=tt(dd);add(hp(noise(dd),1500)*np.exp(-w*300),t+j*0.012,rng.uniform(.4,.8))   # plástico a estalar
    w=tt(.7);add(np.sin(2*np.pi*np.cumsum(140+60*np.sin(2*np.pi*7*w)*np.exp(-w*4))/SR)*np.exp(-w*5)*0.3+bp(noise(.7),100,1100)*np.exp(-w*5),t+0.02,0.8)   # gloop espesso
    wet(t+0.04,0.7,100,1500);drips(t,4)
    w=tt(.15);add(np.sin(2*np.pi*np.cumsum(400*np.exp(-w*20)+150)/SR)*np.exp(-w*30),t+0.42,0.35)   # copo a cair na relva
SND={'tomato':tomato,'balloon':balloon,'snow':snow,'yogurt':yogurt}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    whoosh(vf(s),dur)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.2)   # ding 0ms
    knock(vf(cf+1));SND[KINDS[i%4]](vf(cf+1))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
