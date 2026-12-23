# Milo "Zero" — Episódio 10 (Day 10/30 · 20 DAYS) — "ONE OF THEM IS FAKE"

Pedido do Daniel (23/12): analisar o último vídeo e fazer o de hoje (23h) para ganhar seguidores e interações.

## O que os números dizem (Metricool, 23/12)
| ep. | views | skip 3 s | tempo médio | comentários | reposts | envios |
|---|---|---|---|---|---|---|
| 1 | 39.266 | 27,7% | 24,3 s | 193 | 232 | 32 |
| 5 | 8.200 | 26,9% | 20,2 s | 50 | 105 | 8 |
| 7 | 2.233 | 38,8% | 11,3 s | 13 | 7 | 0 |
| 8 | 2.456 | 34,6% | 14,9 s | 6 | 2 | 2 |
| 9 | 1.257 | 41,4% | 10,6 s | 3 | 3 | 0 |

- Os que correram bem percebem-se sem contexto; o 7, 8 e 9 dependiam da história anterior.
- Ep. 1 e 5: imagem clara, personagens grandes, uma situação óbvia. Ep. 9: escuro, personagens pequenas.

## Ideia
O prazo do ep. 8 (5.000 em 7 dias ou o Milo cinzento fica com o lugar dele) acabou. Saem DOIS Milos iguais da Zero Zone.
- Percebe-se em 1 s; ecrã dividido azul/rosa = LEFT/RIGHT.
- Não é votação do rumo da história: é um enigma com resposta certa.
- **Resposta (não publicar antes do ep. 11): o da DIREITA é o falso.** Pista 1: olhos brancos ~0,3 s no fim de "zeros can't get out!", enquanto o círculo vermelho puxa o olhar para a esquerda. Pista 2: no ep. 9 o Milo deu TODOS os seguidores à Jade, logo o verdadeiro tem de estar a 0.

## Falas (ordem no vídeo)
1. JADE: Two Milos just walked out… and one of them is FAKE.
2. LEFT: Jade, it's ME! He stole my face!
3. RIGHT: He's LYING! He stole MINE!
4. JADE: What did you give me… the night I got out?
5. LEFT: Everything. Every follower I had.
6. RIGHT: I was… gonna say that!
7. JADE: But you have ZERO. And zeros can't get out!
8. JADE: One of them just slipped. Did you catch it?
9. JADE: LEFT… or RIGHT? Follow — tomorrow, one of them gets ERASED.

## Montar
`python3 cues-draft.py` (tempos provisórios) ou `python3 cues.py jade10.mp3 milo10-left.mp3 milo10-right.mp3` → `python3 mix.py` → `python3 render.py saida.mp4 ../../../remotion/public/milo10-mix.mp3 <seguidores> 30`.
As cenas seguem o `cues.json`: trocar a voz não obriga a mexer nas cenas.

## Ep. 11
Prometido para o dia seguinte: a resposta + um deles é apagado. Abrir com os comentários de quem acertou.
