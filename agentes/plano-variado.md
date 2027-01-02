# Hit0Ms — plano de janeiro de 2027 (2 a 31/1)

Feito a 1/1/2027 a pedido do Daniel ("vídeos e posts do Facebook para o resto do mês, e formas de prender mais o público"). **Substitui as tabelas de dezembro** (em baixo só ficam como histórico). **Tudo feito, agendado e conferido a 2/1/2027**: 60 vídeos (Metricool: Instagram, Facebook e TikTok; agendador próprio: YouTube) e 60 imagens no Facebook. Palavras de cada dia em `agentes/palavras-2027-01-DD.json`.

## O que os números de dezembro mostraram (Metricool, 10/12 a 1/1)
- Facebook: os reels com 40 a 57 mil views são quase todos **talher ou faca a entrar em comida com recheio**. Quedas, balões, líquidos a transbordar e objetos que não são comida ficam entre 300 e 1700.
- Instagram: os melhores têm "skip rate" de 34–36%, os fracos de 60–76%. O que decide são os primeiros 3 segundos.
- Imagens FB: só as de **procurar com os olhos** passam das 1000 views (o diferente, a peça que encaixa, caras, sombras). Opinião e orçamento ficam abaixo de 250.

## Regras novas
1. Só comida (ou coisa que parece comida) + ferramenta que corta, esmaga ou parte, com recheio de cor viva. Nada de quedas, balões nem líquidos a transbordar.
2. Uma família de 4 por vídeo, comida grande, câmara a aproximar-se do recheio no corte.
3. Nível 1 mais lento (1,6 s); `mktl.py vNN 1.6 1.2 0.85 0.6 --fast`. 0ms nos frames 74, 156, 227 e 290.
4. **As 4 pausas formam uma mensagem de 4 palavras** (os espaços aparecem no cartão): quem apanha uma quer as outras.
5. Séries que voltam: REAL OR CAKE? (1 em 4 não é bolo; 6 episódios; o que não é bolo nunca é o n.º 4, porque o vídeo abre com o corte do n.º 4 e estragava a surpresa), FOOD CRIMES, WHAT'S INSIDE?
6. A mesma ferramenta nunca nos dois vídeos do dia; a mesma comida só volta com sabores e cenário novos.
7. Facebook: **2 imagens por dia (12:00 e 21:00)**, só formatos visuais, com as comidas 3D dos vídeos.
8. YouTube sai pelo agendador próprio, Instagram + Facebook + TikTok pelo Metricool (`agentes/agendar.md`).
9. Sem stories manuais com link: o Metricool não regista nenhuma publicada desde 18/12.

