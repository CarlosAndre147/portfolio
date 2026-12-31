---
system: finance
title: Financeiro e boletos
summary: Back-end que cobra as parcelas depois da venda e emite boletos pelas APIs de cinco bancos.
role: Comecei em fevereiro de 2025, escrevi quase todo o back-end e cuido dele até hoje. Clientes já usam os cinco bancos.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, AWS, GitHub Actions]
drawing: Um pedido de boleto chega com uma chave de idempotência. O sistema confere se essa chave já foi usada. Se foi, devolve o boleto que existe. Se não foi, pede a emissão ao banco e grava o resultado. O pagamento entra por outro caminho, que trava a cobrança antes de dar baixa.
---

Um apartamento na planta é pago em anos de parcelas, corrigidas por índices como INCC e IPCA. O sistema recebe o contrato assinado, gera as parcelas e cobra cada uma.

## Não cobrar duas vezes

Quando o banco demora a responder, não dá para saber se o boleto foi emitido. Cada emissão leva uma chave de idempotência, e uma nova tentativa encontra a anterior em vez de criar outro boleto. O registro de pagamento trava a cobrança, para duas baixas não passarem uma por cima da outra.

## Cinco bancos

Cada banco tem API, autenticação e regras próprias, e um deles exige certificado digital. No código, cada um tem o seu serviço, e escrevi quase todos.

## Uma API para todas as incorporadoras

Os dados de venda ficam na instalação de cada incorporadora. Um middleware lê de quem é a requisição, e um serviço único abre a conexão com o banco de dados certo. Ele não pode errar nunca, e por isso só ele abre conexões.
