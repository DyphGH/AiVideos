# Som do mundo 9 "THE GLASS": python3 audio.py <pasta> [tipos] — estilhaçar em câmara lenta (mais grave e mais longo)
import sys,os,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sfxlib import Mix
d=sys.argv[1];KINDS=(sys.argv[2].split(',') if len(sys.argv)>2 else ['wine','ice','bottle','wine','ice','bottle','wine','ice','bottle','boss'])
m=Mix(d,9);m.clock(0.18)
for i,a in enumerate(m.TL['attempts']):
    s,cf=a['start'],a['contact'];m.whoosh(m.vf(s),(cf-s)/m.fps,0.35,400,5000)
    k=KINDS[i%len(KINDS)];q=m.vf(cf+1)
    w=m.tt(1.4);m.add(np.sin(2*np.pi*np.cumsum(55*np.exp(-w*1.5)+28)/48000)*np.exp(-w*2.2),q,0.8)   # boom grave (slow-mo)
    m.shatter(q,1.0 if k!='ice' else 0.6,slow=2.6)
    if k=='ice':m.crunch(q,0.7)
    if k=='boss':m.chime(q+0.4,0.2);m.chime(q+0.9,0.12)
    m.rewind(m.vf(cf+a['hold']))
m.save()