## Vídeos
| Dia | 15:00 | pergunta | mensagem | 18:00 | pergunta | mensagem |
|---|---|---|---|---|---|---|
| sáb 2 | v52 · COLHER · ovos mágicos | WHICH EGG WOULD YOU CRACK? | YOU CRACK ME UP | v53 · FACA QUENTE · donuts gigantes | WHICH ONE WOULD YOU BITE? | YOU OWE ME DONUTS |
| dom 3 | v54 · PRENSA · pãezinhos com cara de animal | WHO GETS SQUISHED FIRST? | SORRY ABOUT YOUR FACE | v55 · FACA · real ou bolo 1 (o tijolo é real) | WHICH ONE IS NOT CAKE? | TRUST NOBODY WITH CAKE |
| seg 4 | v56 · COLHER DOURADA · pudins | WHICH ONE IS YOURS? | SAVE ME A SPOON | v57 · CUTELO · doces gigantes | WHICH CANDY SURVIVES? | LIFE IS SHORT SNACK |
| ter 5 | v58 · MARTELO · ovos de chocolate | WHAT'S YOUR FILLING? | BREAK THE ICE FRIEND | v59 · COLHER · lava cakes | BEST LAVA? | MY HEART IS MELTING |
| qua 6 | v60 · FACA · queijos | WHICH CHEESE WINS? | YOU ARE SO CHEESY | v61 · PRENSA · cubos de gelatina | MOST SATISFYING? | STOP PUSHING MY BUTTONS |
| qui 7 | v62 · FACA QUENTE · gelados | WHICH FLAVOR? | YOU MELT MY HEART | v63 · GARFO · mochi | WHICH MOCHI FIRST? | THANK YOU SO MOCHI |
| sex 8 | v64 · KATANA · sushi | WHICH ROLL IS YOURS? | THATS HOW WE ROLL | v65 · COLHER · food crimes 3 | WHICH ONE IS A CRIME? | WHO HURT YOU CHEF |
| sáb 9 | v66 · FACA · pães recheados | WHICH BREAD WINS? | LETS GET THIS BREAD | v67 · PRENSA · bagas gigantes | JUICIEST SPLASH? | YOU ARE BERRY SWEET |
| dom 10 | v68 · CUTELO · real ou bolo 2 (a melancia é real) | WHICH ONE IS NOT CAKE? | I KNEW IT CAKE | v69 · GARFO · panquecas | SWEETEST BITE? | GOOD THINGS TAKE TIME |
| seg 11 | v70 · FACA QUENTE · macarons gigantes | PICK YOUR MACARON! | LIVE LAUGH LOVE EAT | v71 · MARTELO · geodos de açúcar | RAREST ONE? | YOU ROCK MY WORLD |
| ter 12 | v72 · COLHER · ovos esquisitos | WOULD YOU EAT IT? | DARE YOU TO EAT | v73 · FACA · real ou bolo 3 (a batata é real) | WHICH ONE IS NOT CAKE? | FAKE IT TILL BAKE |
| qua 13 | v74 · GARFO · cupcakes | PICK YOUR CUPCAKE! | YOU TAKE THE CAKE | v75 · FACA QUENTE · bolas de chocolate | BEST MELT? | TREAT YOURSELF LIKE CHOCOLATE |
| qui 14 | v76 · PRENSA · burgers | WHICH BURGER LOSES? | NEVER SKIP BURGER DAY | v77 · COLHER DOURADA · crème brûlée | WHICH CRACK IS BEST? | CRACK A SMILE TODAY |
| sex 15 | v78 · KATANA · fruta | CLEANEST CUT? | SLICE OF LIFE HACK | v79 · COLHER · slimes | RATE THE SQUISH! 1-10 | RELAX ITS ONLY SLIME |
| sáb 16 | v80 · GARFO · cheesecakes | PICK YOUR SLICE! | SAY CHEESE AND DIG | v81 · MARTELO · cubos congelados | COLDEST SMASH? | CHILL OUT ITS JANUARY |
| dom 17 | v82 · CUTELO · bolos pinhata | WHAT'S INSIDE? | SURPRISE YOUR BEST FRIEND | v83 · COLHER · pudins 2 | WHICH ONE WIGGLES BEST? | JIGGLE NOW WORRY LATER |
| seg 18 | v84 · PRENSA · monstrinhos de gelatina | WHO POPS FIRST? | MONDAY MOOD IN PROGRESS | v85 · FACA · tartes | WHICH PIE WINS? | EASY AS PIE HUMAN |
| ter 19 | v86 · COLHER DE PAU · bombas de cacau | WHICH BOMB WOULD YOU OPEN? | CRACK OPEN YOUR WEEK | v87 · FACA QUENTE · real ou bolo 4 (a meloa é real) | WHICH ONE IS NOT CAKE? | PLOT TWIST ITS FRUIT |
| qua 20 | v88 · GARFO · queijo derretido | BEST CHEESE PULL? | IN QUESO OF EMERGENCY | v89 · CUTELO · gomas gigantes | WHICH GUMMY WINS? | BEAR WITH ME TODAY |
| qui 21 | v90 · FACA · mirror cakes | PRETTIEST SLICE? | MIRROR MIRROR PRETTIEST SLICE | v91 · PRENSA · animais de marshmallow | WHO NEEDS A HUG? | SEND THIS AS A HUG |
| sex 22 | v92 · FACA · real ou bolo 5 (o kiwi é real) | WHICH ONE IS NOT CAKE? | I AM NOT CAKE | v93 · PRENSA · donuts | BIGGEST JELLY SPLAT? | DONUT WORRY BE HAPPY |
| sáb 23 | v94 · FACA QUENTE · bolachas recheadas | WHICH COOKIE? | ONE SMART COOKIE HERE | v95 · COLHER · cúpulas de gelatina | WHICH ONE WOULD YOU POKE? | DO NOT POKE JELLY |
| dom 24 | v96 · GARFO · manteiga de amendoim | CRUNCHY OR SMOOTH? | GO NUTS ITS WEEKEND | v97 · CUTELO · o que está lá dentro 2 | WHAT'S INSIDE? | GUESS WHO PAYS TONIGHT |
| seg 25 | v98 · COLHER DOURADA · sobremesas de luxo | WHICH ONE COSTS MORE? | THE BILL IS YOURS | v99 · FACA QUENTE · sabonetes | CLEANEST SLICE? | CLEAN YOUR PLATE MONDAY |
| ter 26 | v100 · FACA · planetas | WHICH PLANET TASTES BEST? | OUT OF THIS WORLD | v101 · GARFO · dumplings | JUICIEST BITE? | YOU ARE MY DUMPLING |
| qua 27 | v102 · FACA · bolos de chocolate | HOW MANY SLICES? | CHOCOLATE FIXES ALMOST ANYTHING | v103 · PRENSA · fruta gigante | MOST SATISFYING SPLAT? | HAVE A GRAPE DAY |
| qui 28 | v104 · COLHER · gelado com casca | BEST CRACK? | STAY COOL STAY SWEET | v105 · CUTELO · real ou bolo 6 (a abóbora é real) | WHICH ONE IS NOT CAKE? | ONE MORE SLICE PLEASE |
| sex 29 | v106 · KATANA · fruta caramelizada | LOUDEST CRUNCH? | FRIDAY IS CRUNCH TIME | v107 · COLHER · food crimes 4 | WHICH ONE IS A CRIME? | TAG THE WORST COOK |
| sáb 30 | v108 · GARFO · folhados | PICK YOUR PASTRY! | BUTTER LATE THAN NEVER | v109 · MARTELO · corações de chocolate | WHOSE HEART BREAKS? | HANDLE WITH CARE PLEASE |
| dom 31 | v110 · COLHER DE PAU · sobremesas de café | PICK YOUR COFFEE! | BUT FIRST DESSERT PLEASE | v111 · FACA · adeus janeiro | RATE YOUR JANUARY! 1-10 | BYE JANUARY HELLO FEBRUARY |

