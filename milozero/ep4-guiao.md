# @milozero_ — Episódio 4 · "Skye followed me"

Duração alvo: ~40 s de fala (~120 palavras, ~180 ppm) + cartão final de 1,5–2 s.
Estrutura: **gancho → suspense → re-gancho → suspense → cliffhanger → CTA**. Nunca mais de 6–7 s sem uma pergunta nova ou uma revelação.

Versão **B** (passou os 2000 até às 23h). Versão **A** (não passou): ver no fim — só muda o gancho.

| Tempo | Batida | Imagem | Fala |
|---|---|---|---|
| 0–3 s | **GANCHO** | Frame 0: contador a passar 1,999 → **2,000**, porta abre com luz verde… e **as luzes do corredor apagam-se de repente**. Título fixo: `3 DAYS AGO: 0.` / `TONIGHT: 2,000.` | **MILO** [excited→nervous] "TWO THOUSAND. The door opened… and every light went OUT." |
| 3–7 s | Contexto (1 frase) | Corredor às escuras, só o ecrã rachado do telemóvel ilumina o Milo (corpo inteiro, balão 2,000 por cima). | **MILO** [whispers] "In Brightwell, zeros get erased at midnight. I'm not a zero anymore…" |
| 7–12 s | **SUSPENSE 1** | Saltos altos a ecoar. Silhueta da Skye contra o néon rosa, balão dourado 2.7M. | **SKYE** [cold] "Your followers are BOTS, Zero. Prove it — or the eraser comes for YOU tonight." |
| 12–18 s | **RE-GANCHO 1** (prova) | Milo levanta o telemóvel: balões de comentário reais com @. A cada nome, uma luz do teto volta a acender (som de "clack" + ding). | **MILO** [excited] "@NOME1 — real! @NOME2 — real! @NOME3 — REAL!" |
| 18–23 s | **Reviravolta** | Notificação gigante no telemóvel: `@skye.monroe followed you`. Zoom rápido na cara do Milo (corpo inteiro na imagem, câmara aproxima). | **MILO** [shocked] "Then my phone buzzed. SKYE… followed me?!" |
| 23–29 s | **SUSPENSE 2** | Jade entra a andar (balão 1.9M), olha para o telemóvel dele. | **JADE** [whispers] "Zero… Skye NEVER follows anyone. Unless she wants something." |
| 29–34 s | **CLIFFHANGER** | Relógio na parede 23:59. O balão da Jade pisca… **1.9M → 0**. A Jade fica a cinzento. Sombra da borracha gigante no chão. | **MILO** [panicked] "And then… Jade's number went to ZERO." |
| 34–40 s | **CTA** | Milo agarra a mão da Jade (cinzenta), olha para a câmara. Seta para o Follow. | **MILO** [urgent] "Follow — you keep us ALIVE. Every repost is a follower for Jade. Comment 'I'm real' — your name's in TOMORROW." |
| 40–42 s | Cartão final | Raios roxos. | `WHO ERASED JADE?` · `NEXT DOOR: 5,000` · `EVERY REPOST = +1 FOLLOWER FOR JADE` · `MILO'S FOLLOWERS = THIS ACCOUNT'S FOLLOWERS` · `EP. 5 · TOMORROW 11PM` |

## Vozes para gerar (ElevenLabs v3, velocidade 1.2, Creative)

**milo4.mp3**
```
[excited] TWO THOUSAND. [nervous] The door opened… and every light went OUT.
[whispers] In Brightwell, zeros get erased at midnight. I'm not a zero anymore…
[excited] Ky-chi — REAL! Rell — REAL! Black Ninja — my BIGGEST supporter! [laughs] Fifty of you said it!
[shocked] Then my phone buzzed. SKYE… followed me?!
[panicked] And then… Jade's number went to ZERO.
[urgent] Follow — you keep us ALIVE. Every repost is a follower for Jade. Comment "I'm real" — your name's in TOMORROW.
```

**skye4.mp3**
```
[cold] Your followers are BOTS, Zero. Prove it — or the eraser comes for YOU tonight.
```

**jade4.mp3**
```
[whispers] Zero… Skye NEVER follows anyone. Unless she wants something.
```

Depois de gerar, em cada ficheiro:
`ffmpeg -i X.mp3 -af "silenceremove=stop_periods=-1:stop_duration=0.12:stop_threshold=-40dB,atempo=1.08" X-fast.mp3`

## Versão A (se às 22h30 ainda não tiver 2000)
Só muda a 1.ª frase do Milo e o título (N = 2000 − seguidores reais):
- Título: `3 DAYS AGO: 0.` / `TONIGHT: N AWAY.`
- **MILO** [nervous] "N followers from the door… and every light went OUT."

## Notas
- @NOME1–3: comentários reais "I'm real" do ep. 3 (prints do Daniel).
- Seguidores reais às 22h30 pelo Windsor (`followers_count`) → HUD, balão do Milo, título e cartão.
- A Jade a 0 é o gancho para o ep. 5: os seguidores voltam-lhe a pouco e pouco com os reposts/comentários reais.

## Comentários reais do ep. 3 usados (prints do Daniel, 06/12 15:30)
- Ditos na voz: @k.yychi ("im real (name said ky - chi)" — pediu a pronúncia "Ky-chi"), @rell.s0nn ("I'm real Milo"), @blackninja_033 ("IM YOUR BIGGEST SUPPORTER IM REAL!").
- Balões no ecrã (cada um acende uma luz): @richoffsellin1, @prayforchrome, @mr.cntgobck, @football.carried.da.pt2, @coolkid745__, @londoncece13, @hellosaerah, @mateo_58130, @trever_ankney_, @bnatashapatro, @noah091254, @paddywack0712, @lunarqueen130, @its_yagirl_lau, @krih1243, @mikeo13254, @dariusss_86, @ps._vc.was.here, @whatthefreakeverytime, @acevi_llegas, @ali_hasan4114, @tanish.agrawal7, @misreds200, @jasondady201, @tatishv._iiiilliiiii4, @jackowt16, @yazo_24natoin, @the1nonly_q5, @markiboi91, @kayleeecholos, @bryson_8349278, @maddisonrj7252, @ben_b17, @abi.gail3211, @_.zahaxxn._, @mizzyon1, @gr.eyson174, @kwaleb_
- Para o ep. 5: @s._4if5 ("SUMMON ME NEXT TO YOU DEFENDING YOU!") e @londoncece13 ("CAN I BE NEXT TO YOU!") podem aparecer como personagens a defender o Milo. @ugljesavasovic queixou-se de não ter aparecido no 1.º vídeo — dar-lhe destaque.
