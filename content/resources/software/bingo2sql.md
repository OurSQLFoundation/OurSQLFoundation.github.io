---
title: "bingo2sql"
link: "https://github.com/hanchuanchuan/bingo2sql"
github: "hanchuanchuan/bingo2sql"
description: "MySQL binlog parser in Go that generates original and rollback SQL, offline, online or as an HTTP service."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
---

bingo2sql parses MySQL binary logs into the original SQL statements and the corresponding rollback (flashback) SQL. It can parse local binlog files with a table definition, read binlogs remotely like binlog2sql with filters by time, position, table, operation, GTID or thread ID, or run as an HTTP parsing service. It requires `binlog_format = row` and `binlog_row_image = full`. The documentation is in Chinese.