## Imagens Facebook 128–187 (legendas e comentários em `fb/hit0ms/engine/jan27.json`)
128 = 2/1 às 12:00, 129 = 2/1 às 21:00, e assim por diante até à 187 = 31/1 às 21:00. Cada uma tem um ficheiro `-resposta.jpg`.
Respostas: 128 linha 4 n.º 3 · 129 n.º 6 · 130 8 · 131 C · 132 linha 5 n.º 4 · 133 D · 134 livre · 135 linha 3 n.º 3 · 136 n.º 3 · 137 9 · 138 linha 2 n.º 4 · 139 B · 140 C · 141 linha 6 n.º 2 · 142 D · 143 5 diferenças · 144 linha 4 n.º 5 · 145 7 · 146 n.º 7 · 147 linha 3 n.º 6 · 148 E · 149 livre · 150 linha 2 n.º 6 · 151 B · 152 8 · 153 linha 2 n.º 3 · 154 n.º 1 · 155 C · 156 linha 5 n.º 2 · 157 D · 158 C · 159 9 · 160 linha 6 n.º 4 · 161 n.º 4 · 162 A · 163 linha 2 n.º 1 · 164 livre · 165 6 diferenças · 166 6 · 167 linha 4 n.º 2 · 168 n.º 8 · 169 F · 170 linha 5 n.º 5 · 171 C · 172 7 · 173 linha 3 n.º 2 · 174 livre · 175 n.º 2 · 176 linha 3 n.º 5 · 177 B · 178 5 diferenças · 179 8 · 180 linha 5 n.º 6 · 181 C · 182 A · 183 n.º 5 · 184 E · 185 8 · 186 linha 2 n.º 5 · 187 livre

---

# Hit0Ms — plano variado 18 a 31/12/2026

Pedido do Daniel a 17/12/2026: as publicações estavam muito parecidas e o Instagram sinalizou um Trial Reel como semelhante a conteúdo já publicado. Este plano substitui a semana de teste a partir de 18/12.

