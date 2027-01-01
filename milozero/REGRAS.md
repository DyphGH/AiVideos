# @milozero_ — regras da série

> **Estado (26/12/2026):** o Daniel pensa passar esta conta para o jogo Shuttle Rush. Confirmar com ele antes de fazer episódios novos.

Série animada em inglês: o Milo "Zero" tem 30 dias para existir em Brightwell. Os seguidores do Milo são os seguidores desta conta. Formato baseado no @caiozerinho, com ideias adaptadas do @esse.e.o.zeca.

## Episódios
- 1 episódio por dia, às 23h, com o **número real de seguidores** a essa hora (ir buscar ao Windsor.ai, conector `instagram`, campo `followers_count`).
- **Sem votações** nos episódios.
- Cada episódio puxa comentários e acaba sempre a dizer/mostrar que os seguidores do Milo são os seguidores deste perfil e que o Milo lê os comentários.
- Usar **comentários reais do episódio anterior** como ideias de história, sempre com o **@ de quem comentou** (balões de comentário com nome + texto). O Windsor não dá o @ — pedir prints ao Daniel.
- Novos follows aparecem com o nome de quem seguiu.
- Duração **máx. 25–30 s** (regra de 07/12, ver "Retenção"; antes 35–45 s), já com o **cartão final de 1,5–2 s** (ver "Cartão final"). Nada mais depois do cartão.

## Gancho (0–3 s) — a regra mais importante
Dados reais (Windsor, 06/12): skip nos primeiros 3 s subiu de 27,5% (ep. 1) para 35,6% (ep. 2) e 44,6% (ep. 3). O ep. 3 abria com uma explicação do mundo ("In Brightwell, at midnight, zeros get deleted…") e quem não conhecia a série passava à frente. O gancho tem de ser **fortíssimo** e funcionar para quem **nunca viu** nenhum episódio.
- **Frame 0 já com ação** (zoom, glitch, contador a cair, borracha a aparecer) — nunca imagem parada, nunca o título "Day X/30" sozinho.
- **Título grande fixo no ecrã desde o frame 0** (lê-se sem som, em 1 s): contraste antes/depois com o **número real**. Ex.: `3 DAYS AGO: 0 FOLLOWERS.` / `TONIGHT: 174 AWAY FROM THE DOOR.` Fica 2–3 s e sai com corte.
- **A 1.ª frase falada é o conflito do episódio, não o recap.** Máx. ~12 palavras, com um número real ou uma ameaça. Ex.: *"ONE-SEVENTY-FOUR. That's all I need — and Skye just LOCKED the door."*
- O recap (quem é o Milo, 0 = não existes) vem **depois** do gancho, numa frase só, ou fica só no título.
- Tipos de gancho que funcionam (escolher 1 por episódio):
  1. **Número real + ameaça** — "174 away… and Skye just locked the door."
  2. **Perda** — "Skye just deleted half my followers."
  3. **Acusação** — "One of you is lying." / "Skye says you're BOTS."
  4. **Comentário real como gatilho** — "@nome — you were right. And it's BAD."
  5. **Contagem** — relógio 23:59 + borracha: "If this video flops, I disappear."
- Proibido abrir com: "In Brightwell…", "Three days ago…", "Hi, I'm Milo", "Day X", ou qualquer explicação.
- Antes de gerar a voz, escrever **3 ganchos** e escolher o mais forte (o que dá vontade de ver o segundo seguinte).
- Depois de publicar, ver no Windsor `media_reel_skip_rate` do episódio: objetivo **≤ 30%**. Se passar, mudar o tipo de gancho no seguinte.

## Estrutura da história (cada episódio)
Pedido do Daniel (06/12): história mais elaborada, com ganchos em cadeia.
1. **Gancho** (0–3 s) — número real + ameaça/acontecimento.
2. **Contexto** numa frase só (3–7 s).
3. **Suspense 1** — a vilã/ameaça aparece, levanta uma pergunta.
4. **Re-gancho** (~12–18 s) — prova/revelação com comentários reais (@).
5. **Reviravolta** — algo inesperado vira a situação (~18–23 s).
6. **Suspense 2** — outra personagem levanta uma nova dúvida.
7. **Cliffhanger** (~30 s) — acontece algo grave, sem resolução.
8. **CTA** ligado à história (follow mantém vivo, repost ajuda a personagem em perigo, comentário aparece amanhã) + cartão final com a pergunta do cliffhanger.
- Regra de ouro: **nunca mais de 6–7 s sem uma pergunta nova ou uma revelação**.
- O cliffhanger de um episódio é o gancho do seguinte.
- Guião de cada episódio em `milozero/epN-guiao.md` (tabela tempo · batida · imagem · fala + textos das vozes).

