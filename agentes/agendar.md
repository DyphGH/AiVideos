# Agendar publicações (regra do Daniel, 01/01/2027)

O Daniel está a trocar o Metricool pelo agendador dele, que não se paga: o programa `stats-pessoais`, na conta Cloudflare dele. Lê este ficheiro **sempre que fores agendar, mudar ou cancelar um post**.

## Quem publica o quê

Esta tabela manda.

**Estado a 01/01/2027:** o ensaio do YouTube passou (envio em privado e apagado). Falta ver o primeiro vídeo a ficar público. Até esta linha ser atualizada, confirmar alguns minutos depois da hora marcada que o `passo` está `publicado`, e avisar o Daniel se não estiver.

| Conta | YouTube | Instagram | Facebook | TikTok |
|---|---|---|---|---|
| Hit 0 Ms (`hit0ms`) | **agendador próprio** | Metricool | Metricool | Metricool |
| Milo Zero (`milozero_`) | não tem | Metricool | Metricool | não tem |
| 2 Factos | Metricool | Metricool | Metricool | Metricool |

- Instagram e Facebook da Hit 0 Ms e do Milo passam para o agendador próprio quando a app da Meta estiver publicada e um post de teste tiver saído bem.
- Stories com sticker de link continuam no Metricool (`autoPublish:false`), porque o sticker é posto à mão.

## Regras

1. **Nunca a mesma rede nos dois lados.** Um vídeo da Hit 0 Ms são dois agendamentos à mesma hora: Metricool com Instagram, Facebook e TikTok (sem `youtube` nos providers) e agendador próprio com o YouTube.
2. **Antes de agendar, ver os dois**: `getScheduledPosts` no Metricool e a tabela `agenda`. Se o YouTube desse vídeo já estiver num deles, não o pôr no outro.
3. **O vídeo precisa de um link público** que acabe em `.mp4`. Quando o Daniel pede para agendar, o MP4 vai para `videos/` neste repositório e usa-se o link com o SHA do commit: `https://raw.githubusercontent.com/DyphGH/aivideos/<SHA>/videos/...mp4`. Sem espaços no nome.
4. **Agendar com pelo menos 30 minutos de folga.** O vídeo é enviado em privado 24 minutos antes e fica público à hora marcada. Se faltar menos, ainda sai, mas pode atrasar-se.
5. **Conferir depois de agendar** (consulta em baixo) e dizer ao Daniel a hora de Lisboa e as redes.
6. O primeiro comentário sai sozinho, mas **não fica fixado**: fixar é à mão, no telemóvel. Avisar o Daniel.
7. Se der erro, não repetir às cegas: ver primeiro na rede se o post saiu.
8. Nunca pedir, ler ou escrever chaves, tokens ou palavras-passe. Já estão guardados na Cloudflare.

## Como se agenda no agendador próprio

Com o conector **Cloudflare**, ferramenta `execute` (`truncate:false`). A base de dados D1 chama-se `stats-pessoais`.

```js
async () => {
  const dbs = (await cloudflare.request({ method: 'GET', path: `/accounts/${accountId}/d1/database`, query: { name: 'stats-pessoais' } })).result;
  const db = dbs.find(d => d.name === 'stats-pessoais').uuid;
  const q = async (sql, params = []) => (await cloudflare.request({ method: 'POST', path: `/accounts/${accountId}/d1/database/${db}/query`, body: { sql, params } })).result[0].results;
  return q(
    "INSERT INTO agenda(id,conta,quando,texto,comentario,media,titulo,ia,tipo_yt,criado) VALUES(?,?,?,?,?,?,?,?,?,?) RETURNING id,quando,estado",
    [
      'hit0ms-v52-20270104',             // id único: nome do vídeo + data
      'hit0ms',                          // conta
      '2027-01-04T18:00:00.000Z',        // hora em UTC (ver em baixo)
      'Legenda com #hashtags',           // descrição no YouTube
      'Primeiro comentário',             // '' se não houver
      JSON.stringify(['https://raw.githubusercontent.com/DyphGH/aivideos/<SHA>/videos/hit0ms/nome.mp4']),
      'Título do vídeo #shorts',         // até 90 caracteres
      '1',                               // 1 = conteúdo feito com IA
      'SHORT',                           // tipo_yt
      new Date().toISOString(),
    ]);
}
```

**Hora:** a coluna `quando` é sempre UTC. Em Lisboa é igual no inverno; no verão (último domingo de março ao último domingo de outubro) tira-se 1 hora: 18:00 em Lisboa = `17:00:00.000Z`.

**Quando o Instagram e o Facebook passarem para cá:** juntam-se as colunas `tipo_ig` (`REEL`, `TRIAL_REEL`, `POST`, `STORY`), `tipo_fb` (`REEL`, `POST`, `STORY`) e `capa` (link `.jpg`, só para Reels do Instagram). Um só ficheiro por post.

## Conferir, pausar e cancelar

```sql
-- o que está marcado e como correu
SELECT a.id, a.conta, a.quando, a.estado, a.titulo, e.rede, e.passo, e.url, e.erro, e.comentado
FROM agenda a LEFT JOIN envio e ON e.agenda = a.id
WHERE a.quando >= datetime('now','-3 day') ORDER BY a.quando;

-- pausar ('pausa'), retomar ('agendado') ou cancelar ('cancelado'), só se ainda não saiu
UPDATE agenda SET estado = 'pausa'
WHERE id = ? AND id NOT IN (SELECT agenda FROM envio WHERE passo IN ('a_publicar','publicado'));
```

- `passo`: `pendente` → `a_enviar` → `a_processar` → `a_publicar` → `publicado`, ou `erro` (o motivo está em `erro`). Sem linha em `envio`, ainda não chegou a hora de preparar.
- `comentado`: 1 = feito, 0 ou 3 = a tratar, 2 = falhou.
- Passadas mais de 3 horas da hora marcada, já não sai.
- Mudar a hora, a legenda ou o vídeo também se faz na página **Mesa do Daniel** (botão "Novo post" ou editar). É a forma mais segura depois de o envio ter começado.
- Se um vídeo do YouTube for cancelado depois de ter sido enviado, fica privado no canal: avisar o Daniel para o apagar no YouTube Studio.

## Se o agendador próprio falhar

Agendar o YouTube no Metricool como antes, **depois** de pôr o post a `cancelado` na `agenda`, e avisar o Daniel. Não cancelar o Metricool nem o Windsor sem ele pedir.
