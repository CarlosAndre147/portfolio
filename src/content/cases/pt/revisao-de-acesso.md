---
system: access
title: Controle de acesso
summary: As regras que decidem quais clientes cada corretor e cada equipe podem ver e alterar na plataforma de vendas.
role: Revisei o acesso da API por iniciativa minha, a partir de julho de 2026, e criei o serviço que concentra essas regras. Está em produção.
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: Uma requisição passa por três conferências até chegar ao dado. A primeira confere o login. A segunda confere a permissão do perfil. A terceira confere se aquele registro é da empresa ou da equipe de quem pediu. Quem para na terceira recebe 403, e a tentativa fica no log.
---

Várias empresas e equipes trabalham na mesma plataforma, e cada pessoa só pode ver o que é dela. A API confere isso em três etapas. Primeiro confirma quem é a pessoa, depois olha a permissão do perfil e por fim verifica se o registro é da empresa ou da equipe dela.

## Um lugar só para as regras

As regras de quem pode ler e alterar um lead ficam num serviço único, e as rotas perguntam a ele. Quando uma regra muda, ela muda num lugar só e vale para todas.

## Tentativas registradas

Quem tenta abrir um lead de outra equipe recebe um aviso de acesso negado, e a tentativa fica registrada para consulta. As rotas também têm limite de requisições.