## Retenção (dados do ep. 4, 07/12) — a aplicar a partir do ep. 5
- Ep. 4: 3,134 views, 2,281 visualizadores, **74 reposts**, 79 comentários, 46 seguidores novos (~2%) — mas skip 40% e **tempo médio 17 s em 43 s** → o algoritmo parou de empurrar. Os reposts chegam sobretudo a quem já segue (e às contas pequenas dos fãs); o alcance novo depende da retenção.
- **Duração máx. 25–30 s** (com 17 s de tempo médio, 30 s já dá >55% visto).
- **Momento mais forte antes dos 8 s** (no ep. 4 o corredor dos nomes só chegava aos 15 s).
- **Final em loop:** o último frame liga ao primeiro, para quem chega ao fim rever sem dar por isso.
- Os reposts mantêm-se (funcionam para a comunidade), mas não substituem a retenção.
- Nota: no Windsor, `media_shares` = envios por DM; os reposts são `media_reposts`.

## Dopamine loop (vídeo de @bruno.ai.made.easy, 07/12) — repetir 2–3 vezes por episódio
Cada **ciclo** tem 4 passos; uma boa história faz 1 ciclo, as melhores fazem vários:
1. **Stakes** = 3 coisas: personagem por quem torcer (o Milo, o "zero"), o que quer (existir / abrir as portas / salvar a Jade) e um **prazo** (dias que faltam, meia-noite). **O prazo tem de ser dito ou mostrado em grande em todos os episódios** — não só no HUD.
2. **A grande pergunta**, escrita no ecrã no início (ex.: `CAN MILO SAVE JADE?`, `WHO ERASED JADE?`) e que fica em aberto.
3. **Head fake / contraste**: mostrar primeiro o que o público espera (A) e virar para algo inesperado (B) por um caminho diferente.
4. **Re-hook**: resolver uma parte e abrir logo outra pergunta → recomeça o ciclo.
- Episódio = **2–3 ciclos** + cliffhanger final (o último re-hook não se resolve). Marcar os ciclos no guião (`epN-guiao.md`).

## Trial reels (sobre a série)
- Para quem ainda não segue: o Milo apresenta-se e a série em ~25–30 s, mas **começa sempre pelo gancho** (a regra do mundo / a ameaça), nunca por "Hi, I'm Milo".
- Estrutura: gancho (0 seguidores = apagado) → quem é + conquista (2,000) → head fake ("…or so I thought": continuam a gozar, quase tudo fechado) → pedidos (comentar no último reel = aparecer no próximo episódio · repost = salvar a Jade · comentar porque devias entrar na série — se for bom, entras).
- Publicar como `TRIAL_REEL` no Metricool; testar 2–3 ganchos diferentes e ver o skip rate no Windsor.

## Ritmo
- **Mudar de plano a cada 1–2 s** (corte, zoom, mudança de cenário, balão novo). O ritmo vem mais dos cortes do que da voz.
- Legendas grandes, 1–3 palavras de cada vez, com **uma palavra-chave a cores** por frase (como o @caiozerinho).
- Alvo de fala: **~180 palavras/minuto** (ep. 1 ≈135, ep. 3 ≈153 — ainda lento).
- Cortar ao guião: sem "so", "and then", "well", "you know". Frases curtas.

## Movimento (pedido do Daniel, 06/12: "muito mas muito mais movimentado")
- **Câmara sempre a mexer:** cada plano tem zoom/pan/inclinação próprios (1–3 s), câmara à mão subtil, **punch-in** em cada palavra de ênfase, **tremor** nos impactos, **whip-pan com desfoque** em cada corte, **glitch RGB** nos momentos de choque.
- **Personagens nunca paradas:** entram a andar/correr com ressalto, **saltam nas exclamações**, inclinam-se nos gritos, levantam o braço nas vitórias; a multidão salta quando acende.
- **Letras gigantes a bater** atrás das personagens nos momentos-chave ("2,000", "BOTS?", "+50 REAL", "?!", "ZERO", "FOLLOW").
- **Efeitos:** confetti, faíscas quando as luzes acendem, carimbos "REAL ✓", aparas da borracha, linhas de velocidade.
- **Legendas palavra a palavra**, ao ritmo da voz, com pop, palavra ativa maior, ênfase a amarelo e tremor nas palavras gritadas.
- Pedidos de @ dos comentários: mostrar as pessoas reais (corredor de pessoas que acendem uma a uma), não balões soltos.
- Implementação de referência: `milozero/ep4/ep4.html` (camAt, hop, slam, stamp, sparks).

