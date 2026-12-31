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

São seis modos, mais de 600 espécies e interface em 14 idiomas. Dá para jogar sem conta, e quem cria uma depois leva o progresso junto.

## Os pontos são calculados no servidor

O navegador manda o que a pessoa respondeu, e a pontuação é calculada de novo no servidor. Num jogo com ranking, o que vem do navegador não serve como prova.

## Sair da Vercel e do Supabase

Em dezembro de 2026 mudei o jogo para uma VPS que eu administro, com as mesmas peças do Supabase hospedadas por mim. Assim controlo cada parâmetro do servidor e do banco e decido onde o dinheiro é gasto. Em troca, atualização, alerta e servidor viraram tarefa minha.

## Backup que é restaurado

Toda semana uma restauração é feita de verdade num banco separado, porque um backup que ninguém restaurou pode não funcionar no dia em que for preciso.
