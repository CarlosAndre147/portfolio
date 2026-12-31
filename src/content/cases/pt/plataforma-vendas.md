---
system: sales
title: Plataforma de CRM e vendas
summary: Back-end que mais de 200 pessoas usam para vender imóveis, do primeiro contato com o cliente até o contrato assinado.
role: Comecei o projeto em abril de 2024 e escrevi a maior parte do back-end.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, React Native, AWS, Linux, GitHub Actions]
drawing: O lead chega por um formulário de anúncio ou pelo site e entra no CRM. A roleta escolhe o corretor da vez, que aceita ou deixa passar para o próximo. Depois vêm a reserva da unidade, a proposta e o contrato com assinatura eletrônica, que segue para o financeiro.
---

Quando uma incorporadora lança um prédio, várias imobiliárias vendem ao mesmo tempo. A plataforma mostra a cada corretor o que ainda está livre e por quanto, e leva a venda até o contrato.

Modelei esse domínio e sou quem mais escreve no back-end. Também sou quem mais contribui nos três front-ends em Next.js e um dos dois desenvolvedores do aplicativo do comprador, em React Native.

## Quem atende o lead

A roleta escolhe o corretor da vez entre os que estão de plantão e espera o aceite, que pode vir por um botão no WhatsApp. Se ele não aceita a tempo, o lead segue para o próximo.

## Duas aprovações ao mesmo tempo

Duas pessoas aprovando a mesma proposta duplicavam as comissões. Agora a transação trava a linha da proposta e substitui as comissões em vez de somar.

## Filas no próprio MySQL

Não usei Redis nem serviço de fila. As filas são tabelas com trava, e sobra uma peça a menos para manter no servidor. Em troca, o cache de um processo não vale para outro.
