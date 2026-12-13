# Som do mundo 8 "THE WHEEL": python3 audio.py <pasta> [tipos]
import sys,os,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sfxlib import Mix
d=sys.argv[1];KINDS=(sys.argv[2].split(',') if len(sys.argv)>2 else ['melon','ketchup','can','melon','ketchup','can','melon','ketchup','can','boss'])
m=Mix(d,8);m.clock()
for i,a in enumerate(m.TL['attempts']):
    s,cf=a['start'],a['contact'];dur=(cf-s)/m.fps
    if dur>0.05:   # motor + pneu a rolar no alcatrão
        w=m.tt(dur+0.6);env=np.minimum(1,w/0.2)*np.exp(-np.maximum(0,w-dur)*4)
        m.add((np.sin(2*np.pi*np.cumsum(38+12*np.sin(2*np.pi*7*w))/48000)*0.5+m.lp(m.noise(dur+0.6),400)*0.6)*env,m.vf(s),0.5)
    k=KINDS[i%len(KINDS)];q=m.vf(cf+1)
    if k=='melon':m.thud(q,0.8,60);m.splat(q,1.0);m.crunch(q,0.5)
    elif k=='ketchup':m.crack(q,4,0.4);m.squirt(q+0.02,0.9);m.splat(q+0.05,0.7)
    elif k=='can':m.can(q,1.0)
    else:m.thud(q,1.0,55);m.splat(q,0.8);m.crunch(q,0.6);m.chime(q+0.3)
    m.rewind(m.vf(cf+a['hold']))
m.save()
