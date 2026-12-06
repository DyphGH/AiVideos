# @milozero_ — estilo "2D premium" (decidido a 06/12/2026)

Personagens 2D da série (`remotion/src/milo-art.js`, sem mudar a arte) com acabamento de cinema:
- **Volume:** luz difusa + especular sobre a silhueta (filtro SVG `lit`), luz principal de cima à esquerda.
- **Rim lights:** contorno azul-ciano de um lado e rosa do outro (vermelho em cenas de alarme: `litRed`).
- **Sombra projetada** no chão + **reflexo** no chão brilhante.
- **Fundo 3D** (`remotion/public/bg3d`) com **profundidade de campo** (desfocado), push-in lento e color grading azul/rosa.
- **Feixes de luz volumétricos** do teto, **pó a flutuar** na luz, vinheta e grão de filme.
- Mundo cinzento quando há 0 seguidores → flash → ganha cor.

```
python3 render.py preview.mp4 30 6 0.5   # saída, fps, segundos, escala
```
Próximo passo: passar estes filtros/camadas para o Remotion (`MiloEp4.tsx`).

## Fundos premium em código (sem IA)
`fundos.html` + `render-fundos.py` geram os cenários com luz de cinema em three.js: chão espelhado (Reflector), nevoeiro, bloom, néons, luar, sombras, cartazes do mundo ("VOTE SKYE", "ZEROS DON'T EXIST", "HOMECOMING 100K") e relógio 23:59.
```
python3 render-fundos.py ../../remotion/public/bg3d hallway   # → hallway-premium.png
```
Próximos cenários a fazer no mesmo estilo: rua à chuva de noite, cantina, fachada da escola ao pôr do sol.
