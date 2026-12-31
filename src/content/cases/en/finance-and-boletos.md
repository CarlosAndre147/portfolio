---
system: finance
title: Finance and boletos
summary: The system that charges the installments of an apartment after the sale. It issues boletos, Brazilian payment slips, through the APIs of five banks.
role: I started it in February 2025, wrote almost all of the back end and still take care of it. Clients already use all five banks.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, AWS, GitHub Actions]
drawing: A request for a boleto arrives with an idempotency key. The system checks if the key was used before. If it was, the existing boleto is returned. If not, the system asks the bank to issue one and saves the result. Payments come in by another path, which locks the charge before it records anything.
---

In Brazil, people pay for a new apartment over several years. The system receives the signed contract, takes it through three approval steps, creates the installments and updates the amounts with price indexes such as INCC and IPCA.

## Payment slips from five banks

Every bank has its own API, login method and rules. The system issues the boleto, records the payment and closes the installment. It also accepts partial payments and can join several installments in one boleto.

## Protection against double charges

Every request for a boleto carries a unique key. If the bank takes too long to answer and the system tries again, it finds the first request and does not create another boleto. This technique is called idempotency.

## Separate data for each company

One API serves all the property developers, and the sales data of each one is in its own database. On every request, the system identifies the company and opens the right connection.
