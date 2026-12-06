# junta as palavras (com tempo) às linhas das legendas -> words.json
import sys,json,re,subprocess,os
voz,leg,out=sys.argv[1:4];env=dict(os.environ)
r=subprocess.run(['python3','/home/claude/aivideos/factos-canvas/align3.py',voz,leg,'/tmp/_c.json','1650'],capture_output=True,text=True,env=env).stdout.strip().split('\n')[-1]
wt=[(w.rsplit('@',1)[0],float(w.rsplit('@',1)[1])) for w in r.split(' ')]
lines=[l for l in open(leg).read().split('\n') if l.strip()]
res=[];k=0;caps=json.load(open('/tmp/_c.json'))['lines']
for li,l in enumerate(lines):
  ws=[]
  for chunk in l.split('|'):
    for w in chunk.split():
      emph=w.startswith('*') or w.endswith('*') or (w.strip('*')!=w)
      ws.append({'w':w.replace('*',''),'t':wt[k][1],'e':emph});k+=1
  res.append({'words':ws,'end':caps[li]['end']})
# marca ênfase dentro de *...* com várias palavras
json.dump(res,open(out,'w'),ensure_ascii=False)
print(len(res),'linhas',k,'palavras')
