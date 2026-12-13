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
| Mundo | Níveis | Mecânica | Cenário | Letra | Motor |
|---|---|---|---|---|---|
| 1 THE FORK | 1–10 | Garfo → mochi | Cozinha, prato | S | aprox (feito: p01-w1) |
| 2 THE DROP | 11–20 | Comida a cair e partir | Chão de azulejos | Q | queda3d |
| 3 THE KNIFE | 21–30 | Faca a cortar (melancia, bolo, sabonete) | Tábua de madeira | U | aprox (v04 faca) |
| 4 THE PRESS | 31–40 | Prensa hidráulica (squish) | Oficina, metal | I | novo |
| 5 THE THROW | 41–50 | Torta na cara / balão de água | Festa, quintal | S | novo |
| 6 THE HAMMER | 51–60 | Martelo: chocolate, ovo, copo | Bancada | H | aprox (v06/v10) |
| 7 THE FALL | 61–70 | Ovo do 10.º andar (vista de cima) | Rua | K | queda3d |
| 8 THE WHEEL | 71–80 | Roda/carro por cima | Estrada | I | novo |
| 9 THE GLASS | 81–90 | Vidro e gelo em slow-mo | Fundo preto, luz forte | N | aprox |
| 10 THE BOSS | 91–100 | Tudo misturado e aleatório, IMPOSSIBLE | Muda a cada nível | G | todos |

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

## Como está feito (hit0ms/longo/)
- `engine.html`: cópia do motor aprox com `TL.longo` (níveis "LEVEL n / 100", carta "SECRET LETTER X FOUND!", contador de letras), `overlays` (cartões escurecidos: hook, mundos), `banners` (re-hooks), sem loop (`offset 0`), `imp` por nível (IMPOSSIBLE + tremor).
- `mktl_longo.py <pasta> <pasta>/spec.json`: gera o timeline a partir do spec (pre-roll para cartões, níveis com segundos/hold/letra, banners por nível).
- Cada segmento é uma pasta (config.js de cena + spec.json + fonts); `node render.js <pasta> video` → `video_tmp.mp4`; áudio com o audio.py da cena; no fim concatena-se tudo (`ffmpeg -f concat`).
- Render: ~1 s por frame → 10 min ≈ 18.000 frames ≈ 5 h; fazer mundo a mundo.
- Shorts derivados: cada mundo dá um short de 10 s ("full 100-level challenge on our channel").

## Estado
- [x] Hook (p00-hook) + mundo 1 "THE FORK" (p01-w1) — protótipo de 13/12 (~36 s)
- [ ] Mundos 2–10, mini-pausas, ecrã final, montagem completa
