---
system: therapy
title: Online therapy platform
summary: I took over a Java platform started by someone else, rebuilt its payments and wrote the reconciliation for Pix, Brazil's instant payment system.
role: I was the main back-end developer from January to July 2026, when the client ended the contract with the company and the work stopped.
stack: [Java, Spring Boot, PostgreSQL, Redis, Vue.js, WhatsApp, AWS]
drawing: The payment provider sends a webhook to say that a Pix was paid, and the session is confirmed. When that message does not arrive, a scheduled job asks the provider and confirms the session. The cleanup of unpaid sessions only deletes one after asking the same question.
---

Patients booked and paid for sessions with psychologists and had them by video. The code came to me in a language that I did not use every day, and I stayed with the stack that was there.

## The Pix that was never confirmed

When the message from the payment provider was lost, the patient had paid and the session was still pending. I wrote a job that asks the provider about the sessions that are still not confirmed. The cleanup job, which deleted unpaid sessions, began to ask the same question before deleting.

## Credits, refunds and payouts

With the new payment code in place, I delivered packages of sessions with credits, refunds, rescheduling and the calculation of what each psychologist receives. WhatsApp began to send confirmations and reminders.
