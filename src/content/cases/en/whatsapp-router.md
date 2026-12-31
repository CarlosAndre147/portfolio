---
system: router
title: WhatsApp router in Go
summary: A service that sends messages from several systems through the official WhatsApp API and returns each reply to the system that asked.
role: I wrote the first version in July and August 2026. It has been in production since August, and other people have worked on it since then.
stack: [Go, SQLite, WhatsApp, React, Docker, AWS, GitHub Actions]
drawing: A system asks to send a message with an idempotency key. The request is saved in an outbox table, and a worker sends it to Meta and retries when needed. On the way back, the signature of Meta's webhook is checked, the reply is linked to the original message and it goes, signed, to the system that sent it.
---

If each system at the company talked to Meta on its own, each one would have to store the credentials, deal with repeated webhooks and find out who every reply belongs to. The router does this in one place.

## Saved first, sent later

The request is written to an outbox table in the same transaction that accepts it, and a worker sends it. If the process stops in the middle, the message is still in the table. If Meta does not answer, the worker tries again, with a longer pause each time.

## SQLite in production

The service runs on one machine, so it does not need a separate database or a separate queue. If it ever needs several machines, this choice will have to change.

## The number that could not receive

If a number is registered without the id of its business account, it can send messages but it never receives any, and Meta does not report an error. The router now refuses a number without it.
