import subprocess
P='../../remotion/public/'
V={'milo':P+'milo5.mp3','london':P+'london5.mp3','kaleb':P+'kaleb5.mp3'}
SEG=[('milo',0,12.979,0),('london',0,1.551,13.1),('kaleb',0,1.414,14.8),('milo',13.195,21.835,16.35)]
SFX=[('erase',0.05,.7),('boom2',0.8,.6),('clock',2.2,.5),('alarm',5.15,.25),('steps',7.4,.6),('whoosh',8.85,.4),('boom',10.3,.5),
     ('whoosh',11.7,.4),('steps',12.2,.5),('boom',14.85,.5),('ding',17.6,.5),('ding',18.4,.5),('ding',19.4,.5),('ding',20.4,.5),
     ('riser',21.7,.35),('boom2',22.85,.8),('erase',23.2,.6),('boom',23.9,.6)]
END=25.6
ins=[];fl=[];n=0
for v,a,b,at in SEG:
  ins+=['-i',V[v]];fl.append(f'[{n}]atrim={a}:{b},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)}[a{n}]');n+=1
for x,at,vol in SFX:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo5-mix.mp3'],check=True)
print('ok')
