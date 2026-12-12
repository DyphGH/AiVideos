# Som do #17 (garfo → gelatina): python3 v17-garfo-gelatina-3d/audio.py v17-garfo-gelatina-3d → audio.wav
# Sem música: tique-taque de relógio, sopro do garfo a descer, "ding" no 0ms, squish molhado do garfo a afundar,
# "boing" gelatinoso da gelatina a tremer (5,2 Hz), splorch ao partir, pedacinhos de gelatina a cair no prato; rewind baixinho.
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL['offset']
N=int(T/fps*SR);out=np.zeros(N);rng=np.random.default_rng(64)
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
    w=tt(dur);add(lp(noise(dur),450)*np.minimum(1,w/0.2)*(0.15+0.85*(w/dur)**2),vf(s),0.18)          # colher a descer
    n=int(6+a['level']*4)
    for j in range(n):tj=dur*(1-(1-j/n)**1.6);add(bp(noise(.02),2500,6000)*np.exp(-tt(.02)*200),vf(s)+tj,0.16)
    w=tt(.25);add((np.sin(2*np.pi*1760*w)+.5*np.sin(2*np.pi*2640*w))*np.exp(-w*14),vf(cf),0.25)     # 0ms
    p=vf(cf+1)
    # squish molhado: ruído filtrado com filtro a descer + borbulhar
    w=tt(.35);sq=bp(noise(.35),250,2200)*(0.6+0.4*np.sin(2*np.pi*w*(30-40*w)));add(sq*np.minimum(1,w/0.01)*np.exp(-w*8),p,0.75)
    w=tt(.22);add(np.sin(2*np.pi*np.cumsum(260*np.exp(-w*10)+70)/SR)*np.exp(-w*14),p+0.01,0.45)      # blop grave
    # boing gelatinoso (o pudim a abanar): tom grave com vibrato que decai
    w=tt(1.0);f=125+26*np.sin(2*np.pi*5.2*w)*np.exp(-w*2.6);add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-w*2.8)*np.abs(np.sin(2*np.pi*5.2*w))**0.5,p+0.02,0.42)
    q=vf(cf+4)
    # splorch ao partir em duas metades
    w=tt(.4);sl=bp(noise(.4),180,1800)*(0.55+0.45*np.sin(2*np.pi*w*(18+22*w)));add(sl*np.minimum(1,w/0.008)*np.exp(-w*7),q,0.85)
    w=tt(.3);add(np.sin(2*np.pi*np.cumsum(150*np.exp(-w*7)+55)/SR)*np.exp(-w*10),q+0.02,0.5)
    for _ in range(26):                                                                              # pedacinhos de gelatina (plop)
        dd=rng.uniform(.015,.04);w=tt(dd);f0=rng.uniform(450,1100)
        add((bp(noise(dd),500,3000)*0.5+np.sin(2*np.pi*np.cumsum(f0*(1+2*w/dd))/SR))*np.exp(-w*90),q+abs(rng.normal(0.32,0.16)),rng.uniform(.04,.12))
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16))
print('audio',len(out)/SR)
