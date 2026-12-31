---
system: estate
title: Property management system
summary: The system where real estate agencies manage properties, rentals, contracts and payments to owners. I moved its back end from PHP to NestJS.
role: I rewrote the back end in 2024 and built the version that brings the agencies together in one API in 2026. Dozens of them already use it, and today a colleague looks after the project.
stack: [TypeScript, NestJS, Prisma, PostgreSQL, MySQL, Redis, Next.js, Docker, AWS, GitHub Actions]
drawing: Before, each agency had its own API and its own database. Now all of them use the same API. A middleware finds which agency the request belongs to, and the Prisma layer filters every query by it before it reaches PostgreSQL, which holds the data of all of them.
---

Each agency has a panel for its daily work and a website with its listings. Both use the same API, so a property added in the panel is already on the website. The 2024 version also created the listings file that property portals read.

## One API for every agency

In 2026 I built a single API with PostgreSQL, and the agencies move to it one at a time. The system identifies the agency on each request and filters the data by itself, and tests cover this separation.

## Moving the data

I wrote the loaders that take the data and the images of each agency from the old system to the new one. They recognize people who are already registered and can run again without creating duplicates.

## A server on AWS

The API, PostgreSQL and Redis run in Docker on an AWS machine. With each version, GitHub Actions builds the image and updates the server. I also wrote a guide to build that machine from zero.
