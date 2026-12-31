---
system: router
title: Roteador de WhatsApp em Go
summary: Serviço que envia mensagens de vários sistemas pela API oficial do WhatsApp e devolve cada resposta a quem perguntou.
role: Escrevi a primeira versão entre julho e agosto de 2026. Está em produção desde agosto, e outras pessoas também trabalharam nele depois.
room: Roteador|de WhatsApp
note: Em Go
stack: [Go, SQLite, WhatsApp, React, Docker, AWS, GitHub Actions]
drawing: Um sistema pede o envio com uma chave de idempotência. O pedido é gravado numa tabela de saída, e um worker envia para a Meta, com novas tentativas. Na volta, o webhook da Meta tem a assinatura conferida, a resposta é ligada à mensagem original e segue assinada para o sistema que a enviou.
doors:
  - to: sales
    text: Os avisos do CRM saem por aqui desde agosto de 2026.
---

Vários sistemas da empresa precisavam mandar mensagem pela API oficial do WhatsApp, às vezes pelo mesmo número. Se cada um falasse direto com a Meta, todos teriam que guardar as credenciais, tratar webhook repetido e descobrir de quem é cada resposta. O roteador faz isso num lugar só e não conhece a regra de negócio de nenhum deles.

## A mensagem é gravada antes de sair

O sistema chama a API com uma chave de idempotência, e o pedido vai para uma tabela de saída na mesma transação em que é aceito. É o padrão conhecido como outbox. Um worker lê essa tabela e fala com a Meta. Se ela não responde, ele tenta de novo com intervalo crescente e um pouco de sorteio, para as tentativas não caírem todas no mesmo segundo. O que esgota as tentativas vai para uma fila de falhas.

Se o processo cair entre aceitar e enviar, a mensagem continua na tabela.

## De quem é a resposta

Todo webhook da Meta chega assinado, e o serviço confere a assinatura antes de usar o conteúdo. O toque num botão é ligado à mensagem original e volta para o sistema que a mandou, também com assinatura.

Mensagem avulsa não tem dono. Ela vai para os sistemas marcados como entrada daquele número, e cada um recebe a sua cópia, com fila e tentativas separadas. Um sistema fora do ar não atrasa os outros.

## SQLite em produção

O banco é SQLite, com uma conexão que escreve e várias que leem. O serviço roda num servidor só, e assim não precisa de banco nem de fila à parte. O limite dessa escolha é o mesmo servidor, porque ela não se espalha por várias máquinas. O painel de administração em React vai embutido no binário.

As credenciais da Meta ficam cifradas no banco. A chave de cada sistema é guardada só como hash e aparece uma única vez, quando é criada.

## O número que envia e nunca recebe

Um número cadastrado sem o id da conta comercial envia normalmente e nunca recebe nada, e a Meta não acusa erro nenhum. Também não dá para descobrir esse id a partir do número. O cadastro passou a recusar número sem ele, e a ativação virou um passo só, que consulta a Meta e assina os webhooks.
