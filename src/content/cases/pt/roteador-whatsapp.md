---
system: router
title: Roteador de WhatsApp em Go
summary: Serviço em Go que envia as mensagens de WhatsApp de vários sistemas da empresa e entrega cada resposta ao sistema certo.
role: Escrevi a primeira versão entre julho e agosto de 2026. Está em produção desde agosto, e outras pessoas também trabalharam nele depois.
stack: [Go, SQLite, WhatsApp, React, Docker, AWS, GitHub Actions]
drawing: Um sistema pede o envio com uma chave de idempotência. O pedido é gravado numa tabela de saída, e um worker envia para a Meta, com novas tentativas. Na volta, o webhook da Meta tem a assinatura conferida, a resposta é ligada à mensagem original e segue assinada para o sistema que a enviou.
---

Usar a API oficial do WhatsApp exige guardar credenciais, conferir assinaturas e tratar as respostas. Este serviço faz isso num lugar só, e cada sistema da empresa só precisa pedir o envio.

## Mensagens guardadas até sair

Todo pedido é gravado antes do envio. Se a Meta estiver fora do ar ou o serviço reiniciar, a mensagem continua guardada e o serviço tenta de novo. Um pedido repetido não vira mensagem repetida.

## Respostas no sistema certo

Quando a pessoa toca num botão, o roteador encontra a mensagem original e entrega a resposta ao sistema que a enviou. As mensagens avulsas vão para os sistemas que cuidam daquele número.

## Um programa só

O serviço, o painel de administração em React e o banco SQLite rodam juntos num servidor. Não é preciso manter um banco de dados nem uma fila à parte.
