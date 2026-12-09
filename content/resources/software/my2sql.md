---
title: "my2sql"
link: "https://github.com/liuhr/my2sql"
description: "A Go binlog parser for MySQL that generates original SQL, rollback SQL and DML statistics, built as a faster successor to binlog2sql."
subcategories:
  - Backup & Recovery
  - Monitoring & Observability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

my2sql parses MySQL binary logs to produce the original SQL, rollback SQL for flashback, or INSERTs without primary keys. It can also report DML statistics per table and find large or long-running transactions, which helps when tracking down write hotspots or replication lag.

The project's own benchmark shows it generating rollback SQL from a 1.1 GB binlog in under two minutes, against more than an hour for binlog2sql. It handles JSON, BLOB, TEXT and emoji data that many similar tools skip. Written in Go under the MIT license; documentation is in Chinese.
