# Som do v29 (martelo na secretária da biblioteca): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v28)
# Sem música: tique-taque, "whoosh" do martelo a descer (cresce até ao toque), "ding" no 0ms + toque seco, e o som de cada objeto
# 2 frames depois (quando parte): porquinho = cerâmica a estilhaçar + chuva de moedas; noz = CRACK de madeira + estalidos;
# lâmpada = vidro a estilhaçar + cacos a tilintar; coco = THUNK grave + estalo + SPLASH de água e pingos. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['pig','nut','bulb','coco'];KB=2
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(29)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.2)
def whoosh(t,dur):   # martelo a cortar o ar, a crescer até ao toque
    w=tt(dur);n=noise(dur);env=(w/dur)**2.2
    x=bp(n,250,1800)*0.8+bp(n,1800,4000)*0.25
    add(x*env*np.minimum(1,(dur-w)/0.01+0.0001).clip(0,1),t,0.35)
def crackle(t,n,L,lo,hi,g,dmin=.004,dmax=.014):
    for _ in range(n):dd=rng.uniform(dmin,dmax);w=tt(dd);add(bp(noise(dd),lo,hi)*np.exp(-w*250),t+rng.uniform(0,L),rng.uniform(.4,1)*g)
def ping(t,f0,g,dec=30,L=.35):
    w=tt(L);x=np.sin(2*np.pi*f0*w)+0.5*np.sin(2*np.pi*f0*2.76*w)+0.25*np.sin(2*np.pi*f0*5.4*w);add(x*np.exp(-w*dec)*np.minimum(1,w/0.0008),t,g)
def pig(t):
    add(hp(noise(.03),700)*np.exp(-tt(.03)*120),t,1.1)   # estalo
    crackle(t,60,0.25,2000,9000,0.6,.003,.01)   # cerâmica
    for f0 in [2300,3700,5100]:ping(t+rng.uniform(0,.02),f0,0.12,22,.5)
    for j in range(46):   # moedas a cair/tilintar
        tj=t+0.05+rng.uniform(0,0.85)**1.3;ping(tj,rng.uniform(3200,6200),rng.uniform(.05,.14),rng.uniform(18,40),.3)
    w=tt(.3);add(lp(noise(.3),300)*np.exp(-w*14),t,0.5)
def nut(t):
    add(hp(noise(.02),400)*np.exp(-tt(.02)*160),t,1.4)   # CRACK
    w=tt(.12);add(bp(noise(.12),500,1400)*np.exp(-w*40),t,1.0)   # madeira
    w=tt(.2);add(np.sin(2*np.pi*np.cumsum(260*np.exp(-w*12)+120)/SR)*np.exp(-w*22),t,0.6)
    crackle(t+0.01,45,0.4,900,6000,0.55,.003,.012)
    crackle(t+0.2,20,0.5,1500,7000,0.3)
def bulb(t):
    add(hp(noise(.03),1200)*np.exp(-tt(.03)*110),t,1.4)   # pop do vidro
    w=tt(.9);add(hp(noise(.9),3500)*np.exp(-w*6),t,0.35)   # estilhaçar
    crackle(t,70,0.3,3000,11000,0.55,.002,.008)
    for j in range(40):tj=t+0.03+rng.uniform(0,0.9)**1.2;ping(tj,rng.uniform(4200,9000),rng.uniform(.04,.12),rng.uniform(30,60),.2)
def coco(t):
    w=tt(.35);add(np.sin(2*np.pi*np.cumsum(140*np.exp(-w*10)+70)/SR)*np.exp(-w*12),t,1.2)   # THUNK
    w=tt(.1);add(bp(noise(.1),300,900)*np.exp(-w*45),t,1.0)
    add(hp(noise(.02),800)*np.exp(-tt(.02)*150),t+0.005,0.8)   # estalo
    crackle(t+0.01,25,0.2,700,4000,0.4)
    w=tt(1.0);sp=bp(noise(1.0),300,5000)*(0.6+0.4*np.sin(2*np.pi*w*(18+30*w)));add(sp*np.minimum(1,w/0.01)*np.exp(-w*3.5),t+0.03,0.8)   # SPLASH
    for j in range(7):w=tt(.06);f0=rng.uniform(600,1200);add(np.sin(2*np.pi*np.cumsum(f0*(1+2*np.exp(-w*60)))/SR)*np.exp(-w*50),t+0.35+j*0.07+rng.uniform(0,.03),0.12)
SND={'pig':pig,'nut':nut,'bulb':bulb,'coco':coco}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    whoosh(vf(s),dur)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.18)   # ding 0ms
    w=tt(.06);add(lp(noise(.06),1200)*np.exp(-w*60),vf(cf),0.5)   # toque do martelo
    SND[KINDS[i%4]](vf(cf+KB))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
