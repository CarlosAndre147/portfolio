---
system: mat
title: Proxy Mat
searchTitle: Proxy Mat, a Magic proxy generator
summary: A site that turns a Magic deck list into a PDF of test cards in real size.
role: It started from MtG Proxy Printer, by Bastien Pasdeloup. I have worked on it since November 2026, and the code is open.
stack: [JavaScript, Node.js, SQLite, Docker, GitHub Actions]
drawing: In the browser, the deck list becomes cards, and the cards become the PDF or a test game. Decks are saved right there and work offline. The server keeps a daily copy of the card data in SQLite and syncs the decks of people who sign in.
links:
  - label: Open the site
    url: https://proxy-mat.carlosandrealmeida.dev
  - label: See the code
    url: https://github.com/CarlosAndre147/mtg-proxy-mat
---

A proxy is a card that you print at home to try a deck before you buy the originals. You paste the link or the list of the deck, and you get a PDF with the cards in the right size to cut.

## What I added

[MtG Proxy Printer](https://github.com/BastienPasdeloup/mtg-proxy-printer) already made the PDF. I added several decks on the same sheet, custom cards and play modes to test a deck in the browser.

## Offline and on several devices

Decks are saved in the browser and work without a connection. If you sign in, you see the same decks on another device.

## Light code with tests

It is plain JavaScript, with a small server in Node.js and SQLite, and the PDF is made in the browser itself. There are 107 test files, which run before every push and on every pull request.
