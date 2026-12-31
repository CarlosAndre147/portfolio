---
system: sales
title: CRM and sales platform
summary: The back end property developers and real estate agencies use to sell new buildings, from the first contact to the signed contract.
role: I started this back end in April 2024 and wrote most of it. It is in production, and more than 200 people use it at work.
status: More than 200 people use it at work.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, React Native, AWS, Linux, GitHub Actions]
drawing: A lead comes in from an ad form or from the website and enters the CRM. The queue picks the next agent, who accepts it or lets it go to the next one. After that come the reservation of the unit, the proposal and the contract with electronic signature, which goes on to finance.
related:
  - to: finance
    text: A signed contract goes there and becomes installments and payment slips.
  - to: merge
    text: In 2026 this platform received the data of another installation.
  - to: mcp
    text: AI assistants read and change this data through it.
  - to: assistant
    text: It adds to the lead what the agent says in a voice message.
  - to: router
    text: It sends the CRM notifications through the official WhatsApp API.
  - to: access
    text: My review of the routes of this API.
---

When a property developer launches a building, many agencies sell the apartments at the same time. Every agent needs to know right now which units are free, what they cost and how they can be paid. The CRM side takes care of the lead, with a pipeline, tasks and a calendar. The sales side takes care of the unit, with the price table, the availability map, the reservation, the proposal and the contract.

## My part

I made the first commit of the back end. I began with login and permissions, and by the end of 2024 it had developments, units, prices, leads, reservations, proposals and live notifications. I designed this data model, and I still write more of it than anyone else.

Three front ends in Next.js use this API. Other people work on them too, and I am the top contributor. I rebuilt the proposal screen for phones, tablets and desktops, and the sales screen, which got filters on the server and a kanban board. Buyers follow their installments in a React Native app, and I am one of its two developers.

## Who gets the lead

A lead from an ad goes cold quickly. The queue picks the next agent, checks who is on duty and waits for an answer, which can come from a button on WhatsApp. If the agent does not accept in time, the lead goes to the next one. A lead that already has an active owner never enters the queue.

Meta can send the same form twice. The back end stores the id that Meta sends and checks it before it creates a lead. A lock covers the case where two calls arrive at the same moment.

## Contracts and amendments

A contract starts from an ODT template. The system fills it with the data of the proposal, turns it into a PDF and sends it for electronic signature. A signed contract can still change through an amendment, and then the installments have to be calculated again. When I rewrote the amendment editor, I moved this calculation out of the screen and into its own module. I tested it against real amendments that were already signed.

## Two approvals at the same time

When two people approved the same proposal together, the commissions were saved twice. Now the transaction locks the row of the proposal and replaces the commissions instead of adding to them. Approving twice gives the same result as approving once.

## MySQL is also the queue

I did not add Redis or a queue service. The queues are MySQL tables with locks, and the caches stay in memory for a short time. There is one thing less to run on each server. The cost is that one process cannot see the cache of another.

The retry queue for WhatsApp messages has worked like this since December 2026. If the provider is down, an automatic message waits and tries again, with a longer pause each time. Each type of message has an expiry time, because some notifications make no sense after a while.

## The same code in separate installations

The same code runs in separate installations, each one with its own database, on Linux servers on AWS Lightsail with pm2. Files are in S3 behind signed links that expire. The front ends are on Vercel, and GitHub Actions does the deploys. I chose services that I can run without another team.
