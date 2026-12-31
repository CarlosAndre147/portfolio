---
system: mat
title: Proxy Mat
searchTitle: Proxy Mat, a Magic proxy generator
summary: It turns a Magic deck list into a PDF of proxies in real size.
role: It started from MtG Proxy Printer, by Bastien Pasdeloup. I have worked on it since November 2026, and the code is open.
stack: [JavaScript, Node.js, SQLite, Docker, GitHub Actions]
drawing: In the browser, the deck list becomes cards, and the cards become the PDF or a test game. Decks are saved right there and work offline. The server keeps a daily copy of the card data in SQLite and syncs the decks of people who sign in.
links:
  - label: Open the site
    url: https://proxy-mat.carlosandrealmeida.dev
  - label: See the code
    url: https://github.com/CarlosAndre147/mtg-proxy-mat
---

A proxy is a test card that you print at home to try a deck before you buy the originals. [MtG Proxy Printer](https://github.com/BastienPasdeloup/mtg-proxy-printer) already made the PDF. I added several decks on the same sheet, custom cards, play modes to test a deck in the browser and sync between devices.

## No framework

It is plain JavaScript, with a small server in Node.js and SQLite. The PDF is made in the browser, so printing costs the server nothing.

## The same deck on two devices

Everything is saved in the browser first and works without a connection. When a deck changed on two devices, the versions are merged card by card, and neither one deletes the other.

## 107 test files

They run before every push and again on every pull request.
