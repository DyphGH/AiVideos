# Timeline do vídeo longo (100 LEVELS · 10 WORLDS): python3 mktl_longo.py <pasta> <spec.json>
# spec: {"pre":frames antes do 1.º nível (overlays), "levels":[{"level":n,"secs":s,"hold":h,"letter":"S"?,"imp":bool?}],
#        "found":letras já encontradas antes deste segmento, "phrase":"SQUISHKING", "overlays":[{from,to,html,dim}], "banners":[{level|from,to,html}]}
import json,sys
d,spec=sys.argv[1],json.load(open(sys.argv[2]));FPS=30;RW=10;f=spec.get('pre',0);att=[]
for L in spec['levels']:
    n=max(8,round(L['secs']*FPS));a=dict(level=L['level'],speed=1,start=f,contact=f+n,hold=L.get('hold',22),rw=RW)
    for k in ('letter','imp'):
        if k in L:a[k]=L[k]
    a['end']=a['contact']+a['hold']+RW;att.append(a);f=a['end']
mx=max(1/L['secs'] for L in spec['levels'])
for a,L in zip(att,spec['levels']):a['speed']=round((1/L['secs'])/mx,2)
ban=[]
for b in spec.get('banners',[]):
    if 'level' in b:
        a=next(x for x in att if x['level']==b['level']);fr=a['start'] if b.get('when','start')=='start' else a['contact']+1
        ban.append(dict(from_=fr,to=fr+b.get('dur',45),html=b['html']))
    else:ban.append(dict(from_=b['from'],to=b['to'],html=b['html']))
ban=[{'from':b['from_'],'to':b['to'],'html':b['html']} for b in ban]
TL=dict(fps=FPS,attempts=att,total=f,offset=0,loop=False,levels=100,longo=dict(found=spec.get('found',0),total=len(spec['phrase']),phrase=spec['phrase']),
        overlays=spec.get('overlays',[]),banners=ban)
json.dump(TL,open(d+'/timeline.json','w'),indent=1)
print(d,f,round(f/FPS,2),'contacts',[a['contact'] for a in att])
