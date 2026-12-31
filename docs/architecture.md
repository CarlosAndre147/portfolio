# Architecture

[Leia em português](architecture.pt-BR.md)

The site is a set of finished pages. The Astro build writes everything to `dist`, and all that runs in production is Caddy serving those files. There is no database and no application code on the server.

## Copy

The copy lives in [`src/lib/dictionaries`](../src/lib/dictionaries), one file per language, and the `Dictionary` type keeps both in the same shape. A missing translation breaks the type check.

The pages, the structured data, the sitemap, `llms.txt` and the Markdown versions all read from those files. Changing a sentence there changes it across the whole site.

The sharing images in `public/og` are the exception. Their titles are drawn into the picture, so they have to be redone when a title changes.

## Sitemap dates

The sitemap says when each page last changed. Before the build, [`content-dates.ts`](../scripts/content-dates.ts) compares the copy of each page with the record in `content-dates.json` and only updates the dates of the ones that changed.

The file is left alone during publishing, because the change would never make it back to the repository. Whoever edits the copy runs the build locally and includes that file in the commit. If someone forgets, the page goes out with no date, which is better than a wrong one.

## Stripes

[`ribbon.ts`](../src/lib/ribbon.ts) takes a line with square corners and returns the path of each stripe, shifted sideways. The arcs at each corner share the same centre, so the five stripes stay in contact through the curves too.

On the opening screen, [`HeroRibbon.astro`](../src/components/HeroRibbon.astro) measures the title and the list of skills before drawing. That makes the drawing fit any screen, and each thread ends level with the item of its colour. The project artworks have a fixed size and are already drawn in the HTML.

## Moving between pages

Every address is a real page, loaded by the browser in the usual way. The sense of continuity comes from [`Base.astro`](../src/layouts/Base.astro).

When someone clicks a link with `data-stripe`, the stripes cover the screen and the page leaves a note in `sessionStorage`. The next page reads the note before its first paint, starts out covered and opens the stripes. If the script fails, a CSS animation uncovers the screen after four seconds.

When the language changes, [`place.ts`](../src/lib/place.ts) remembers which block was being read and how much of it had gone by. The copy has a different length in each language, so a position in pixels would land in the wrong place.

## Theme

A short script at the top of the HTML applies the theme before the first paint, so the page never flashes in the wrong colour. With no saved choice, the system preference applies.

## Language and Markdown

The [`Caddyfile`](../Caddyfile) handles whatever depends on who is asking. Visitors who arrive at the root go to the first language in their browser's list that the site has, or to English. The same applies to a project opened without a language in its address.

Every page also exists in Markdown, at the same address ending in `.md`. An agent that asks for `text/markdown` in the `Accept` header gets that version without changing the address.

## Font

The file in `src/fonts` is a subset of Google Sans Flex with the Latin characters, weights from 400 to 740 and widths from 100 to 108. A CSS value outside those ranges needs a new subset.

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
