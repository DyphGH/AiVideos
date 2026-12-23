# Som comum das cenas do kit: python3 comum/audio.py vNN-nome  (lê vNN-nome/som.json: {"mech":"spoon","levels":["crunch+wet",...],"seed":1})
# Sem música: tique-taque, som da aproximação (por mecânica), "ding" no 0ms, som satisfatório de cada objeto até ao rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));CF=json.load(open(d+'/som.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL['offset'];mech=CF['mech']
N=int(T/fps*SR);out=np.zeros(N);rng=np.random.default_rng(CF.get('seed',7));P2=2*np.pi
F=lambda x,f,k:sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
bp=lambda x,lo,hi:F(x,[lo,hi],'band');lp=lambda x,f:F(x,f,'low');hp=lambda x,f:F(x,f,'high')
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
tone=lambda f,w:np.sin(P2*np.cumsum(np.broadcast_to(f,w.shape))/SR)
def grains(t,n,L,lo,hi,g,dmin=.003,dmax=.014):
    for _ in range(n):
        dd=rng.uniform(dmin,dmax);l=rng.uniform(lo,hi*.6);add(bp(noise(dd),l,min(l*2.6,20000))*np.exp(-tt(dd)*3.5/dd),t+L*rng.beta(1,2.4),g*rng.uniform(.3,1))
def thud(t,f=90,g=.8):w=tt(.24);add(tone(f*(1+1.6*np.exp(-w*30)),w)*np.exp(-w*17),t,g);add(lp(noise(.12),700)*np.exp(-tt(.12)*40),t,g*.6)
def S_crunch(t,L):add(bp(noise(.09),900,6500)*np.exp(-tt(.09)*45),t,.8);grains(t,46,.42,900,6500,.5);thud(t,120,.35)
def S_cookie(t,L):grains(t,60,.5,500,4200,.6,.005,.02);thud(t,140,.5);grains(t+.35,16,.6,1200,5000,.14)
def S_wet(t,L):
    w=tt(.34);add(lp(noise(.34),1500)*(.55+.45*np.sin(P2*w*(30-28*w)))*np.minimum(1,w/.02)*np.exp(-w*8),t+.04,.85)
    L=max(.45,L-.15);w=tt(L);add(bp(noise(L),180,1100)*(.6+.4*np.sin(P2*w*9+2*np.sin(w*13)))*np.minimum(1,w/.08)*np.minimum(1,(L-w)/.15),t+.15,.32)
    for _ in range(int(L*15)):
        ln=rng.uniform(.05,.11);w=tt(ln);f0=rng.uniform(170,520);add(tone(f0*(1+rng.uniform(.6,1.8)*w/ln),w)*np.sin(np.pi*w/ln)**1.5,t+.1+rng.uniform(0,L),rng.uniform(.08,.25))
def S_splat(t,L):thud(t,70,1.0);w=tt(.22);add(lp(noise(.22),2200)*np.exp(-w*20),t,1.1);S_wet(t+.02,min(L,.9));grains(t+.15,18,.6,600,2600,.2,.01,.03)
def S_glass(t,L):
    add(hp(noise(.03),3000)*np.exp(-tt(.03)*150),t,.8)
    for _ in range(46):
        ln=rng.uniform(.05,.28);w=tt(ln);f=rng.uniform(2300,9500);add((tone(f,w)+.5*tone(f*1.51,w))*np.exp(-w*rng.uniform(18,60)),t+.75*rng.beta(1,3),rng.uniform(.03,.13))
    grains(t,40,.7,3500,12000,.3)
def S_ice(t,L):thud(t,150,.6);grains(t,50,.35,1800,9000,.55);[add(tone(f,tt(.12))*np.exp(-tt(.12)*45),t+rng.uniform(0,.35),.08) for f in rng.uniform(1700,5200,16)];grains(t+.3,22,.7,2500,9000,.16)
def S_metal(t,L):
    for f,g in((210,.5),(545,.4),(1130,.3),(1890,.22),(3020,.15)):w=tt(.7);add(tone(f,w)*np.exp(-w*7),t,g)
    add(hp(noise(.03),2000)*np.exp(-tt(.03)*150),t,.7);grains(t,24,.6,1500,7000,.25)
