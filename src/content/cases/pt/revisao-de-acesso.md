---
system: access
title: Revisão do controle de acesso
summary: Revisei por conta própria as rotas da plataforma de vendas e concentrei num serviço único as regras de acesso aos leads.
role: Comecei em julho de 2026, por iniciativa minha. As mudanças estão em produção.
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: Uma requisição passa por três conferências até chegar ao dado. A primeira confere o login. A segunda confere a permissão do perfil. A terceira confere se aquele registro é da empresa ou da equipe de quem pediu. Quem para na terceira recebe 403, e a tentativa fica no log.
related:
  - to: sales
    text: A revisão foi feita na API desta plataforma.
---

Login responde quem é a pessoa. Falta ainda perguntar se aquele registro é dela, e essa pergunta tem que ser feita em cada rota. Numa API que cresceu por dois anos, isso não pode depender da memória de quem escreve cada uma.

## Três conferências antes do dado

A primeira é o login, e a segunda é a permissão do perfil. A terceira olha se o registro é da empresa ou da equipe de quem pediu. É a mais fácil de esquecer em qualquer sistema, porque a tela nunca mostra um link errado, e o erro só aparece para quem chama a API direto. O nome desse erro é IDOR.

## Conferir rota por rota não basta

Conferir cada rota resolve as que já existem e deixa a próxima livre para errar. Em outubro concentrei as regras de leitura e escrita de leads num serviço único, e as rotas passaram a perguntar a ele. No financeiro, o acesso aos contratos é por empreendimento.

## 403 no lugar de lista vazia

Quem não pode ver um lead recebe 403, e a tentativa fica no log. Preferi não devolver uma lista vazia, que esconde do usuário que houve um bloqueio e não deixa rastro para investigar.

## O que a resposta não conta

Cada rota tem um limite de requisições. As respostas de erro não trazem detalhe interno, e a redefinição de senha não revela se um e-mail tem conta.
