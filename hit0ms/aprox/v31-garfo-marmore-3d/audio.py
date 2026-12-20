# Som do v31 (garfo na bancada de mármore): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v28)
# Sem música: tique-taque, sopro do garfo a descer (cresce até ao toque), "tink" metálico + "ding" no 0ms e o som de cada comida
# quando o garfo espeta: almôndega = squish molhado + salpicos de molho; mozzarella = crunch do panado + queijo a esticar;
# crepe = squish macio + chocolate gooey; rolo de canela = massa fofa a afundar + splat da cobertura. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['ball','mozz','crepe','roll'];KB=[1,1,1,1]
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(31)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.2)
def whoosh(t,dur):   # garfo a descer: ar suave a crescer
    w=tt(dur);n=noise(dur);env=(0.15+0.85*(w/dur)**2)
    x=bp(n,500,3500)*0.5+lp(n,400)*0.4
    add(x*env*np.minimum(1,w/0.05),t,0.22)
def crackle(t,n,L,lo,hi,g,dmin=.004,dmax=.014):
    for _ in range(n):dd=rng.uniform(dmin,dmax);w=tt(dd);add(bp(noise(dd),lo,hi)*np.exp(-w*250),t+rng.uniform(0,L),rng.uniform(.4,1)*g)
def wet(t,g=1.0,lo=150,hi=2500,L=.5):
    w=tt(L);x=bp(noise(L),lo,hi)*(0.6+0.4*np.sin(2*np.pi*w*(25+40*w)));add(x*np.minimum(1,w/0.004)*np.exp(-w*8),t,g*0.9)
def drips(t,n=5,f=(700,1300)):
    for j in range(n):w=tt(.06);f0=rng.uniform(*f);add(np.sin(2*np.pi*np.cumsum(f0*(1+2*np.exp(-w*60)))/SR)*np.exp(-w*50),t+0.25+j*0.09+rng.uniform(0,.04),0.12)
def ball(t):
    w=tt(.7);add(bp(noise(.7),100,1400)*(0.5+0.5*np.sin(2*np.pi*w*(12+30*w)))*np.exp(-w*6),t,1.0)   # squish da carne
    wet(t+0.02,0.9,200,3200,.6)   # molho
    for j in range(8):w=tt(.05);add(bp(noise(.05),600,2600)*np.exp(-w*70),t+0.12+j*0.05+rng.uniform(0,.03),0.3)   # salpicos a cair
    drips(t,5)
def mozz(t):
    crackle(t,55,0.22,1300,7500,0.75,.003,.011)   # panado a estalar
    w=tt(.08);add(lp(noise(.08),400)*np.exp(-w*40),t,0.6)
    L=1.0;w=tt(L);f=np.cumsum(90+160*w)/SR;x=np.sin(2*np.pi*f)*(1+0.5*np.sin(2*np.pi*w*7))   # queijo a esticar (rangido elástico)
    x=x*0.35+bp(noise(L),150,900)*(0.6+0.4*np.sin(2*np.pi*w*(9+12*w)));add(x*np.minimum(1,w/0.12)*np.exp(-w*2.6),t+0.08,0.55)
def crepe(t):
    w=tt(.45);add(bp(noise(.45),120,1100)*np.exp(-w*9),t,0.8)   # massa macia
    w=tt(.8);x=bp(noise(.8),90,900)*(0.5+0.5*np.sin(2*np.pi*w*(8+20*w)));add(x*np.minimum(1,w/0.02)*np.exp(-w*4.5),t+0.05,0.9)   # chocolate gooey
    wet(t+0.1,0.5,120,1500,.6);drips(t+0.1,4,(400,800))
def roll(t):
    w=tt(.3);add(lp(noise(.3),300)*np.exp(-w*14),t,1.0)   # massa fofa a afundar
    w=tt(.6);add(bp(noise(.6),150,1800)*(0.5+0.5*np.sin(2*np.pi*w*(15+25*w)))*np.exp(-w*7),t+0.02,0.8)
    wet(t+0.03,0.6,300,3500,.45)   # cobertura splat
    crackle(t+0.02,25,0.3,3000,9000,0.25,.002,.006)   # açúcar
SND={'ball':ball,'mozz':mozz,'crepe':crepe,'roll':roll}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    whoosh(vf(s),dur)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.18)   # ding 0ms
    w=tt(.15);add((np.sin(2*np.pi*3150*w)+0.6*np.sin(2*np.pi*4720*w)+0.4*np.sin(2*np.pi*6900*w))*np.exp(-w*38),vf(cf),0.22)   # tink do garfo
    SND[KINDS[i%4]](vf(cf+KB[i]))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
