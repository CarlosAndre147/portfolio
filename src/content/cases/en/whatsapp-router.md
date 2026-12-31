---
system: router
title: WhatsApp router in Go
summary: A service that sends messages from several systems through the official WhatsApp API and returns each reply to the system that asked.
role: I wrote the first version in July and August 2026. It has been in production since August, and other people have worked on it since then.
room: WhatsApp|router
note: Written in Go
stack: [Go, SQLite, WhatsApp, React, Docker, AWS, GitHub Actions]
drawing: A system asks to send a message with an idempotency key. The request is saved in an outbox table, and a worker sends it to Meta and retries when needed. On the way back, the signature of Meta's webhook is checked, the reply is linked to the original message and it goes, signed, to the system that sent it.
doors:
  - to: sales
    text: CRM notifications have gone out through it since August 2026.
---

Several systems at the company had to send messages through the official WhatsApp API, sometimes from the same number. If each one talked to Meta on its own, each one would have to store the credentials, deal with repeated webhooks and find out who every reply belongs to. The router does this in one place. It knows nothing about the business rules of the other systems.

## Saved first, sent later

A system calls the API with an idempotency key. The request is written to an outbox table in the same transaction that accepts it, and a worker reads the table and talks to Meta. If Meta does not answer, the worker tries again. The pause grows each time and has a random part, so the retries do not all happen in the same second. Messages that fail every time go to a list of failures.

If the process stops between accepting and sending, the message is still in the table.

## Whose reply is it

Meta signs every webhook, and the service checks the signature before it uses the content. When a person presses a button, the router finds the original message and sends the answer to the system behind it, signed as well.

A message that does not answer anything has no owner. It goes to every system that is registered to receive new messages from that number. Each system gets its own copy, with its own queue and retries, so one that is down does not delay the others.

## SQLite in production

The database is SQLite, with one connection that writes and several that read. The service runs on one machine, so it does not need a separate database or a separate queue. This is also its limit, because it cannot spread over several machines. The admin panel is in React and is built into the binary.

Meta's credentials are encrypted in the database. The key of each system is stored only as a hash and is shown once, when it is created.

## The number that could not receive

If a number is registered without the id of its business account, it can send messages but it never receives any. Meta does not report an error. There is also no way to find that id from the number. The router now refuses a number without it, and turning a number on is a single step that asks Meta and subscribes to the webhooks.
