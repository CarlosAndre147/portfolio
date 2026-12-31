---
system: router
title: WhatsApp router in Go
summary: A service in Go that sends the WhatsApp messages of several systems at the company and delivers each reply to the right one.
role: I wrote the first version in July and August 2026. It has been in production since August, and other people have worked on it since then.
stack: [Go, SQLite, WhatsApp, React, Docker, AWS, GitHub Actions]
drawing: A system asks to send a message with an idempotency key. The request is saved in an outbox table, and a worker sends it to Meta and retries when needed. On the way back, the signature of Meta's webhook is checked, the reply is linked to the original message and it goes, signed, to the system that sent it.
---

To use the official WhatsApp API, a system has to store credentials, check signatures and handle the replies. This service does it all in one place, and the other systems only need to ask it to send a message.

## Messages are kept until they go out

Every request is saved before it is sent. If Meta is down or the service restarts, the message is still there and the service tries again. A repeated request does not become a repeated message.

## Replies reach the right system

When a person presses a button, the router finds the original message and delivers the answer to the system that sent it. Other messages go to the systems that look after that number.

## A single program

The service, the admin panel in React and the SQLite database run together on one server. There is no separate database or queue to maintain.
