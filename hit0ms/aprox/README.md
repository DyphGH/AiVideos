# Hit0Ms · motor "aprox" (pause at 0ms before it pops/breaks)

Uma coisa aproxima-se devagar de outra hiper-realista (agulha → balão, dardo → balão, martelo → copo de vidro, faca → melancia, pé → bolha de sabão…). A pessoa tem de pausar no frame exato do toque (0ms). Nesse frame — e só nesse — aparece a palavra secreta (impressa no objeto) e o cartão "Comment WORD to prove it". Depois rebenta/parte, rewind e o nível seguinte é mais rápido. 4 níveis, loop perfeito.

## Duas maneiras
- **3D realista (preferida, `v02-agulha-balao-3d`)**: three.js dentro do config.js (`npm i` nesta pasta instala o three; o render.js serve-o em /three/). A agulha encosta e ENTRA na borracha: cratera à volta da ponta + rugas de tensão que crescem, a palavra secreta aparece impressa no balão no frame antes de rebentar (0ms), depois rasga (2-3 frames) e rebenta em pedaços de borracha. Render ~1 s por frame (WebGL por software).
- 2D em canvas (`v01-agulha-balao`): mais rápido, menos realista.

## Fazer um vídeo novo
1. `mkdir vNN-nome && cp -r v01-agulha-balao/fonts vNN-nome/` e escreve `vNN-nome/config.js` (usa o `v01-agulha-balao/config.js` como modelo):
   - `export default (K)=>{… return {tag, h2, ask, askStyle?, attempts:[{word,…} ×4], draw(st)}}`
   - `K` = `{c, W, H, lin, rad, ell, ease, inout, rnd, setSeed}`.
   - `draw(st)` desenha a cena inteira para um frame. `st.phase`:
     - `approach` (`st.u` de 0 a 1: a coisa vem a chegar),
     - `contact` (frame do 0ms: mostra a palavra secreta no objeto e uma covinha/marca do toque),
     - `after` (`st.t` segundos depois: rebenta/parte, com tremor),
     - `rewind` (`st.u` de 1 a 0: volta atrás, objeto inteiro),
     - `next` (`st.w` de 0 a 1: aparece o objeto do nível seguinte).
   - `st.i` = índice da tentativa (0-3), `st.f`/`st.fps` para animações.
   - Realismo: gradientes radiais com luz de cima à esquerda, reflexo especular nítido (janela), luz de recorte, sombra desfocada no chão, grão no fundo. Fundo fixo desenhado uma vez num canvas.
2. `python3 mktl.py vNN-nome [s1 s2 s3 s4]` — segundos de aproximação por nível (padrão 2.2 1.6 1.15 0.8).
3. Frame check: `node render.js vNN-nome test <frames>` — os frames do toque são impressos pelo mktl.py. Vê os JPG e corrige o que estiver partido (o toque tem de ser mesmo no contorno: usa `isPointInPath` como no v01).
4. `node render.js vNN-nome video` → `video_tmp.mp4`; `python3 audio.py vNN-nome` → `audio.wav`.
5. Mux: `ffmpeg -i vNN-nome/video_tmp.mp4 -i vNN-nome/audio.wav -t <total/30> -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -movflags +faststart videos/hit0ms/hit0ms-aprox-NN-nome.mp4`
6. Capa: frame do 0ms limpo (`node render.js vNN-nome clean <frame>`) + `scratchpad/hcover.js` ou texto grande "PAUSE AT 0ms".

Ideias de cenas: agulha → balão (v01), dardo → balão de água, martelo → copo de vidro, faca → melancia, prego → pneu, pé → bolha de sabão, tesoura → fio esticado, bola → castelo de cartas, gota → fósforo, lápis → bolha de pastilha elástica.

## Kit comum (23/12/2026) — a maneira mais rápida de fazer uma cena nova
1. `mkdir vNN-nome && cp -r v36-colher-natal-3d/fonts vNN-nome/` e escreve um `config.js` pequeno com `makeKit` (exemplos: v36 colher, v37 queda, v38 prensa, v39 insuflar, v40 faca, v41 martelo, v43 dardo, v49 bola). Cenário em `bg`/`table`/`board`/`props`; objetos com `obj({geo,mat,parts,frac,lava,...})`.
2. `python3 mktl.py vNN-nome 1.3 1.05 0.8 0.6 --fast`; `som.json` com `{"mech":"spoon","levels":["crunch+wet",...]}` (sons em comum/audio.py).
3. `node render.js vNN-nome test 40 65 75 148 222 290` e ver os JPG (0ms = 65, 148, 222, 290).
4. `comum/build.sh vNN-nome hit0ms-aprox-NN-nome "FAIXA CAPA" "TÍTULO STORY" "pergunta" [frame da capa]`.

## Cenas de janeiro de 2027 (v52 a v111): a maneira ainda mais curta
- `comum/food.js` tem as formas, padrões e coberturas das comidas; `comum/cena.js` monta a cena (`cena({tool,bg,table,board,foods,ask,badge,band})`); as 60 cenas estão em `comum/jan27.js`, `jan27b.js` e `jan27c.js` (uma linha por comida: nome, palavra, forma, padrão, recheio).
- Ferramentas: `knife hot cleaver katana spoon gold wood fork hammer press`.
- `comum/mes.sh NN "FAIXA DA CAPA"` faz o vídeo e a capa (precisa da pasta `vNN-slug-3d`). Cerca de 5 minutos por vídeo, 2 em paralelo.
- As 4 palavras dos níveis formam uma frase; os espaços aparecem no cartão do 0ms.
- Imagens do Facebook com as mesmas comidas: `fb/hit0ms/engine/fb11.html` + `jan27.json` + `shot12.js` (sprites com `spr-make.js`).
