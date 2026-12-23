# Som do #34 (faca → cream puff / burrata / bao preto / bomba de framboesa): python3 v34-faca-recheios-3d/audio.py v34-faca-recheios-3d → audio.wav
# Base: v25. Sem música: tique-taque, sopro da faca, "ding" no 0ms, corte, squelch do recheio e escorrer viscoso até ao rewind (baixinho).
import json,sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL['offset']
N=int(T/fps*SR);out=np.zeros(N);rng=np.random.default_rng(34)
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
    if lv==1:   # cream puff: crosta a estalar
        for j in range(26):
            dd=rng.uniform(.003,.012);add(hp(noise(dd),1800+rng.uniform(0,3500))*np.exp(-tt(dd)*380),p+j*0.006+rng.uniform(0,.004),rng.uniform(.25,.55))
    elif lv==2: # burrata: pele elástica a ceder
        w=tt(.16);add(np.sin(2*np.pi*np.cumsum(420-1500*w)/SR)*np.exp(-w*26),p+0.02,0.35)
    elif lv==3: # bao: massa macia, abafada
        w=tt(.26);add(lp(noise(.26),600)*np.exp(-w*13),p+0.02,0.8)
    else:       # bomba de framboesa: cobertura espelhada a rebentar
        w=tt(.12);add(np.sin(2*np.pi*np.cumsum(300*np.exp(-w*18)+70)/SR)*np.exp(-w*26),p,0.8)
        add(hp(noise(.03),2500)*np.exp(-tt(.03)*170),p,0.5)
    # recheio: squelch molhado + escorrer viscoso (glugs graves) durante o hold inteiro
    w=tt(.34);add(lp(noise(.34),1500)*(0.55+0.45*np.sin(2*np.pi*w*(30-28*w)))*np.minimum(1,w/.02)*np.exp(-w*8),p+0.05,0.85)
    L=max(.45,(a['hold']-8)/fps);w=tt(L);add(bp(noise(L),180,1100)*(0.6+0.4*np.sin(2*np.pi*w*9+2*np.sin(w*13)))*np.minimum(1,w/.08)*np.minimum(1,(L-w)/.15),p+0.18,0.34)
    for j in range(int(L*15)):
        ln=rng.uniform(.05,.11);w=tt(ln);f0=rng.uniform(170,520);add(np.sin(2*np.pi*np.cumsum(f0*(1+rng.uniform(.6,1.8)*w/ln))/SR)*np.sin(np.pi*w/ln)**1.5,p+0.12+rng.uniform(0,L),rng.uniform(.08,.26))
    for tq,gq in ((.24,.6),(.33,.35)):
        w=tt(.12);add((lp(noise(.12),900)+0.7*np.sin(2*np.pi*np.cumsum(210*np.exp(-w*12)+60)/SR))*np.exp(-w*32),p+tq,gq)   # recheio a cair na ardósia
    w=tt(.18);add(np.sin(2*np.pi*np.cumsum(240*np.exp(-w*26)+150)/SR)*np.exp(-w*30)+hp(noise(.18),2500)*np.exp(-w*120)*0.35,vf(cf+5),0.5)   # lâmina na ardósia
    rw=vf(cf+a['hold']);w=tt(.35);f=np.linspace(2400,300,len(w));add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*w/.35)*0.12,rw)   # rewind baixinho
    add(bp(noise(.35),500,4000)*np.sin(np.pi*tt(.35)/.35),rw,0.08)
out=out/np.max(np.abs(out))*0.89
wavfile.write(d+'/audio.wav',SR,(out*32767).astype(np.int16))
print('audio',len(out)/SR)
