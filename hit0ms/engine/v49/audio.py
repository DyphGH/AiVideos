# v49 (#63 SANDWICH CRIMES) — copied from v48/audio.py; NO music: tick-tock clock + wet sandwich SQUISH/SPLAT kinds + quiet rewind
# usage: python3 v49/audio.py v49 '{"icecream":"pa_choco","pickles":"pa_gummy","toast":"pa_ketchup","gummy":"pa_sundae"}'
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];kinds=json.loads(sys.argv[2])   # obj -> sound kind
TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps']
N=int(TL['total']/fps*SR);out=np.zeros(N);rng=np.random.default_rng(23)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
def add(sig,t,g=1.0):
    i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
tt=lambda d:np.arange(int(d*SR))/SR
noise=lambda d:rng.standard_normal(int(d*SR))
def ping(t0,f0,d,g):w=tt(d);add(np.sin(2*np.pi*f0*w)*np.exp(-w*(6/d)),t0,g)

def sweep_bp(sig,f0,f1,q=3.0):
    out=np.zeros_like(sig);n=len(sig);ch=240;zi=None
    for i in range(0,n,ch):
        t=i/max(1,n-1);fc=f0*(f1/f0)**t;bw=fc/q
        sos=butter(2,[max(40,fc-bw/2),min(SR/2-100,fc+bw/2)],'band',fs=SR,output='sos')
        if zi is None or zi.shape!=(sos.shape[0],2):zi=np.zeros((sos.shape[0],2))
        out[i:i+ch],zi=sosfilt(sos,sig[i:i+ch],zi=zi)
    return out
def smash(t0,size=1.0,wet=1.0,crack=0.0,lo=350):
    w=tt(.22);add(np.sin(2*np.pi*np.cumsum(75*size**-0.3*np.exp(-w*6)+35)/SR)*np.exp(-w*14),t0,1.1*size)       # thump
    if crack:add(hp(noise(.035),2500)*np.exp(-tt(.035)*160),t0,crack)                                              # crack
    d=0.42*size**0.5;w=tt(d);am=0.55+0.45*np.sin(2*np.pi*32*w)*np.sin(2*np.pi*7*w)
    sq=sweep_bp(noise(d)*am,2400,lo)*np.minimum(1,w/0.004)*np.exp(-w*(6.5/size**0.5))
    add(sq/np.max(np.abs(sq)+1e-9),t0+0.005,0.9*wet)                                                             # squelch
    for _ in range(int(8*wet*size)):                                                                               # wet splats
        dd=rng.uniform(.02,.05);add(lp(noise(dd),rng.uniform(900,1800))*np.exp(-tt(dd)*90),t0+rng.uniform(.02,.45*size),rng.uniform(.2,.45)*wet)
    for _ in range(int(5*wet)):                                                                                    # drips/bubbles
        dd=.03;w=tt(dd);f=np.linspace(rng.uniform(450,700),rng.uniform(1000,1500),len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-w*70),t0+rng.uniform(.15,.6),0.12)

def slap(t0,g=1.0,body=170):
    w=tt(.09);add(lp(noise(.09),3200)*np.exp(-w*55),t0,1.0*g);w=tt(.18);add(np.sin(2*np.pi*body*w*(1-0.25*w/0.18))*np.exp(-w*28),t0,0.55*g)
def patter(t0,n=40,spread=.45,g=0.18):
    for t in np.sort(t0+np.abs(rng.normal(0,spread/2.5,n))):
        dd=.012;add(bp(noise(dd),rng.uniform(2500,4500),rng.uniform(5500,8000))*np.exp(-tt(dd)*350),t,rng.uniform(.4,1)*g)
def pops(t0,n=10,g=0.22):
    for t in t0+rng.uniform(.02,.35,n):
        w=tt(.035);f=np.linspace(rng.uniform(900,1300),rng.uniform(2200,3200),len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-w*90),t,g)
def crackle(t0,n=25,g=0.3):
    for t in t0+np.abs(rng.normal(0,.05,n)):add(hp(noise(.02),1800)*np.exp(-tt(.02)*220),t,rng.uniform(.3,1)*g)

def wobble(t0,f=150,d=.7,g=.6):
    w=tt(d);fr=f*(1+0.35*np.sin(2*np.pi*9*w)*np.exp(-w*4));add(np.tanh(2*np.sin(2*np.pi*np.cumsum(fr)/SR))*np.exp(-w*5),t0,g);add(lp(noise(d),500)*np.exp(-w*6)*(0.5+0.5*np.sin(2*np.pi*9*w)),t0,g*0.6)
def puff(t0,g=.6):w=tt(.15);add(lp(noise(.15),700)*np.exp(-w*25),t0,g);add(np.sin(2*np.pi*(110-50*w)*w)*np.exp(-w*30),t0,g*0.6)

