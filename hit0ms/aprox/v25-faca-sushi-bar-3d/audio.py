# Som do #25 (faca → pitaya / sushi gigante / sabonete / queijo): python3 v25-faca-sushi-bar-3d/audio.py v25-faca-sushi-bar-3d → audio.wav
# Base: v15. Sem música: tique-taque, sopro (whoosh) da faca a descer, "ding" no 0ms, corte (shhk) com o som de cada objeto:
# pitaya = squelch sumarento + gotas; sushi = alga a estalar + arroz macio; sabonete = corte ceroso + bolhas a rebentar;
# queijo = corte denso + migalhas. Faca a bater na tábua de madeira (toc), metade a deslizar, rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL['offset']
N=int(T/fps*SR);out=np.zeros(N);rng=np.random.default_rng(77)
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
    p=vf(cf+1);lv=a['level']
    w=tt(.16);add(bp(noise(.16),1500,7000)*np.sin(np.pi*w/.16)**2,p-0.06,0.35)                      # whoosh final da lâmina
    add(hp(noise(.02),3000)*np.exp(-tt(.02)*220),p,0.45)                                             # gume a entrar
    w=tt(.32);sl=bp(noise(.32),700,4200)*(0.65+0.35*np.sin(2*np.pi*w*(24+30*w)));add(sl*np.minimum(1,w/0.015)*np.exp(-w*7),p+0.005,0.6)   # shhk do corte
    if lv==1:   # pitaya: squelch molhado + gotas
        w=tt(.25);add(lp(noise(.25),1400)*np.sin(2*np.pi*w*38)*np.exp(-w*12),p+0.02,0.6)
        for _ in range(10):
            w=tt(.06);f0=rng.uniform(900,1800);add(np.sin(2*np.pi*np.cumsum(f0*(1+2*w/.06))/SR)*np.exp(-w*70),p+0.05+abs(rng.normal(0.15,0.1)),rng.uniform(.06,.16))
    elif lv==2: # sushi: alga a estalar + arroz macio
        for j in range(16):
            dd=rng.uniform(.003,.01);add(hp(noise(dd),2500+rng.uniform(0,3000))*np.exp(-tt(dd)*400),p+j*0.005+rng.uniform(0,.003),rng.uniform(.25,.5))
        w=tt(.3);add(lp(noise(.3),700)*np.exp(-w*9),p+0.06,0.5)
    elif lv==3: # sabonete: corte ceroso + bolhas
        w=tt(.35);add(bp(noise(.35),300,1800)*np.exp(-w*6),p+0.02,0.5)
        for _ in range(9):
            w=tt(.03);add(np.sin(2*np.pi*rng.uniform(1800,3200)*w)*np.exp(-w*160),vf(cf+4)+abs(rng.normal(0.25,0.15)),rng.uniform(.08,.2))
    else:       # queijo: corte denso + migalhas
        w=tt(.3);add(bp(noise(.3),200,1200)*np.exp(-w*8),p+0.02,0.6)
    w=tt(.2);add(np.sin(2*np.pi*np.cumsum(140*np.exp(-w*20)+110)/SR)*np.exp(-w*25)+lp(noise(.2),900)*np.exp(-w*40)*0.5,vf(cf+5),0.5)   # toc na tábua de madeira
    w=tt(.45);add(lp(noise(.45),900)*np.sin(np.pi*w/.45)*0.8,vf(cf+3),0.3)                            # metade a deslizar
    for _ in range(14):                                                                              # migalhas a cair
        dd=rng.uniform(.006,.02);add(bp(noise(dd),1500,6000)*np.exp(-tt(dd)*200),vf(cf+5)+abs(rng.normal(0.2,0.12)),rng.uniform(.05,.14))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16))
print('audio',len(out)/SR)
