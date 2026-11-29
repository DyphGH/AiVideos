import json,random,sys
# Regra do Daniel (29/11/2026): os vídeos da Hit0Ms têm SEMPRE 10 s certos (TOTAL_S=10 -> 300 frames).
# O que sobrar vai para o hold (mais tempo de som satisfatório antes do rewind); se passar, encurta o slide.
TOTAL_S=10
def make(path,levels,seed,T_REAL=0.36,speeds=(0.4,0.6,0.8,1.0),HOLD=14,RW=8,FPS=30,total_s=TOTAL_S):
    random.seed(seed);n=len(levels);target=round(total_s*FPS)
    slides=[round(random.uniform(0.5,0.75)*FPS) for _ in range(n)];falls=[round(T_REAL/s*FPS) for s in speeds[:n]]
    holds=[HOLD]*n;base=sum(slides)+sum(falls)+n*(HOLD+RW);diff=target-base
    if diff>=0:
        for i in range(n):holds[i]+=diff//n+(1 if i<diff%n else 0)
    else:
        k=max(0.2,(sum(slides)+diff)/sum(slides));slides=[max(6,round(x*k)) for x in slides]
        holds[-1]+=target-(sum(slides)+sum(falls)+n*(HOLD+RW))
    att=[];f=0
    for i,(lv,s) in enumerate(zip(levels,speeds)):
        d=dict(level=i+1,speed=s,start=f,release=f+slides[i],impact=f+slides[i]+falls[i],hold=holds[i],rw=RW);d.update(lv);att.append(d);f+=slides[i]+falls[i]+holds[i]+RW
    assert f==target,(f,target)
    for a in att:a['end']=a['impact']+a['hold']+a['rw']
    off=att[-1]['impact']+4
    json.dump(dict(fps=FPS,attempts=att,total=f,offset=off),open(path,'w'),indent=1)
    print(path,f,f/FPS,[(a['impact']-off)%f for a in att])
