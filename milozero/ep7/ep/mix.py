import subprocess
P='../../../remotion/public/'
SFX=[('boom2',0.05,.6),('pop',0.1,.6),('boom',1.28,.5),('pop',2.55,.6),('whoosh',4.6,.4),('pop',4.75,.5),('whoosh',8.0,.4),('clock',8.1,.5),('ding',9.5,.5),
     ('boom',11.84,.5),('whoosh',12.5,.4),('tick',12.8,.6),('tick',13.2,.6),('pop',13.9,.6),('boom2',15.14,.85),('erase',15.2,.4),('whoosh',16.0,.4),('pop',16.1,.5),('pop',17.6,.5),('boom',19.4,.5)]
END=20.7
ins=['-i',P+'milo7.mp3'];fl=['[0]aformat=sample_rates=44100:channel_layouts=stereo[a0]'];n=1
for x,at,vol in SFX:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo7-mix.mp3'],check=True)
print('ok')
