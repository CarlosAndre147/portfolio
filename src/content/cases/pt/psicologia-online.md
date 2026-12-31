---
system: therapy
title: Plataforma de terapia online
summary: Plataforma em que pacientes marcavam, pagavam e faziam sessões de terapia por vídeo. Assumi o projeto e refiz os pagamentos.
role: Fui o principal desenvolvedor do back-end de janeiro a julho de 2026, quando o cliente encerrou o contrato com a empresa.
stack: [Java, Spring Boot, PostgreSQL, Redis, Vue.js, WhatsApp, AWS]
drawing: O provedor de pagamento avisa por webhook que um Pix foi pago, e a sessão é confirmada. Quando o aviso não chega, uma rotina agendada pergunta ao provedor e confirma a sessão. A limpeza das sessões sem pagamento só apaga depois de fazer essa mesma pergunta.
---

O projeto era em Java e Spring Boot, com as telas em Vue.js, e tinha sido começado por outra pessoa. Assumi o código, continuei na mesma stack e escrevi quase todos os testes do back-end.

## Confirmação automática do Pix

O paciente pagava, o provedor avisava o sistema e a sessão era confirmada. Criei também uma rotina que consultava o provedor, para confirmar o pagamento mesmo quando esse aviso não chegava.

## Pacotes, reembolsos e repasses

Entreguei a compra de pacotes de sessões com créditos, o reembolso, o reagendamento e o cálculo do que cada psicólogo recebia. A confirmação e o lembrete da sessão iam pelo WhatsApp.
