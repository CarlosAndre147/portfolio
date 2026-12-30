# How this repository works

[Leia em português](CONTRIBUTING.pt-BR.md)

This is a personal project, but every change follows the same path. Corrections and suggestions are welcome as issues, in English or Portuguese.

## Branches

`main` is what is live. Each change leaves it on a branch with a short name that states the subject, such as `language-switch`, and comes back through a pull request. Merging squashes everything into one commit, which keeps the history in a straight line.

## Commits

Messages follow [Conventional Commits](https://www.conventionalcommits.org/en). They are written in English, with the verb in the imperative and no full stop at the end.

```text
fix: tighten the empty space between sections on mobile
```

| Type | When to use it |
|---|---|
| `feat` | Visitors get something new |
| `fix` | Something that was wrong now works |
| `refactor` | The code changes and the site stays the same |
| `docs` | Only the documentation changes |
| `ci` | Image build and publishing |
| `chore` | Dependencies, files and configuration |

The body is optional. When there is one, it explains the reason for the change.

## Pull requests

The title follows the same convention, because it becomes the commit message on `main`. The text says what changes for visitors and how it was checked.

[`check.yml`](.github/workflows/check.yml) runs the linter, the type check and the build on every pull request. The same commands work locally:

```bash
npm run lint
npm run check
npm run build
```

Changes to the copy also include the `src/lib/content-dates.json` that the build updates. The reason is in [architecture](docs/architecture.md#sitemap-dates).
