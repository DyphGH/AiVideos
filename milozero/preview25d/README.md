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
