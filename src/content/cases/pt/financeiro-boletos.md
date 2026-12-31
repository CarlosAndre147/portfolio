---
system: finance
title: Financeiro e boletos
summary: Sistema que cobra as parcelas de um imóvel depois da venda e emite boletos pelas APIs de cinco bancos.
role: Comecei em fevereiro de 2025, escrevi quase todo o back-end e cuido dele até hoje. Clientes já usam os cinco bancos.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, AWS, GitHub Actions]
drawing: Um pedido de boleto chega com uma chave de idempotência. O sistema confere se essa chave já foi usada. Se foi, devolve o boleto que existe. Se não foi, pede a emissão ao banco e grava o resultado. O pagamento entra por outro caminho, que trava a cobrança antes de dar baixa.
---

Um apartamento na planta é pago em anos de parcelas. O sistema recebe o contrato assinado, passa por três etapas de aprovação, gera as parcelas e corrige os valores por índices como INCC e IPCA.

## Boletos em cinco bancos

Cada banco tem API, autenticação e regras próprias. O sistema emite o boleto, registra o pagamento e dá baixa na parcela. Ele também aceita pagamento parcial e junta várias parcelas num boleto só.

## Proteção contra cobrança em dobro

Cada pedido de boleto leva uma chave única. Se o banco demorar a responder e o sistema tentar de novo, ele encontra o pedido anterior em vez de criar outro boleto. Essa técnica se chama idempotência.

## Dados separados por incorporadora

Uma API atende todas as incorporadoras, e os dados de venda de cada uma ficam num banco de dados próprio. A cada requisição, o sistema identifica a empresa e abre a conexão certa.
