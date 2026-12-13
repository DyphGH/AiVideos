# Som do mundo 6 "THE HAMMER": python3 audio.py <pasta> [tipos separados por vírgula]
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sfxlib import Mix
d=sys.argv[1];KINDS=(sys.argv[2].split(',') if len(sys.argv)>2 else ['choc','egg','glass','choc','egg','glass','choc','egg','glass','boss'])
m=Mix(d,6);m.clock()
for i,a in enumerate(m.TL['attempts']):
    s,cf=a['start'],a['contact'];m.whoosh(m.vf(s),(cf-s)/m.fps,0.5,200,2500)   # balanço do martelo
    k=KINDS[i%len(KINDS)];q=m.vf(cf+1);m.clank(q,0.55)
    if k=='choc':m.crunch(q,1.0)
    elif k=='egg':m.crack(q,6,0.6);m.splat(q+0.04,0.8)
    elif k=='glass':m.shatter(q,1.0)
    else:m.crunch(q,1.0);m.shatter(q,0.5);m.chime(q+0.3)
    m.rewind(m.vf(cf+a['hold']))
m.save()