## Regras anti-repetição
1. **Mecânica** (o que acontece no 0ms): só volta passados 6 dias. Nunca a mesma nos dois vídeos do dia.
2. **Objeto/comida**: não repete durante 14 dias, nem noutra cor ou sabor (pudim de ube = pudim).
3. **Nunca reaproveitar um vídeo**: nada de níveis, cortes, capas novas ou legendas novas por cima de um vídeo já publicado, em nenhuma rede. Copiar o código do motor pode ser; a cena (objeto, cenário, cores, câmara) tem de ser nova.
4. **Cenário**: muda sempre em relação aos 2 vídeos anteriores (cozinha, oficina, rua, laboratório, fundo preto, piscina, café, quintal…), e a cor dominante também.
5. **Pergunta no ecrã**: a da tabela; não repete durante 4 dias.
6. **Legenda, título e comentário fixado**: escritos de novo em cada post. Não começar dois seguidos da mesma forma. O comentário fixado alterna entre pedir sugestões, perguntar a palavra secreta, dar uma dica e pedir o nível a que chegaram.
7. **Trial Reel** só com vídeo novo: nos dias marcados TRIAL, o vídeo das 18:00 sai no Instagram como TRIAL_REEL em vez de Reel normal (nas outras redes sai normal). Nesses dias a story das 18:30 é só no Facebook. Acabou o Trial das 21:00.
8. **Imagens FB**: 12 formatos, cada um de 4 em 4 dias. Nunca o mesmo formato em dois dias seguidos.

## Vídeos (A = 15:00, B = 18:00)
(N) = cena nova a programar; as outras têm base em `hit0ms/aprox`, `hit0ms/queda3d` ou `hit0ms/longo` (w4 prensa, w5 arremesso, w6 martelo, w8 roda).

| Dia | A 15:00 · mecânica | A · 4 objetos | A · pergunta | B 18:00 · mecânica | B · 4 objetos | B · pergunta | Feito |
|---|---|---|---|---|---|---|---|
| sex 18 | PRENSA hidráulica | abacate, pilha de panquecas, cubo de Rubik genérico, ananás | WHICH ONE SURVIVES LONGEST? | TRANSBORDAR (N): parar antes de o copo verter | batido, café, sumo de laranja, refrigerante azul | WHO POURED IT BEST? 1–4 | ok |
| sáb 19 | FACA | pitaia, sushi gigante, sabonete, queijo | WHAT WOULD YOU CUT NEXT? | ARREMESSO contra um vidro | tomate, balão de tinta, bola de neve, iogurte | WHICH ONE LEAVES THE BIGGEST MESS? | ok |
| dom 20 | ENCHER (N): parar antes de rebentar | balão, pastilha elástica, boia, pneu de bicicleta | HOW MANY PUMPS LEFT? | RODA a passar por cima | garrafa de água, caixa de ovos, bola de praia, pacote de batatas | WHICH SOUND IS BEST? | ok |
| seg 21 | MARTELO | mealheiro, noz, lâmpada, coco | WHAT'S INSIDE? | SALTO (N): apanhar a torrada no ar | torrada, waffle, bagel, pão de forma queimado | BUTTER OR JAM? |agendado 20/12 |
| ter 22 | GARFO | almôndega, crepe enrolado, rolo de canela, queijo frito | ONE BITE OR TWO? | DOMINÓ (N): parar antes de a última peça tocar · **TRIAL** | dominós, livros, caixas de cereais, telemóveis | WHERE DOES IT STOP? |agendado 20/12 |
| qua 23 | COLHER | mel em favo, espuma de cappuccino, puré, areia cinética | WOULD YOU TOUCH IT? | QUEDA 3D | prato, relógio de areia, pote de tinta, frasco de berlindes | WHAT WOULD YOU CATCH FIRST? |agendado 20/12 |
| qui 24 | TRANSBORDAR (v35) | bebidas de Natal | WHICH ONE IS FOR SANTA? | FACA (v34) | cream puff, burrata, bao preto, bomba de framboesa | WHICH ONE WOULD YOU CUT FIRST? | agendado 23/12 |
| sex 25 | COLHER (v36) | sobremesas de Natal | WHICH ONE IS YOUR DESSERT? | QUEDA 3D (v37) | enfeites de Natal | WHICH ONE WOULD YOU SAVE? | agendado 23/12 |
| sáb 26 | PRENSA (v38) | laranja, donut, burger, s'more | WHICH ONE GOES FIRST? | INSUFLAR (v39) · **TRIAL** | bonecos que comeram demais | WHO ATE TOO MUCH? | agendado 23/12 |
| dom 27 | CUTELO (v40) | bolas de chocolate gigantes | WHICH FILLING WINS? | MARTELO (v41) | coisas congeladas | WHICH ONE IS THE HARDEST? | agendado 23/12 |
| seg 28 | QUEDA 3D (v42) | fruta gigante | WHICH ONE WOULD YOU EAT? | DARDO (v43) | balões de tinta, mel, slime, purpurina | WHICH MESS IS THE WORST? | agendado 23/12 |
| ter 29 | COLHER (v44) | food crimes | WHICH ONE IS A CRIME? | PRENSA (v45) · **TRIAL** | maus hábitos | WHAT ARE YOU QUITTING? | agendado 23/12 |
| qua 30 | FACA (v46) | bolos de passagem de ano | PICK YOUR NYE CAKE! | TRANSBORDAR (v47) | brinde | CHEERS! WHICH ONE? | agendado 23/12 |
| qui 31 | MARTELO (v48) | partir o 2026 | WHAT STAYS IN 2026? | BOLA DA MEIA-NOITE (v49) | letreiro 2027 | YOUR 2027 IN ONE WORD? | agendado 23/12 |
| sex 1 | INSUFLAR (v50) | balões de festa | HOW LOUD WAS IT? | PRENSA (v51) | squish | RATE THE SQUISH! | agendado 23/12 |

