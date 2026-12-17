---
title: "capstan"
link: "https://github.com/baselabs/capstan"
github: "baselabs/capstan"
description: "Change data capture for MySQL in Elixir that reads the row-based binlog from a GTID position and delivers transactions to your sink."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - RDS MySQL
pricing:
  - Open Source
images:
  - logo.png
---

capstan connects to MySQL 8.0, 8.4 or Amazon Aurora MySQL as a replica, reads the row-based binary log from a GTID position and delivers each committed transaction to a sink module you write. It runs as a supervisor inside your Elixir application, with no separate service, JVM or native code.

Licensed under MIT.