## Legendas (07/12)
- **Centradas**: mostrar só as palavras já ditas (nunca espaços reservados para as que faltam), tamanho fixo pela linha inteira (não salta), máx. ~124 px.
- **Posição: a meio do ecrã (top ≈ 820 px)**, acima dos balões das personagens — fora da zona de baixo, que fica tapada pela UI do Instagram e pelos pés das personagens.
- **Sincronia**: depois do align3, correr SEMPRE `factos-canvas/align4.py voz.mp3 words.json` (reparte as sílabas pela voz real e encaixa as vírgulas/pontos nas pausas). O align3 sozinho adianta as legendas em frases longas. Palavra aparece quando começa a ser dita. **Antes de tudo, confirmar que cada bloco de fala tem a frase certa**: contar os picos de sílaba por bloco e comparar com as sílabas de cada frase — o ElevenLabs faz pausas onde quer (no ep. 5 partiu "…and at midnight, | Jade is gone FOREVER" e as legendas ficaram todas uma frase adiantadas). Se as cenas foram desenhadas para outro tempo, usar o WARP do ep5.html em vez de mexer na voz. Verificar os segundos com frases longas antes de renderizar.
- Etiqueta de quem fala (LONDON, KALEB, SKYE, JADE) por cima da linha, centrada.
- Referência: `milozero/ep5/ep5.html` (capAt).

## Repost = seguidor (mecânica de partilhas)
- O ep. 3 teve **1 partilha**. Cada episódio liga partilhas à história, como o "CADA REPOST = +1 SEGUIDOR PRA MÃE DELE" do @caiozerinho.
- Ex.: `EVERY REPOST = +1 FOLLOWER FOR JADE'S LITTLE BROTHER` (ou outra personagem que precise de ajuda no episódio). Dito pelo Milo e escrito no cartão final.

## Cartão final (exceção à regra "acaba quando a voz acaba")
- Logo depois da última fala, **1,5–2 s** de cartão próprio (fundo de raios/roxo), com:
  1. **Pergunta cliffhanger** em letras grandes (ex.: `WHAT DID JADE SEE?`);
  2. **Meta real** com número do Windsor (ex.: `174 TO OPEN THE DOOR`);
  3. **Mecânica de repost** (`EVERY REPOST = +1 …`);
  4. `MILO'S FOLLOWERS = THIS ACCOUNT'S FOLLOWERS` + `EP. X+1 · TOMORROW` (nunca horas: o público é sobretudo inglês/americano, noutros fusos — dizer sempre "TONIGHT"/"TOMORROW").
- É o frame que fica no loop — tem de dar vontade de voltar amanhã.

## Mundo (regras dentro da história)
- **Toda a gente tem SEMPRE o número de seguidores por cima da cabeça** (balão `fbubble`: branco para normais, dourado com coroa para milhões) — Milo, Jade, Skye, figurantes, cão, vilões — em **todos os planos**, sem exceção.
- **Personagens SEMPRE de corpo inteiro, com pernas e pés visíveis.** Nada de grandes planos que cortem as pernas; as legendas ficam a meio do ecrã (regra de 07/12, ver "Legendas").
- À meia-noite, quem tem 0 é **apagado** por uma borracha gigante (relógio 23:59 → 00:00).
- Quem tem 0 está a cinzento; ganha cor quando ganha seguidores.
- Portas/sítios com mínimo de seguidores ("MIN: 2,000"); cada marca real abre um sítio novo.
- Personagens: Milo (protagonista), Jade (1.9M, interesse), Skye (2.7M, vilã), Dex, anjo.

## Vozes (ElevenLabs v3)
- Milo: voz "Snap – Fast-paced Viral Narrator". Com **emoção** (etiquetas `[whispers]`, `[sad]`, `[nervous]`, `[excited]`, `[laughs]`, MAIÚSCULAS) mas **rápido**: velocidade **1.2** (máximo), estabilidade "Creative", sem pausas longas.
- Depois de gerar, **cortar silêncios e acelerar** (sem mudar o tom), em todas as vozes:
  `ffmpeg -i milo4.mp3 -af "silenceremove=stop_periods=-1:stop_duration=0.12:stop_threshold=-40dB,atempo=1.08" milo4-fast.mp3`
  Pausas entre falas: máx. 0,1–0,15 s.
