# @milozero_ — regras da série

Série animada em inglês: o Milo "Zero" tem 30 dias para existir em Brightwell. Os seguidores do Milo são os seguidores desta conta. Formato baseado no @caiozerinho, com ideias adaptadas do @esse.e.o.zeca.

## Episódios
- 1 episódio por dia, às 23h, com o **número real de seguidores** a essa hora (ir buscar ao Windsor.ai, conector `instagram`, campo `followers_count`).
- **Sem votações** nos episódios.
- Cada episódio puxa comentários e acaba sempre a dizer/mostrar que os seguidores do Milo são os seguidores deste perfil e que o Milo lê os comentários.
- Usar **comentários reais do episódio anterior** como ideias de história, sempre com o **@ de quem comentou** (balões de comentário com nome + texto). O Windsor não dá o @ — pedir prints ao Daniel.
- Novos follows aparecem com o nome de quem seguiu.
- Duração ~40–45 s. O vídeo acaba logo quando a voz acaba (sem ecrã final depois da fala).
- Frame 0 já com ação (nunca imagem parada) e a primeira frase já é o conflito.

## Mundo (regras dentro da história)
- Toda a gente tem um número de seguidores por cima da cabeça (figurantes, cão, vilões).
- À meia-noite, quem tem 0 é **apagado** por uma borracha gigante (relógio 23:59 → 00:00).
- Quem tem 0 está a cinzento; ganha cor quando ganha seguidores.
- Portas/sítios com mínimo de seguidores ("MIN: 2,000"); cada marca real abre um sítio novo.
- Personagens: Milo (protagonista), Jade (1.9M, interesse), Skye (2.7M, vilã), Dex, anjo.

## Vozes (ElevenLabs v3)
- Milo: voz "Snap – Fast-paced Viral Narrator". Com **emoção** (etiquetas `[whispers]`, `[sad]`, `[nervous]`, `[excited]`, `[laughs]`, MAIÚSCULAS) mas **rápido**: velocidade 1.1–1.15, estabilidade "Creative", sem pausas longas.
- As personagens (Skye, Jade, convidados…) são geradas **em separado**, cada uma com a sua voz, também rápidas. Nomes dos ficheiros: `milo3.mp3`, `skye3.mp3`, `jade3-a.mp3`, etc.
- Legendas de cada personagem com a sua cor (Skye vermelho, Jade verde, convidada rosa).

## Visual
- Personagens 2D com sombreado leve sobre **cenários 3D** feitos em three.js (`milozero/bg3d/` → `remotion/public/bg3d/`): rua de noite/dia, corredor, cantina.
- Personagens a **andar** e a mexer-se, nunca paradas muito tempo.
- Ecrãs de destaque (telemóvel, comentários, fecho) podem usar fundo de raios.

## Sons
- Efeitos em `sfx/` (gerados por `sfx/gerar-sfx-milo.py`): chuva, travagem, pop, tick, passos, relógio, borracha, ding, alarme.
- Os efeitos **não podem tapar as falas**: volumes baixos (0.12–0.35) e, se calharem em cima de uma fala, ainda mais baixos (×0.45).

## Stories
- Story das 13h: "EP. X · TONIGHT" com HUD, deixando espaço livre para o sticker de contagem até às 23h e a caixinha de perguntas.
- Seguir o caminho do @caiozerinho: contagem decrescente, teaser com HUD, "EPISODE X IS LIVE" + link, teaser do dia seguinte com sondagem.
- **Marcos de seguidores** (1,000, 2,000, 3,000…): story de agradecimento (`MiloMilestone`). **Nunca publicar sozinho** — o Daniel avisa quando passa a meta; mandar-lhe o texto da voz do Milo, ele gera, e faz-se o vídeo.

## Estatísticas
- Usar o **Windsor.ai** (não o Metricool) para seguidores, views e comentários.

## Render
```
cd remotion && sh build-art.sh
npx remotion render src/index.ts MiloEp3 out/milo-ep3.mp4
```
Os MP4 finais só vão para o repositório quando o Daniel pedir.
