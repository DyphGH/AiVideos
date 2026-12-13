# Biblioteca de sons para as cenas novas (mundos 6–9). Copiada para cada pasta junto com audio.py.
import json,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000
class Mix:
    def __init__(s,d,seed=1):
        s.d=d;s.TL=json.load(open(d+'/timeline.json'));s.fps=s.TL['fps'];s.T=s.TL['total'];s.off=s.TL.get('offset',0)
        s.N=int(round(s.T/s.fps*SR));s.out=np.zeros(s.N);s.rng=np.random.default_rng(seed)
    def tt(s,x):return np.arange(int(x*SR))/SR
    def noise(s,x):return s.rng.standard_normal(int(x*SR))
    def bp(s,x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
    def lp(s,x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
    def hp(s,x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
    def add(s,sig,t,g=1.0):i=int(t*SR)%s.N;idx=(i+np.arange(len(sig)))%s.N;np.add.at(s.out,idx,sig*g)
    def vf(s,f):return ((f-s.off)%s.T)/s.fps
    # ---- blocos ----
    def clock(s,g=0.22):
        for k in range(int(s.T/s.fps*2)):
            w=s.tt(.04);f0=2600 if k%2==0 else 1900;s.add((s.bp(s.noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,g)
    def whoosh(s,t,dur,g=0.45,lo=300,hi=4000):
        if dur<=0.03:return
        w=s.tt(dur);env=(w/dur)**1.6;s.add(s.bp(s.noise(dur),lo,hi)*env,t,g)
    def thud(s,t,g=1.0,f=70):
        w=s.tt(.7);s.add(np.sin(2*np.pi*np.cumsum(f*np.exp(-w*5)+f*0.55)/SR)*np.exp(-w*6),t,g);s.add(s.lp(s.noise(.15),1500)*np.exp(-s.tt(.15)*25),t,g*0.6)
    def clank(s,t,g=0.6):
        s.thud(t,g*0.8,90)
        for f,a in [(1250,.3),(2130,.2),(3420,.12),(5100,.07)]:w=s.tt(1.2);s.add(np.sin(2*np.pi*f*w)*np.exp(-w*3.2),t,g*a)
    def crack(s,t,n=7,g=0.6):
        for j in range(n):w=s.tt(.014);s.add(s.hp(s.noise(.014),2000)*np.exp(-w*300),t+j*0.016+s.rng.uniform(0,.006),g)
    def splat(s,t,g=1.0):
        w=s.tt(.45);x=s.bp(s.noise(.45),150,2500)*(0.6+0.4*np.sin(2*np.pi*w*(25+40*w)));s.add(x*np.minimum(1,w/0.004)*np.exp(-w*9),t,g*0.9)
        for _ in range(16):dd=s.rng.uniform(.02,.05);w=s.tt(dd);s.add(s.bp(s.noise(dd),400,3000)*np.exp(-w*80),t+abs(s.rng.normal(0.3,0.15)),s.rng.uniform(.05,.14)*g)
    def crunch(s,t,g=0.9):
        for j in range(22):dd=s.rng.uniform(.008,.025);w=s.tt(dd);s.add(s.bp(s.noise(dd),900,7000)*np.exp(-w*150),t+j*0.011+s.rng.uniform(0,.008),s.rng.uniform(.2,.5)*g)
        w=s.tt(.3);s.add(s.bp(s.noise(.3),200,1500)*np.exp(-w*12),t,0.5*g)
    def shatter(s,t,g=1.0,slow=1.0):
        w=s.tt(.25*slow);s.add(s.hp(s.noise(.25*slow),1500)*np.exp(-w*14/slow),t,g*0.8)
        for _ in range(int(60*min(2,slow))):
            f=s.rng.uniform(2500,9000);dd=s.rng.uniform(.03,.12)*slow;w=s.tt(dd);s.add(np.sin(2*np.pi*f*w)*np.exp(-w*40/slow)*0.6+s.hp(s.noise(dd),4000)*np.exp(-w*90/slow)*0.3,t+abs(s.rng.normal(0.15,0.25))*slow,s.rng.uniform(.04,.14)*g)
    def pop(s,t,g=0.8):
        w=s.tt(.05);s.add(s.hp(s.noise(.05),1200)*np.exp(-w*90),t,g);w=s.tt(.08);s.add(np.sin(2*np.pi*np.cumsum(1400*np.exp(-w*40)+200)/SR)*np.exp(-w*50),t,g*0.6)
    def splash(s,t,g=0.9):
        w=s.tt(.9);s.add(s.bp(s.noise(.9),300,6000)*np.exp(-w*5)*np.minimum(1,w/0.01),t,g*0.7)
        for _ in range(26):dd=s.rng.uniform(.01,.04);w=s.tt(dd);s.add(s.bp(s.noise(dd),800,6000)*np.exp(-w*100),t+abs(s.rng.normal(0.35,0.2)),s.rng.uniform(.04,.12))
    def squirt(s,t,g=0.7):
        w=s.tt(.5);s.add(s.bp(s.noise(.5),300,2000)*np.exp(-w*5)*(0.5+0.5*np.sin(2*np.pi*30*w)),t,g)
    def can(s,t,g=0.8):
        for j in range(24):dd=s.rng.uniform(.01,.03);w=s.tt(dd);s.add(s.bp(s.noise(dd),1500,9000)*np.exp(-w*120),t+j*0.012+s.rng.uniform(0,.006),s.rng.uniform(.15,.4)*g)
        w=s.tt(.9);s.add(s.hp(s.noise(.9),2500)*np.exp(-w*3)*np.minimum(1,w/0.05),t+0.05,0.16*g)
    def chime(s,t,g=0.15):
        for k,n in enumerate([60,64,67,72]):f=440*2**((n-69)/12);w=s.tt(.5);s.add(np.sin(2*np.pi*f*w)*np.exp(-w*5),t+k*0.06,g)
    def rewind(s,t,g=0.1):
        w=s.tt(.35);f=np.linspace(2400,300,len(w));s.add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*g,t)
    def save(s):
        s.out=s.out/np.max(np.abs(s.out))*0.89;wavfile.write(s.d+'/audio.wav',SR,(s.out*32767).astype(np.int16));print('audio',round(len(s.out)/SR,2))
