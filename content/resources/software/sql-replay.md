---
title: "sql-replay"
link: "https://github.com/Bowen-Tang/sql-replay"
github: "Bowen-Tang/sql-replay"
description: "Replays MySQL slow query logs or captured traffic against a target database to evaluate upgrades and migrations."
subcategories:
  - Testing & Benchmarking
compatibility:
  - MySQL
  - TiDB
  - RDS MySQL
pricing:
  - Open Source
---

sql-replay parses MySQL slow query logs, or traffic captured with tshark, into a JSON file and replays it against a target database. It is meant for evaluating compatibility and performance during version upgrades and system migrations.

Supported sources include MySQL 5.6, 5.7 and 8.0, Aurora MySQL and TiDB.
