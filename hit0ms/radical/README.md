# Hit0Ms · motor "RADICAL" (pause at 0ms no momento exato da ação real)

> ⚠️ Pedido do Daniel a 14/12/2026: NÃO gerar mais vídeos com o Higgsfield. Este motor fica só como registo do v01 (torta na cara). Os próximos RADICAL fazem-se em three.js (bonecos low-poly) ou, se não ficar bom, QUEDA 3D.

Clipes curtos gerados no Higgsfield (pessoas inventadas, family friendly) + o HUD da Hit0Ms (mesmo engine.html/mktl.py/audio.py do queda3d).
4 níveis = 4 clipes diferentes, cada vez mais rápidos; pausa no frame exato do momento (ex.: antes de a torta bater na cara).

## Fazer um vídeo novo
1. Gerar 4 clipes (Higgsfield `generate_video_batch`, modelo `grok_video_v15_lite`, 9:16, 4 s, 720p ≈ 4 créditos cada; máx. 2 em simultâneo).
   Ver o custo com `estimate_video_cost` e o saldo com `balance`. Rejeitar clipes com ecrã dividido ou sem momento de impacto claro.
2. Os URLs dos resultados (cloudfront) NÃO abrem a partir do contentor da Claude (proxy 403) → tudo o que mexe nos clipes corre na
   sandbox do Higgsfield (`sandbox_exec`): curl dos clipes, folhas de frames com o número (`drawtext=%{n}`) para achar o frame do toque.
3. `cp -r v01-torta vNN-nome`, mudar `config.js` (attempts: word, clip, a0, k = frame do toque a 24 fps, x/y do autocolante), `python3 mktl.py vNN-nome 2.0 1.5 1.0 0.7`,
   `python3 audio.py vNN-nome queda splat,splat,splat,splat` (localmente, precisa de scipy) → commit + push.
4. Na sandbox: `git clone --depth 1` do repo, extrair frames `ffmpeg -i cN.mp4 -vf scale=1080:1920 -q:v 3 vNN/clips/cN/%03d.jpg -start_number 0`,
   `NODE_PATH=$(npm root -g) node render.js vNN test …` (frame check) e `… video`, mux com o audio.wav (`-t 10`), `media_upload` + PUT → URL público para o Metricool.
