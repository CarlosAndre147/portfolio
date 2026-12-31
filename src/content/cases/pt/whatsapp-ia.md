---
system: assistant
title: Assistente de WhatsApp para corretores
summary: Assistente que ouve o áudio do corretor no WhatsApp e registra o atendimento no CRM. Está em piloto.
role: Fiz em outubro de 2026, com modelos do Amazon Bedrock. Uma lista fechada de usuários participa do piloto.
stack: [TypeScript, NestJS, Amazon Bedrock, WhatsApp, MySQL]
drawing: O áudio do corretor é transcrito. Um modelo extrai o que ele contou. Depois as tags do CRM são escolhidas, cada uma com o trecho que a justifica. O resultado vira uma ficha, que volta para o corretor. Ele corrige por mensagem ou confirma num botão, e só então o atendimento entra no CRM.
---

Corretor passa o dia na rua e já usa o WhatsApp o tempo todo. Depois de uma visita, ele grava um áudio contando como foi, e o assistente devolve uma ficha com o cliente, o resumo do atendimento e o que ficou agendado.

## O corretor sempre confirma

Ele confere a ficha, corrige por mensagem se quiser e confirma num botão. Só então o atendimento entra no histórico do cliente.

## Como o áudio vira registro

O Amazon Bedrock transcreve o áudio. Um modelo de linguagem extrai o que o corretor contou, e uma segunda etapa escolhe as tags do CRM e mostra o trecho que justifica cada uma. Com o trabalho dividido assim, uso um modelo de baixo custo.
