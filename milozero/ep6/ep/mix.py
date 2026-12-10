import subprocess,json
P='../../../remotion/public/'
V={'milo':P+'milo6.mp3','mend':P+'milo6-end.mp3','kaleb':P+'kaleb6.mp3','london':P+'london6.mp3','nate':P+'nate6.mp3','lottie':P+'lottie6.mp3'}
SEG=json.load(open('seg.json'))  # [voz, a, b, off, início no vídeo] — sem sobreposições (0,2 s entre falas)
SFX=[('boom2',0.1,.6),('riser',1.2,.35),('boom',2.25,.5),('whoosh',3.3,.4),('steps',3.6,.4),('boom',5.85,.55),('steps',7.2,.5),
     ('tick',9.6,.5),('whoosh',10.8,.4),('boom2',11.62,.8),('erase',11.7,.5),('ding',12.9,.45),('ding',13.25,.45),('ding',13.6,.45),('ding',13.95,.45),('pop',14.3,.5),
     ('riser',16.0,.35),('whoosh',18.1,.4),('boom2',21.0,.8),('erase',22.1,.5),('clock',26.2,.5),
     ('pop',28.5,.6),('pop',29.7,.6),('pop',31.25,.6),('pop',32.5,.6),('boom',35.0,.6)]
END=36.24
ins=[];fl=[];n=0
for v,a,b,off,at in SEG:
  ins+=['-i',V[v]];fl.append(f'[{n}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.04:.3f}:d=0.04,aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)}[a{n}]');n+=1
for x,at,vol in SFX:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo6-mix.mp3'],check=True)
print('ok')
