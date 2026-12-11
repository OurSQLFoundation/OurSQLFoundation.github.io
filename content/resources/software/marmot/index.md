---
title: "Marmot"
link: "https://maxpert.github.io/marmot/"
github: "maxpert/marmot"
description: "A leaderless, distributed SQLite replication system with a MySQL-compatible wire protocol — connect with any MySQL client, or run a distributed WordPress on it."
subcategories:
  - Database Software
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

Marmot v2 replicates SQLite across nodes using a gossip protocol, with Percolator-style distributed transactions and eventual consistency; any node can accept writes. It speaks the MySQL protocol, so the mysql CLI, MySQL Workbench, DBeaver, and WordPress work against it, and it transpiles MySQL SQL to SQLite. It also replicates DDL, supports `LOAD DATA LOCAL INFILE`, and has built-in vector search. MIT-licensed.
