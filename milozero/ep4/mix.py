import subprocess
P='/home/claude/aivideos/remotion/public/'
V={'milo':'../../remotion/public/milo4.mp3','skye':'../../remotion/public/skye4.mp3','jade':'../../remotion/public/jade4.mp3'}
SEG=[('milo',0,9.649,0),('skye',0,5.471,9.85),('milo',9.867,18.801,15.47),('jade',0,3.734,24.55),('milo',19.034,28.62,28.43)]
SFX=[('whoosh',.15,.5),('ding',.35,.55),('boom2',3.55,.8),('steps',9.3,.6),('erase',13.25,.5),
     ('ding',15.67,.45),('ding',16.77,.45),('ding',17.72,.45),('riser',19.0,.35)]+[('pop',19.57+i*.12,.35) for i in range(12)]+[
     ('whoosh',21.5,.5),('ding',21.6,.6),('whoosh',24.4,.4),('clock',28.43,.5),('erase',29.33,.6),('boom',30.6,.6),('alarm',28.6,.25),
     ('whoosh',31.0,.4),('riser',36.6,.4),('boom',38.1,.6)]
ins=[];fl=[];n=0
for v,a,b,off in SEG:
  ins+=['-i',V[v]];fl.append(f'[{n}]atrim={a}:{b},asetpts=PTS-STARTPTS,adelay={int(off*1000)}|{int(off*1000)},volume=1.0[a{n}]');n+=1
for s,at,vol in SFX:
  ins+=['-i',P+f'sfx-{s}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur=40.2,atrim=0:40.2,loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','../../remotion/public/milo4-mix.mp3'],check=True)
print('ok')
