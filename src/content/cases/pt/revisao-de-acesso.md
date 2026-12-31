---
system: access
title: Revisão do controle de acesso
summary: Revisei por conta própria as rotas da plataforma de vendas e corrigi falhas de acesso entre empresas.
role: Comecei em julho de 2026, por iniciativa minha. As correções estão em produção.
room: Revisão|de acesso
note: IDOR e rotas|sem login
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: Uma requisição atravessa três portas até chegar ao dado. A primeira confere o login. A segunda confere a permissão do perfil. A terceira confere se aquele registro é da empresa ou da equipe de quem pediu. Quem para na terceira recebe 403, e a tentativa fica no log.
doors:
  - to: sales
    text: A revisão foi feita na API desta plataforma.
---

Login responde quem é a pessoa. Falta ainda perguntar se aquele registro é dela, e essa pergunta tem que ser feita em cada rota. Numa API que cresceu por dois anos, basta esquecer uma vez.

## O que estava aberto

Trocando o número no endereço, dava para abrir a proposta de outra empresa. O nome disso é IDOR, e é difícil de notar porque a tela nunca mostra o link errado. Só aparece para quem chama a API direto.

Corrigi também um escalonamento de privilégio, em que um usuário chegava a mais permissão do que devia, e rotas que respondiam sem login.

## Fechar rota por rota não basta

Corrigir cada rota resolve o que foi encontrado e deixa a próxima livre para errar de novo. Em outubro concentrei as regras de leitura e escrita de leads num serviço único, e as rotas passaram a perguntar a ele. No financeiro, o acesso aos contratos passou a ser por empreendimento.

Quem não pode ver um lead recebe 403, e a tentativa fica no log. Antes voltava uma lista vazia, que esconde do usuário que houve um bloqueio e não deixa rastro para investigar.

## Em volta

Cada rota ganhou um limite de requisições. As respostas de erro pararam de trazer detalhe interno, e a redefinição de senha deixou de revelar se um e-mail tem conta.
