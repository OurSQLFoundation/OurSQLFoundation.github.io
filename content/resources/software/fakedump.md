---
title: "fakedump"
link: "https://github.com/barryhunter/fakedump"
github: "barryhunter/fakedump"
description: "A mysqldump replacement that dumps the result of an arbitrary MySQL query, so rows and columns can be filtered or views materialized."
subcategories:
  - Backup & Recovery
  - Data Warehouse & Analytics
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

fakedump is a rudimentary `mysqldump` replacement that takes an arbitrary query, so it can dump virtual tables and views with their data, filter by rows or columns, or build new tables from joins and `GROUP BY` queries. It is meant for copying partial data between databases as part of an ETL pipeline.

The README lists known limitations: one table per run, no extended inserts, and less handling of locks, collations and version differences than `mysqldump`.

Licensed under GPL-3.0.
