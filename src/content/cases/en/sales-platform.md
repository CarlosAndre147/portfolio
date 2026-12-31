---
system: sales
title: CRM and sales platform
summary: The system property developers and real estate agencies use to sell apartments, from the first contact to the signed contract.
role: I started the back end in April 2024 and wrote most of it. I am also the top contributor to the front ends. More than 200 people use the platform at work.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, React Native, WhatsApp, AWS, Linux, GitHub Actions]
drawing: A lead comes in from an ad form or from the website and enters the CRM. The queue picks the next agent, who accepts it or lets it go to the next one. After that come the reservation of the unit, the proposal and the contract with electronic signature, which goes on to finance.
---

When a property developer launches a building, many agencies sell the apartments at the same time. The platform brings all of them together, and every agent can see which units are free, what they cost and where each client is in the process.

## Looking after clients

People who fill in an ad or the form on the website go straight into the system. It picks an agent who is on duty and tells them on WhatsApp. The agent accepts with a button in the message and follows the client on a board with stages, tasks and a calendar.

## From the reservation to the contract

The agent reserves the unit on the map of the building and prepares the proposal. The system creates the contract as a PDF and sends it for electronic signature. If something changes later, it makes the amendment and calculates the installments again.

## Integrations

The platform works with Meta ads, WhatsApp, electronic signature, credit checks and Google Calendar. WhatsApp notifications go through a queue, which keeps the message and tries again when the provider is down.

## Screens

The three front ends are in Next.js. I rebuilt the proposal screen for phones, tablets and desktops, and the sales screen, with filters and a kanban board. I also work on the React Native app where buyers follow their installments.
