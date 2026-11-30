# Efeitos sonoros do promo (sem voz). Tempos em frames, iguais à tabela S do promo.html.
# python3 audio.py [voz.mp3]  -> audio.wav (se der voz, mistura-a por cima e baixa os efeitos)
import numpy as np, wave, sys, subprocess
SR=48000; FPS=30; TOTAL=945
def load(n):
    w=wave.open(f'a/{n}.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()==2: x=x.reshape(-1,2).mean(1)
    if sr!=SR: x=np.interp(np.arange(int(len(x)*SR/sr))*sr/SR,np.arange(len(x)),x)
    return x
snd={n:load(n) for n in ['boom','boom2','riser','riser2','ticks','whoosh']}
out=np.zeros(int(TOTAL/FPS*SR)+SR)
def at(n,fr,vol=1.0,dur=None,rate=1.0):
    x=snd[n]
    if rate!=1.0: x=np.interp(np.arange(0,len(x),rate),np.arange(len(x)),x)
    if dur: x=x[:int(dur*SR)]; x=x*np.minimum(1,np.linspace(8,0,len(x)))
    i=int(fr/FPS*SR); out[i:i+len(x)]+=x[:len(out)-i]*vol
S=dict(count=77,wall=420,guide=515,cta=730); NO_AT=[131,161,193]; HERO_AT=[229,291,356]; CHECK_AT=[64,89,132,168]
at('whoosh',0,.8); at('riser2',2,.35); at('ticks',6,.5,dur=2.3)
at('boom',S['count'],1.0)
for a in NO_AT: at('whoosh',a-4,.6); at('boom2',a+6,.8)
for i in range(3):
    a=HERO_AT[i]; at('whoosh',a,.8); at('boom2',a+11,.9); at('ticks',a+10,.35,dur=.8,rate=1.6)
at('riser',S['wall']-44,.5); at('whoosh',S['wall'],.7); at('boom',S['wall']+14,.9)
at('whoosh',S['guide'],.8)
for c in CHECK_AT: at('boom2',S['guide']+c+4,.55,rate=1.35)
at('whoosh',S['cta'],.6); at('riser',S['cta']+31-40,.5); at('boom',S['cta']+31+9,1.0); at('boom2',S['cta']+44+4,.8); at('whoosh',S['cta']+102,.7); at('boom2',S['cta']+102+8,.8)
out=out[:int(TOTAL/FPS*SR)]
if len(sys.argv)>1:
    raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    v=np.frombuffer(raw,np.float32); out*=.45; out[:len(v)]+=v[:len(out)]
out=out/max(1e-6,np.abs(out).max())*.89
w=wave.open('audio.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok',len(out)/SR)
