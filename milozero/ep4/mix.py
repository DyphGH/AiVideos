# mistura do ep. 4: vozes + efeitos sonoros -> remotion/public/milo4-mix.mp3
import subprocess
P='../../remotion/public/';D=2.752
V={'milo':P+'milo4.mp3','skye':P+'skye4.mp3','jade':P+'jade4.mp3','names':P+'milo4-names.mp3'}
SEG=[('milo',0,9.649,0),('skye',0,5.471,9.85),('names',0,7.761,15.47),('milo',15.825,18.801,5.603+D+15.825),('jade',0,3.734,24.55+D),('milo',19.034,28.62,9.396+D+19.034)]
s=lambda x:x+D
SFX=[('whoosh',.15,.5),('ding',.35,.55),('boom2',3.55,.8),('steps',9.3,.6),('erase',13.25,.5),
     ('ding',15.55,.5),('ding',17.1,.5),('ding',18.9,.5),('riser',21.2,.35)]+[('pop',22.1+i*.03,.25) for i in range(36)]+[('ding',23.25,.4),
     ('whoosh',s(21.5),.5),('ding',s(21.6),.6),('whoosh',s(24.4),.4),('clock',s(28.43),.5),('erase',s(29.33),.6),('boom',s(30.6),.6),('alarm',s(28.6),.25),
     ('whoosh',s(31.0),.4),('riser',s(36.6),.4),('boom',s(38.1),.6)]
END=40.2+D
ins=[];fl=[];n=0
for v,a,b,at in SEG:
  ins+=['-i',V[v]];fl.append(f'[{n}]atrim={a}:{b},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)}[a{n}]');n+=1
for x,at,vol in SFX:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo4-mix.mp3'],check=True)
print('ok',END)