def S_pop(t,L):add(hp(noise(.025),800)*np.exp(-tt(.025)*140),t,1.4);thud(t,150,.7);w=tt(.3);add(bp(noise(.3),700,5000)*np.exp(-w*13),t,.3)
def S_paper(t,L):grains(t,70,.9,1500,9000,.2,.004,.02)
def S_confetti(t,L):S_paper(t,L);[add(tone(f,tt(.2))*np.exp(-tt(.2)*22),t+.05+i*.045,.07) for i,f in enumerate((1568,1976,2349,3136,3951))]
def S_fizz(t,L):L=max(.5,L);w=tt(L);add(hp(noise(L),4500)*np.minimum(1,w/.05)*np.exp(-w*1.4),t,.22);grains(t,90,L,3000,9000,.10,.002,.006)
def S_pour(t,L):S_wet(t,L);L=max(.5,L);w=tt(L);add(bp(noise(L),500,3000)*np.minimum(1,w/.05)*np.exp(-w*1.6),t,.4)
def S_firework(t,L):thud(t,55,1.1);w=tt(.9);add(lp(noise(.9),1200)*np.exp(-w*7),t,.9);grains(t+.12,120,1.0,2500,9000,.22)
def S_thud(t,L):thud(t,75,1.1)
def S_bell(t,L):
    for f,g in((1046,.3),(1568,.2),(2093,.18),(3136,.1)):w=tt(.9);add(tone(f,w)*np.exp(-w*5),t,g)
def S_squeak(t,L):w=tt(.28);add(tone(700+500*np.sin(np.pi*w/.28),w)*np.sin(np.pi*w/.28),t,.22)
def S_electro(t,L):[add(np.sign(tone(rng.uniform(200,1800),tt(.03)))*np.exp(-tt(.03)*60),t+rng.uniform(0,.4),.12) for _ in range(14)]
for k in range(int(T/fps*2)):
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*.7,f0*1.4)*.6+tone(f0,w)*.4)*np.exp(-w*260),k*.5,.3)
for a,kind in zip(TL['attempts'],CF['levels']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps;t0=vf(s);w=tt(dur);q=w/dur
    if mech=='pour':add(bp(noise(dur),400,2600)*np.minimum(1,w/.1),t0,.22);add(tone(260+640*q**1.4,w)*(.5+.5*np.sin(P2*11*w))*np.minimum(1,w/.1),t0,.05)
    elif mech=='inflate':
        n=3
        for k in range(n):p=dur*k/n;L=dur/n*.8;x=tt(L);lo=500+500*(k+1);add(bp(noise(L),lo,lo*2.4)*np.sin(np.pi*x/L)**.7,t0+p,.2+.08*k);add(tone(180+60*k+40*np.sin(P2*3*x),x)*np.sin(np.pi*x/L),t0+p,.05*(k+1))
    elif mech=='drop':add(bp(noise(dur),300,1600)*q**3,t0,.5);add(tone(1300-900*q,w)*q*np.minimum(1,(dur-w)/.03),t0,.05)
    elif mech=='press':add(lp(noise(dur),260)*np.minimum(1,w/.1),t0,.4);add(tone(70+18*q,w)*np.minimum(1,w/.1),t0,.12);add(bp(noise(dur),2500,6000)*(.5+.5*np.sin(P2*18*w)),t0,.02)
    elif mech=='dart':add(bp(noise(dur),1200,5200)*q**2.2,t0,.45)
    elif mech=='ball':[add(tone(880*2**(k/12),tt(.09))*np.exp(-tt(.09)*40),t0+dur*k/6,.10) for k in range(6)]
    else:add(lp(noise(dur),450)*np.minimum(1,w/.2)*(.15+.85*q**2),t0,.2);x=tt(.16);add(bp(noise(.16),1500,7000)*np.sin(np.pi*x/.16)**2,vf(cf+1)-.06,.3)
    w=tt(.25);add((tone(1760.,w)+.5*tone(2640.,w))*np.exp(-w*14),vf(cf),.24)
    lag={'press':3,'knife':1,'spoon':1}.get(mech,1);L=(a['hold']-lag)/fps
    for z in kind.split('+'):globals()['S_'+z](vf(cf+lag),L)
    if mech=='press':w=tt(.55);add(lp(noise(.55),900)*np.sin(np.pi*w/.55)*.8,vf(cf+2),.4)
    if mech=='knife':w=tt(.18);add(tone(240*np.exp(-w*26)+150,w)*np.exp(-w*30)+hp(noise(.18),2500)*np.exp(-w*120)*.35,vf(cf+5),.5)
    if mech=='spoon':w=tt(.4);add((tone(2350.,w)+.6*tone(3870.,w))*np.exp(-w*16),vf(cf+1),.12)
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(tone(f,w)*np.sin(np.pi*w/.35),rw,.12);add(bp(noise(.35),500,4000)*np.sin(np.pi*w/.35),rw,.08)
out=np.tanh(out*1.1);out=out/np.max(np.abs(out))*.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',d,len(out)/SR)
