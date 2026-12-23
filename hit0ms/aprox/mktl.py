# Timeline do motor "aprox": python3 mktl.py <pasta> [segundos de aproximação por nível...]
# Cada tentativa: aproximação (fica mais rápida a cada nível) → 0ms (toque, congelado 1 frame) → rebenta (hold) → rewind.
import json,sys
# --fast: o último nível fica com o hold mínimo, para o nível 1 começar mais cedo depois do loop (opcional)
fast='--fast' in sys.argv;argv=[x for x in sys.argv if x!='--fast']
d=argv[1];secs=[float(x) for x in argv[2:]] or [2.2,1.6,1.15,0.8]
# Regra do Daniel (29/11/2026): vídeos da Hit0Ms SEMPRE com 10 s certos (300 frames).
# As aproximações são escaladas (mantendo a proporção entre níveis) para caber; o resto vai para o hold.
FPS=30;HOLD=26;RW=10;TARGET=10*FPS;att=[];f=0
appr=[round(s*FPS) for s in secs];room=TARGET-len(secs)*(HOLD+RW)
if sum(appr)>room:
    k=room/sum(appr);appr=[max(12,round(x*k)) for x in appr]
holds=[HOLD]*len(secs);extra=TARGET-sum(appr)-len(secs)*(HOLD+RW)
nh=len(secs)-1 if fast else len(secs)
for i in range(nh):holds[i]+=extra//nh+(1 if i<extra%nh else 0)
for i,s in enumerate(secs):
    n=appr[i];a=dict(level=i+1,speed=round(secs[0]/s,2),start=f,contact=f+n,hold=holds[i],rw=RW);a['end']=a['contact']+holds[i]+RW;att.append(a);f=a['end']
assert f==TARGET,(f,TARGET)
max_speed=max(a['speed'] for a in att)
for a in att:a['speed']=round(a['speed']/max_speed,2)
off=att[-1]['contact']+(10 if fast else 6)
json.dump(dict(fps=FPS,attempts=att,total=f,offset=off),open(d+'/timeline.json','w'),indent=1)
print(d,f,f/FPS,[(a['contact']-off)%f for a in att])
