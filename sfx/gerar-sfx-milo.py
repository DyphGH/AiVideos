import numpy as np, scipy.io.wavfile as w
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(1)
def save(n,x): x=x/ (np.abs(x).max()+1e-9)*0.9; w.write(n,SR,(x*32767).astype(np.int16))
def bp(x,lo,hi): return sosfilt(butter(4,[lo,hi],'band',fs=SR,output='sos'),x)
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
# chuva (6 s, loopável): ruído filtrado + gotas
n=SR*6; r=bp(rng.standard_normal(n),800,7000)*0.35
for i in range(900):
    p=rng.integers(0,n-2000); L=int(SR*0.01); r[p:p+L]+=bp(rng.standard_normal(L),2000,9000)*env(L,0.0005,0.003)*rng.uniform(.3,1)
save('sfx-rain.wav',r)
# travagem de carro: chiado descendente + ruído
t=np.arange(int(SR*1.3))/SR; f=2600-900*t; sq=np.sin(2*np.pi*np.cumsum(f)/SR)*(0.5+0.3*np.sin(2*np.pi*31*t))
sq+=bp(rng.standard_normal(len(t)),1500,5000)*0.5; save('sfx-brake.wav',sq*np.minimum(1,t/0.05)*np.exp(-np.maximum(0,t-0.9)/0.15))
# pop (balão de comentário)
t=np.arange(int(SR*0.12))/SR; save('sfx-pop.wav',np.sin(2*np.pi*(500+2500*np.exp(-t/0.02))*t)*env(len(t),0.001,0.03))
# tick de número (curto, agudo)
t=np.arange(int(SR*0.04))/SR; save('sfx-tick.wav',np.sin(2*np.pi*3200*t)*env(len(t),0.0005,0.008))
# passos (4 passos)
n=int(SR*2); s=np.zeros(n)
for k in range(4):
    p=int(k*0.45*SR); L=int(SR*0.08); s[p:p+L]+=bp(rng.standard_normal(L),80,900)*env(L,0.002,0.02)
save('sfx-steps.wav',s)
# relógio tic-tac (4 s)
n=SR*4; c=np.zeros(n)
for k in range(8):
    p=int(k*0.5*SR); L=int(SR*0.03); c[p:p+L]+=bp(rng.standard_normal(L),1500 if k%2 else 2500,6000)*env(L,0.0005,0.005)
save('sfx-clock.wav',c)
# borracha a apagar (rasgo áspero 1 s)
t=np.arange(SR)/SR; e=bp(rng.standard_normal(SR),300,3000)*(0.6+0.4*np.sign(np.sin(2*np.pi*9*t)))*np.minimum(1,t/0.05)*np.exp(-np.maximum(0,t-0.7)/0.1); save('sfx-erase.wav',e)
# ding de seguidor novo
t=np.arange(int(SR*0.6))/SR; save('sfx-ding.wav',(np.sin(2*np.pi*1318*t)+0.5*np.sin(2*np.pi*1976*t))*env(len(t),0.002,0.18))
# alarme meia-noite (3 bipes)
t=np.arange(int(SR*1.2))/SR; b=np.sin(2*np.pi*880*t)*((t%0.4)<0.2); save('sfx-alarm.wav',b)
