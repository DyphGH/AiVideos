# Som do #15 (faca → bolo espelhado): python3 v15-faca-bolo-espelho-3d/audio.py v15-faca-bolo-espelho-3d → audio.wav
# Sem música: tique-taque de relógio, sopro da faca a descer, "ding" no 0ms, corte macio na cobertura (shhk cremoso),
# base crocante a estalar, faca a bater na base dourada, metade a deslizar, migalhas; rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL['offset']
N=int(T/fps*SR);out=np.zeros(N);rng=np.random.default_rng(60)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # tique-taque
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.3)
for a in TL['attempts']:
    s,cf=a['start'],a['contact'];dur=(cf-s)/fps
    w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.2)          # faca a descer
    n=int(6+a['level']*4)
    for j in range(n):tj=dur*(1-(1-j/n)**1.6);add(bp(noise(.02),2500,6000)*np.exp(-tt(.02)*200),vf(s)+tj,0.16)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.25)     # 0ms
    p=vf(cf+1)
    add(hp(noise(.02),3000)*np.exp(-tt(.02)*220),p,0.5)                                              # gume a furar a cobertura
    w=tt(.32);sl=bp(noise(.32),700,4200)*(0.65+0.35*np.sin(2*np.pi*w*(24+30*w)));add(sl*np.minimum(1,w/0.015)*np.exp(-w*7),p+0.005,0.7)   # shhk cremoso (mousse)
    w=tt(.18);add(np.sin(2*np.pi*np.cumsum(180*np.exp(-w*14)+90)/SR)*np.exp(-w*18),p+0.03,0.35)     # cobertura a ceder (blop)
    q=vf(cf+4)
    for j in range(22):                                                                              # base crocante a estalar
        dd=rng.uniform(.004,.014);add(hp(noise(dd),1800+rng.uniform(0,3000))*np.exp(-tt(dd)*350),q-0.05+j*0.006+rng.uniform(0,.004),rng.uniform(.2,.5))
    w=tt(.3);add(sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in ((1900,.5,22),(3150,.3,30),(4700,.2,40))),vf(cf+5),0.3)   # faca na base dourada (tink)
    w=tt(.45);add(lp(noise(.45),900)*np.sin(np.pi*w/.45)*0.8,vf(cf+3),0.3)                            # metade a deslizar
    for _ in range(14):                                                                              # migalhas a cair
        dd=rng.uniform(.006,.02);add(bp(noise(dd),1500,6000)*np.exp(-tt(dd)*200),vf(cf+5)+abs(rng.normal(0.2,0.12)),rng.uniform(.05,.14))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16))
print('audio',len(out)/SR)
