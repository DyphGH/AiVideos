# corta o suspiro inicial da fala 0 (corre depois de align.py)
import json,subprocess,os
C=.86;Q=json.load(open('cues.json'));L=Q['lines']
subprocess.run(['ffmpeg','-v','error','-y','-i','l0.wav','-af',f'atrim={C},asetpts=PTS-STARTPTS,afade=t=in:d=0.03','t.wav'],check=True);os.replace('t.wav','l0.wav')
L[0]['dur']=round(L[0]['dur']-C,3)
for c in L[0]['chunks']:
  c['end']=round(c['end']-C,3)
  for w in c['words']:w['t']=round(max(0,w['t']-C),3)
for l in L[1:]:l['at']=round(l['at']-C,3)
Q['dur']=round(Q['dur']-C,2);json.dump(Q,open('cues.json','w'),ensure_ascii=False,indent=0);print(Q['dur'])
