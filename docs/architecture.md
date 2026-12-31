# Architecture

[Leia em português](architecture.pt-BR.md)

The site is a set of finished pages. The Astro build writes everything to `dist`, and all that runs in production is Caddy serving those files. There is no database and no application code on the server.

## Copy

Each project is a Markdown file in [`src/content/cases`](../src/content/cases). The folder is the language and the file name is the address, so `en/mcp-server.md` is served at `/en/mcp-server`. The top of the file has the title, the summary, his part in the project and the technologies, and [`content.config.ts`](../src/content.config.ts) checks that nothing is missing.

The home page and the interface are in [`src/lib/dictionaries`](../src/lib/dictionaries), one file per language, and the `Dictionary` type keeps both in the same shape.

The pages, the structured data, the sitemap, `llms.txt`, the Markdown versions and the sharing images all read from those files.

## Sitemap dates

The sitemap says when each page last changed. Before the build, [`content-dates.ts`](../scripts/content-dates.ts) compares the copy of each page with the record in `content-dates.json` and only updates the dates of the ones that changed.

The file is left alone during publishing, because the change would never make it back to the repository. Whoever edits the copy runs the build locally and includes that file in the commit. If someone forgets, the page goes out with no date, which is better than a wrong one.

## Stripes and drawings

[`layers.ts`](../src/lib/layers.ts) says which of the five stripes each project has, and which stripe each technology belongs to. A technology with no stripe stops the build. [`ribbon.ts`](../src/lib/ribbon.ts) turns a line with square corners into parallel stripes with round ones.

On wide screens [`HeroRibbon.astro`](../src/components/HeroRibbon.astro) draws the initials. On phones and tablets the stripes are thinner and start in [`Corner.astro`](../src/components/Corner.astro), where each one leaves its name. [`Ribbon.astro`](../src/components/Ribbon.astro) is the straight part beside the text, and [`ClosingRibbon.astro`](../src/components/ClosingRibbon.astro) is the curve at the end.

They are separate elements, so all of them are measured from the right side of the page, in whole pixels, and each one goes 2 pixels under the next. Without this, some screens show a small step or a thin line where two of them meet.

[`art.ts`](../src/lib/art.ts) has the picture of each project, made with the stripes that the project has. [`Picture.astro`](../src/components/Picture.astro) puts it on the pages, and the sharing images use the same shapes. [`motion.ts`](../src/lib/motion.ts) draws the stripes when the picture comes into view and moves the shapes marked with `part`. Without JavaScript, or for people who ask for less motion, the picture is still.

[`drawings.ts`](../src/lib/drawings.ts) has the drawing that shows how each system works, with the labels in both languages. A stripe is what goes through the steps, in the colour of the layer that does the work, and a white collar around it is a check that only lets some through. The description for screen readers is in the `drawing` field of the Markdown file.

[`og/[name].png.ts`](../src/pages/og/%5Bname%5D.png.ts) makes the sharing images during the build. It uses resvg in WebAssembly and the two TrueType files in `src/fonts`, because the build image has no fonts installed.

## Moving between pages

Every address is a real page, loaded by the browser in the usual way. A CSS view transition joins one page to the next, and the title and the picture of the project move from the list to the top of its page. Browsers without it, and people who ask for less motion, get an ordinary page change.

When the language changes, [`place.ts`](../src/lib/place.ts) remembers which section was being read and how much of it had gone by. The copy has a different length in each language, so a position in pixels would land in the wrong place.

## Theme

A short script at the top of the HTML applies the theme before the first paint, so the page never flashes in the wrong colour. With no saved choice, the system preference applies, and choosing the theme the system already uses clears the saved one.

## Language and Markdown

The [`Caddyfile`](../Caddyfile) handles whatever depends on who is asking. Visitors who arrive at the root go to the first language in their browser's list that the site has, or to English. The same applies to a project opened without a language in its address.

The projects have an address in each language. The English ones used to be in Portuguese, and the old addresses redirect to the new ones. A new Portuguese address goes into the same list in the `Caddyfile`.

Every page also exists in Markdown, at the same address ending in `.md`. An agent that asks for `text/markdown` in the `Accept` header gets that version without changing the address.

## Font

The file in `src/fonts` is a subset of Google Sans Flex with the Latin characters, rounded corners, weights from 400 to 740 and widths from 100 to 108. A CSS value outside those ranges needs a new subset.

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
