# Architecture

[Leia em português](architecture.pt-BR.md)

The site is a set of finished pages. The Astro build writes everything to `dist`, and all that runs in production is Caddy serving those files. There is no database and no application code on the server.

## Copy

Each project is a Markdown file in [`src/content/cases`](../src/content/cases). The folder is the language and the file name is the address, so `en/mcp-server.md` is served at `/en/mcp-server`. The top of the file has the title, the summary, the technologies and the systems it talks to, and [`content.config.ts`](../src/content.config.ts) checks that nothing is missing.

The home page and the interface are in [`src/lib/dictionaries`](../src/lib/dictionaries), one file per language, and the `Dictionary` type keeps both in the same shape.

The pages, the structured data, the sitemap, `llms.txt`, the Markdown versions and the sharing images all read from those files.

## Sitemap dates

The sitemap says when each page last changed. Before the build, [`content-dates.ts`](../scripts/content-dates.ts) compares the copy of each page with the record in `content-dates.json` and only updates the dates of the ones that changed.

The file is left alone during publishing, because the change would never make it back to the repository. Whoever edits the copy runs the build locally and includes that file in the commit. If someone forgets, the page goes out with no date, which is better than a wrong one.

## Plan and drawings

[`plan.ts`](../src/lib/plan.ts) has the rooms, the walls and the openings of the floor plan, once for wide screens and once for phones. [`Plan.astro`](../src/components/Plan.astro) draws the large one, with the links, and the small one at the top of each project page. The technology section uses the same rooms and fills in the ones that use each technology.

[`drawings.ts`](../src/lib/drawings.ts) has the drawing of each project, with the labels in both languages. An opening is where the data passes, and a door with its leaf is a check that only lets some through. The description for screen readers is in the `drawing` field of the Markdown file.

[`og/[name].png.ts`](../src/pages/og/%5Bname%5D.png.ts) makes the sharing images during the build, from the same plan. It uses resvg in WebAssembly and the two TrueType files in `src/fonts`, because the build image has no fonts installed.

## Moving between pages

Every address is a real page, loaded by the browser in the usual way. A CSS view transition joins one page to the next, and the plan of the home page shrinks to the corner of the project page. Browsers without it, and people who ask for less motion, get an ordinary page change.

When the language changes, [`place.ts`](../src/lib/place.ts) remembers which section was being read and how much of it had gone by. The copy has a different length in each language, so a position in pixels would land in the wrong place.

## Theme

A short script at the top of the HTML applies the theme before the first paint, so the page never flashes in the wrong colour. With no saved choice, the system preference applies, and choosing the theme the system already uses clears the saved one.

## Language and Markdown

The [`Caddyfile`](../Caddyfile) handles whatever depends on who is asking. Visitors who arrive at the root go to the first language in their browser's list that the site has, or to English. The same applies to a project opened without a language in its address.

The projects have an address in each language. The English ones used to be in Portuguese, and the old addresses redirect to the new ones. A new Portuguese address goes into the same list in the `Caddyfile`.

Every page also exists in Markdown, at the same address ending in `.md`. An agent that asks for `text/markdown` in the `Accept` header gets that version without changing the address.

## Font

The file in `src/fonts` is a subset of Archivo with the Latin characters, weights from 400 to 700 and widths from 100 to 112. A CSS value outside those ranges needs a new subset.

While it loads, the text uses Arial adjusted to the same metrics, and nothing moves when the fonts swap.

## Résumé

The two PDFs offered on the site come from the files in [`resume`](../resume), written in LaTeX. The site build does not generate them. After changing the text, build the PDFs with [Tectonic](https://tectonic-typesetting.github.io) and include both in the commit.

```bash
tectonic -X compile resume/pt.tex -o public && mv public/pt.pdf public/Carlos-Andre-de-Almeida-Curriculo.pdf
tectonic -X compile resume/en.tex -o public && mv public/en.pdf public/Carlos-Andre-de-Almeida-Resume.pdf
```

## Security

Caddy sends a content policy that only accepts scripts from the site itself and from Cloudflare's analytics. Scripts written in the HTML are allowed, because the pages are static and there is no way to generate a code per visit.

The container runs with no special permissions, as an ordinary user and with no published port.
