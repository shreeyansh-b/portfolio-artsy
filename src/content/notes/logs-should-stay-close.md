---
title: Logs should stay close.
date: 2026-07-10
tags: tooling, command line
featured: false
work: loggo
---

I built Loggo to see how much I could learn from a log file in the terminal. Most of the questions I wanted to ask came down to a service, a time range, or a level.

Loggo imports the file into a local Badger database and keeps the entries structured. I can narrow a search to one service or level and print just the fields I need.

That’s enough for the kind of question that started the project: which line tells me when something changed?
