# Publicação

[Read this in English](publishing.md)

Tudo o que entra na `main` vai para o ar sem passo manual.

1. O [`publish.yml`](../.github/workflows/publish.yml) monta a imagem, sobe um contêiner com ela e pede algumas páginas. Se alguma não responder, a publicação para ali.
2. A imagem vai para o GHCR com duas etiquetas, `latest` e o código do commit.
3. A cada dois minutos, a VPS roda o [`update.sh`](../infra/update.sh). Se houver uma imagem nova, ele troca o contêiner e espera ele ficar saudável.
4. Se a imagem nova não subir em 90 segundos, a anterior volta. A recusada fica anotada, e o servidor não tenta de novo até sair outra.

Mudanças só em `docs/`, em `infra/` ou nos arquivos Markdown da raiz não geram publicação. Os projetos também são Markdown, e mudar um deles publica o site.

## Variáveis

Ficam nas variáveis do repositório, no GitHub, e entram no build da imagem. São chaves públicas do EmailJS, que aparecem no código do navegador de qualquer forma.

| Variável | Uso |
|---|---|
| `PUBLIC_EMAILJS_SERVICE_ID` | Serviço de e-mail |
| `PUBLIC_EMAILJS_TEMPLATE_ID` | Modelo da mensagem |
| `PUBLIC_EMAILJS_PUBLIC_KEY` | Chave pública da conta |

## O que fica no servidor

O conteúdo de `infra/` mora em `/opt/portfolio`. Uma mudança ali precisa ser copiada para o servidor à mão.

O contêiner não publica porta nenhuma. Quem chega até ele é o túnel do Cloudflare, por uma rede do Docker que os dois compartilham.

Para ver o que aconteceu na última troca:

```bash
journalctl -u portfolio.service -n 50
```

## Voltar para uma versão anterior

O caminho normal é reverter o commit na `main`, o que publica a versão de antes em poucos minutos.
