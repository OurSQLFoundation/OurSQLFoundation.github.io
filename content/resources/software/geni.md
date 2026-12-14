---
title: "Geni"
link: "https://github.com/emilpriver/geni"
github: "emilpriver/geni"
description: "A standalone database migration tool written in Rust for MySQL, MariaDB, PostgreSQL, SQLite, and LibSQL, designed to work alongside any ORM or toolkit."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
---

Geni uses plain SQL migration files with timestamps, so several developers can add migrations without conflicts, and it can dump the schema after each run. It was inspired by dbmate and runs as a single binary, in Docker, or as a GitHub Action. MIT-licensed.
