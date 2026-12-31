---
system: mat
title: Proxy Mat
searchTitle: Proxy Mat, gerador de proxies de Magic
summary: Transforma a lista de um deck de Magic num PDF de proxies em tamanho real.
role: Partiu do MtG Proxy Printer, de Bastien Pasdeloup. Trabalho nele desde novembro de 2026, e o código é aberto.
stack: [JavaScript, Node.js, SQLite, Docker, GitHub Actions]
drawing: No navegador, a lista do deck vira cartas, e as cartas viram o PDF ou uma partida de teste. Os decks ficam salvos ali mesmo e funcionam sem conexão. O servidor guarda uma cópia diária dos dados das cartas em SQLite e sincroniza os decks de quem entra com uma conta.
links:
  - label: Abrir o site
    url: https://proxy-mat.carlosandrealmeida.dev
  - label: Ver o código
    url: https://github.com/CarlosAndre147/mtg-proxy-mat
---

Proxy é uma carta de teste, impressa em casa para experimentar um deck antes de comprar as originais. O [MtG Proxy Printer](https://github.com/BastienPasdeloup/mtg-proxy-printer) já montava o PDF. Acrescentei vários decks na mesma folha, cartas personalizadas, modos de jogo para testar o deck no navegador e sincronização entre aparelhos.

## Sem framework

É JavaScript puro, com um servidor pequeno em Node.js e SQLite. O PDF é montado no navegador de quem usa, então o servidor não gasta nada com impressão.

## O mesmo deck em dois aparelhos

Tudo é salvo primeiro no navegador e funciona sem conexão. Se um deck mudou em dois aparelhos, as versões são juntadas carta a carta em vez de uma apagar a outra.

## 107 arquivos de teste

Eles rodam antes de cada push e de novo em cada pull request.
