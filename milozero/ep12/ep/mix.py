import subprocess,json,os
P='../../../remotion/public/';Q=json.load(open('cues.json'));L=Q['lines'];END=Q['dur'];a=[l['at'] for l in L];D=[l['dur'] for l in L]
SFX=[('boom2',.0,.55),('riser',.1,.2),('ding',.5,.2),('ding',1.0,.2),('boom',a[2]+.1,.4),('ding',a[2]+.9,.25),('tick',a[3]+.2,.35),('boom',a[3]+1.4,.4),
 ('boom2',a[4]+.45,.6),('heart',a[5]+.1,.6),('heart',a[5]+1.0,.6),('boom2',a[6]+.45,.6),('boom',a[7],.4),('boom2',a[7]+D[7]-.4,.5)]
SFX+=[('pop',a[1]+.02+i*.09,.3) for i in range(9)]
SFX+=[('pop',a[7]+.9+i*.27,.22) for i in range(12) if .9+i*.27<D[7]]
SFX+=[('whoosh',x-.08,.28) for x in a[1:]]

ins=[];fl=[];n=0
def add(f,at,vol,extra=''):
  global n;m=max(0,int(at*1000));ins.extend(['-i',f]);fl.append(f'[{n}]{extra}aformat=sample_rates=44100:channel_layouts=stereo,volume={vol},adelay={m}|{m}[a{n}]');n+=1
for i,l in enumerate(L):
  if os.path.exists(f'l{i}.wav'):add(f'l{i}.wav',l['at'],1.0)
for x,t,v in SFX:add(P+f'sfx-{x}.wav',t,v*.5)
add(P+'sfx-piano9.wav',a[4],.07,f'atrim=0:{END-a[4]:.2f},afade=t=in:d=0.4,')
fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','44100','-ac','2','-b:a','192k',P+'milo12-mix.mp3'],check=True);print('ok',END)
