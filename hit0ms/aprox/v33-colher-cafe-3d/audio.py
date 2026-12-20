# Som do v33 (colher no café): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v31)
# Sem música: tique-taque, sopro da colher a descer, "ding" + toque suave no 0ms e o som de cada comida quando a colher afunda e tira
# a colherada: favo de mel = cera a estalar + mel pegajoso; espuma = puff macio e bolhas a rebentar; puré = squish espesso e fofo;
# areia cinética = esfarelar granulado + blocos a cair com baque abafado. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['comb','foam','mash','sand']
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(33)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.2)
def whoosh(t,dur):
    w=tt(dur);n=noise(dur);env=(0.15+0.85*(w/dur)**2)
    add((bp(n,500,3500)*0.5+lp(n,400)*0.4)*env*np.minimum(1,w/0.05),t,0.2)
def crackle(t,n,L,lo,hi,g,dmin=.004,dmax=.014):
    for _ in range(n):dd=rng.uniform(dmin,dmax);w=tt(dd);add(bp(noise(dd),lo,hi)*np.exp(-w*250),t+rng.uniform(0,L),rng.uniform(.4,1)*g)
def wet(t,g=1.0,lo=150,hi=2500,L=.5,r=(25,40)):
    w=tt(L);x=bp(noise(L),lo,hi)*(0.6+0.4*np.sin(2*np.pi*w*(r[0]+r[1]*w)));add(x*np.minimum(1,w/0.004)*np.exp(-w*8),t,g*0.9)
def pops(t,n,f=(900,2200),L=.6,g=0.12):
    for j in range(n):w=tt(.04);f0=rng.uniform(*f);add(np.sin(2*np.pi*np.cumsum(f0*(1+1.5*np.exp(-w*80)))/SR)*np.exp(-w*90),t+rng.uniform(0,L),g)
def lift(t,g=0.5):   # colherada a sair (sucção suave)
    L=0.35;w=tt(L);x=bp(noise(L),200,1600)*np.sin(np.pi*w/L);add(x,t,g)
def comb(t):
    crackle(t,45,0.25,1500,7000,0.6,.003,.01)   # cera a ceder
    wet(t+0.02,0.9,120,1600,.9,(10,20))         # mel pegajoso
    pops(t+0.15,6,(500,900),0.5,0.1)
def foam(t):
    w=tt(.4);add(lp(noise(.4),900)*np.exp(-w*10),t,0.9)   # puff macio
    add(bp(noise(.6),2000,9000)*np.exp(-tt(.6)*5),t+0.02,0.25)   # fizz
    pops(t+0.03,22,(1500,3500),0.6,0.08)                       # bolhas a rebentar
def mash(t):
    w=tt(.6);add(bp(noise(.6),80,900)*(0.5+0.5*np.sin(2*np.pi*w*(10+25*w)))*np.exp(-w*6),t,1.0)   # squish espesso
    wet(t+0.03,0.5,150,1400,.5,(15,30))
def sand(t):
    crackle(t,140,0.45,2500,9500,0.35,.002,.006)   # grãos a esfarelar
    w=tt(.3);add(lp(noise(.3),500)*np.exp(-w*12),t,0.7)
    for j,dt in enumerate([0.12,0.2,0.28]):w=tt(.15);add(lp(noise(.15),260)*np.exp(-w*30),t+dt,0.8)   # blocos a cair
SND={'comb':comb,'foam':foam,'mash':mash,'sand':sand}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    whoosh(vf(s),dur)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.18)   # ding 0ms
    w=tt(.12);add((np.sin(2*np.pi*2400*w)+0.5*np.sin(2*np.pi*3700*w))*np.exp(-w*45),vf(cf),0.12)  # toque da colher
    SND[KINDS[i%4]](vf(cf+1))
    lift(vf(cf+13),0.35)
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
