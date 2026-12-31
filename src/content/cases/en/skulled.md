---
system: skulled
title: Skulled
searchTitle: Skulled, a game about animal skulls
summary: A browser game where you name the animal from a photo of its skull, with more than 300 players a month.
role: This is my own project. I created it in December 2025, built it alone and still run it. You can play it at skulled.fun.
room: Skulled
note: More than 300|players a month
stack: [TypeScript, Next.js, React, PostgreSQL, Docker, Linux, GitHub Actions]
drawing: Players come through a tunnel to nginx, which sends them to one of two instances of the site. Both use the same PostgreSQL. pgBackRest archives the database all the time, and every week a test database is restored from that archive.
links:
  - label: Play it
    url: https://www.skulled.fun
---

You see the photo of a skull and say which animal it is. The game has six modes, more than 600 species and an interface in 14 languages. You can play without an account, and if you create one later your progress comes with you.

The data about each species comes from public biology databases such as GBIF and Wikidata. Scripts put it together, and I do the final review by hand.

## The rules live in the database

A good part of the logic is in SQL and PL/pgSQL. Row level security decides which rows each player can read and write. The browser sends the answers, and the server calculates the score again. A game with a ranking cannot trust a score that comes from the browser.

## Leaving Vercel and Supabase

Until December 2026 the game ran on Vercel with managed Supabase. I moved it to a VPS that I manage, with Docker Compose and the same Supabase parts hosted by me. Now I control every setting of the server and the database, and I decide where the money goes.

I rehearsed the copy of the database with the real data and compared both sides before the switch. The script that makes the switch undoes everything if it fails in the middle.

The cache needed the most care. A CDN must never keep the response of one player and give it to another. Only the routes in a list of public ones are cached, and a test with two accounts checks this.

## Backups that get restored

pgBackRest archives the database continuously. Every week a real restore runs into a separate database, because I do not want to find out on a bad day that a backup is broken.

The site runs in two instances, and a deploy starts the new version in one of them before it stops the other. In return for that control, the updates, the alerts and the server are now my job.
