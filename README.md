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

## Contents

- [The idea](#the-idea)
- [Results](#results)
- [Decisions](#decisions)
- [From a push to the live site](#from-a-push-to-the-live-site)
- [Where to start reading](#where-to-start-reading)
- [Running it locally](#running-it-locally)
- [Repository layout](#repository-layout)

## The idea

I look after systems from the interface to the cloud, and I wanted the site to show that without having to say it in every paragraph. Five stripes draw my initials, and each one stands for a layer.

| Stripe | Layer |
|---|---|
| Green | Interface |
| Light green | API |
| Yellow | Integrations and AI |
| Teal | Database |
| Blue | Cloud |

A colour never changes meaning. On scroll, the stripes come apart and each one ends at the skill it represents. The same colours return in the artwork of each project and in the table that shows what each system runs on.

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

On the live site, which also carries the network and Cloudflare's analytics, performance came out at 97 and 99 in two runs. Accessibility, best practices and SEO scored 100 in both.

## Decisions

### Static pages, without a framework in the browser

The content only changes when I publish, so there is no reason to build a page on every visit. Astro generates all twelve pages, six in each language, and the browser receives finished HTML. The interactive parts are small TypeScript scripts, each kept in the same file as the component it belongs to.

React did little here besides switching themes, copying an email and starting animations, and it cost most of the 162 KB of JavaScript. The price of leaving it is handling the DOM by hand, which is fine at this size and would not be in an application with a lot of state.

### Real page loads that look continuous

Every address is an ordinary page, with no client-side router. The stripes cover the screen, the browser loads the next page underneath, and that page opens them again. A note in `sessionStorage`, read before the first paint, tells the new page to start out covered.

This keeps history, links and the Back button working the way the browser intends. Browsers that support speculation rules also fetch a page while the mouse is over its link, so it is often ready before the click. What needs care is failure. If the next page does not arrive or its script does not run, the stripes still open by themselves.

### Stripes that are calculated

The drawing has to fit any screen and end at pieces of text whose position depends on the language and the font. An image could not do that. [`ribbon.ts`](src/lib/ribbon.ts) takes a line with square corners and returns the path of each stripe. Every corner uses arcs with the same centre and a different radius, which is what keeps five stripes touching through a curve with no gaps or overlaps.

[`HeroRibbon.astro`](src/components/HeroRibbon.astro) measures the title and the list of skills before drawing. As the stripes come down they also get thinner, and an SVG stroke only has one width. That stretch is therefore drawn as a filled outline, calculated from points along the path.

### Animation with what the browser already has

An earlier version of the site used four animation libraries. CSS, the Web Animations API and View Transitions cover everything the site does today, so all four are gone.

Animation is also optional. People who ask their system for less motion get the final state of every drawing, pages change without the stripes, and nothing on the site depends on having seen an animation.

### One typed file of copy per language

All the text lives in [`pt.ts`](src/lib/dictionaries/pt.ts) and [`en.ts`](src/lib/dictionaries/en.ts), and both follow the same TypeScript type. If I add a sentence in one language and forget the other, the type check on the pull request fails.

The pages, the structured data, the sitemap and the Markdown versions are all generated from those files, which means search engines and assistants read the same thing visitors do. The cost is that fixing a typo takes a commit. As I am the only author, a content management system would be one more thing to maintain for no gain.

### Switching language without losing your place

Changing language halfway down a page usually sends people back to the top. Here the other version opens at the passage they were reading.

Saving the scroll position in pixels does not work, because the same paragraph has a different height in each language. [`place.ts`](src/lib/place.ts) saves which block is under the reader's eyes and how much of it has gone by. It relies on both versions having the same blocks in the same order, which holds because they share the same templates.

### Language chosen by the server

Whoever opens the bare address goes to the first language in their browser's list that the site has, or to English. Caddy does this with a temporary redirect that no cache may store, since the answer depends on who is asking. Each language keeps its own address, so a shared link always opens in the language it was sent in.

### A Markdown version for AI assistants

People increasingly ask an assistant about a candidate before opening the site. Every page has a version in Markdown at the same address with `.md` at the end, and an agent that asks for `text/markdown` gets it without changing the address. There is also an `llms.txt` with an index of the pages.

These versions point to the original page as canonical, so they do not compete with it in search results.

### A contact form without a backend

A single form does not justify an API, a database and a server to keep updated. The browser sends the message straight to EmailJS, and its library is only downloaded when someone presses send.

The keys end up in the browser code. They are public by design and only send messages through templates that I control. In return, the form depends on an outside service, so the button right above it copies my email address for anyone who prefers to write directly.

### A font cut to size

The site uses Google Sans Flex, served from its own domain and cut down to the Latin characters, weights and widths that appear on the pages. The file is 61 KB, about a third of the original. While it loads, Arial takes its place with adjusted metrics, so the text does not move when the font arrives.

### A server that fetches its own updates

GitHub Actions builds the image and stores it in the registry. The server checks for a new one every two minutes and installs it. GitHub never holds a key to the server, and the server opens no port to the internet, because traffic reaches it through a Cloudflare tunnel.

The container runs as an ordinary user with every Linux capability removed, and uses about 15 MB of memory. The trade is a wait of up to two minutes for each release and a brief gap while one container replaces the other, which is acceptable for a site like this one.

### Security headers and their limit

The content policy blocks anything that does not come from the site itself, from EmailJS or from Cloudflare's analytics. It still allows inline scripts, which a stricter policy would forbid. The usual answer is a code generated on every visit, and static pages have none. I accepted that because the site never displays anything a visitor typed, which is the way in for that kind of attack.

[Architecture](docs/architecture.md) goes deeper into how each of these parts works.

## From a push to the live site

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

Before the image is stored, the workflow starts it with no Linux capabilities, as on the server, and requests pages, the sitemap, a résumé and the language redirect. An image that builds but does not answer never reaches the registry. [Publishing](docs/publishing.md) has the details.

## Where to start reading

| File | What is in it |
|---|---|
| [`src/lib/ribbon.ts`](src/lib/ribbon.ts) | The geometry of the stripes, in under fifty lines |
| [`src/components/HeroRibbon.astro`](src/components/HeroRibbon.astro) | The opening screen and what happens on scroll |
| [`src/layouts/Base.astro`](src/layouts/Base.astro) | The transition between pages and the theme |
| [`src/lib/place.ts`](src/lib/place.ts) | The reading position across languages |
| [`Caddyfile`](Caddyfile) | Languages, Markdown, cache and security headers |
| [`infra/update.sh`](infra/update.sh) | The update on the server and the way back |

## Running it locally

The project runs on Node 26, the version in `.nvmrc`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site opens at `http://localhost:3000`. The keys in `.env.local` belong to EmailJS and are only needed to send messages through the form.

| Command | What it does |
|---|---|
| `npm run dev` | Opens the site in development mode |
| `npm run build` | Writes the pages to `dist` |
| `npm run preview` | Opens what the build produced |
| `npm run check` | Checks the types |
| `npm run lint` | Checks the code and its accessibility |

The language redirect and the Markdown negotiation belong to Caddy, so they only work in the image. To try them, build it and open `http://localhost:3000`.

```bash
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```

## Repository layout

```text
src/
  components/     parts of the pages, each with its script in the same file
    art/          artwork of each project
  layouts/        shared structure and the transition between pages
  lib/            copy, stripe geometry, SEO and Markdown
    dictionaries/ one file of copy per language
  pages/          addresses of the site, including sitemap, robots and llms.txt
  styles/         stylesheet
public/           files served as they are
scripts/          task that runs before the build
infra/            what is installed on the server
resume/           LaTeX source of the résumés
docs/             architecture, publishing and the images on this page
Caddyfile         server rules
```

The branch and commit conventions are in [CONTRIBUTING](CONTRIBUTING.md).

## License

The code is here to be read. All rights are reserved under the terms of the [LICENSE](LICENSE). The Google Sans Flex font has [its own license](src/fonts/OFL.txt).
