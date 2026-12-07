import json,subprocess,sys,re
v=sys.argv[1];P='/home/claude/aivideos/remotion/public/'
W=[w for L in json.load(open(f'{v}-words.json')) for w in L['words']]
K=lambda r:next((w['t']+.3 for w in W if re.match(r,w['w'])),None)
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{v}.wav'],capture_output=True,text=True).stdout)+1.6
S=[('erase',K(r'^(ERASED|DELETED)'),.7),('boom2',K(r'^(ERASED|DELETED)'),.6),('whoosh',K(r'^Milo'),.4),('ding',K(r'^TWO$'),.6),('riser',K(r'^TWO$')-1.2,.3),
   ('boom',K(r'^thought'),.7),('alarm',K(r'^LOCKED'),.25),('pop',K(r'^Comment'),.5),('pop',K(r'^Repost'),.5),('pop',K(r'^WHY'),.5),('boom',K(r'^IN\.'),.6)]
ins=['-i',f'{v}.wav'];fl=['[0]adelay=300|300,aformat=sample_rates=44100:channel_layouts=stereo[a0]'];n=1
for x,t,vol in S:
  ins+=['-i',P+f'sfx-{x}.wav'];fl.append(f'[{n}]aformat=sample_rates=44100:channel_layouts=stereo,adelay={int(t*1000)}|{int(t*1000)},volume={vol*.5}[a{n}]');n+=1
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={dur},atrim=0:{dur},loudnorm=I=-14:TP=-1.5[o]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[o]','-b:a','192k',f'trial{v}-mix.mp3'],check=True);print(v,dur)
