---
system: assistant
title: Assistente de WhatsApp para corretores
summary: O corretor conta o atendimento num áudio ou num texto, e o assistente registra no CRM depois que ele confirma.
role: Fiz em outubro de 2026, com modelos do Amazon Bedrock. Está em piloto, com uma lista fechada de usuários.
room: Assistente|de WhatsApp
note: Em piloto
stack: [TypeScript, NestJS, Amazon Bedrock, WhatsApp, MySQL, AWS]
drawing: O áudio do corretor é transcrito. Uma primeira chamada ao modelo extrai o que ele contou. Uma segunda escolhe as tags só entre as candidatas. O resultado vira uma ficha, que volta para o corretor. Ele corrige por mensagem ou confirma num botão, e só então o atendimento entra no CRM.
doors:
  - to: sales
    text: O atendimento confirmado entra no histórico do lead.
---

Corretor passa o dia na rua e deixa para depois a atualização do CRM. O WhatsApp ele já usa o dia inteiro, então o assistente foi morar lá. Na saída de uma visita, ele grava um áudio contando como foi.

## O caminho de uma mensagem

O back-end reconhece o corretor pelo telefone. O Bedrock Data Automation transcreve o áudio, e o Amazon Nova Lite, chamado pela API Converse, extrai o atendimento. O assistente procura o lead só entre os que aquele corretor já enxerga no CRM e monta uma ficha com o que entendeu.

Se algo saiu errado, o corretor corrige com outra mensagem. Nada é gravado antes de ele tocar no botão de confirmar. As mensagens de uma conversa são tratadas em ordem, para uma correção não passar na frente do áudio que ela corrige.

## Sete de vinte

Na primeira conferência usei 20 mensagens reais, e o modelo acertou 7.

Os erros estavam nas tags. O CRM tem centenas delas, e eu pedia que o modelo entendesse o atendimento e escolhesse as tags no mesmo prompt, com o catálogo inteiro na frente. Dividi o trabalho em duas chamadas encadeadas. A primeira só extrai o que o corretor contou. A segunda escolhe entre as tags candidatas e precisa mostrar o trecho que justifica cada uma.

Não troquei o modelo por um mais caro. A especificação estima o custo de IA por mensagem, e o que estava errado era a pergunta que eu fazia ao modelo.

## O que ficou desligado

O código também sabe mudar o cadastro do lead a partir da conversa. Deixei isso desligado por padrão, e no piloto o assistente só registra atendimento e agendamento. O módulo tem 19 arquivos de teste.
