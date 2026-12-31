---
system: finance
title: Finance and boletos
summary: The back end that follows a contract after the sale and issues boletos, Brazilian payment slips, through the APIs of five banks.
role: I started it in February 2025, wrote almost all of the back end and still take care of it. Clients already use all five banks.
room: Finance|and boletos
note: The APIs of|five banks
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, AWS, GitHub Actions]
drawing: A request for a boleto arrives with an idempotency key. The system checks if the key was used before. If it was, the existing boleto is returned. If not, the system asks the bank to issue one and saves the result. Payments come in through another door, which locks the charge before it records anything.
doors:
  - to: sales
    text: Each developer has its own sales database, and finance opens the right one on every request.
  - to: mcp
    text: Instalments, boletos and late payments can be read through it too.
---

In Brazil, people pay for a new apartment over several years, usually with a payment slip called a boleto. This system receives the signed contract, takes it through an approval in steps, creates the instalments and charges each one. The amounts change over time, because contracts follow price indexes such as INCC and IPCA. Buyers also pay late, or pay only a part.

## Never charge twice

Sometimes the bank takes too long to answer, and nobody knows if the boleto was issued. A careless retry gives the buyer two of them. Every request carries an idempotency key, so a second attempt with the same key finds the first one and does not create another.

Recording a payment locks the charge first, so two payments at the same time cannot overwrite each other. A separate check looks for charges where the boletos add up to more than the balance.

The worst moment for a crash is after the bank issues the boleto and before the system saves it. I handled this case when I built the option to join several instalments in one boleto.

## Five banks

Every bank has its own API, its own login method and its own rules, and one of them asks for a digital certificate. In the code each bank has its own service, and I wrote almost all of them. One of the formats was only right after I validated it in the test environment of the bank.

## More than one payment for the same instalment

At first an instalment had one payment. In October 2026 I replaced that with a list, so one instalment can have partial payments and more than one open boleto. If somebody pays too much, the extra money is recorded as a surplus and not as interest.

## One API, many databases

There is only one finance API, but the sales data is in the installation of each developer. A middleware reads which company the request belongs to. A single service opens the connection to that database the first time and keeps it in cache. Scheduled jobs do not come from a request, so they ask for the connection by id.

The sales platform solves the same problem in another way, with one installation per client. In finance, a fix reaches everybody as soon as I deploy it. The risk is that the service that picks the connection can never be wrong, so it is the only place that opens one.

## A deploy that goes back by itself

In December 2026 I rewrote the deploy. The code used to be compiled on the server, and now that happens outside it. The server receives a finished package, switches to it and goes back to the previous version if the new one does not answer. I practised the failures in a container, with a broken version, a database that was down and two deploys at once.
