---
system: router
title: Roteador de WhatsApp em Go
summary: Serviço que envia mensagens de vários sistemas pela API oficial do WhatsApp e devolve cada resposta a quem perguntou.
role: Escrevi a primeira versão entre julho e agosto de 2026. Está em produção desde agosto, e outras pessoas também trabalharam nele depois.
stack: [Go, SQLite, WhatsApp, React, Docker, AWS, GitHub Actions]
drawing: Um sistema pede o envio com uma chave de idempotência. O pedido é gravado numa tabela de saída, e um worker envia para a Meta, com novas tentativas. Na volta, o webhook da Meta tem a assinatura conferida, a resposta é ligada à mensagem original e segue assinada para o sistema que a enviou.
---

Se cada sistema da empresa falasse direto com a Meta, todos teriam que guardar as credenciais, tratar webhook repetido e descobrir de quem é cada resposta. O roteador faz isso num lugar só.

## A mensagem é gravada antes de sair

O pedido entra numa tabela de saída na mesma transação em que é aceito, e um worker envia. Se o processo cair no meio, a mensagem continua na tabela. Se a Meta não responde, ele tenta de novo com intervalo crescente.

## SQLite em produção

O serviço roda num servidor só, e assim não precisa de banco nem de fila à parte. Se um dia ele precisar de várias máquinas, essa escolha terá que mudar.

## O número que envia e nunca recebe

Um número cadastrado sem o id da conta comercial envia normalmente e nunca recebe nada, e a Meta não acusa erro. O cadastro passou a recusar número sem ele.
