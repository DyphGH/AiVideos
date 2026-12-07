import subprocess
P='../../remotion/public/'
V={'milo':P+'milo5.mp3','london':P+'london5.mp3','kaleb':P+'kaleb5.mp3'}
SEG=[('milo',0,14.70,0),('london',0,1.551,14.75),('kaleb',0,1.414,16.45),('milo',14.75,21.7,18.05)]
WA=[[0,0],[2.11,2.03],[5.69,4.38],[7.33,5.84],[8.77,7.40],[10.18,8.91],[11.53,10.31],[13.09,11.61],[14.75,13.1],[16.45,14.8],[18.05,16.35],[20.26,18.27],[21.42,20.6],[22.78,21.85],[23.5,23.05],[25.4,25.6]]
def INV(o):
  for (a0,b0),(a1,b1) in zip(WA,WA[1:]):
    if o<=b1:return a0+(o-b0)*(a1-a0)/(b1-b0)
  return o
SFX=[('erase',0.05,.7),('boom2',0.8,.6),('clock',2.2,.5),('alarm',5.15,.25),('steps',7.4,.6),('whoosh',8.85,.4),('boom',10.3,.5),
     ('whoosh',11.7,.4),('steps',12.2,.5),('boom',14.85,.5),('ding',17.6,.5),('ding',18.4,.5),('ding',19.4,.5),('ding',20.4,.5),
     ('riser',21.7,.35),('boom2',22.85,.8),('erase',23.2,.6),('boom',23.9,.6)]
END=25.4
SFX=[(x,round(INV(at),3),v) for x,at,v in SFX]
ins=[];fl=[];n=0
for v,a,b,at in SEG:
  ins+=['-i',V[v]];fl.append(f'[{n}]atrim={a}:{b},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)}[a{n}]');n+=1
for x,at,vol in SFX:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo5-mix.mp3'],check=True)
print('ok')
