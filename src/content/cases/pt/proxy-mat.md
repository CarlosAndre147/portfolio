---
system: mat
title: Proxy Mat
searchTitle: Proxy Mat, gerador de proxies de Magic
summary: Site que transforma a lista de um deck de Magic num PDF de cartas de teste em tamanho real.
role: Partiu do MtG Proxy Printer, de Bastien Pasdeloup. Trabalho nele desde novembro de 2026, e o código é aberto.
stack: [JavaScript, Node.js, SQLite, Docker, GitHub Actions]
drawing: No navegador, a lista do deck vira cartas, e as cartas viram o PDF ou uma partida de teste. Os decks ficam salvos ali mesmo e funcionam sem conexão. O servidor guarda uma cópia diária dos dados das cartas em SQLite e sincroniza os decks de quem entra com uma conta.
links:
  - label: Abrir o site
    url: https://proxy-mat.carlosandrealmeida.dev
  - label: Ver o código
    url: https://github.com/CarlosAndre147/mtg-proxy-mat
---

Proxy é uma carta impressa em casa para experimentar um deck antes de comprar as originais. A pessoa cola o link ou a lista do deck e recebe um PDF com as cartas no tamanho certo para recortar.

## O que acrescentei

O [MtG Proxy Printer](https://github.com/BastienPasdeloup/mtg-proxy-printer) já montava o PDF. Acrescentei vários decks na mesma folha, cartas personalizadas e modos de jogo para testar o deck no navegador.

## Sem conexão e em vários aparelhos

Os decks ficam salvos no navegador e funcionam sem internet. Quem entra com uma conta vê os mesmos decks em outro aparelho.

## Código leve e testado

É JavaScript puro, com um servidor pequeno em Node.js e SQLite, e o PDF é montado no próprio navegador. São 107 arquivos de teste, que rodam antes de cada push e em cada pull request.
