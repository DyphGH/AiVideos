#!/usr/bin/env python3
# Realinha um *-words.json já feito (align3) pela FALA REAL: dentro de cada linha-bloco de fala,
# reparte as sílabas pelo tempo em que há voz (energia), em vez de contar picos. Evita legendas adiantadas.
# uso: python3 align4.py voz.mp3 words.json [saida.json]
import sys,re,json,subprocess,numpy as np
voz,inp=sys.argv[1],sys.argv[2];out=sys.argv[3] if len(sys.argv)>3 else inp
SR=16000;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',voz,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
h=int(SR*.01);e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)]);db=20*np.log10(e+1e-6)
db=np.convolve(db,np.ones(3)/3,'same');top=np.percentile(db,95);voiced=db>top-26
syl=lambda w:0 if not re.search(r'[A-Za-z]',w) else max(1,len(re.findall(r'[aeiouyAEIOUY]+',w)))
L=json.load(open(inp))
# blocos = linhas seguidas sem pausa entre elas (a pausa é onde a linha seguinte começa depois de silêncio)
groups=[];cur=[L[0]]
for a,b in zip(L,L[1:]):
  tb=int(b['words'][0]['t']*100);gap=voiced[max(0,tb-12):tb-1]
  if not gap.any(): groups.append(cur);cur=[b]
  else: cur.append(b)
groups.append(cur)
for g in groups:
  t0=g[0]['words'][0]['t'];t1=g[-1]['end']
  i0,i1=int(t0*100),int(t1*100)
  v=voiced[i0:i1]
  # começa na primeira voz real
  nz=np.nonzero(v)[0]
  if len(nz)==0:continue
  st=i0+nz[0];en=i0+nz[-1]+1;v=voiced[st:en];cum=np.cumsum(v)/max(1,v.sum())
  ws=[w for l in g for w in l['words']];S=[syl(w['w']) for w in ws];tot=sum(S)
  # pausas internas (≥ 60 ms sem voz) — as vírgulas/pontos/travessões caem nelas
  gaps=[];k=0
  while k<len(v):
    if not v[k]:
      j=k
      while j<len(v) and not v[j]:j+=1
      if j-k>=6 and j<len(v):gaps.append((st+k,st+j))
      k=j
    else:k+=1
  def tfrac(f):return st+int(np.searchsorted(cum,f+1e-9))
  # cortes: depois de palavra com pontuação (ou seguida de "—"), casar com a pausa mais perto da estimativa
  cuts=[];acc=0;used=-1
  for i,(w,sy) in enumerate(zip(ws,S)):
    acc+=sy
    nxt=ws[i+1]['w'] if i+1<len(ws) else ''
    if i+1<len(ws) and (re.search(r'[,.;:!?…—]$',w['w']) or nxt=='—'):
      est=tfrac(acc/tot);best=None
      for gi,(g0,g1) in enumerate(gaps):
        if gi>used and (best is None or abs(g0-est)<abs(gaps[best][0]-est)):best=gi
      if best is not None and abs(gaps[best][0]-est)<45:
        used=best;cuts.append((i+1 if nxt!='—' else i+2,gaps[best][1]))
  segs=[];s0=0;ts=st
  for ci,tc in cuts+[(len(ws),en)]:
    segs.append((s0,ci,ts,tc));s0=ci;ts=tc
  for a0,a1,ta,tb in segs:
    vv=voiced[ta:tb];c2=np.cumsum(vv)/max(1,vv.sum());tt=sum(S[a0:a1]) or 1;acc=0
    for w,sy in zip(ws[a0:a1],S[a0:a1]):
      if sy==0:w['t']=round((ta+int(np.searchsorted(c2,min(1,acc/tt)-1e-9)))/100,3);continue
      w['t']=round((ta+int(np.searchsorted(c2,acc/tt+1e-9)))/100,3);acc+=sy
  for a,b in zip(g,g[1:]):a['end']=b['words'][0]['t']
json.dump(L,open(out,'w'),ensure_ascii=False)
for l in L:print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in l['words']),'| end',round(l['end'],2))
