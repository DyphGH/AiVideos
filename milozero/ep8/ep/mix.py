import subprocess,json
P='../../../remotion/public/'
V={'milo':P+'milo8.mp3','jade':P+'jade8.mp3','noah':P+'noah8.mp3','goal':P+'milo8-goal.mp3'}
SEG=json.load(open('seg.json'))
SFX=[('boom2',0.05,.6),('whoosh',0.3,.4),('ding',0.6,.35),('ding',0.9,.35),('ding',1.2,.35),('ding',1.5,.35),('ding',1.8,.35),('boom',2.55,.55),('riser',3.6,.35),('whoosh',5.4,.5),('boom2',6.15,.7),
     ('whoosh',6.4,.4),('erase',8.7,.4),('tick',11.4,.5),('tick',11.8,.5),('erase',12.3,.5),('clock',13.5,.5),('boom',14.8,.6),('whoosh',15.5,.4),('riser',18.2,.4),('boom2',19.5,.85),('erase',19.6,.4),('riser',21.0,.35),('boom2',23.1,.7),('clock',24.6,.5),('boom',26.4,.6),('whoosh',27.4,.4),('pop',27.6,.5),('boom',29.8,.6)]
END=30.83
ins=[];fl=[];n=0
for v,a,b,off,at in SEG:
  ins+=['-i',V[v]];fl.append(f'[{n}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.04:.3f}:d=0.04,aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)}[a{n}]');n+=1
for x,at,vol in SFX:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo8-mix.mp3'],check=True)
print('ok')
