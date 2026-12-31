---
system: access
title: Revisão do controle de acesso
summary: Revisei por conta própria as rotas da plataforma de vendas e juntei num serviço só as regras de acesso aos leads.
role: Comecei em julho de 2026, por iniciativa minha. As mudanças estão em produção.
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: Uma requisição passa por três conferências até chegar ao dado. A primeira confere o login. A segunda confere a permissão do perfil. A terceira confere se aquele registro é da empresa ou da equipe de quem pediu. Quem para na terceira recebe 403, e a tentativa fica no log.
---

Login responde quem é a pessoa. Falta ainda perguntar se aquele registro é dela, e numa API que cresceu por dois anos isso não pode depender da memória de quem escreve cada rota.

## Um lugar só para as regras

Conferir rota por rota resolve as que já existem e deixa a próxima livre para errar. Em outubro concentrei as regras de leitura e escrita de leads num serviço único, e as rotas passaram a perguntar a ele.

## 403 no lugar de lista vazia

Quem não pode ver um lead recebe 403, e a tentativa fica no log. Uma lista vazia esconderia do usuário que houve um bloqueio e não deixaria rastro para investigar.
