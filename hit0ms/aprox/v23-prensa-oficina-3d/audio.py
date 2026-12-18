# Som do v23 (prensa): python3 audio.py <pasta> → <pasta>/audio.wav  (adaptado de hit0ms/longo/p04-w4-169/audio.py)
# Sem música: tique-taque, silvo hidráulico na descida, bips de aviso, "ding" no 0ms, thump da prensa (+1) e o som do objeto:
# abacate = squish molhado + caroço a saltar, panquecas = squish fofo + boing, cubo = estalo de plástico + cubinhos a chocalhar,
# ananás = crunch fibroso + jato de sumo. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['avo','pan','cube','pine']
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(23)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.22)
def thump(t):
    w=tt(.5);add(np.sin(2*np.pi*np.cumsum(60*np.exp(-w*6)+40)/SR)*np.exp(-w*8),t,0.8)
    add(lp(noise(.12),1200)*np.exp(-tt(.12)*30),t,0.45)
def wet(t,g=1.0,lo=150,hi=2500):
    w=tt(.5);x=bp(noise(.5),lo,hi)*(0.6+0.4*np.sin(2*np.pi*w*(25+40*w)));add(x*np.minimum(1,w/0.004)*np.exp(-w*8),t,g*0.9)
    for _ in range(20):dd=rng.uniform(.02,.05);w=tt(dd);add(bp(noise(dd),400,3000)*np.exp(-w*80),t+abs(rng.normal(0.32,0.15)),rng.uniform(.05,.15)*g)
def avo(t):
    w=tt(.12);add(np.sin(2*np.pi*np.cumsum(320*np.exp(-w*25)+110)/SR)*np.exp(-w*28),t,0.6)   # casca a ceder (pop)
    wet(t+0.02,1.0,120,1800)
    w=tt(.6);add(bp(noise(.6),200,1200)*(0.5+0.5*np.sin(2*np.pi*w*(10+18*w)))*np.exp(-w*5),t+0.06,0.5)   # guac a espremer
    for j in range(3):w=tt(.05);add(np.sin(2*np.pi*np.cumsum(500*np.exp(-w*30)+180)/SR)*np.exp(-w*60),t+0.25+j*0.17,0.35*(1-j*0.25))   # caroço a saltar
def pan(t):
    w=tt(.6);add(bp(noise(.6),90,900)*np.exp(-w*5)*(0.5+0.5*np.sin(2*np.pi*11*w)),t,0.8)   # squish fofo
    w=tt(.9);add(np.sin(2*np.pi*np.cumsum(170+55*np.sin(2*np.pi*5.5*w)*np.exp(-w*3))/SR)*np.exp(-w*4),t+0.12,0.35)   # boing
    wet(t+0.05,0.35,300,2000)
def cube(t):
    add(hp(noise(.03),1800)*np.exp(-tt(.03)*120),t,1.0)   # estalo de plástico
    for j in range(30):   # cubinhos a chocalhar
        dd=rng.uniform(.008,.02);w=tt(dd);f0=rng.uniform(1800,4200)
        add((np.sin(2*np.pi*f0*w)*0.6+bp(noise(dd),1500,7000)*0.5)*np.exp(-w*220),t+abs(rng.normal(0.25,0.2)),rng.uniform(.12,.35))
def pine(t):
    for j in range(22):dd=rng.uniform(.006,.016);w=tt(dd);add(bp(noise(dd),600,5000)*np.exp(-w*250),t+j*0.009+rng.uniform(0,.004),rng.uniform(.3,.6))   # crunch fibroso
    w=tt(.6);sq=bp(noise(.6),1200,6500)*(0.7+0.3*np.sin(2*np.pi*w*(30+40*w)));add(sq*np.minimum(1,w/0.01)*np.exp(-w*5),t+0.03,0.55)   # jato de sumo
    wet(t+0.04,0.9,150,2500)
SND={'avo':avo,'pan':pan,'cube':cube,'pine':pine}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    w=tt(dur);add(bp(noise(dur),400,3000)*(0.25+0.75*w/dur)*0.22+np.sin(2*np.pi*np.cumsum(np.linspace(90,170,len(w)))/SR)*0.1,vf(s))   # hidráulico
    nb=3;[add(np.sin(2*np.pi*1800*tt(.06))*np.exp(-tt(.06)*30),vf(cf)-(nb-j)*min(0.12,dur/4),0.16) for j in range(nb)]
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.2)   # ding 0ms
    thump(vf(cf+1));SND[KINDS[i%4]](vf(cf+1))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
