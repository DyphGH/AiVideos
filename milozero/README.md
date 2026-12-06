# @milozero_ — "Zero: 30 Days to Exist"

Série animada em inglês no formato do @caiozerinho, **sem votações**.

- **User:** @milozero_ · **Nome:** Milo "Zero" | 30 Days
- **Bio:**
  In my town, 0 followers = you don't exist 0️⃣
  Every follow keeps me alive 👇
  30 days · new episode daily

## Personagens
- **Milo Reyes ("Zero")** — hoodie amarelo-mostarda, fones atrás do pescoço, telemóvel rachado; "👤 0" por cima da cabeça.
- **Skye Monroe** — 2,7M seguidores, antagonista ("Zeros don't exist").
- **Dex** — melhor amigo, 312 seguidores (ainda não apareceu).

## Mundo
Brightwell: portas, autocarro e cantina leem os seguidores. Com 0, nada abre.
Homecoming em 30 dias — só entra quem tiver 100K.

## Regras da série
- HUD: `DAY x/30 · HOMECOMING IN N DAYS · 👤 seguidores` — o número é o de seguidores REAIS da @milozero_.
- Cada episódio mostra nomes de seguidores reais novos ("X followed me") e o Milo lê 1–2 comentários reais.
- Fecho fixo: "MILO'S FOLLOWERS = THIS ACCOUNT'S FOLLOWERS" + seta para o Follow + "Comment, and I'll read it". Depois da voz, só o cartão final de 1,5–2 s (cliffhanger + meta + repost + próximo episódio) — ver `REGRAS.md`.
- Gancho, ritmo, repost, cartão final e capas: ver `REGRAS.md` (atualizado a 06/12 com base nos números do Windsor e no ep. 8 do @caiozerinho).

## Ficheiros
- `ep1-narracao.txt` — guião, tempos e planos do ep. 1 · `ep1-legendas.txt` — legendas para `factos-canvas/align3.py`
- `milo_avatar.svg/png` — foto de perfil
- Remotion: `remotion/art-src/milo.js` (arte; `build-art.sh` copia para `src/milo-art.js`), `remotion/src/MiloEp1.tsx`, `remotion/src/milo1-captions.json`, voz `remotion/public/milo1.mp3`
- Render: `npx remotion render src/index.ts MiloEp1 out/milo-ep1.mp4`
