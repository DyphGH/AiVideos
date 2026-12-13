# Som do mundo 5 "THE THROW" (baseado no do mundo 4): python3 audio.py <pasta> [tomato,jelly,can,...] → <pasta>/audio.wav
# Tique-taque, silvo hidráulico a subir durante a descida, bips de aviso no fim, CLUNK metálico no toque (+1),
# e o som do objeto: tomate = splat molhado, gelatina = squish + boing, lata = amarrotar metálico + spray, ovo = estalos + splat.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=(sys.argv[2].split(',') if len(sys.argv)>2 else ['pie','water','paint','pie','water','paint','pie','water','paint','gold'])
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(4)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.22)
def clunk(t):
    w=tt(.7);add(np.sin(2*np.pi*np.cumsum(70*np.exp(-w*5)+42)/SR)*np.exp(-w*6),t,1.0)
    add(lp(noise(.15),1500)*np.exp(-tt(.15)*25),t,0.7)
    for f,g in [(820,.12),(1370,.08),(2210,.05)]:w=tt(.9);add(np.sin(2*np.pi*f*w)*np.exp(-w*4),t,g)
def splat(t,g=1.0):
    w=tt(.45);x=bp(noise(.45),150,2500)*(0.6+0.4*np.sin(2*np.pi*w*(25+40*w)));add(x*np.minimum(1,w/0.004)*np.exp(-w*9),t,g*0.9)
    for _ in range(18):dd=rng.uniform(.02,.05);w=tt(dd);add(bp(noise(dd),400,3000)*np.exp(-w*80),t+abs(rng.normal(0.3,0.15)),rng.uniform(.05,.15)*g)
def squish(t):
    w=tt(.5);add(bp(noise(.5),120,1200)*np.exp(-w*6)*(0.5+0.5*np.sin(2*np.pi*14*w)),t,0.7)
    w=tt(.8);add(np.sin(2*np.pi*np.cumsum(180+60*np.sin(2*np.pi*6*w)*np.exp(-w*3))/SR)*np.exp(-w*4),t+0.08,0.35)
def crush(t):
    for j in range(26):
        tj=t+j*0.012+rng.uniform(0,.006);dd=rng.uniform(.01,.03);w=tt(dd);add(bp(noise(dd),1500,9000)*np.exp(-w*120),tj,rng.uniform(.15,.4))
    w=tt(.4);add(bp(noise(.4),300,2000)*np.exp(-w*8),t,0.4)
    w=tt(.9);add(hp(noise(.9),2500)*np.exp(-w*3)*np.minimum(1,w/0.05),t+0.05,0.18)   # spray de refrigerante
def crack(t):
    for j in range(7):dd=.012;w=tt(dd);add(hp(noise(dd),2000)*np.exp(-w*300),t+j*0.018,0.6)
    splat(t+0.06,0.8)
def pop(t,g=.8):
    w=tt(.05);add(hp(noise(.05),1200)*np.exp(-w*90),t,g);w=tt(.08);add(np.sin(2*np.pi*np.cumsum(1400*np.exp(-w*40)+200)/SR)*np.exp(-w*50),t,g*0.6)
def splash(t,g=.9):
    w=tt(.9);add(bp(noise(.9),300,6000)*np.exp(-w*5)*np.minimum(1,w/0.01),t,g*0.7)
    for _ in range(30):dd=rng.uniform(.01,.04);w=tt(dd);add(bp(noise(dd),800,6000)*np.exp(-w*100),t+abs(rng.normal(0.35,0.2)),rng.uniform(.04,.12))
def cheer(t):
    for k,n in enumerate([60,64,67,72]):f=440*2**((n-69)/12);w=tt(.5);add(np.sin(2*np.pi*f*w)*np.exp(-w*5),t+k*0.06,0.12)
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    if dur>0.05:   # whoosh do voo + "fwip" a rodar
        w=tt(dur);env=(w/dur)**1.5;add(bp(noise(dur),300,4000)*env*0.45+np.sin(2*np.pi*np.cumsum(np.linspace(200,700,len(w)))/SR)*env*0.06,vf(s))
    k=KINDS[i%len(KINDS)];q=vf(cf+1)
    if k in('pie','gold'):splat(q,1.0);w=tt(.3);add(np.sin(2*np.pi*np.cumsum(120*np.exp(-w*12)+50)/SR)*np.exp(-w*12),q,0.6)
    else:pop(q);splash(q+0.01,1.0 if k=='water' else 0.7)
    if k=='gold':cheer(q+0.25)
    if k in('pie','gold'):w=tt(.12);add(np.sin(2*np.pi*1100*w)*np.exp(-w*25),vf(cf+12),0.2)   # forma a cair (clang)
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
