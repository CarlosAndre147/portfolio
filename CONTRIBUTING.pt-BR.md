# Como este repositório funciona

[Read this in English](CONTRIBUTING.md)

Este é um projeto pessoal, mas toda mudança passa pelo mesmo caminho. Correções e sugestões são bem-vindas por issue, em português ou em inglês.

## Branches

A `main` é o que está no ar. Cada mudança sai dela numa branch com um nome curto que diz o assunto, como `language-switch`, e volta por pull request. O merge junta tudo num commit só, e o histórico fica em linha reta.

## Commits

As mensagens seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br), em inglês, com o verbo no imperativo e sem ponto no fim.

```text
fix: tighten the empty space between sections on mobile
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

O [`check.yml`](.github/workflows/check.yml) roda o lint, a conferência de tipos e o build em cada pull request. Os mesmos comandos funcionam na sua máquina:

```bash
npm run lint
npm run check
npm run build
```

Quem mexe nos textos também inclui o `src/lib/content-dates.json` que o build atualiza. O motivo está na [arquitetura](docs/architecture.pt-BR.md#datas-do-sitemap).
