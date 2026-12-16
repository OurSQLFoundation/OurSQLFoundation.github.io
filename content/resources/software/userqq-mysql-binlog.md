---
title: "mysql-binlog (PHP)"
link: "https://github.com/userqq/mysql-binlog"
github: "userqq/mysql-binlog"
description: "A pure PHP MySQL/MariaDB replica client for change data capture from the binary log."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

This Composer package impersonates a replica and reads the binary log from MySQL or MariaDB, so applications can react to data changes without triggers or extra load on the database. It can copy data to other systems or send it to message queues.

It requires `binlog_row_metadata=FULL`, available in MySQL 8.0.1 and MariaDB 10.5.0 or newer.

Licensed under MIT.
