# alinha cada palavra com a voz real (pocketsphinx) e corrige os tempos do cues.json
import json,re,subprocess
from pocketsphinx import Decoder
Q=json.load(open('cues.json'))
for i,l in enumerate(Q['lines']):
  W=[w for c in l['chunks'] for w in c['words']];cl=[re.sub(r"[^a-z']","",w['w'].lower()) for w in W]
  d=Decoder(samprate=16000,lm=None)
  try:d.add_word('milos','M AY L OW Z',True)
  except Exception:pass
  pcm=subprocess.run(['ffmpeg','-v','error','-i',f'l{i}.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
  d.set_align_text(' '.join(cl));d.start_utt();d.process_raw(pcm,full_utt=True);d.end_utt()
  sg=[s for s in d.seg() if s.word[0] not in '<([']  if d.hyp() else []
  if len(sg)!=len(W):print(i,'SEM ALINHAMENTO',len(sg),len(W));continue
  for w,s in zip(W,sg):w['t']=s.start_frame/100
  for c in l['chunks']:
    k=W.index(c['words'][-1]);c['end']=min(l['dur'],sg[k].end_frame/100)
  print(i,l['who'],round(l['at'],2),l['dur'],[(w['w'],w['t']) for w in W])
json.dump(Q,open('cues.json','w'),ensure_ascii=False,indent=0)
