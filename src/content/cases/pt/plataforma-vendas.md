---
system: sales
title: Plataforma de CRM e vendas
summary: Back-end que incorporadoras e imobiliárias usam desde o primeiro contato do cliente até o contrato assinado.
role: Comecei o projeto em abril de 2024 e escrevi a maior parte do back-end. Está em produção, e mais de 200 pessoas usam no trabalho.
status: Mais de 200 pessoas usam no trabalho.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, React Native, AWS, Linux, GitHub Actions]
drawing: O lead chega por um formulário de anúncio ou pelo site e entra no CRM. A roleta escolhe o corretor da vez, que aceita ou deixa passar para o próximo. Depois vêm a reserva da unidade, a proposta e o contrato com assinatura eletrônica, que segue para o financeiro.
related:
  - to: finance
    text: O contrato assinado passa para lá e vira parcela e boleto.
  - to: merge
    text: Em 2026 a plataforma recebeu os dados de outra instalação.
  - to: mcp
    text: Assistentes de IA consultam e alteram estes dados por ele.
  - to: assistant
    text: Registra no lead o atendimento que o corretor conta num áudio.
  - to: router
    text: Leva os avisos do CRM pela API oficial do WhatsApp.
  - to: access
    text: A revisão que fiz nas rotas desta API.
---

Uma incorporadora lança um prédio e vende os apartamentos junto com várias imobiliárias. Todo corretor precisa saber na hora se a unidade ainda está livre, por quanto e em que condições. A plataforma guarda esse caminho inteiro. O CRM cuida do lead, com funil, tarefas e calendário. A parte de vendas cuida do imóvel, com tabela de preço, mapa de disponibilidade, reserva, proposta e contrato.

## O que é meu

O primeiro commit do back-end é meu. Comecei pelo login e pelas permissões, e no fim de 2024 já existiam empreendimentos, unidades, preços, leads, reservas, propostas e notificações em tempo real. Modelei esse domínio e continuo sendo quem mais escreve nele.

Os três front-ends em Next.js são trabalho de mais gente, e sou quem mais contribui neles. Refiz a tela de proposta para celular, tablet e desktop, e a tela de vendas, que ganhou filtros no servidor e um quadro kanban. O comprador acompanha as parcelas num aplicativo em React Native, em que sou um dos dois desenvolvedores.

## Quem atende o lead

O lead que chega de um anúncio precisa cair logo na mão de alguém. A roleta escolhe o próximo corretor da fila, respeita quem está de plantão e espera o aceite, que pode vir por um botão no WhatsApp. Se ele não aceita a tempo, o lead segue para o seguinte. Lead que já tem dono ativo não entra na roleta.

A Meta pode avisar duas vezes do mesmo formulário preenchido. O back-end grava o identificador que ela manda e confere antes de criar o lead, e uma trava segura duas chamadas que chegam juntas.

## Contrato e aditivo

O contrato sai de um modelo em ODT, recebe os dados da proposta, vira PDF e vai para a assinatura eletrônica. Depois de assinado ele ainda pode mudar por aditivo, e aí as parcelas precisam ser recalculadas. Quando reescrevi o editor de aditivo, tirei essa conta de dentro da tela e coloquei num módulo separado, que testei contra aditivos reais já assinados.

## Duas pessoas na mesma proposta

Duas aprovações simultâneas da mesma proposta duplicavam as comissões. A correção trava a linha da proposta durante a transação e substitui as comissões em vez de somar. Aprovar de novo passou a dar o mesmo resultado que aprovar uma vez.

## Filas dentro do MySQL

Não há Redis nem serviço de fila. As filas são tabelas do próprio MySQL, com trava, e os caches ficam em memória por pouco tempo. É menos uma peça para manter no servidor, e em troca o cache de um processo não vale para outro.

A fila de reenvio do WhatsApp funciona assim desde dezembro de 2026. Se o provedor cai, a mensagem automática espera e tenta de novo com intervalo cada vez maior. Cada tipo de mensagem tem um prazo, porque alguns avisos perdem o sentido depois de um tempo.

## O mesmo código em várias instalações

O mesmo código roda em instalações separadas, cada uma com o seu banco, em servidores Linux na AWS Lightsail com pm2. Os arquivos ficam no S3, com endereço assinado que expira, e os front-ends na Vercel. O deploy sai pelo GitHub Actions. Escolhi serviços que consigo operar sem depender de outra equipe.
