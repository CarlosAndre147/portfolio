---
system: therapy
title: Plataforma de terapia online
summary: Assumi uma plataforma em Java e Spring Boot começada por outra pessoa, refiz o pagamento e criei a conciliação do Pix.
role: Assumi em janeiro de 2026 e fui o principal desenvolvedor do back-end até julho. O cliente encerrou o contrato com a empresa, e o trabalho parou aí.
status: O trabalho parou em julho de 2026, quando o cliente encerrou o contrato.
stack: [Java, Spring Boot, PostgreSQL, Redis, Vue.js, WhatsApp, AWS]
drawing: O provedor de pagamento avisa por webhook que um Pix foi pago, e a sessão é confirmada. Quando o aviso não chega, uma rotina agendada pergunta ao provedor e confirma a sessão. A limpeza das sessões sem pagamento só apaga depois de fazer essa mesma pergunta.
---

Pacientes marcavam e pagavam sessões com psicólogos e faziam a sessão por vídeo, e empresas podiam oferecer sessões aos funcionários. Quando assumi, a agenda, o vídeo e um primeiro pagamento já existiam. O que eu recebi foi o código de outra pessoa numa linguagem que não era a do meu dia a dia.

## O Pix que não confirmava

O provedor avisa por webhook que o Pix foi pago. Quando o aviso não chegava, a pessoa tinha pago e a sessão continuava pendente.

Escrevi uma conciliação que pergunta ao provedor, de tempos em tempos, pelas sessões que ainda não foram confirmadas. A rotina que apagava sessões sem pagamento passou a fazer a mesma pergunta antes de apagar. Cada sessão ganhou um registro de eventos, e assim dava para reconstruir o que tinha acontecido com um pagamento.

## Créditos, reembolsos e repasses

O pagamento refeito abriu espaço para o que faltava. Entreguei pacotes de sessões com créditos, reembolso, reagendamento e o cálculo do repasse ao psicólogo. O WhatsApp passou a mandar a confirmação e o lembrete, e o psicólogo podia aceitar a sessão pela própria mensagem.

## Ficar na stack que existia

Fiquei em Java e Spring Boot no back-end e Vue no front-end. Quase todos os testes do back-end são meus, em JUnit, e começaram pela conciliação e pelo webhook. As mudanças no banco foram como migrações do Flyway, que o projeto já usava.
