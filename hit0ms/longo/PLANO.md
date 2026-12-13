# Hit0Ms · vídeo longo "100 LEVELS · 10 WORLDS" (pedido do Daniel a 13/12/2026)

Junção das ideias 1 (100 níveis) + 3 (palavra/frase secreta). Alvo: 8–10 min (YouTube com mid-rolls a partir de 8 min; Facebook).

## Promessa e CTA
- **Hook (0–5 s):** caos do nível 100 (0,35 s de aproximação, a tremer, IMPOSSIBLE) + "ONLY 1 IN 1,000 REACHES LEVEL 100 😳" → "10 SECRET LETTERS ARE HIDDEN IN THIS VIDEO · FIND THEM ALL 👀" → cartão do mundo 1 → LEVEL 1.
- **CTA único:** "Comment your LEVEL + the SECRET PHRASE 👇" (ex.: `LV 64 · SQUISH KING`).
  - O level é o comentário fácil (até quem desiste comenta) → volume.
  - A frase é a recompensa de quem vê até ao fim → retenção.
  - No fim NÃO se revela a frase.
- **Frase secreta (10 letras, 1 por mundo, no frame do 0ms do nível "boss" = nível 10 de cada mundo):** `SQUISHKING` → "SQUISH KING". Contador "LETTERS S ? ? ? …" sempre no ecrã.

## 10 mundos (cada um com mecânica e cenário diferentes)
| Mundo | Níveis | Cena | Letra | Pasta |
|---|---|---|---|---|
| 1 THE FORK | 1–10 | Garfo → mochi | S | p01-w1-169 |
| 2 THE DROP | 11–20 | Comida a cair (cookie, donut, Dubai, boba) | Q | p02-w2-169 |
| 3 THE KNIFE | 21–30 | Faca → melancia (21–25) / bolo espelhado (26–30) | U | p03a/p03b |
| 4 THE PRESS | 31–40 | Prensa hidráulica (tomate, gelatina, lata, ovo dourado) — cena nova | I | p04-w4-169 |
| 5 THE THROW | 41–50 | Tarte/balão de água/tinta contra a cara "PIE ME!" — cena nova | S | p05-w5-169 |
| 6 THE HAMMER | 51–60 | Martelo numa bancada de oficina: tablete de chocolate, ovo, copo de vidro; boss ovo de chocolate em folha dourada; twist FAKE-OUT nos níveis 56–57 — cena nova | H | n06-w6 |
| 7 THE FALL | 61–70 | Queda do 10.º andar para a rua (câmara de cima, a sombra fecha-se): ovo, balão de água, melancia; boss ovo de avestruz — cena nova | K | n07-w7 |
| 8 THE WHEEL | 71–80 | Roda de monster truck a passar por cima na estrada: melancia, ketchup, lata; boss abóbora dourada — cena nova | I | n08-w8 |
| 9 THE GLASS | 81–90 | Bola de aço sobre copo de vinho, cubo de gelo, garrafa; boss diamante; fundo preto, luz forte, SLOW-MO ×4 — cena nova | N | n09-w9 |
| 10 THE BOSS | 91–100 | Cada nível um mundo diferente (garfo, queda, faca, tinta, martelo, rua, prensa, roda, vidro) e o 100 = prensa + ovo dourado | G | b091–b100 |
(13/12, pedido do Daniel: os mundos 6–10 foram refeitos como combinado — `comum/kit.js` + `comum/sfxlib.py`, `build_boss.py`. Shorts das letras 6–10: t06–t10, sem o contador de letras.)

Velocidade: cada mundo começa um pouco mais rápido do que o anterior começou (mundo 1: 2,4 s → 1,1 s; mundo 10: 0,6 s → 0,3 s).

## Re-hooks (a cada 45–60 s, nunca mais de 2 s de transição)
- Cartão de mundo escurecido: "WORLD n / 10 · <NOME>" + "LEVELS x–y".
- Banners vermelhos (por cima do nível, nunca no frame do 0ms):
  - "REMEMBER YOUR LEVEL 👀" (mundo 1), "IF YOU'RE STILL HERE YOU'RE TOP 50% 🔥", "ONLY 5% GET HERE" (mundo 8)…
  - "NEXT LEVEL HIDES A SECRET LETTER 🔍" (nível 9 de cada mundo)
  - Teaser no fim de cada mundo: "WORLD 2: THE DROP 💥 NOBODY PASSES LEVEL 20…"
- Regras que mudam (1 por mundo a partir do 3): "PAUSE THE **SECOND** ONE", "FAKE-OUT: IT STOPS BEFORE TOUCHING", "REVERSE: IT'S COMING **UP**", "TWO AT ONCE".
- Mini-pausas de opinião a cada 2–3 mundos (3–4 s): "CRIME OR NOT?", "WOULD YOU EAT IT?".
- Fim: "WHAT LEVEL DID YOU REACH? WHAT'S THE SECRET PHRASE?" + ecrã com o formato `LV __ · ______ ____`.

