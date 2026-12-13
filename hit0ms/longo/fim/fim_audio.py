# Som do ecrã final (6 s): whoosh + impacto + arpejo + confettis
import numpy as np,sys
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
SR=48000;N=6*SR;out=np.zeros(N);rng=np.random.default_rng(3);tt=lambda s:np.arange(int(s*SR))/SR
bp=lambda x,lo,hi:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def add(s,t,g):i=int(t*SR);s=s[:N-i];out[i:i+len(s)]+=s*g
w=tt(.6);add(bp(rng.standard_normal(len(w)),200,3000)*np.sin(np.pi*w/.6)**2,0,0.5)
w=tt(.8);add(np.sin(2*np.pi*np.cumsum(90*np.exp(-w*6)+38)/SR)*np.exp(-w*4),0.35,0.9)
for k,n in enumerate([60,64,67,72,76]):f=440*2**((n-69)/12);w=tt(1.2);add((np.sin(2*np.pi*f*w)+.3*np.sin(4*np.pi*f*w))*np.exp(-w*3),0.4+k*0.09,0.25)
for _ in range(60):d=rng.uniform(.01,.03);w=tt(d);add(bp(rng.standard_normal(len(w)),3000,9000)*np.exp(-w*120),0.45+abs(rng.normal(0.5,0.4)),rng.uniform(.02,.08))
out=out/np.max(np.abs(out))*0.8;wavfile.write(sys.argv[1],SR,(out*32767).astype(np.int16))
