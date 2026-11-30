# Promo do guia "Pause at 0ms: The Complete Playbook" (Hit0Ms)
Vídeo 1080x1920, 30 fps, 24 s: contador de views (6 849 799 em 19 dias), "No filming / No face / No voice", top 3 com views a subir, parede de capas, guia + checklist, "LINK IN BIO".
- `promo.html`: animação em canvas (`renderAt(f)`); tempos de cada cena na tabela `S` (mudar aí para sincronizar com a voz).
- `node render.js test 30 200 …` (frames de teste em test/) · `node render.js video` → video_tmp.mp4 (precisa de playwright e Chrome).
- `python3 audio.py [voz.mp3]` → audio.wav (efeitos; com voz, baixa os efeitos e mete a voz por cima).
- Mux: `ffmpeg -i video_tmp.mp4 -i audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -t 24 out.mp4`
- `a/`: capas (720x1280), frames dos v6 (tijolos) e v7 (comida), fontes e sons.
