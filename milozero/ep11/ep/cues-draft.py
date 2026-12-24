# tempos provisórios (sem voz) — substituídos por cues.py quando chegam os MP3
import json
T=[('jade',2.4,["It's the *RIGHT one.","Look at his *EYES!"]),
('right',1.5,["Took you long","*enough."]),
('jade',1.4,["*Erase him!","*NOW!"]),
('right',2.2,["Erase *me…","and *HE goes too."]),
('left',2.0,["Do it, *Jade.","Do it *ANYWAY."]),
('jade',2.0,["*No… Milo,","you're *fading!"]),
('left',1.8,["Jade… I'm","*disappearing."]),
('jade',5.0,["Comment *MILO!","Every comment","brings a *piece","of him back.","*Follow…","or he's *GONE."])]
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
