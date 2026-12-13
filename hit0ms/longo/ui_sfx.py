# Efeitos sonoros da interface do vídeo longo: python3 ui_sfx.py <pasta> → <pasta>/ui.wav (mesma duração do timeline)
# - cartão escurecido (hook / mundo): whoosh grave + "impact" + riser curto
# - banner de re-hook: "pop" + swoosh rápido
# - letra secreta encontrada (frame do 0ms do boss): arpejo brilhante de 4 notas + shimmer
# - início de cada nível: blip curto que sobe de tom com o nível (sensação de progresso)
# - nível IMPOSSIBLE: rumble grave antes do toque
import json,sys,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
d=sys.argv[1];TL=json.load(open(d+'/timeline.json'));SR=48000;fps=TL['fps'];T=TL['total'];off=TL.get('offset',0)
N=int(round(T/fps*SR));out=np.zeros(N);rng=np.random.default_rng(11)
tt=lambda s:np.arange(int(s*SR))/SR
noise=lambda s:rng.standard_normal(int(s*SR))
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def add(sig,t,g=1.0):
    i=int(t*SR)
    if i>=N:return
    sig=sig[:N-max(0,i)];
    if i<0:sig=sig[-i:];i=0
    out[i:i+len(sig)]+=sig*g
vf=lambda f:((f-off)%T)/fps
def whoosh(t,dur=.5,g=.5):
    w=tt(dur);env=np.sin(np.pi*np.minimum(1,w/dur))**2;f=np.linspace(300,2500,len(w));x=noise(dur)
    add(bp(x,200,3000)*env*0.6+np.sin(2*np.pi*np.cumsum(f)/SR)*env*0.1,t,g)
def impact(t,g=.8):
    w=tt(.6);add(np.sin(2*np.pi*np.cumsum(90*np.exp(-w*6)+38)/SR)*np.exp(-w*5),t,g);add(lp(noise(.25),900)*np.exp(-tt(.25)*14),t,g*0.5)
def riser(t,dur=.8,g=.25):
    w=tt(dur);f=np.linspace(200,1600,len(w));add((np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+bp(noise(dur),1500,6000)*0.4)*(w/dur)**2,t,g)
def pop(t,g=.45):
    w=tt(.12);add(np.sin(2*np.pi*np.cumsum(900*np.exp(-w*30)+300)/SR)*np.exp(-w*28),t,g);whoosh(t,.22,.25)
def chime(t,g=.5):
    for k,n in enumerate([72,76,79,84]):
        f=440*2**((n-69)/12);w=tt(.7);add((np.sin(2*np.pi*f*w)+0.35*np.sin(2*np.pi*2*f*w))*np.exp(-w*5)*np.minimum(1,w/0.004),t+k*0.07,g*0.5)
    add(bp(noise(1.0),5000,12000)*np.exp(-tt(1.0)*3),t,g*0.25)
def blip(t,lvl,g=.18):
    f=500+(lvl%10)*55;w=tt(.07);add(np.sin(2*np.pi*f*w)*np.exp(-w*50),t,g)
def rumble(t,dur,g=.35):
    if dur<=0.05:return
    w=tt(dur);add(lp(noise(dur),120)*(w/dur)*2.5+np.sin(2*np.pi*45*w)*(w/dur)*0.6,t,g)
for o in TL.get('overlays',[]):
    if o.get('dim'):whoosh(vf(o['from']));impact(vf(o['from'])+0.12);
for b in TL.get('banners',[]):pop(vf(b['from']))
for a in TL['attempts']:
    if a['start']>0 or not TL.get('overlays'):blip(vf(a['start']),a['level'])
    if a.get('letter'):chime(vf(a['contact']))
    if a.get('imp'):rumble(vf(a['start']),(a['contact']-a['start'])/fps)
m=np.max(np.abs(out));out=out/m*0.7 if m>0 else out
wavfile.write(d+'/ui.wav',SR,(out*32767).astype(np.int16));print('ui',round(len(out)/SR,2))
