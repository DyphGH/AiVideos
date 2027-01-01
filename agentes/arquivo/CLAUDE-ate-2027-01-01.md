# Regras deste repositório (AiVideos)

- Este repositório é a fonte de verdade dos vídeos do Daniel (2 Factos + 30 dias pra salvar a oficina).
- Antes de criar ou mudar um vídeo, ver primeiro o que já existe aqui (`remotion/art-src`, `remotion/src`, `roteiros/`, `capas/`, `sfx/`).
- Tudo o que for criado de novo (código/arte, composições, vozes, roteiros, capas, sons) vai para este repositório: commit + push para `main` no fim de cada trabalho.
- **Agendar, mudar ou cancelar posts: ler primeiro `agentes/agendar.md`.** Diz que redes saem pelo agendador próprio do Daniel e quais ainda saem pelo Metricool. Nunca pôr a mesma rede nos dois.
- Os MP4 finais só vão para o git quando o Daniel pedir explicitamente (pasta `videos/`) ou quando pedir para agendar o vídeo, porque o agendador precisa de um link público; por defeito vão para a pasta do PC `AiVideos\videos\...` (2-factos / oficina / stories).
- Depois de mudar `remotion/art-src/*.js`, correr `sh build-art.sh` para regenerar `remotion/src/art.js`.
- Regras de conteúdo (hook, retenção, duração) estão na memória do utilizador (`/topics/shorts-regras.md`).

## Rotina diária (pedido do Daniel a 28/11/2026 — substitui as regras anteriores de publicação e agentes)
- Só existe UMA tarefa de trabalho: às **09:00** (`agentes/manha-09h.txt`). Vê o que está a dar certo e:
  - 3 posts em imagem (desafios) no **Facebook da Hit0Ms** às **12:00, 15:00 e 18:00**;
  - vídeo **Hit0Ms às 12:00** + story com link às 12:30;
  - vídeo **Hit0Ms às 18:00** + story com link às 18:30 (por ter story, sai como REEL normal no IG);
  - guião da **2 Factos para as 12:30** (só a ideia/guião; o Daniel gera a voz e manda o MP3 numa conversa, e aí faz-se o vídeo).
  - Hit0Ms: Instagram REEL + Facebook REEL + TikTok + YouTube. 2 Factos: Instagram TRIAL_REEL + Facebook REEL + TikTok + YouTube + story com link (+30 min).
- Comentários: só na **primeira hora de cada vídeo**, a cada ~25 min (`agentes/primeira-hora.txt`; tarefas às 12:25, 12:50, 13:20, 18:25, 18:50, modelo Haiku).
- Não há Oficina nem rondas extra (poupar limite). As tarefas leem as instruções do GitHub em cada execução: para mudar o comportamento, muda os ficheiros em `agentes/`.
- **Hit0Ms: SEMPRE 10 s certos e no estilo dos que bombaram no Facebook — ler `hit0ms/ESTILO-FB.md` antes de cada vídeo.**
- Hit0Ms tem dois formatos: "queda" (`hit0ms/engine/vNN`) e "aprox" 3D (`hit0ms/aprox`, ver README).
- Legendas da 2 Factos: sempre sincronizadas com a voz via `factos-canvas/align3.py`. Nunca dividir a linha em partes iguais.
- **Hit0Ms: não repetir (pedido do Daniel a 17/12/2026).** Mecânicas, objetos, imagens e Trial Reels seguem `agentes/plano-variado.md`, que manda sobre as horas e formatos acima.
