# Som do v28 (roda na rua): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v26)
# Sem música: tique-taque, ronco do pneu a rolar no asfalto (cresce até ao toque, com o "tum-tum" dos tacos), "ding" no 0ms,
# e o som de cada objeto no frame em que rebenta (kb frames depois do toque, impresso como CAL kb pelo config.js):
# garrafa = plástico a estalar + SPLASH + tampa a saltar; batatas = CRUNCH seco e comprido + ar do pacote;
# ovos = cascas a estalar (6 cracks) + squish molhado; bola de praia = POP grande + assobio de ar. Rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
KINDS=['bottle','chips','eggs','ball'];KB=[2,1,1,2]
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(28)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.2)
def rumble(t,dur,tail,rate):   # pneu no asfalto: grave + grão, a crescer; tacos a bater (rate Hz)
    L=dur+tail;w=tt(L);n=noise(L)
    env=np.where(w<dur,0.25+0.75*(w/dur)**1.5,np.exp(-(w-dur)/tail*3))
    thump=0.6+0.4*np.maximum(0,np.sin(2*np.pi*np.cumsum(np.full_like(w,rate))/SR))**4
    x=lp(n,160)*2.2*thump+bp(n,300,1400)*0.25
    add(x*env*np.minimum(1,w/0.05),t,0.45)
def crackle(t,n,L,lo,hi,g,dmin=.004,dmax=.014):
    for _ in range(n):dd=rng.uniform(dmin,dmax);w=tt(dd);add(bp(noise(dd),lo,hi)*np.exp(-w*250),t+rng.uniform(0,L),rng.uniform(.4,1)*g)
def wet(t,g=1.0,lo=150,hi=2500,L=.5):
    w=tt(L);x=bp(noise(L),lo,hi)*(0.6+0.4*np.sin(2*np.pi*w*(25+40*w)));add(x*np.minimum(1,w/0.004)*np.exp(-w*8),t,g*0.9)
def drips(t,n=5):
    for j in range(n):w=tt(.06);f0=rng.uniform(700,1300);add(np.sin(2*np.pi*np.cumsum(f0*(1+2*np.exp(-w*60)))/SR)*np.exp(-w*50),t+0.3+j*0.08+rng.uniform(0,.04),0.12)
def bottle(t):
    crackle(t-0.02,26,0.18,1500,7000,0.5)   # plástico a estalar
    w=tt(.12);add(lp(noise(.12),300)*np.exp(-w*25),t,0.8)
    w=tt(.9);sp=bp(noise(.9),300,5000)*(0.6+0.4*np.sin(2*np.pi*w*(18+30*w)));add(sp*np.minimum(1,w/0.008)*np.exp(-w*4),t+0.01,0.9)   # SPLASH
    wet(t+0.03,0.7,200,3000);drips(t,6)
    w=tt(.08);add(np.sin(2*np.pi*np.cumsum(900*np.exp(-w*30)+500)/SR)*np.exp(-w*45),t+0.03,0.35)   # tampa "pok"
    w=tt(.05);add(np.sin(2*np.pi*1400*w)*np.exp(-w*90),t+0.55,0.15)   # tampa a cair
def chips(t):
    w=tt(.1);add(lp(noise(.1),500)*np.exp(-w*30),t,0.9)   # ar do pacote (puf)
    crackle(t,70,0.45,1200,7500,0.75,.003,.012)   # CRUNCH
    crackle(t+0.05,30,0.35,600,2500,0.5,.008,.02)
    w=tt(.5);add(hp(noise(.5),2500)*np.exp(-w*7)*(0.5+0.5*np.sin(2*np.pi*w*31)),t,0.18)   # pacote a amarrotar
def eggs(t):
    for j in range(6):   # cascas
        tj=t+j*0.035+rng.uniform(0,.01);crackle(tj,6,0.02,2500,9000,0.9,.002,.006);w=tt(.03);add(bp(noise(.03),800,2500)*np.exp(-w*120),tj,0.4)
    w=tt(.7);add(bp(noise(.7),120,1300)*(0.5+0.5*np.sin(2*np.pi*w*(14+30*w)))*np.exp(-w*6),t+0.06,0.9)   # squish
    wet(t+0.08,0.8,150,2000,.6);drips(t,4)
def ball(t):
    add(hp(noise(.03),900)*np.exp(-tt(.03)*120),t,1.5)   # POP
    w=tt(.25);add(np.sin(2*np.pi*np.cumsum(160*np.exp(-w*18)+55)/SR)*np.exp(-w*14),t,1.0)   # boom
    w=tt(.6);add(bp(noise(.6),2500,9000)*np.exp(-w*6),t+0.01,0.25)   # assobio do ar
    w=tt(.4);add(bp(noise(.4),200,1200)*np.exp(-w*9)*(0.5+0.5*np.sin(2*np.pi*w*40)),t+0.03,0.35)   # borracha a abanar
SND={'bottle':bottle,'chips':chips,'eggs':eggs,'ball':ball}
for i,a in enumerate(TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    rumble(vf(s),dur,0.7,6+i*4)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.18)   # ding 0ms
    w=tt(.12);add(lp(noise(.12),250)*np.exp(-w*30),vf(cf),0.5)   # toque do pneu
    SND[KINDS[i%4]](vf(cf+KB[i]))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
