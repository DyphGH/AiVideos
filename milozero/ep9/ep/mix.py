import subprocess
P='../../../remotion/public/'
V={'milo':P+'milo9.mp3','grey':P+'milo9-grey.mp3','jade':P+'jade9.mp3'}
# [voz, a, b, no vídeo]
SEG=[('milo',0,3.45,0.05),('grey',0,2.10,3.55),('milo',3.45,5.66,5.75),('jade',0,2.30,8.05),('milo',5.70,14.5,10.45)]
SFX=[('boom2',0.02,.5),('tick',0.6,.45),('tick',1.4,.45),('tick',2.2,.45),('tick',3.0,.45),('whoosh',3.5,.5),('boom',3.6,.55),('riser',4.3,.3),
     ('rain',5.75,.35),('whoosh',5.7,.4),('boom2',7.3,.55),('whoosh',7.95,.4),('tick',8.6,.35),('tick',9.4,.35),('boom',9.6,.4),('whoosh',10.4,.35),('steps',10.45,.4),
     ('riser',11.5,.35),('ding',11.7,.25),('ding',12.0,.25),('ding',12.3,.25),('ding',12.6,.25),('pop',12.95,.4),
     ('boom2',13.36,.9),('heart',13.9,.7),('heart',14.8,.7),('heart',15.7,.6),('clock',14.9,.5),
     ('pop',16.0,.35),('pop',16.62,.35),('pop',17.24,.35),('pop',17.86,.35),('pop',18.48,.35),('boom',18.9,.45),('whoosh',19.25,.45),('boom',19.3,.55)]
MUS=[('piano9',4.6,13.36,.32),('piano9',16.0,21.15,.22)]
END=21.15
ins=[];fl=[];n=0
for v,a,b,at in SEG:
  ins+=['-i',V[v]];fl.append(f'[{n}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.04:.3f}:d=0.04,aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)}[a{n}]');n+=1
for x,at,vol in SFX:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(at*1000)}|{int(at*1000)},volume={vol*0.55}[a{n}]');n+=1
for x,a,b,vol in MUS:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]atrim=0:{b-a},asetpts=PTS-STARTPTS,afade=t=in:d=0.6,afade=t=out:st={b-a-0.15:.2f}:d=0.15,aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(a*1000)}|{int(a*1000)},volume={vol}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo9-mix.mp3'],check=True)
print('ok')
