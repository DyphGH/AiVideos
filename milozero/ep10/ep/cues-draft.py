# tempos provisórios (sem voz) — substituídos por cues.py quando chegam os MP3
import json
T=[('jade',3.0,["Two Milos just","walked out… and","one of them is *FAKE."]),
('left',1.9,["Jade, it's *ME!","He stole my *face!"]),
('right',1.7,["He's *LYING!","He stole *MINE!"]),
('jade',2.3,["What did you","give me… the *night","I got out?"]),
('left',2.0,["*Everything.","Every *follower I had."]),
('right',1.4,["I was… *gonna","say that!"]),
('jade',2.5,["But you have *ZERO.","And zeros can't","get *out!"]),
('jade',2.3,["One of them","just *slipped.","Did you *catch it?"]),
('jade',3.6,["*LEFT… or *RIGHT?","*Follow… tomorrow,","one of them gets","*ERASED."])]
at=.05;out=[]
for who,d,ch in T:
  n=sum(len(c) for c in ch);p=0;cs=[]
  for c in ch:
    ws=[]
    for w in c.split():ws.append({'w':w.lstrip('*'),'t':round(p/n*d,3),'e':int(w[0]=='*')});p+=len(w)+1
    cs.append({'words':ws,'end':round(min(d,p/n*d),3)})
  out.append({'who':who,'at':round(at,3),'dur':d,'chunks':cs});at+=d+.05
json.dump({'dur':round(at+.35,2),'lines':out},open('cues.json','w'),ensure_ascii=False,indent=0)
print(at)
