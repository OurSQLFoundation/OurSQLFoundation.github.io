---
title: "index-digest"
link: "https://github.com/macbre/index-digest"
github: "macbre/index-digest"
description: "A database linter for MySQL and MariaDB that analyses your schema and queries and suggests index and schema improvements as actionable reports."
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

index-digest checks every table in a database — flagging redundant indices, missing primary keys, tables with a single column or no rows, and similar issues — and can analyse a query log to find queries that don't use indices or use them poorly. It runs from the command line or as a GitHub Action. MIT-licensed.
