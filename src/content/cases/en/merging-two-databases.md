---
system: merge
title: Merging two databases
summary: A script that moved the data of one client into the installation of another and reused what was already there.
role: I wrote the script and merged the installations in February 2026. A colleague changed the login and the passwords.
stack: [TypeScript, Prisma, MySQL]
drawing: The source database is on the left and the target is on the right. Every record meets two questions on the way. The first is whether it already exists on the other side, and then the target record is reused. The second is whether its id is a number, and then it gets a new id and the pair goes into a map, which translates the foreign keys.
---

Two clients ran the same code, each with its own MySQL database. The script reads from one and writes to the other, and it copied 155 of the 161 data models. The others are control tables of each installation, such as permissions and the audit log.

## Numbers that repeated

In some tables, both databases started counting at 1. Those records get a new id in the target. A map keeps each old and new pair, and the script uses it to translate every foreign key before it saves.

## When two records are the same

Two users are the same if the email is the same. Two companies are the same if the name matches or if the pair is in a list that I made by hand. I was careful with leads and only joined identical ones, because I preferred one person in two records to two people mixed in one.

## A rehearsal before saving

A rehearsal mode goes through everything without saving. At the end there is a report for each table, with the records created, reused and failed.
