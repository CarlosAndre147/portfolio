---
system: skulled
title: Skulled
searchTitle: Skulled, jogo de identificar animais pelo crânio
summary: Jogo de identificar o animal pela foto do crânio, com mais de 300 jogadores por mês.
role: Criei em dezembro de 2025, fiz sozinho e mantenho desde então.
stack: [TypeScript, Next.js, React, PostgreSQL, Docker, Linux, GitHub Actions]
drawing: O jogador chega por um túnel até o nginx, que manda para uma das duas instâncias do site. As duas usam o mesmo PostgreSQL. O pgBackRest arquiva o banco sem parar, e toda semana um banco de teste é restaurado a partir desse arquivo.
links:
  - label: Jogar
    url: https://www.skulled.fun
---

São seis modos de jogo, mais de 600 espécies e interface em 14 idiomas. Os dados vêm de bases públicas de biologia, e a revisão final é minha. Dá para jogar sem conta, e quem cria uma depois leva o progresso junto.

## Pontuação no servidor

O navegador só manda as respostas, e quem calcula os pontos é o servidor. Assim o ranking não depende do que vem do computador de quem joga.

## Servidor próprio

O jogo roda numa VPS que eu administro, com Docker, Linux e PostgreSQL. Controlo cada parâmetro do servidor e do banco e decido onde o dinheiro é gasto. O site tem duas instâncias, e uma continua no ar enquanto a outra recebe a versão nova.

## Backup testado toda semana

O banco é copiado o tempo todo. Uma vez por semana essa cópia é restaurada num banco separado, para confirmar que ela funciona.
