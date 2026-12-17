---
title: "gomysql"
link: "https://github.com/darxnet/gomysql"
github: "darxnet/gomysql"
description: "A MySQL and MariaDB client for Go built for bulk reads, streaming rows without per-row allocations."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

gomysql reads rows without allocating memory for each one and, according to its author, uses 2–4 times less CPU than `database/sql` with `go-sql-driver/mysql`. Its API resembles `database/sql`, and it also works as a `database/sql` driver.

Licensed under Apache-2.0.