Segurança: em ENCHER e ARREMESSO nunca pessoas reais nem caras; alvos e bonecos apenas. Nada de marcas, logótipos ou personagens conhecidas.
Se uma cena (N) falhar no FRAME CHECK, usa uma mecânica da tabela que não tenha saído nos últimos 6 dias e anota aqui. Nunca voltar à mesma do dia anterior.
Sugestões dos comentários ("sugestoes"): podem trocar os objetos do dia, nunca a mecânica.

## Imagens Facebook (12:00, 16:30 e 21:00)
| Nº | Formato | Estado |
|---|---|---|
| 1 | ONE HAS TO GO: 6 comidas, qual eliminas? (opinião, sem resposta certa) | novo |
| 2 | FRUIT MATH: contas com frutas em 4 linhas | novo |
| 3 | WHICH SHADOW? 1 objeto e 6 sombras, só uma certa | novo |
| 4 | EMOJI WORD: 2 emojis = 1 palavra (desenhados por nós) | novo |
| 5 | WHICH CUP FILLS FIRST? canos, alguns tapados | novo |
| 6 | WHICH IS THE HEAVIEST? 3 balanças, 4 objetos | novo |
| 7 | SPOT THE DIFFERENCES: 2 imagens, N diferenças | existe (fb9.html `diff`, shot10.js); desenhar cena nova |
| 8 | WHAT COMES NEXT? sequência de formas e cores | novo |
| 9 | $10 TO BUILD YOUR… (prato, gelado, pizza): escolher com orçamento | existe (fb9.html `budget`); tema e itens novos |
| 10 | WHICH PIECE FITS? só com objetos novos (guitarra, porta, barco, casa), nunca colher/frigideira | existe (`fit`) |
| 11 | GUESS THE WORD: categoria diferente de cada vez (profissão, cor, desporto, parte da casa) | existe (`letters`) |
| 12 | HIDDEN: trocar bolachas e caras por outra coisa (gatos entre corujas, estrela entre flores…) | existe (`hidden`), novo desenho |

| Dias | 12:00 | 16:30 | 21:00 |
|---|---|---|---|
| 18, 22, 26, 30 | 1 | 2 | 3 |
| 19, 23, 27, 31 | 4 | 5 | 6 |
| 20, 24, 28 | 7 | 8 | 9 |
| 21, 25, 29 | 10 | 11 | 12 |

Cada vez que um formato volta: tema, cores de fundo, objetos e texto da legenda novos. Nos formatos com resposta, confirmar por código que só há uma solução.
Não voltar a contar pernas, triângulos, quadrados nem "spot the letter" (renderam pouco).