- As personagens (Skye, Jade, convidados…) são geradas **em separado**, cada uma com a sua voz, também rápidas. Nomes dos ficheiros: `milo3.mp3`, `skye3.mp3`, `jade3-a.mp3`, etc.
- Legendas de cada personagem com a sua cor (Skye vermelho, Jade verde, convidada rosa).

## Visual
- **Estilo "2D premium" (decidido a 06/12/2026, a partir do ep. 4):** as personagens continuam 2D, com corpo inteiro e pernas, mas com acabamento de cinema: volume (luz difusa + especular), rim lights azul/rosa (vermelho em alarme), sombra projetada e reflexo no chão, fundo 3D desfocado (profundidade de campo), feixes de luz volumétricos, pó na luz, color grading, vinheta e grão. Fundos premium feitos em código (`milozero/preview25d/fundos.html`), sem IA. Ver `milozero/preview25d/`. O 3D total (IA e three.js) foi testado e posto de parte.
- Personagens 2D com sombreado sobre **cenários 3D** feitos em three.js (`milozero/bg3d/` → `remotion/public/bg3d/`): rua de noite/dia, corredor, cantina.
- Personagens a **andar** e a mexer-se, nunca paradas muito tempo.
- Ecrãs de destaque (telemóvel, comentários, fecho) podem usar fundo de raios.

## Sons
- Efeitos em `sfx/` (gerados por `sfx/gerar-sfx-milo.py`): chuva, travagem, pop, tick, passos, relógio, borracha, ding, alarme.
- Os efeitos **não podem tapar as falas**: volumes baixos (0.12–0.35) e, se calharem em cima de uma fala, ainda mais baixos (×0.45).

## Capas (grelha do perfil)
- Todas as capas com o **mesmo molde**, para quem chega ao perfil perceber logo que é uma série e ver por ordem:
  - fundo roxo/raios igual em todas;
  - topo: `EPISODE X · DAY X/30`;
  - **frase grande entre aspas** com o momento do episódio (ex.: `"SKYE SAYS YOU'RE BOTS."`), palavra-chave a cores;
  - Milo (e a personagem do episódio) ao centro + pílula com o nº de seguidores;
  - rodapé curto: `COMMENT FOR MILO ⬇`.
- A capa tem de se ler na miniatura da grelha (3 colunas no telemóvel).

## Stories
- Story das 13h: "EP. X · TONIGHT" com HUD, deixando espaço livre para o sticker de contagem até às 23h e a caixinha de perguntas.
- Seguir o caminho do @caiozerinho: contagem decrescente, teaser com HUD, "EPISODE X IS LIVE" + link, teaser do dia seguinte com sondagem.
- **Respostas a perguntas nos stories** (pedido do Daniel, 06/12): mostrar **sempre o @ da pessoa** (etiqueta grande com ✓) e, sempre que possível, **uma personagem dela** (aspeto inspirado na foto de perfil) com o @ por cima da cabeça, ao lado do Milo. Topo livre para o sticker da pergunta; publicar pelo botão "Responder". Templates: `milozero/ep4/q-*.html`.
- **Marcos de seguidores** (1,000, 2,000, 3,000…): story de agradecimento (`MiloMilestone`). **Nunca publicar sozinho** — o Daniel avisa quando passa a meta; mandar-lhe o texto da voz do Milo, ele gera, e faz-se o vídeo.

## Estatísticas
- Usar o **Windsor.ai** (não o Metricool) para seguidores, views e comentários.

## Render
```
cd remotion && sh build-art.sh
npx remotion render src/index.ts MiloEp3 out/milo-ep3.mp4
```
Os MP4 finais só vão para o repositório quando o Daniel pedir.

## Movimento das personagens (11/12)
- Usar o `actor()` com movimento do `milozero/ep7/ep/ep7.html`: entrada a andar em cada cena, respiração/balanço, o Milo salta e levanta o braço nas palavras de ênfase e anda de um lado para o outro, quem está com medo treme, saltos nas viragens, a Jade a falhar como um glitch. Nunca personagens paradas.
