---
system: merge
title: Merging two databases
summary: A script that moved the data of one client into the installation of another, translating keys and reusing records that already existed.
role: I wrote the script and merged the installations in February 2026. A colleague changed the login and the passwords, which used to work across two systems.
room: Merging two|databases
note: 155 of 161|models copied
stack: [TypeScript, Prisma, MySQL]
drawing: The source database is on the left and the target is on the right. Every record meets two questions on the way. The first is whether it already exists on the other side, and then the target record is reused. The second is whether its id is a number, and then it gets a new id and the pair goes into a map, which translates the foreign keys.
doors:
  - to: sales
    text: Both clients already used this platform, each one in its own installation.
---

Two clients ran the same code, each with its own server and its own MySQL database. The tables were the same. The records were the problem, because some people had a login on both sides, some companies were registered twice with slightly different names, and some leads could be the same person.

The script connects to both databases, reads from one and writes to the other. It copied 155 of the 161 data models. The others are lists or control tables that belong to each installation, such as permissions and the audit log.

## Order and keys

A proposal points to a unit, the unit points to a floor, and the floor points to a tower. The script copies the tables in that order of dependency, starting with the ones that point to nothing.

Some tables use text ids, which are unique in any database, so I kept them. The others use numbers, and both databases started counting at 1. Those records get a new id in the target. A map keeps each old and new pair, and the script uses it to translate every foreign key before it saves. In places where a wrong reference would be worse than no reference, it leaves the field empty.

## When two records are the same

Two users are the same if the e-mail is the same. Two companies are the same if the name matches after removing accents and capital letters, or if the pair is in a list that I made by hand.

I was careful with leads. The script only joins two of them if the name, the phones and the e-mails are identical. I preferred to have one person in two records than two people mixed in one.

I did not merge the sales pipelines. The ones from the incoming client were added next to the existing ones.

## No single transaction

Each record is saved right away. If one fails, the script logs the error with the details and continues. A rehearsal mode goes through everything without saving. At the end there is a report for each table, with the records created, reused and failed.

This design has a cost. The map of ids is only in the memory of the process. After a crash in the middle, I could not simply run the tables with number ids again.

## After the switch

Contracts signed before the merge stayed in the old account of the signature service, and people could not download them. I fixed that in March, choosing the account by the date and the development.

In June I wrote a script for the opposite job. It takes one development out, with its proposals, reservations and history, and puts it in an installation of its own. Its first phase saves nothing. It only reads the source and lists what belongs to that development.
