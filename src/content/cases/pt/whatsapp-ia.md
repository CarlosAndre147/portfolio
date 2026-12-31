---
system: assistant
title: Assistente de WhatsApp para corretores
summary: Assistente em piloto que registra no CRM o atendimento que o corretor conta num áudio.
role: Fiz em outubro de 2026, com modelos do Amazon Bedrock. Uma lista fechada de usuários participa do piloto.
stack: [TypeScript, NestJS, Amazon Bedrock, WhatsApp, MySQL, AWS]
drawing: O áudio do corretor é transcrito. Uma primeira chamada ao modelo extrai o que ele contou. Uma segunda escolhe as tags só entre as candidatas. O resultado vira uma ficha, que volta para o corretor. Ele corrige por mensagem ou confirma num botão, e só então o atendimento entra no CRM.
---

Corretor passa o dia na rua e deixa o CRM para depois. Com o assistente, ele sai da visita, grava um áudio no WhatsApp e recebe uma ficha com o que foi entendido. Nada é gravado antes de ele confirmar.

## Sete de vinte

Na primeira conferência, com 20 mensagens reais, o modelo acertou 7. Os erros estavam nas tags, porque eu pedia que ele entendesse o atendimento e escolhesse entre centenas delas no mesmo prompt.

Dividi em duas chamadas. A primeira só extrai o que o corretor contou. A segunda escolhe entre as tags candidatas e precisa mostrar o trecho que justifica cada uma.

## O que ficou desligado

O código também sabe mudar o cadastro do lead a partir da conversa. Deixei isso desligado, e no piloto o assistente só registra atendimento e agendamento.
