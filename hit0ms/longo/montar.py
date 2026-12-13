# Montagem do vídeo longo: python3 montar.py <saida.mp4> <seg1> <seg2> ... [--music m1.mp3@0 m2.mp3@<segundo>]
# Cada <seg> é uma pasta já renderizada (video_tmp.mp4) — o áudio de efeitos é gerado com o audio.py da pasta.
# Música: cada faixa começa no segundo indicado (a 2.ª entra com crossfade de 2 s), em loop se for curta,
# fica ~14 dB abaixo dos efeitos e baixa mais (ducking/sidechain) nos toques/rebentamentos. Loudness final -14 LUFS.
import sys,subprocess,os,json
args=sys.argv[1:];out=args[0];rest=args[1:]
segs=rest[:rest.index('--music')] if '--music' in rest else rest
mus=[m.split('@') for m in rest[rest.index('--music')+1:]] if '--music' in rest else []
run=lambda c:subprocess.run(c,check=True)
tmp='_montar';os.makedirs(tmp,exist_ok=True)
parts=[]
for i,d in enumerate(segs):
    if d.endswith('.mkv'):parts.append(os.path.abspath(d));continue   # segmento já pronto (ex.: ecrã final fim/video_fim.mkv)
    run(['python3',f'{d}/audio.py',d]);run(['python3',os.path.join(os.path.dirname(os.path.abspath(__file__)),'ui_sfx.py'),d])
    p=f'{tmp}/p{i}.mp4';run(['ffmpeg','-v','error','-y','-i',f'{d}/video_tmp.mp4','-i',f'{d}/audio.wav','-i',f'{d}/ui.wav',
        '-filter_complex','[1:a]aresample=48000[s];[2:a]aresample=48000,volume=0.8[u];[s][u]amix=inputs=2:normalize=0:duration=first[a]',
        '-map','0:v','-map','[a]','-shortest','-c:v','copy','-c:a','pcm_s16le',p.replace('.mp4','.mkv')])
    parts.append(p.replace('.mp4','.mkv'))
open(f'{tmp}/list.txt','w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in parts))
run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{tmp}/list.txt','-c','copy',f'{tmp}/all.mkv'])
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{tmp}/all.mkv']).decode())
if not mus:
    run(['ffmpeg','-v','error','-y','-i',f'{tmp}/all.mkv','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-af','loudnorm=I=-14:TP=-1.5','-movflags','+faststart',out])
else:
    ins=['-i',f'{tmp}/all.mkv'];fl=[]
    for k,(m,t0) in enumerate(mus):
        t0=float(t0);t1=float(mus[k+1][1]) if k+1<len(mus) else dur
        ins+=['-stream_loop','-1','-i',m]
        fl.append(f"[{k+1}:a]aresample=48000,atrim=0:{t1-t0+2},afade=t=in:d={0.3 if k==0 else 2},afade=t=out:st={max(0,t1-t0-(3 if k+1==len(mus) else 0))}:d={3 if k+1==len(mus) else 2},adelay={int(t0*1000)}|{int(t0*1000)},volume=0.2[m{k}]")
    fl.append(''.join(f'[m{k}]' for k in range(len(mus)))+f"amix=inputs={len(mus)}:normalize=0[mus]")
    fl.append("[0:a]asplit=2[sfx][sc]")
    fl.append("[mus][sc]sidechaincompress=threshold=0.05:ratio=6:attack=5:release=250[duck]")
    fl.append("[sfx][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]")
    run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','0:v','-map','[a]','-t',str(dur),'-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',out])
print(out,round(dur,2),'s')