## Shorts "Secret Letter" (YouTube)
Um de 3 em 3 ou 4 em 4 dias, em vez de todos os dias: letra 6 a 20/12, 7 a 23/12, 8 a 27/12, 9 a 30/12, última a 3/1 (21:30, pelo agendador próprio: ver `agentes/agendar.md`).

## Ocorrências
(anotar aqui trocas de mecânica, avisos do Instagram e o que rendeu)
- 17/12: FB 16:30 e 21:00 trocadas por DIFFERENCES (praia, 9 diferenças) e $10 MOVIE NIGHT, a pedido do Daniel. A 20/12 usar cena e tema diferentes destes.
- 18/12: feito como no plano (prensa v23 oficina laranja; transbordar v24 café verde-água). FB: ONE HAS TO GO (6 comidas), FRUIT MATH (42), WHICH SHADOW robô (D) — modos onego/math/shadow novos no fb9.html.
- 19/12: feito como no plano (faca v25 balcão de sushi branco/magenta; arremesso v26 vidro no quintal ao anoitecer, roxo/azul, com reflexo no vidro para marcar o 0ms). FB: EMOJI WORDS (sunflower/starfish/cupcake), WHICH CUP FILLS FIRST (F), HEAVIEST (soda) — modos emoji/pipes/scales novos no fb9.html. Windsor bloqueado (plano grátis, 11 contas ligadas).
- 20/12: feito como no plano (encher v27 piscina turquesa/amarelo, bomba de pé sozinha; roda v28 rua ao meio-dia amarelo/laranja). FB: DIFFERENCES na quinta (8), WHAT COMES NEXT setas (C), $10 LUNCHBOX — cena farm, modo next e itens sandwich/juice/carrot novos no fb9.html. Frase SUPER STAR. Commit com a identidade git configurada (o hook de privacidade não deixou usar o e-mail do Daniel). Capa: hit0ms/queda3d/cover.js (o hcover.js do README não existe).
- 21–23/12: feitos e agendados a 20/12 a pedido do Daniel (vai ficar sem limite). 21: martelo v29 biblioteca verde/dourado, salto v30 diner rosa/menta; 22: garfo v31 mármore branco/terracota, dominó v32 quarto azul (TRIAL); 23: colher v33 café caramelo, queda3d v05 atelier branco/lima. FB 92–100 (list28–30): fit guitarra (08), TEACHER, 6 gatos entre corujas; onego 6 comidas novas, fruit math 27, sombra cato (B); emoji RAINBOW/BUTTERFLY/FOOTBALL, copo D, abóbora. Modos fit/letters/hidden2 passaram para o fb9.html. Palavras em agentes/palavras-2026-12-2{1,2,3}.json (a tarefa das 09:00 copia-as).
- 23/12: a pedido do Daniel, refeito e feito tudo de 24/12 a 1/1 (tabela acima), com Natal e fim de ano. Os números (Metricool) mostraram que talher + comida com recheio rende muito mais no Facebook, por isso passa a haver quase sempre um por dia (regra: a mecânica pode voltar passados 3 dias se a cena, a comida e o cenário forem novos). Motor novo: `hit0ms/aprox/comum/kit.js` (cenas pequenas em config.js), `comum/audio.py` + `som.json`, `comum/build.sh` (vídeo + capa + story). Ecrã limpo (`clean:true`): subtítulo branco com contorno, sem "LEVEL n · Xs" grande nem "MISSED IT?"; nível 1 com 1,3 s (`mktl.py ... 1.3 1.05 0.8 0.6 --fast`).
- Imagens FB 101–127 (fb10.html, `node shot11.js list31..39.json ..`): 24/12 101-102-103, 25/12 104-105-106, 26/12 107-108-109, 27/12 110-111-112, 28/12 113-114-115, 29/12 116-117-118, 30/12 119-120-121, 31/12 122-123-124, 1/1 125-126-127 (12:00, 16:30, 21:00). Respostas: 102 D · 105 7 elfos · 106 snowman/candycane/reindeer · 108 2+3=5 · 109 8 · 111 26 cubos · 112 FOOTSTEPS · 113 linha 4, n.º 6 · 117 24 · 118 E · 120 B (12:00) · 121 linha 7, n.º 5 · 126 9−7=2 · 127 B.
