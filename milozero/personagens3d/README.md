# @milozero_ — personagens 3D (a partir de 06/12/2026)

A série passa a ser **3D**: personagens com corpo inteiro (pernas, pés, braços) e animação a sério.

## Como se faz (formato misto)
- **Planos fortes em IA (Higgsfield):** gancho e momento principal, 2–3 clips de 5 s por episódio (~40–75 créditos/episódio). Modelo de teste: `magi_2` (2,5 créditos/s, 1080p). Alternativa melhor: `seedance_2_5` 720p (7 créditos/s).
- **O resto em Remotion + three.js:** cenários 3D (`milozero/bg3d/`), câmara, cortes rápidos, HUD, legendas, balões de comentários e cartão final.
- Sempre usar as **folhas de personagem** abaixo como `image_references` para as personagens ficarem iguais em todos os episódios.

## Folhas de personagem (Higgsfield, `seedream_5_5`, 16:9, 2k)
Os PNG não descarregam a partir da sessão na cloud — guardar aqui `milo-sheet.png`, `jade-sheet.png`, `skye-sheet.png` a partir do Higgsfield quando estiver no PC.

| Personagem | Job ID (usar como referência) |
|---|---|
| Milo | `356a48dc-dd99-4ba2-98e0-a14fa61ea288` |
| Jade | `6206df89-3bd5-4f35-8b05-c8d47cdbad99` |
| Skye | `10683cb1-230a-4aff-9452-d91d5f0994d7` |

Clip de teste (MAGI-2, 5 s, Milo no corredor): `976ca0ba-5660-42af-b77e-b256f7da3cd9`

## Descrição fixa (copiar para os prompts)
- **Milo** — 16 anos, pele castanha, twists pretos curtos, olhos grandes; hoodie mostarda oversized com cordões brancos, jogger azul-marinho, ténis brancos grossos, phones pretos ao pescoço, telemóvel com o ecrã rachado.
- **Jade** — 16 anos, simpática e popular, pele castanha média, cabelo encaracolado em puff alto, argolas douradas pequenas; casaco varsity verde-esmeralda curto, t-shirt branca, jeans azul-claro de cintura alta, ténis brancos de plataforma.
- **Skye** — 17 anos, influencer arrogante (vilã), pele clara, cabelo platinado comprido e liso, sobrancelhas marcadas, sorriso convencido, argolas douradas; top lilás justo, calças brancas largas, ténis brancos, telemóvel com capa brilhante.

Estilo de todos os prompts: *stylized 3D animated film shot, Pixar-style render, full body visible including legs and feet, vertical 9:16, cinematic lighting.*
