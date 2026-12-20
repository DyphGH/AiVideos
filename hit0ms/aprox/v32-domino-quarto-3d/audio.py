# Som do v32 (dominó até à campainha): python3 audio.py <pasta> → <pasta>/audio.wav  (estrutura do v30)
# Sem música: tique-taque, um "clack" a cada peça que bate na seguinte (dominó = clique de plástico seco, livro = thud de capa dura
# com folhear, caixa de cereais = cartão oco + flocos a chocalhar, telemóvel = toque de vidro/metal), "tic" no 0ms, depois o
# DING da campainha (longo, com batimento) e o ressalto da última peça. Rewind baixinho. Os tempos dos toques vêm da mesma
# física da cadeia do config.js (copiada aqui).
import json,sys,math,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
LV=[dict(kind='domino',rr=0.035,h=1.0,t=0.16,sp=0.58,d=0.78,n=7),dict(kind='book',rr=0.01,h=1.0,t=0.22,sp=0.6,d=0.8,n=6),
    dict(kind='cereal',rr=0,h=1.15,t=0.3,sp=0.72,d=0.9,n=5),dict(kind='phone',rr=0.03,h=0.95,t=0.07,sp=0.5,d=0.72,n=6)]
YB,DR=0.12,0.36;KH,KR=YB+DR+0.09,0.065;ALPHA,W0,W1,TH0=8,0.3,1.5,0.02
def bis(f,lo,hi):
    for _ in range(60):
        m=(lo+hi)/2
        if f(m)>0:lo=m
        else:hi=m
    return (lo+hi)/2
def free(i,q):return (TH0+W0*q if i==0 else W1*q)+0.5*ALPHA*q*q
def rootT(i,th):return bis(lambda q:th-free(i,q),0,5)
def lean(a,phi):
    cs,sn=math.cos(phi),math.sin(phi);qx,qy=a['sp']-a['t']*cs,a['t']*sn
    return bis(lambda th:-((a['h']*math.sin(th)-qx)*cs-(a['h']*math.cos(th)-qy)*sn),0,math.pi/2)
def rect(th,h,t,r):
    c,s=math.cos(th),math.sin(th);return [(a*c+y*s,y*c-a*s) for a,y in [(-t+r,r),(-r,r),(-r,h-r),(-t+r,h-r)]]
def dseg(px,py,A,B):
    (ax,ay),(bx,by)=A,B;dx,dy=bx-ax,by-ay;u=max(0,min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)));return math.hypot(ax+u*dx-px,ay+u*dy-py)
def dpoly(px,py,Q):return min(dseg(px,py,Q[i],Q[(i+1)%4]) for i in range(4))
def chain(a):
    thc=lean(a,0);thb=bis(lambda th:min(dpoly(a['d'],KH,rect(th,a['h'],a['t'],a['rr']))-KR-a['rr'],dpoly(a['d'],YB,rect(th,a['h'],a['t'],a['rr']))-DR-a['rr']),0,1.45)
    t0=[0.0]
    for i in range(1,a['n']):t0.append(t0[-1]+rootT(i-1,thc))
    return t0,t0[-1]+rootT(a['n']-1,thb)
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(32)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def add(sig,t,g=1.0):i=int(t*SR)%N;idx=(i+np.arange(len(sig)))%N;np.add.at(out,idx,sig*g)
vf=lambda f:((f-off)%T)/fps
for k in range(int(T/fps*2)):   # relógio
    w=tt(.04);f0=2600 if k%2==0 else 1900;add((bp(noise(.04),f0*0.7,f0*1.4)*0.6+np.sin(2*np.pi*f0*w)*0.4)*np.exp(-w*260),k*0.5,0.2)
def tone(fs,dur,dec):w=tt(dur);return sum(np.sin(2*np.pi*f0*w)*g0*np.exp(-w*d0) for f0,g0,d0 in [(f,g,dec*m) for f,g,m in fs])
def clack(kind,t,g=1.0,first=False):
    p=rng.uniform(0.94,1.06)
    if kind=='domino':   # plástico duro: clique seco e brilhante
        add(tone([(2900*p,.6,1),(4700*p,.35,1.3),(1700*p,.3,0.8)],.08,90),t,0.5*g);w=tt(.012);add(hp(noise(.012),2500)*np.exp(-w*400),t,0.5*g)
    elif kind=='book':   # capa dura: thud + papel
        w=tt(.18);add(np.sin(2*np.pi*np.cumsum(140*p+160*np.exp(-w*40))/SR)*np.exp(-w*28),t,0.7*g);add(bp(noise(.12),1500,6000)*np.exp(-tt(.12)*35),t+0.005,0.25*g)
    elif kind=='cereal': # cartão oco + flocos a chocalhar lá dentro
        w=tt(.25);add(bp(noise(.25),120,700)*np.exp(-w*18)+np.sin(2*np.pi*190*p*w)*np.exp(-w*22)*0.6,t,0.8*g)
        for _ in range(14):dd=rng.uniform(.003,.008);add(bp(noise(dd),2500,8000)*np.exp(-tt(dd)*300),t+rng.uniform(0.01,0.22),rng.uniform(.1,.3)*g)
    else:                # telemóvel: vidro/metal
        add(tone([(3600*p,.5,1),(5400*p,.35,1.2),(8100*p,.2,1.5)],.12,45),t,0.45*g);w=tt(.01);add(hp(noise(.01),4000)*np.exp(-w*500),t,0.35*g)
def ding(t):   # campainha de balcão: fundamental ~2.6 kHz com parciais inarmónicas e batimento
    w=tt(1.6);s=sum(np.sin(2*np.pi*f0*w+ph)*g0*np.exp(-w*d0) for f0,g0,d0,ph in ((2620,.6,2.2,0),(2633,.45,2.2,1),(6160,.3,4,0),(9850,.12,7,0),(1310,.08,3,0)))
    add(s,t,0.6);w=tt(.01);add(hp(noise(.01),3000)*np.exp(-w*500),t,0.4)
for i,a in enumerate(TL['attempts']):
    L=LV[i];t0,Tc=chain(L);s,cf=a['start'],a['contact'];dur=(cf-s)/fps;k=dur/Tc
    for j in range(1,L['n']):clack(L['kind'],vf(s)+t0[j]*k,0.55+0.45*j/L['n'])
    w=tt(.05);add(np.sin(2*np.pi*3520*w)*np.exp(-w*90),vf(cf),0.12)   # tic 0ms
    ding(vf(cf+1));clack(L['kind'],vf(cf+1)+0.02,0.7)
    for kk,b in ((0.26,0.45),(0.52,0.2)):clack(L['kind'],vf(cf+1)+kk,b)   # ressalto da última peça
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.1,rw)
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.06)
    print(L['kind'],[round(x*k,3) for x in t0],round(Tc,3))
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16));print('audio',len(out)/SR)
