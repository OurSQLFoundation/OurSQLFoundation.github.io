---
title: "mysql-event-stream"
link: "https://github.com/libraz/mysql-event-stream"
github: "libraz/mysql-event-stream"
description: "An embeddable CDC engine for MySQL and MariaDB binlogs, with a C++17 core and Node.js and Python bindings."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

mysql-event-stream reads the binary log as a replica would and emits row-level change events without linking a MySQL client library. Its C++17 core implements the MySQL wire protocol directly, including `caching_sha2_password` and `COM_BINLOG_DUMP_GTID`, and it has Node.js and Python bindings.

Licensed under Apache-2.0.
