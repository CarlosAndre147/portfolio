---
system: access
title: Access control
summary: The rules that decide which clients each agent and each team can see and change on the sales platform.
role: I reviewed the access to the API on my own initiative, starting in July 2026, and created the service that holds these rules. It is in production.
stack: [TypeScript, NestJS, Prisma, MySQL]
drawing: A request goes through three checks before it reaches the data. The first checks the login. The second checks the permission of the profile. The third checks whether the record belongs to the company or the team of the person asking. Whoever stops at the third gets a 403, and the attempt goes to the log.
---

Many companies and teams work on the same platform, and each person can only see what belongs to them. The API checks this in three steps. It confirms who the person is, looks at the permission of their profile and then checks if the record belongs to their company or team.

## One place for the rules

The rules about who can read and change a lead are in a single service, and the routes ask it. When a rule changes, it changes in one place and applies to all of them.

## Attempts are recorded

Someone who tries to open a lead from another team is told that they have no access, and the attempt is recorded. The routes also have a limit of requests.
