# Como este repositório funciona

Este é um projeto pessoal, mas toda mudança passa pelo mesmo caminho. Correções e sugestões são bem-vindas por issue.

## Branches

A `main` é o que está no ar. Cada mudança sai dela numa branch com um nome curto que diz o assunto, como `troca-de-idioma`, e volta por pull request. O merge junta tudo num commit só, e o histórico fica em linha reta.

## Commits

As mensagens seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br), em português, com o verbo no presente e sem ponto no fim.

```text
fix: reduz os espaços vazios entre as seções no celular
```

| Tipo | Quando usar |
|---|---|
| `feat` | Quem visita o site ganha algo novo |
| `fix` | Algo que estava errado passa a funcionar |
| `refactor` | O código muda e o site continua igual |
| `docs` | Só a documentação muda |
| `ci` | Montagem da imagem e publicação |
| `chore` | Dependências, arquivos e configuração |

O corpo é opcional. Quando existe, explica o motivo da mudança.

## Pull requests

O título segue o mesmo padrão, porque vira a mensagem do commit na `main`. O texto conta o que muda para quem visita o site e como foi conferido.

O [`verificar.yml`](.github/workflows/verificar.yml) roda o lint, a conferência de tipos e o build em cada pull request. Os mesmos comandos funcionam na sua máquina:

```bash
npm run lint
npm run check
npm run build
```

Quem mexe nos textos também inclui o `src/lib/content-dates.json` que o build atualiza. O motivo está na [arquitetura](docs/arquitetura.md#datas-do-sitemap).
