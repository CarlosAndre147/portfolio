---
system: sales
title: Plataforma de CRM e vendas
summary: Sistema que incorporadoras e imobiliárias usam para vender imóveis, do primeiro contato com o cliente até o contrato assinado.
role: Comecei o back-end em abril de 2024 e escrevi a maior parte dele. Também sou quem mais contribui nos front-ends. Mais de 200 pessoas usam a plataforma no trabalho.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, React Native, WhatsApp, AWS, Linux, GitHub Actions]
drawing: O lead chega por um formulário de anúncio ou pelo site e entra no CRM. A roleta escolhe o corretor da vez, que aceita ou deixa passar para o próximo. Depois vêm a reserva da unidade, a proposta e o contrato com assinatura eletrônica, que segue para o financeiro.
---

Quando uma incorporadora lança um prédio, várias imobiliárias vendem os apartamentos ao mesmo tempo. A plataforma reúne todas num lugar só, e cada corretor vê quais unidades estão livres, por quanto, e em que ponto está cada cliente.

## Atendimento de clientes

Quem preenche um anúncio ou o formulário do site entra direto no sistema, que escolhe um corretor de plantão e avisa pelo WhatsApp. Ele aceita por um botão na própria mensagem e acompanha o cliente num quadro com etapas, tarefas e calendário.

## Da reserva ao contrato

O corretor reserva a unidade no mapa do prédio e monta a proposta. O sistema gera o contrato em PDF e manda para a assinatura eletrônica. Se algo mudar depois, ele faz o aditivo e recalcula as parcelas.

## Integrações

A plataforma conversa com os anúncios da Meta, o WhatsApp, a assinatura eletrônica, a consulta de crédito e o Google Agenda. Os avisos de WhatsApp passam por uma fila, que guarda a mensagem e tenta de novo quando o provedor está fora do ar.

## Telas

Os três front-ends são em Next.js. Refiz a tela de proposta para celular, tablet e desktop, e a de vendas, com filtros e um quadro kanban. Também trabalho no aplicativo em React Native, onde o comprador acompanha as parcelas.
