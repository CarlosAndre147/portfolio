---
system: access
title: Access control review
summary: I reviewed the routes of the sales platform on my own initiative and moved the access rules for leads into a single service.
role: I started this in July 2026 without being asked. The changes are in production.
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: A request goes through three checks before it reaches the data. The first checks the login. The second checks the permission of the profile. The third checks whether the record belongs to the company or the team of the person asking. Whoever stops at the third gets a 403, and the attempt goes to the log.
---

A login tells the system who a person is. It does not tell whether a record belongs to that person. In an API that had grown for two years, this check should not depend on the memory of whoever writes each route.

## One place for the rules

Checking each route covers the ones that exist, but the next one can still be wrong. In October I moved the rules for reading and changing leads into one service, and the routes started to ask it.

## A 403 instead of an empty list

A person who cannot see a lead gets a 403, and the attempt goes to the log. An empty list would hide the block from the user and leave nothing to investigate.
