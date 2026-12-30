# Portfolio

[![Publish](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml/badge.svg)](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml)

This is the code behind [www.carlosandrealmeida.dev](https://www.carlosandrealmeida.dev/en), my website. I'm Carlos André, a full stack developer based in Minas Gerais, Brazil.

[Leia em português](README.pt-BR.md)

<a href="https://www.carlosandrealmeida.dev/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-en-dark.png">
    <img src="docs/images/home-en-light.png" alt="Opening screen of the site, with the initials CA drawn by five colour stripes that run down the page">
  </picture>
</a>

## The idea

I look after systems from the interface to the cloud, and I wanted the site to show that without having to say it in every paragraph. Five stripes draw my initials, and each one stands for a layer. On scroll, the stripes come apart and each one ends at the skill it represents. The same colours return in the artwork of each project and in the table that shows what each system runs on.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/systems-en-dark.png">
  <img src="docs/images/systems-en-light.png" alt="Table of projects by layer, with the technology each one uses inside the stripe of that layer">
</picture>

## Results

The site started in Next.js and moved to Astro in December 2026, with the same pages and the same look. These are the Lighthouse results for the home page before and after, simulating a phone, with both versions on the same machine.

| | Next.js | Astro |
|---|---|---|
| Performance | 96 | 100 |
| Largest Contentful Paint | 2.7 s | 1.65 s |
| JavaScript | 162 KB | 17 KB |
| Whole page | 258 KB | 97 KB |

On the live site, performance came out at 97 and 99 in two runs, with 100 for accessibility, best practices and SEO in both.

## Decisions

### Static pages, without a framework in the browser

The content only changes when I publish, so Astro generates all twelve pages ahead of time and the browser receives finished HTML. React did little here besides switching themes, copying an email and starting animations, and it cost most of the 162 KB of JavaScript. Small TypeScript scripts and the browser's own animation APIs do the same work.

The price is handling the DOM by hand, which is fine at this size and would not be in an application with a lot of state.

### Real page loads that look continuous

Every address is an ordinary page, with no client-side router, so history, links and the Back button work the way the browser intends. The stripes cover the screen, the next page loads underneath and opens them again. A note in `sessionStorage`, read before the first paint, tells it to start out covered.

If the next page does not arrive or its script does not run, the stripes still open by themselves.

### Stripes that are calculated

The drawing has to fit any screen and end at pieces of text whose position depends on the language and the font. An image could not do that. [`ribbon.ts`](src/lib/ribbon.ts) takes a line with square corners and returns the path of each stripe. Every corner uses arcs with the same centre and a different radius, which is what keeps five stripes touching through a curve with no gaps or overlaps.

[`HeroRibbon.astro`](src/components/HeroRibbon.astro) measures the title and the list of skills before drawing. As the stripes come down they also get thinner, and an SVG stroke only has one width. That stretch is therefore drawn as a filled outline, calculated from points along the path.

### One typed file of copy per language

All the text lives in [`pt.ts`](src/lib/dictionaries/pt.ts) and [`en.ts`](src/lib/dictionaries/en.ts), and both follow the same TypeScript type. If I add a sentence in one language and forget the other, the type check on the pull request fails.

The pages, the structured data, the sitemap and a Markdown version of each page for AI assistants are generated from those files, so all of them say the same thing. The cost is that fixing a typo takes a commit.

### Switching language without losing your place

Changing language halfway down a page usually sends people back to the top. Here the other version opens at the passage they were reading.

Saving the scroll position in pixels does not work, because the same paragraph has a different height in each language. [`place.ts`](src/lib/place.ts) saves which block is under the reader's eyes and how much of it has gone by. It relies on both versions having the same blocks in the same order, which holds because they share the same templates.

### A server that fetches its own updates

GitHub Actions builds the image and only stores it if the pages respond. The server checks for a new one every two minutes and goes back to the previous one if it does not come up. GitHub never holds a key to the server, and the container publishes no port, because traffic reaches it through a Cloudflare tunnel.

```mermaid
flowchart LR
  A[Pull request] -->|lint, types, build| B[main]
  B --> C[Build the image]
  C -->|pages respond| D[GitHub registry]
  D -->|every 2 minutes| E[Server]
  E --> F{Healthy within 90 s?}
  F -->|yes| G[New version live]
  F -->|no| H[Previous version returns]
```

In return, each release waits up to two minutes and there is a brief gap while one container replaces the other.

[Architecture](docs/architecture.md) covers the rest, from the font to the security headers, and [publishing](docs/publishing.md) details this path.

## Running it locally

It needs Node 26.

```bash
npm install
npm run dev
```

The site opens at `http://localhost:3000`. Sending messages through the form also needs the EmailJS keys described in `.env.example`.

## License

The code is here to be read. All rights are reserved under the terms of the [LICENSE](LICENSE). The Google Sans Flex font has [its own license](src/fonts/OFL.txt).
