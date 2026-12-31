---
system: therapy
title: Online therapy platform
summary: A platform where patients booked, paid for and had therapy sessions by video. I took over the project and rebuilt its payments.
role: I was the main back-end developer from January to July 2026, when the client ended the contract with the company.
stack: [Java, Spring Boot, PostgreSQL, Redis, Vue.js, WhatsApp, AWS]
drawing: The payment provider sends a webhook to say that a Pix was paid, and the session is confirmed. When that message does not arrive, a scheduled job asks the provider and confirms the session. The cleanup of unpaid sessions only deletes one after asking the same question.
---

The project was in Java and Spring Boot, with the screens in Vue.js, and someone else had started it. I took over the code, stayed with the same stack and wrote almost all of the back-end tests.

## Automatic confirmation of payments

Patients paid with Pix, Brazil's instant payment system. The provider told the platform, and the session was confirmed. I also created a job that asked the provider, so a payment was confirmed even when that message did not arrive.

## Packages, refunds and payouts

I delivered packages of sessions with credits, refunds, rescheduling and the calculation of what each psychologist received. Confirmations and reminders went out on WhatsApp.