## Formato e música (pedido do Daniel a 13/12)
- **Final em horizontal 16:9 (1920x1080)**: `engine169.html` (escolhido automaticamente pelo render.js quando o timeline.json tem `"w":1920,"h":1080`). Coluna esquerda = série, "PAUSE AT 0ms", nível, banners; centro = cena; coluna direita = HUD, pergunta, letras. No config: `LAND=W>H` muda a câmara e o @hit0ms. Pastas `*-169`.
- **Música cativante (2 faixas, geradas no Higgsfield / ElevenLabs Music v2.5, instrumentais, 3 min cada):**
  1. Arcade 128 BPM — mundos 1–5 (job 5a14b0bc-6c4d-4f45-a924-dcc9ba2fe199)
  2. Boss 140 BPM — mundos 6–10 (job b6531ac0-8f0f-4c75-8f8b-02945fe5494e)
  Ficam em `hit0ms/longo/musica/` (o Daniel manda os MP3; o servidor do Higgsfield não é acessível daqui). Em loop se o bloco for mais longo.
- **Montagem:** `python3 montar.py <saida.mp4> p00-hook-169 p01-w1-169 … --music musica/1.mp3@0 musica/2.mp3@<início do mundo 6>` → concatena, música ~14 dB abaixo dos efeitos com ducking nos toques, -14 LUFS.

## Reaproveitar para shorts (9:16, 10 s)
- Não se corta o 16:9 (o HUD está nas laterais): cada mundo é um config.js que também renderiza em vertical — mesma cena, outro timeline/motor.
- Por mundo saem 2–3 shorts:
  1. **Short normal** (motor aprox/queda3d, 4 níveis, 10 s, regras da ESTILO-FB): escolhem-se 4 dos 10 níveis do mundo.
  2. **Short "LETTER n / 10"**: o nível boss com a letra secreta + "1 OF 10 SECRET LETTERS · FULL 100-LEVEL VIDEO ON OUR CHANNEL 👉" (YouTube: ligar o short ao vídeo longo como "vídeo relacionado").
  3. **Short "LEVEL 100 · IMPOSSIBLE"** (o hook em vertical): "ONLY 1 IN 1,000 REACHES IT · CAN YOU?".
- Os 10 mundos dão 20–30 shorts: 1 por dia antes e depois da estreia do longo, a empurrar para ele.

## Como está feito (hit0ms/longo/)
- `engine.html`: cópia do motor aprox com `TL.longo` (níveis "LEVEL n / 100", carta "SECRET LETTER X FOUND!", contador de letras), `overlays` (cartões escurecidos: hook, mundos), `banners` (re-hooks), sem loop (`offset 0`), `imp` por nível (IMPOSSIBLE + tremor).
- `mktl_longo.py <pasta> <pasta>/spec.json`: gera o timeline a partir do spec (pre-roll para cartões, níveis com segundos/hold/letra, banners por nível).
- Cada segmento é uma pasta (config.js de cena + spec.json + fonts); `node render.js <pasta> video` → `video_tmp.mp4`; áudio com o audio.py da cena; no fim concatena-se tudo (`ffmpeg -f concat`).
- Render: ~1 s por frame → 10 min ≈ 18.000 frames ≈ 5 h; fazer mundo a mundo.
- Shorts derivados: cada mundo dá um short de 10 s ("full 100-level challenge on our channel").

## Estado
- [x] Hook (p00-hook) + mundo 1 "THE FORK" (p01-w1) — protótipo de 13/12 (~36 s)
- [x] Versão 16:9 com música (p00-hook-169, p01-w1-169) — 13/12
- [x] Mundo 2 "THE DROP" (p02-w2-169: config do queda3d com 10 níveis via FOOD/FI, letra Q no nível 20) + short vertical "SECRET LETTER 2 / 10" (s02-letra2, 10 s, níveis 17–20) — 13/12
- [x] Mundo 3 "THE KNIFE" em 2 partes: p03a (faca → melancia, v04, níveis 21–25) + p03b (faca → bolo espelhado, v15, níveis 26–30, letra U) + short s03-letra3 — 13/12
- [x] Efeitos sonoros da interface (`ui_sfx.py`, misturados pelo montar.py): whoosh+impacto nos cartões, pop nos banners, arpejo na letra encontrada, blip por nível, rumble antes do IMPOSSIBLE — 13/12
- [x] Mundo 4 "THE PRESS" (p04-w4-169, cena nova: prensa hidráulica; tomate/gelatina/lata, boss ovo dourado com a letra I; som próprio no audio.py) + short s04-letra4 — 13/12
- [x] Mundo 5 "THE THROW" (cena nova) + short s05 — 13/12
- [x] Mundos 6–10 (build_rest.py) + shorts s06–s10, ecrã final (fim/), montagem completa com música 1 (mundos 1–5) e música 2 (mundos 6–10) — 13/12
- Nota: o mundo 1 foi renderizado antes das faixas escuras laterais do engine169 — refazer o render na montagem final para ficar igual.

## Nota (13/12) — shorts das letras
O contador "LETTERS S Q U …" no fundo dos shorts mostrava as letras anteriores (no short 10 aparecia a frase inteira). Nos MP4 entregues foi tapado com uma faixa "LETTER n OF 10 · FIND THEM ALL" (ffmpeg drawbox/drawtext). Em shorts futuros: pôr `found:0` no timeline do short (ou esconder #letters) para não revelar a frase.
