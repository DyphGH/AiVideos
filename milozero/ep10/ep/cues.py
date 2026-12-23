# python3 cues.py jade.mp3 left.mp3 right.mp3
# corta cada MP3 nas falas (maiores pausas), tira silêncios, acelera 1.08 e escreve cues.json + l0..l8.wav
import sys,json,subprocess,numpy as np,importlib.util,re
SR=44100;VO={'jade':sys.argv[1],'left':sys.argv[2],'right':sys.argv[3]}
src=open('cues-draft.py').read();ns={};exec(src.split('at=.05')[0],ns);T=ns['T']
def load(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
H=441
def voiced(x):
  n=len(x)//H;e=20*np.log10(np.sqrt((x[:n*H].reshape(n,H)**2).mean(1))+1e-6);return e>np.percentile(e,95)-32
def runs(v,val):
  r=[];i=0
  while i<len(v):
    j=i
    while j<len(v) and v[j]==v[i]:j+=1
    if v[i]==val:r.append((i,j))
    i=j
  return r
parts={}
FORCE={'left':[2.85],'jade':[3.62,6.25,9.49,12.3]}
SYL=lambda w:max(1,len(re.findall(r'[aeiouy]+',re.sub(r'e$','',re.sub(r'[^a-z]','',w.lower())))))
for who,f in VO.items():
  k=sum(t[0]==who for t in T);x=load(f);v=voiced(x);on=np.where(v)[0];a,b=on[0],on[-1]+1
  from itertools import combinations
  gaps=[g for g in runs(v,False) if g[0]>a and g[1]<b and g[1]-g[0]>=8]
  exp=[sum(SYL(w) for c in t[2] for w in c.split()) for t in T if t[0]==who];tv=v[a:b].sum();exp=[e/sum(exp)*tv for e in exp]
  def cost(cs):
    ed=[a]+[z for g in cs for z in g]+[b];d=[v[ed[2*i]:ed[2*i+1]].sum() for i in range(k)]
    return sum((x-e)**2/e for x,e in zip(d,exp))/20-sum(min(60,g[1]-g[0]) for g in cs)/60
  best=sorted(combinations(gaps,k-1),key=cost);cut=list(best[0])
  if who in FORCE:cut=[min(gaps,key=lambda g:abs(g[0]/100-f)) for f in FORCE[who]] # cortes confirmados à mão
  ed=[a]+[z for g in cut for z in g]+[b]
  print(who,'cortes (s):',[(round(g[0]/100,2),round((g[1]-g[0])/100,2)) for g in cut],'todas:',[(g[0]/100,(g[1]-g[0])/100) for g in gaps])
  parts[who]=[x[max(0,ed[2*i]-3)*H:(ed[2*i+1]+5)*H] for i in range(k)]
ix={w:0 for w in VO};at=.05;out=[]
for n,(who,_,ch) in enumerate(T):
  x=parts[who][ix[who]];ix[who]+=1
  v=voiced(x);keep=np.ones(len(v),bool)
  for g in runs(v,False):
    if g[1]-g[0]>10:keep[g[0]+5:g[1]-5]=False
  x=np.concatenate([x[i*H:(i+1)*H] for i in range(len(v)) if keep[i]])
  vv=voiced(x);r=np.sqrt((x[:len(vv)*H].reshape(-1,H)[vv]**2).mean());x=x*(0.13/r)
  p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=1.08,alimiter=limit=0.85:level=0','-ar',str(SR),f'l{n}.wav'],input=x.astype(np.float32).tobytes(),check=True)
  y=load(f'l{n}.wav');d=len(y)/SR;v=voiced(y);cum=np.cumsum(v)/max(1,v.sum())
  tot=sum(len(re.sub(r"[^\w]","",w))+1.2 for c in ch for w in c.split());q=0;cs=[]
  for c in ch:
    ws=[]
    for w in c.split():
      ws.append({'w':w.lstrip('*'),'t':round(float(np.searchsorted(cum,q/tot+1e-4))/100,3),'e':int(w[0]=='*')});q+=len(re.sub(r"[^\w]","",w))+1.2
    cs.append({'words':ws,'end':round(min(d,float(np.searchsorted(cum,min(1,q/tot)))/100),3)})
  out.append({'who':who,'at':round(at,3),'dur':round(d,3),'chunks':cs});print(n,who,round(at,2),round(d,2),' '.join(c.replace('*','') for c in ch));at+=d+.04
json.dump({'dur':round(at+.3,2),'lines':out},open('cues.json','w'),ensure_ascii=False,indent=0);print('total',round(at+.3,2))
