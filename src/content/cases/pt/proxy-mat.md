---
system: mat
title: Proxy Mat
searchTitle: Proxy Mat, gerador de proxies de Magic
summary: Transforma a lista de um deck de Magic num PDF de proxies em tamanho real e deixa testar o deck no navegador.
role: Partiu do MtG Proxy Printer, de Bastien Pasdeloup. Trabalho nele desde novembro de 2026, e o código é público.
room: Proxy Mat
note: Código público
stack: [JavaScript, Node.js, SQLite, Docker, GitHub Actions]
drawing: No navegador, a lista do deck vira cartas, e as cartas viram o PDF ou uma partida de teste. Os decks ficam salvos ali mesmo e funcionam sem conexão. O servidor guarda uma cópia diária dos dados das cartas em SQLite e sincroniza os decks de quem entra com uma conta.
links:
  - label: Abrir o site
    url: https://proxy-mat.carlosandrealmeida.dev
  - label: Ver o código
    url: https://github.com/CarlosAndre147/mtg-proxy-mat
---

Proxy é uma carta de teste, impressa em casa para experimentar um deck antes de comprar as originais. A pessoa cola o link ou a lista do deck e recebe um PDF com as cartas no tamanho certo para recortar.

O projeto começou do [MtG Proxy Printer](https://github.com/BastienPasdeloup/mtg-proxy-printer), de Bastien Pasdeloup, que já montava o PDF. Acrescentei vários decks na mesma folha, cartas personalizadas, modos de jogo para testar o deck no navegador, uso sem conexão e sincronização entre aparelhos.

## Sem framework

É JavaScript puro, com um servidor pequeno em Node.js e SQLite. O PDF é montado no navegador de quem usa, então o servidor não gasta nada com impressão.

O servidor mantém uma cópia diária dos dados do Scryfall, a base de cartas que a comunidade usa. O que precisa ser buscado fora entra numa fila, para respeitar o limite de requisições de cada serviço.

## O mesmo deck em dois aparelhos

Tudo é salvo primeiro no navegador, e um service worker mantém o site, os decks e o PDF funcionando sem conexão. Quem entra com uma conta vê os mesmos decks em outro aparelho. Se um deck mudou nos dois lugares, as versões são juntadas carta a carta em vez de uma apagar a outra.

## Teste e publicação

Os 107 arquivos de teste rodam antes de cada push e em cada pull request. O GitHub Actions monta a imagem e guarda no GHCR. O servidor procura uma imagem nova, troca o contêiner e volta para a anterior se ela não subir.
