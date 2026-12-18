# piano triste (Am–F–C–G) e batimento cardíaco, gerados em código
import numpy as np,wave
SR=44100
def save(n,x):
  x=np.clip(x/np.max(np.abs(x))*.8,-1,1);y=(np.repeat(x[:,None],2,1)*32767).astype(np.int16)
  w=wave.open(n,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(y.tobytes());w.close()
def note(f,d):
  t=np.arange(int(SR*d))/SR;e=np.exp(-t*2.2)*(1-np.exp(-t*300))
  return e*(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*3)+.15*np.sin(6*np.pi*f*t)*np.exp(-t*5))
hz=lambda m:440*2**((m-69)/12)
chords=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]]
out=np.zeros(int(SR*16.5))
step=0.42
for bi in range(10):
  c=chords[bi%4];t0=bi*4*step*.95
  for j,m in enumerate(c+[c[2]]):
    i=int((t0+j*step*.95*4/5)*SR);n=note(hz(m+12),2.5);out[i:i+len(n)]+=n[:len(out)-i]*(.6 if j else .9)
  b=note(hz(c[0]-12),3.0);i=int(t0*SR);out[i:i+len(b)]+=b[:len(out)-i]*.7
# reverb simples
for dly,g in [(.083,.35),(.131,.28),(.197,.2),(.29,.15)]:
  k=int(dly*SR);out[k:]+=out[:-k]*g
save('../../../remotion/public/sfx-piano9.wav',out)
t=np.arange(int(SR*.9))/SR;hb=np.zeros_like(t)
for t0,a in [(0,1),(.22,.7)]:
  tt=np.clip(t-t0,0,None);hb+=a*np.sin(2*np.pi*48*tt)*np.exp(-tt*18)*(t>=t0)
save('../../../remotion/public/sfx-heart.wav',hb)
print('ok')
