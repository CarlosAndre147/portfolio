---
system: finance
title: Finance and boletos
summary: The back end that charges the installments after a sale and issues boletos, Brazilian payment slips, through the APIs of five banks.
role: I started it in February 2025, wrote almost all of the back end and still take care of it. Clients already use all five banks.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, AWS, GitHub Actions]
drawing: A request for a boleto arrives with an idempotency key. The system checks if the key was used before. If it was, the existing boleto is returned. If not, the system asks the bank to issue one and saves the result. Payments come in by another path, which locks the charge before it records anything.
---

In Brazil, people pay for a new apartment over several years, and the installments follow price indexes such as INCC and IPCA. The system receives the signed contract, creates the installments and charges each one.

## Never charge twice

When a bank takes too long to answer, nobody knows if the boleto was issued. Every request carries an idempotency key, so a second attempt finds the first one and does not create another boleto. Recording a payment locks the charge, so two payments cannot overwrite each other.

## Five banks

Every bank has its own API, its own login method and its own rules, and one of them asks for a digital certificate. In the code each bank has its own service, and I wrote almost all of them.

## One API for all the developers

The sales data is in the installation of each property developer. A middleware reads which company the request belongs to, and a single service opens the connection to the right database. It can never be wrong, so it is the only place that opens one.
