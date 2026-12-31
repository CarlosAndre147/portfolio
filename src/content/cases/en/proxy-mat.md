---
system: mat
title: Proxy Mat
searchTitle: Proxy Mat, a Magic proxy generator
summary: It turns a Magic deck list into a PDF of proxies in real size and lets you test the deck in the browser.
role: It started from MtG Proxy Printer, by Bastien Pasdeloup. I have worked on it since November 2026, and the code is public.
room: Proxy Mat
note: Public code
stack: [JavaScript, Node.js, SQLite, Docker, GitHub Actions]
drawing: In the browser, the deck list becomes cards, and the cards become the PDF or a test game. Decks are saved right there and work offline. The server keeps a daily copy of the card data in SQLite and syncs the decks of people who sign in.
links:
  - label: Open the site
    url: https://proxy-mat.carlosandrealmeida.dev
  - label: See the code
    url: https://github.com/CarlosAndre147/mtg-proxy-mat
---

A proxy is a test card that you print at home to try a deck before you buy the originals. You paste the link or the list of the deck, and you get a PDF with the cards in the right size to cut.

The project started from [MtG Proxy Printer](https://github.com/BastienPasdeloup/mtg-proxy-printer), by Bastien Pasdeloup, which already made the PDF. I added several decks on the same sheet, custom cards, play modes to test a deck in the browser, offline use and sync between devices.

## No framework

It is plain JavaScript, with a small server in Node.js and SQLite. The PDF is made in the browser, so printing costs the server nothing.

The server keeps a daily copy of the data from Scryfall, the card database that the community uses. Anything that has to come from outside waits in a queue, to respect the request limit of each service.

## The same deck on two devices

Everything is saved in the browser first. A service worker keeps the site, the decks and the PDF working without a connection. If you sign in, you see the same decks on another device. When a deck changed in both places, the two versions are merged card by card, and neither one deletes the other.

## Tests and releases

The 107 test files run before every push and on every pull request. GitHub Actions builds the image and stores it in GHCR. The server looks for a new image, replaces the container and goes back to the previous one if it does not start.
