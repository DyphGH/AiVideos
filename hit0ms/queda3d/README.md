# Hit0Ms · motor "queda 3D" (pause at 0ms before it hits the floor)

Uma coisa 3D realista (comida viral…) cai de cima num chão e esmaga / parte. A pessoa tem de pausar no frame exato em que toca no chão (0ms). Nesse frame — e só nesse — a palavra secreta aparece impressa no chão à frente (autocolante amarelo + "★ 0 ms ★") e o cartão "Comment WORD to prove it". Depois parte/esmaga (pedaços + migalhas com gravidade, mancha no chão, tremor), rewind e o nível seguinte cai mais depressa. 4 níveis, 10 s certos (300 frames), loop perfeito. Mesmo motor que o `aprox` (engine.html/render.js/mktl.py), com `SC.series` e `SC.tension:true`.

## Fazer um vídeo novo (os dias seguintes: copiar o vNN anterior)
1. `cp -r v01-viral-foods vNN-nome` (traz as fontes) e muda `vNN-nome/config.js`: `tag` (CHALLENGE #), `series`, `h2`, `ask`, as 4 palavras em `attempts` e as 4 funções de comida (`foodCookie/foodDonut/foodDubai/foodBoba` → cada uma devolve `{G, FX, rotC, rot0, reset(), after(t,kf)}`).
   - `G` = grupo da comida; a queda e o toque são genéricos: `pose()` põe o vértice mais baixo (mundo) a `HD·(1−u²)` do chão → no 0ms toca exatamente y=0 (o log `CAL` mostra `gap0:0`).
   - `after(t,kf)`: esmaga/parte. Usa `toFloor(obj, lift)` para pousar cada pedaço no chão (nunca atravessa), `parts()/updParts()` para migalhas/pérolas (InstancedMesh com gravidade, ressalto e atrito), `decal(splatTex(...))` para a mancha.
   - Câmara baixa (`CAMP`/`LOOK`): chão no y≈960 do ecrã, palavra no chão entre y 1040–1215 (acima do "LEVEL" e do HUD).
2. `npm i` nesta pasta (uma vez) → `python3 mktl.py vNN-nome` (300 frames; imprime os 4 frames do toque).
3. Frame check: `node render.js vNN-nome test <frames>` (aproximação, os 4 toques, 1–2 frames depois, rewind, 285–299). Ver os JPG.
4. `node render.js vNN-nome video` (~1 s/frame) → `video_tmp.mp4`; `python3 audio.py vNN-nome queda crunch,splat,snap,burst` (um impacto por nível: crunch/splat/snap/burst) → `audio.wav`.
5. Mux (da pasta `hit0ms/queda3d`): `ffmpeg -i vNN-nome/video_tmp.mp4 -i vNN-nome/audio.wav -t 10 -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -movflags +faststart ../../videos/hit0ms/hit0ms-queda3d-NN-nome.mp4`
6. Capa: `node render.js vNN-nome clean <frame>` (1 frame antes do toque, para não mostrar a palavra) + `node cover.js <png> <saída.jpg> "<FAIXA>"` (texto "PAUSE AT 0ms" + faixa).

Ideias: comida viral (crumbl cookie, donut, chocolate do Dubai, bubble tea, ovo, gelatina, bolo, melancia, gelado, pizza), slime, balões de água, ovos de Páscoa.
