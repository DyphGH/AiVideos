import subprocess,json,os
P='../../../remotion/public/';Q=json.load(open('cues.json'));L=Q['lines'];END=Q['dur'];a=[l['at'] for l in L];D=[l['dur'] for l in L]
SFX=[('boom2',.0,.6),('whoosh',.05,.4),('steps',.05,.35),('boom',a[1],.4),('boom',a[2],.45),('tick',a[3]+.5,.3),('tick',a[3]+1.2,.3),('riser',a[4]-.3,.22),
 ('ding',a[4]+D[4]*.35,.2),('ding',a[4]+D[4]*.35+.25,.2),('boom2',a[4]+D[4]*.35+.7,.5),('pop',a[5]+.1,.3),('alarm',a[6]+.1,.12),('boom',a[6]+.6,.4),
 ('whoosh',a[7]-.62,.25),('heart',a[7]+.2,.55),('heart',a[7]+1.1,.55),('boom',a[8],.45),('pop',a[8]+.45,.35),('clock',a[8]+.9,.35),('erase',a[8]+1.5,.25),('boom2',a[8]+D[8]-.45,.5)]
SFX+=[('whoosh',x-.08,.28) for x in a[1:]]
MUS=[('riser',a[6],a[7],.10)]
ins=[];fl=[];n=0
def add(f,at,vol,extra=''):
  global n;m=max(0,int(at*1000));ins.extend(['-i',f]);fl.append(f'[{n}]{extra}aformat=sample_rates=44100:channel_layouts=stereo,volume={vol},adelay={m}|{m}[a{n}]');n+=1
for i,l in enumerate(L):
  if os.path.exists(f'l{i}.wav'):add(f'l{i}.wav',l['at'],1.0)
for x,t,v in SFX:add(P+f'sfx-{x}.wav',t,v*.5)
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo10-mix.mp3'],check=True);print('ok',END)
