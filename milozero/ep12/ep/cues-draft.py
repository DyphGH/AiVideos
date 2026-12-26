# tempos provisórios (sem voz) — substituídos por cues.py quando chegam os MP3
import json
T=[('left',2.6,["*Nine people just","brought me back","to *LIFE!"]),
('jade',2.0,["Every *comment gave","you a *PIECE back!"]),
('left',2.3,["My *arms!","My *legs!","I'm *BACK!"]),
('jade',3.2,["Wait…","nine comments.","*Ninety percent.","What's *MISSING?"]),
('left',1.7,["Sorry…","*who are you?"]),
('jade',1.8,["Milo…","it's *ME. Jade."]),
('left',1.6,["I don't know","any *Jade."]),
('jade',4.2,["Comment *JADE!","Make him *remember…","and you're in the","*NEXT episode!"])]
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