def glass(t0,g=1.0,n=30,spread=.5):
    add(hp(noise(.05),3000)*np.exp(-tt(.05)*90),t0,0.9*g);add(bp(noise(.3),2000,9000)*np.exp(-tt(.3)*14),t0,0.4*g)
    for t in np.sort(t0+np.abs(rng.normal(0,spread/2.5,n))):
        f=rng.uniform(2500,7000);w=tt(.18);sig=sum(np.sin(2*np.pi*f*m*w)/(k+1) for k,m in enumerate((1,2.76,5.4)))*np.exp(-w*rng.uniform(25,45));add(sig,t,rng.uniform(.04,.14)*g)
def ceramic(t0,g=1.0):
    add(bp(noise(.04),1200,6000)*np.exp(-tt(.04)*120),t0,1.0*g)
    for t in t0+np.abs(rng.normal(0,.08,12)):f=rng.uniform(1200,3000);w=tt(.12);add(np.sin(2*np.pi*f*w)*np.exp(-w*40)+0.5*np.sin(2*np.pi*f*2.3*w)*np.exp(-w*60),t,rng.uniform(.08,.2)*g)
def click(t0,g):w=tt(.025);add(bp(noise(.025),2500,7000)*np.exp(-w*260),t0,g);ping(t0,rng.uniform(1800,3200),.04,g*0.5)
def squelch(t0,g=1.0,f0=260):   # soft wet SQUISH: low thud + sticky squelch sweep + pops
    w=tt(.3);add(lp(noise(.3),700)*np.exp(-w*16),t0,1.0*g);add(np.sin(2*np.pi*(f0-90*w/.3)*w)*np.exp(-w*15),t0,0.7*g)
    smash(t0+.005,1.1,1.4,lo=230)
    for dt in (.08,.17,.29):w=tt(.12);f=np.linspace(380,160,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-w*22),t0+dt,0.22*g)
T=N/SR;beat=0.5
for k in range(int(round(T/beat))):   # tick-tock clock (no melody)
    t=k*beat;dd=.03;w=tt(dd);f=2600 if k%2==0 else 1900
    add((bp(noise(dd),f*.7,f*1.4)*0.6+np.sin(2*np.pi*f*w))*np.exp(-w*180),t,0.10)
for a in TL['attempts']:
    st,rs,ri=a['start']/fps,a['release']/fps,a['impact']/fps+1/fps
    dd=rs-st;add(bp(noise(dd),1500,4000)*np.linspace(.2,.7,int(dd*SR)),st,0.04)
    dd=ri-rs;add(bp(noise(dd),400,1600)*np.linspace(0,1,int(dd*SR))**2,rs,0.13)
    k=kinds[a['obj']]
    if k=='pa_choco':ceramic(ri,0.8);squelch(ri,1.2,210);smash(ri+.02,1.1,1.7,lo=240);[slap(ri+.05+j*.07,0.45,140) for j in range(4)];pops(ri+.1,12,.17);patter(ri+.06,45,.55,.13)   # plate + noodle splat + choc sauce
    if k=='pa_gummy':ceramic(ri,1.0);squelch(ri+.01,1.0,240);smash(ri+.02,1.0,1.5,lo=280);[wobble(ri+.04+j*.09,rng.uniform(160,260),.35,.25) for j in range(4)];pops(ri+.08,16,.2);patter(ri+.05,40,.5,.12)  # bowl cracks + cheese squelch + boingy gummies
    if k=='pa_ketchup':ceramic(ri,0.8);squelch(ri,1.3,190);[slap(ri+.03+j*.08,0.55,150) for j in range(5)];smash(ri+.05,1.0,1.6,lo=220);pops(ri+.1,12,.18);patter(ri+.06,40,.5,.12)
    if k=='pa_sundae':ceramic(ri,1.0);squelch(ri,1.4,180);smash(ri+.02,1.3,2.0,lo=230);puff(ri+.03,.5);squelch(ri+.09,0.9,240);[slap(ri+.06+j*.07,0.5,130) for j in range(5)];pops(ri+.1,20,.2);patter(ri+.06,60,.6,.15)
    r0=(a['impact']+a['hold'])/fps;dd=a['rw']/fps;w=tt(dd)
    fr=2400-1800*w/dd;ph=2*np.cumsum(np.pi*fr)/SR;ch=np.sign(np.sin(ph))*0.5*(np.sin(2*np.pi*14*w)>0)
    add(lp(ch,3500)*np.minimum(1,w/dd*2.5)*np.minimum(1,(dd-w)*30),r0,0.025)
out=np.roll(out,-int(TL['offset']/fps*SR));out/=np.max(np.abs(out))*1.12
wavfile.write(d+'/audio.wav',SR,np.stack([out,out],1).astype(np.float32));print('ok',N/SR)
