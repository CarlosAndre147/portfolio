---
system: skulled
title: Skulled
searchTitle: Skulled, a game about animal skulls
summary: A game where you name the animal from a photo of its skull, with more than 300 players a month.
role: I created it in December 2025, built it alone and still run it.
stack: [TypeScript, Next.js, React, PostgreSQL, Docker, Linux, GitHub Actions]
drawing: Players come through a tunnel to nginx, which sends them to one of two instances of the site. Both use the same PostgreSQL. pgBackRest archives the database all the time, and every week a test database is restored from that archive.
links:
  - label: Play it
    url: https://www.skulled.fun
---

The game has six modes, more than 600 species and an interface in 14 languages. The data comes from public biology databases, and I do the final review. You can play without an account, and if you create one later your progress comes with you.

## The server keeps the score

The browser only sends the answers, and the server calculates the points. This way the ranking does not depend on what comes from the player's computer.

## My own server

The game runs on a VPS that I manage, with Docker, Linux and PostgreSQL. I control every setting of the server and the database, and I decide where the money goes. The site has two instances, and one stays online while the other gets the new version.

## Backups tested every week

The database is copied all the time. Once a week that copy is restored into a separate database, to confirm that it works.
