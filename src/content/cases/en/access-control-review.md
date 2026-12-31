---
system: access
title: Access control review
summary: I reviewed the routes of the sales platform on my own initiative and moved the access rules for leads into a single service.
role: I started this in July 2026 without being asked. The changes are in production.
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: A request goes through three checks before it reaches the data. The first checks the login. The second checks the permission of the profile. The third checks whether the record belongs to the company or the team of the person asking. Whoever stops at the third gets a 403, and the attempt goes to the log.
related:
  - to: sales
    text: The review was done on the API of this platform.
---

A login tells the system who a person is. It does not tell whether a record belongs to that person. Every route has to ask this. In an API that had grown for two years, it should not depend on the memory of whoever writes each one.

## Three checks before the data

The first check is the login, and the second is the permission of the profile. The third asks if the record belongs to the company or the team of the person. It is the easiest one to forget in any system, because the screens never show a wrong link and you only see the mistake when you call the API directly. That mistake is called IDOR, for insecure direct object reference.

## One place for the rules

Checking each route covers the ones that exist, but the next one can still be wrong. In October I moved the rules for reading and changing leads into one service, and the routes started to ask it. In finance, access to contracts is checked per development.

## A 403 instead of an empty list

A person who cannot see a lead gets a 403, and the attempt goes to the log. I chose not to return an empty list, because it hides the block from the user and leaves nothing to investigate.

## What the answer does not reveal

Each route has a limit of requests. Error messages do not include internal details, and the password reset does not reveal if an email has an account.
