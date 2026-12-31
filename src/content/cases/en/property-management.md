---
system: estate
title: Property management system
summary: A back end for real estate agencies that went from PHP to NestJS in 2024 and became one API for all of them in 2026.
role: I rewrote the back end in 2024 and was the only back-end developer of the 2026 version, from March to June. Then a colleague took over. Dozens of agencies already run on the new version.
room: Property|management
note: One API for all agencies
stack: [TypeScript, NestJS, Prisma, PostgreSQL, MySQL, Redis, Next.js, Docker, AWS, GitHub Actions]
drawing: Before, each agency had its own API and its own database. Now all of them use the same API. A middleware finds which agency the request belongs to, and the Prisma layer filters every query by it before it reaches PostgreSQL, which holds the data of all of them.
---

Agencies use this system for their daily work with properties, rentals, instalments, contracts, receipts and payments to the owners. Each agency also has a public website with its listings, which reads the same data.

## From PHP to NestJS

In 2024 I rewrote the PHP back end as an API in NestJS with Prisma and MySQL. The internal panel and the public website began to use the same API, so a property added in the panel appears on the website without any sync. The API also creates the listings file that property portals read, in a queue with Redis.

Other people built most of the panel and the websites. In the panel I worked on the screens for receipts, contracts and rentals.

## One API instead of many

In that version each agency had its own API and its own database, so every fix had to be deployed once per client. In March 2026 I started from that code and built a single API, with the data of all agencies in one PostgreSQL database.

A middleware finds the agency of each request. The Prisma layer adds that filter to every query, so the person who writes a new route does not have to remember it. Shared tables, such as states and cities, are in a separate list. Routes of the internal panel that need to see all agencies have to ask for it explicitly.

A mistake in this layer would show the data of one agency to another. That is why almost all the tests I wrote for the project are about it. Soft delete is in the same place, and it also reaches the records that depend on the deleted one.

## Bringing the old data

I wrote the loaders that move each agency's database to the new one, together with the data that was still in the MySQL of the PHP system. Every new record keeps the id of the old one, so a loader can run again without creating duplicates. A rehearsal mode shows what would be saved.

The old data was not clean. The loader looks for an existing client by tax ID, then by e-mail, and only then by name. Cities and districts written in different ways are compared with the shared table by similarity, and the ones without a match go to a report. The images moved from an FTP server to S3.

## Server and deploy

Everything runs in Docker Compose on one EC2 machine, with the API, PostgreSQL, Redis and Caddy, which takes care of HTTPS. GitHub Actions builds the image, stores it in ECR and replaces the container on the server. I also wrote a guide to build that machine from zero, because someone else was going to look after it.
