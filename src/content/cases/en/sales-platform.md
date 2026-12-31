---
system: sales
title: CRM and sales platform
summary: The back end more than 200 people use to sell new apartments, from the first contact to the signed contract.
role: I started this back end in April 2024 and wrote most of it.
stack: [TypeScript, NestJS, Prisma, MySQL, Next.js, React, React Native, AWS, Linux, GitHub Actions]
drawing: A lead comes in from an ad form or from the website and enters the CRM. The queue picks the next agent, who accepts it or lets it go to the next one. After that come the reservation of the unit, the proposal and the contract with electronic signature, which goes on to finance.
---

When a property developer launches a building, many agencies sell the apartments at the same time. The platform shows every agent which units are free and what they cost, and it takes the sale to the contract.

I designed this data model, and I write more of the back end than anyone else. I am also the top contributor to its three front ends in Next.js, and one of the two developers of the buyers' app in React Native.

## Who gets the lead

The queue picks the next agent on duty and waits for an answer, which can come from a button on WhatsApp. If the agent does not accept in time, the lead goes to the next one.

## Two approvals at the same time

When two people approved the same proposal together, the commissions were saved twice. Now the transaction locks the row of the proposal and replaces the commissions instead of adding to them.

## MySQL is also the queue

I did not add Redis or a queue service. The queues are tables with locks, so there is one thing less to run on each server. The cost is that one process cannot see the cache of another.
