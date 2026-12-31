---
system: access
title: Access control review
summary: I reviewed the routes of the sales platform on my own initiative and fixed ways to reach data from other companies.
role: I started this in July 2026 without being asked. The fixes are in production.
room: Access|review
note: IDOR and open|routes
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: A request goes through three doors before it reaches the data. The first checks the login. The second checks the permission of the profile. The third checks whether the record belongs to the company or the team of the person asking. Whoever stops at the third gets a 403, and the attempt goes to the log.
doors:
  - to: sales
    text: The review was done on the API of this platform.
---

A login tells the system who a person is. It does not tell whether a record belongs to that person. Every route has to ask this, and in an API that had grown for two years it is easy to forget it in one of them.

## What was open

By changing a number in the address, a user could open a proposal from another company. This is called IDOR, for insecure direct object reference. It is hard to notice because the screen never shows the wrong link. You only see it when you call the API directly.

I also fixed a privilege escalation, where a user could reach more permission than they should have, and routes that answered without a login.

## One place for the rules

Fixing each route solves what I found, but the next route can have the same mistake. In October I moved the rules for reading and changing leads into one service, and the routes started to ask it. In finance, access to contracts is now checked per development.

A person who cannot see a lead now gets a 403, and the attempt goes to the log. Before, the API returned an empty list. That hid the block from the user and left nothing to investigate.

## Around it

Each route has a limit of requests. Error messages no longer include internal details, and the password reset no longer reveals if an e-mail has an account.
