# Regras deste repositório (AiVideos)

Arrumado a 01/01/2027. Se dois ficheiros disserem coisas diferentes, manda a regra com a data mais recente. As versões antigas estão em `agentes/arquivo/` (não ler, salvo se for preciso).

## Abrir sem gastar
O repositório inteiro pesa mais de 4 GB por causa dos vídeos. Para ler regras ou programar, fazer a cópia leve (cerca de 1 MB):
```
git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/DyphGH/AiVideos && cd AiVideos
git sparse-checkout set --no-cone '/*.md' '/agentes/' '!/agentes/arquivo/' '/hit0ms/*.md' '/hit0ms/aprox/*' '!/hit0ms/aprox/v*/' '/hit0ms/aprox/comum/' '/milozero/*.md'
git checkout -q main
```
Juntar depois só a pasta precisa: `git sparse-checkout add /hit0ms/aprox/v97-*/`.

## Que ficheiro ler (só o do trabalho em mãos)
| Trabalho | Ler |
|---|---|
| Agendar, mudar ou cancelar um post | `agentes/agendar.md` |
| Plano da Hit 0 Ms (vídeos, mensagens, imagens do mês) | `agentes/plano-variado.md`, só até à primeira linha `---` |
| Fazer um vídeo ou imagem da Hit 0 Ms | `hit0ms/aprox/README.md`, secção mais recente |
| Episódio do Milo | `milozero/REGRAS.md` |
| Confirmar o dia / responder a comentários | `agentes/manha-09h.txt` / `agentes/primeira-hora.txt` |

## Estado dos canais
- **Hit 0 Ms**: ativo. 2 vídeos por dia (15:00 e 18:00) e 2 imagens no Facebook (12:00 e 21:00).
- **Milo Zero**: o Daniel pensa passar a conta para o jogo Shuttle Rush (26/12/2026). Confirmar com ele antes de fazer episódios novos.
- **2 Factos**: parado, o Daniel desistiu (26/12/2026). **Oficina**: parada.
- A tarefa automática das 09:00 está em pausa. As três dos comentários foram apagadas a 02/01/2027, a pedido do Daniel. Não voltar a ligar nem criar nenhuma sem ele pedir.

## Regras de sempre
- Ver o que já existe antes de criar. O que for novo (código, roteiros, capas, sons) entra com commit + push para `main`.
- MP4 finais só entram quando o Daniel pedir, ou quando pedir para agendar (o agendador precisa de um link público).
- A mesma rede nunca é agendada no agendador próprio e no Metricool.
- Hit 0 Ms: 10 s certos, 4 níveis, loop perfeito, sem música, sem repetir cenas já publicadas.
- Nunca gerar vídeos com o Higgsfield.
- Ver sempre o primeiro frame, os primeiros 3 s, a duração e os ecrãs parados antes de entregar.
- Conteúdo feito com IA vai marcado como tal. Nada de marcas, logótipos ou personagens conhecidas.
- Este repositório é público: nunca pôr aqui chaves, tokens, palavras-passe ou dados pessoais.
- Depois de mudar `remotion/art-src/*.js`, correr `sh build-art.sh`. Legendas da 2 Factos: `factos-canvas/align3.py`; do Milo: `align3.py` e depois `align4.py`.
