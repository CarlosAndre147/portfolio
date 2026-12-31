---
system: skulled
title: Skulled
searchTitle: Skulled, jogo de identificar animais pelo crânio
summary: Jogo de navegador de identificar animais pela foto do crânio, com mais de 300 jogadores por mês.
role: É um projeto meu, que criei em dezembro de 2025, fiz sozinho e mantenho desde então. Está no ar em skulled.fun.
room: Skulled
note: Mais de 300|jogadores por mês
stack: [TypeScript, Next.js, React, PostgreSQL, Docker, Linux, GitHub Actions]
drawing: O jogador chega por um túnel até o nginx, que manda para uma das duas instâncias do site. As duas usam o mesmo PostgreSQL. O pgBackRest arquiva o banco sem parar, e toda semana um banco de teste é restaurado a partir desse arquivo.
links:
  - label: Jogar
    url: https://www.skulled.fun
---

A pessoa vê a foto de um crânio e diz de que animal ele é. São seis modos, mais de 600 espécies e interface em 14 idiomas. Dá para jogar sem conta, e quem cria uma depois leva o progresso junto.

Os dados de cada espécie vêm de bases públicas de biologia, como GBIF e Wikidata. Um conjunto de scripts junta tudo, e a revisão final é manual.

## As regras moram no banco

Boa parte da lógica está em SQL e PL/pgSQL, com RLS decidindo que linhas cada jogador pode ler e gravar. O navegador manda o que a pessoa respondeu, e a pontuação é calculada de novo no servidor. Num jogo com ranking, o que vem do navegador não serve como prova.

## Sair da Vercel e do Supabase

Até dezembro de 2026 o jogo rodava na Vercel com o Supabase gerenciado. Mudei para uma VPS que eu administro, com Docker Compose e as mesmas peças do Supabase hospedadas por mim. Assim controlo cada parâmetro do servidor e do banco, e sou eu que decido onde o dinheiro é gasto.

Ensaiei a cópia do banco com os dados reais e comparei os dois lados antes de trocar. O script da troca desfaz tudo se falhar no meio.

O maior cuidado foi com o cache. A CDN não pode guardar a resposta de um jogador e entregar para outro, então só entra em cache o que está numa lista de rotas públicas. Um teste com duas contas confere isso.

## Backup que é restaurado

O pgBackRest arquiva o banco continuamente. Toda semana uma restauração é feita de verdade num banco separado, porque um backup que ninguém restaurou pode não funcionar no dia em que for preciso.

O site roda em duas instâncias, e o deploy sobe a versão nova numa delas antes de tirar a outra. Em troca desse controle, atualização, alerta e servidor viraram tarefa minha.
