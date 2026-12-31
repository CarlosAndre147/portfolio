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

The game has six modes, more than 600 species and an interface in 14 languages. You can play without an account, and if you create one later your progress comes with you.

## The server does the scoring

The browser sends the answers, and the server calculates the score again. A game with a ranking cannot trust a score that comes from the browser.

## Leaving Vercel and Supabase

In December 2026 I moved the game to a VPS that I manage, with the same Supabase parts hosted by me. Now I control every setting of the server and the database, and I decide where the money goes. In return, the updates, the alerts and the server are my job.

## Backups that get restored

Every week a real restore runs into a separate database, because I do not want to find out on a bad day that a backup is broken.
