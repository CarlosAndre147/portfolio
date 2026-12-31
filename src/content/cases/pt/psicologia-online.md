---
system: therapy
title: Plataforma de terapia online
summary: Assumi uma plataforma em Java começada por outra pessoa, refiz o pagamento e criei a conciliação do Pix.
role: Fui o principal desenvolvedor do back-end de janeiro a julho de 2026, quando o cliente encerrou o contrato com a empresa e o trabalho parou.
stack: [Java, Spring Boot, PostgreSQL, Redis, Vue.js, WhatsApp, AWS]
drawing: O provedor de pagamento avisa por webhook que um Pix foi pago, e a sessão é confirmada. Quando o aviso não chega, uma rotina agendada pergunta ao provedor e confirma a sessão. A limpeza das sessões sem pagamento só apaga depois de fazer essa mesma pergunta.
---

Pacientes marcavam e pagavam sessões com psicólogos e faziam a sessão por vídeo. Recebi o código numa linguagem que não era a do meu dia a dia e fiquei na stack que já existia.

## O Pix que não confirmava

Quando o aviso do provedor não chegava, a pessoa tinha pago e a sessão continuava pendente. Escrevi uma conciliação que pergunta ao provedor pelas sessões que ainda não foram confirmadas. A rotina que apagava sessões sem pagamento passou a fazer a mesma pergunta antes de apagar.

## Créditos, reembolsos e repasses

Com o pagamento refeito, entreguei pacotes de sessões com créditos, reembolso, reagendamento e o cálculo do repasse ao psicólogo. O WhatsApp passou a mandar a confirmação e o lembrete.
