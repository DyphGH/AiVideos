# Som do v27 (ENCHER na piscina): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v26)
# Sem música: tique-taque, cada bombada = chiar da bomba + sopro de ar (cada vez mais agudo e mais alto até ao 0ms), borracha a
# ranger nas últimas bombadas, "ding" no 0ms e o rebentamento de cada objeto: balão = POP seco, pastilha = pop mole + estalo,
# boia = pop + ar a fugir, pneu = BANG grave + assobio de ar. Pedaços a cair na mesa. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['balloon','gum','ring','tyre'];STROKES=[4,3,3,2]   # igual ao config.js
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(27)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.2)
def pumpstroke(t,dur,q):   # q = 0..1 (quão cheio): chiar + sopro de ar que sobe de tom
    w=tt(.09);f=1100+500*q+180*np.sin(2*np.pi*38*w);add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.09)*0.5,t,0.07+0.05*q)
    w=tt(dur);n=noise(dur);lo=500+1600*q;x=bp(n,lo,lo*2.4);env=np.sin(np.pi*np.minimum(1,w/dur))**0.7;add(x*env,t+0.01,0.18+0.22*q)
    w=tt(.05);add(lp(noise(.05),400)*np.exp(-w*90),t+dur,0.25)   # pega a bater no fundo
def creak(t,dur,q):   # borracha esticada a ranger
    w=tt(dur);f=180+120*q+40*np.sin(2*np.pi*3*w);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.3+np.sin(2*np.pi*np.cumsum(f*2)/SR)
    add(bp(x,250,2500)*(0.5+0.5*np.sin(2*np.pi*23*w))*np.sin(np.pi*w/dur),t,0.05*q)
def taps(t,n,lo=1500,hi=6000,g=.12):
    for j in range(n):dd=rng.uniform(.01,.03);w=tt(dd);add(bp(noise(dd),lo,hi)*np.exp(-w*200),t+0.2+abs(rng.normal(0.25,0.15)),rng.uniform(.4,1)*g)
def airrush(t,L,g,lo=700,hi=5000):
    w=tt(L);add(bp(noise(L),lo,hi)*np.minimum(1,w/0.01)*np.exp(-w*3.5/L),t,g)
def balloon(t):
    add(hp(noise(.02),900)*np.exp(-tt(.02)*160),t,1.3)
    w=tt(.15);add(np.sin(2*np.pi*np.cumsum(240*np.exp(-w*25)+80)/SR)*np.exp(-w*25),t,0.7)
    airrush(t,.25,.25);taps(t,8)
def gum(t):
    w=tt(.06);add(bp(noise(.06),300,2500)*np.exp(-w*70),t,1.0)   # pop mole
    w=tt(.12);add(np.sin(2*np.pi*np.cumsum(500*np.exp(-w*30)+150)/SR)*np.exp(-w*30),t,0.6)
    w=tt(.3);add(bp(noise(.3),150,1500)*(0.5+0.5*np.sin(2*np.pi*w*30))*np.exp(-w*12),t+0.03,0.5)   # estalo pegajoso
    taps(t,6,600,2500,.1)
def ring(t):
    add(hp(noise(.03),700)*np.exp(-tt(.03)*120),t,1.1)
    w=tt(.12);add(np.sin(2*np.pi*np.cumsum(180*np.exp(-w*20)+70)/SR)*np.exp(-w*20),t,0.6)
    airrush(t+0.01,.85,.45,500,4000)   # ar a fugir da boia
    w=tt(.7);add(np.sin(2*np.pi*np.cumsum(140+90*np.sin(2*np.pi*14*w))/SR)*np.exp(-w*4)*bp(noise(.7),100,900)*0+bp(noise(.7),200,700)*(0.5+0.5*np.sin(2*np.pi*14*w))*np.exp(-w*4),t+0.05,0.25)   # flap da borracha
    taps(t,4)
def tyre(t):
    add(hp(noise(.03),600)*np.exp(-tt(.03)*100),t,1.6)   # BANG
    w=tt(.5);add(np.sin(2*np.pi*np.cumsum(120*np.exp(-w*10)+45)/SR)*np.exp(-w*9),t,1.1)
    add(lp(noise(.4),300)*np.exp(-tt(.4)*10),t,0.7)
    airrush(t+0.01,.9,.5,1500,8000)   # assobio
    taps(t,12,1200,5000,.14)
SND={'balloon':balloon,'gum':gum,'ring':ring,'tyre':tyre}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=cf-s;n=STROKES[i%4]
    for k in range(n):
        f0=s+dur*(k+0.42)/n;f1=s+dur*(k+1)/n;q=(k+1)/n;pumpstroke(vf(f0),(f1-f0)/fps,q)
        if q>0.5:creak(vf(f0),(f1-f0)/fps,q)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.18)   # ding 0ms
    SND[KINDS[i%4]](vf(cf+1))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
