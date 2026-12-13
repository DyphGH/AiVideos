# Som do mundo 7 "THE FALL": python3 audio.py <pasta> [tipos]
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sfxlib import Mix
d=sys.argv[1];KINDS=(sys.argv[2].split(',') if len(sys.argv)>2 else ['egg','balloon','melon','egg','balloon','melon','egg','balloon','melon','boss'])
m=Mix(d,7);m.clock()
for i,a in enumerate(m.TL['attempts']):
    s,cf=a['start'],a['contact'];m.whoosh(m.vf(s),(cf-s)/m.fps,0.7,150,3000)   # vento da queda
    k=KINDS[i%len(KINDS)];q=m.vf(cf+1)
    if k in('egg','boss'):m.crack(q,8,0.7);m.splat(q+0.03,1.0);m.thud(q,0.5 if k=='egg' else 0.9)
    elif k=='balloon':m.pop(q);m.splash(q+0.01,1.0)
    else:m.thud(q,1.0,60);m.splat(q,1.0);m.crunch(q,0.5)
    if k=='boss':m.chime(q+0.3)
    m.rewind(m.vf(cf+a['hold']))
m.save()
