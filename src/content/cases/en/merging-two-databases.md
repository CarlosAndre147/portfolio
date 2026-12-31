---
system: merge
title: Merging two databases
summary: A script that joined the systems of two clients, moving the data of one into the database of the other.
role: I wrote the script and did the merge in February 2026. A colleague changed the login and the passwords.
stack: [TypeScript, Prisma, MySQL]
drawing: The source database is on the left and the target is on the right. Every record meets two questions on the way. The first is whether it already exists on the other side, and then the target record is reused. The second is whether its id is a number, and then it gets a new id and the pair goes into a map, which translates the foreign keys.
---

Two clients of the sales platform moved to the same installation. Each one had its own MySQL database, with companies, users, leads, proposals and contracts. The script, in TypeScript, copied 155 of the 161 data models. The others are internal controls of each installation.

## Records that existed on both sides

The script recognizes what was already in the target and uses that record. It compares users by email and companies by name. Two leads are only joined when the name, the phones and the emails are the same, so two people are never mixed.

## Links between the data

A proposal belongs to a unit, and the unit belongs to a tower. The script copies the tables in that order, gives new numbers to the records when it has to and rebuilds the links between them in the target database.

## A rehearsal before the switch

A rehearsal mode goes through both databases without saving anything. At the end there is a report for each table, with what was created and what was reused.
