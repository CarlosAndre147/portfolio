---
system: estate
title: Property management system
summary: A back end for real estate agencies that went from PHP to NestJS in 2024 and became one API for all of them in 2026.
role: I rewrote the back end in 2024 and was the only developer on it for the 2026 version, from March to June. Then a colleague took over. Dozens of agencies already run on the new version.
stack: [TypeScript, NestJS, Prisma, PostgreSQL, MySQL, Redis, Next.js, Docker, AWS, GitHub Actions]
drawing: Before, each agency had its own API and its own database. Now all of them use the same API. A middleware finds which agency the request belongs to, and the Prisma layer filters every query by it before it reaches PostgreSQL, which holds the data of all of them.
---

The system takes care of properties, rentals, contracts, receipts and payments to the owners. Each agency also has a website with its listings, which reads the same data.

## One API instead of many

Each agency had its own API and its own database, so every fix had to be deployed once per client. I put all of them in one PostgreSQL database. The Prisma layer filters every query by agency, so the person who writes a new route does not have to remember it. Almost all the tests I wrote for the project are about this layer.

## Bringing the old data

Every new record keeps the id of the old one, so the loader can run again without creating duplicates. It looks for an existing client by tax ID, then by email, and only then by name.

## A server that can be rebuilt from zero

Everything runs in Docker Compose on one EC2 machine, and GitHub Actions replaces the container with each version. I also wrote a guide to build that machine from zero, because someone else was going to look after it.
