# Portfolio

[![Publish](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml/badge.svg)](https://github.com/CarlosAndre147/portfolio/actions/workflows/publish.yml)

This is the code behind [www.carlosandrealmeida.dev](https://www.carlosandrealmeida.dev/en), my website. I'm Carlos André, a full stack developer based in Minas Gerais, Brazil.

[Leia em português](README.pt-BR.md)

<a href="https://www.carlosandrealmeida.dev/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-en-dark.png">
    <img src="docs/images/home-en-light.png" alt="Home page of the site, with five coloured stripes that draw the letters C and A and go down beside the list of projects">
  </picture>
</a>

## The idea

I work on a system from the screen to the server, so the site has a stripe for each of those parts. There is one for the interface, the API, the database, the integrations and the server. On the home page the five of them draw my initials and go down beside the text.

The page of a project only has the stripes of the parts I worked on. Merging two databases has a single yellow one, and the sales platform has all five. The same colours make the picture of each project, the drawing that shows how it works and the list of technologies.

## Decisions

### Finished pages, without a framework in the browser

The content only changes when I publish, so Astro writes every page ahead of time and the browser receives finished HTML. The scripts that are left switch the theme, copy my email, send the form and keep the reading position. Handling the DOM by hand is fine at this size and would not be in an application with a lot of state.

### Drawings written as data

The stripes come from a list of points in [`ribbon.ts`](src/lib/ribbon.ts), which works out the five parallel lines and their corners. The picture of each project is made with them in [`art.ts`](src/lib/art.ts). The drawings that show how the systems work are lists of steps and paths in [`drawings.ts`](src/lib/drawings.ts). Astro turns all of it into SVG during the build. A small script in [`motion.ts`](src/lib/motion.ts) draws each picture when it comes into view and gives it a gesture.

The words inside the drawings are real text, so they change with the language and can be selected. The cost is that I place every step of a new drawing by hand.

### One Markdown file per project and language

Each project is a file in [`src/content/cases`](src/content/cases). The two languages are written separately, and neither is a translation of the other. The build stops if a project is missing in one language, or if the two versions do not have the same sections, technologies and links.

The pages, the structured data, the sitemap and the sharing images all come from those files, so they say the same thing.

### Switching language without losing your place

Changing language halfway down a page usually sends people back to the top. Here the other version opens at the section they were reading.

Saving the scroll position in pixels does not work, because the texts have different lengths. [`place.ts`](src/lib/place.ts) saves which section is under the reader's eyes and how much of it has gone by.

### A server that fetches its own updates

GitHub Actions builds the image and only stores it if the pages respond. The server checks for a new one every two minutes and goes back to the previous one if it does not come up. GitHub never holds a key to the server, and the container publishes no port, because traffic reaches it through a Cloudflare tunnel.

```mermaid
flowchart LR
  A[Pull request] -->|lint, types, build, addresses| B[main]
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
