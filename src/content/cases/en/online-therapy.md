---
system: therapy
title: Online therapy platform
summary: I took over a Java and Spring Boot platform started by someone else, rebuilt its payments and wrote the PIX reconciliation.
role: I took it over in January 2026 and was the main back-end developer until July. The client ended the contract with the company, and the work stopped there.
room: Online|therapy
note: Contract|ended
stack: [Java, Spring Boot, PostgreSQL, Redis, Vue.js, WhatsApp, AWS]
drawing: The payment provider sends a webhook to say that a PIX was paid, and the session is confirmed. When that message does not arrive, a scheduled job asks the provider and confirms the session. The cleanup of unpaid sessions only deletes one after asking the same question.
---

Patients booked and paid for sessions with psychologists and had them by video. Companies could offer sessions to their employees. When I arrived, the schedule, the video calls and a first version of the payments were there. It was another person's code, in a language that I did not use every day.

## The PIX that was never confirmed

PIX is the instant payment system in Brazil. The provider sends a webhook when someone pays. When that webhook was lost, the patient had paid and the session was still pending.

I wrote a job that asks the provider, from time to time, about the sessions that are still not confirmed. The cleanup job, which deleted unpaid sessions, began to ask the same question before deleting. Each session also got a log of events, so we could see what had happened to a payment.

## Business rules

With the new payment code in place, I could build what was missing. I delivered packages of sessions with credits, refunds, rescheduling and the calculation of what each psychologist receives. WhatsApp began to send confirmations and reminders, and a psychologist could accept a session from the message.

## Keeping the stack

I stayed with Java and Spring Boot in the back end and Vue in the front end. Almost all the back-end tests are mine, in JUnit, and they started with the reconciliation and the webhook. Database changes went in as Flyway migrations, which the project already used.
