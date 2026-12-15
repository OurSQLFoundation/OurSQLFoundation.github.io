---
title: "binlog_rollback"
link: "https://github.com/GoDannyLai/binlog_rollback"
github: "GoDannyLai/binlog_rollback"
description: "Go tool for MySQL and MariaDB binlog flashback, redo SQL, DML statistics and big or long transaction reports."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

binlog_rollback parses row-format binary logs and relay logs to roll back mistaken changes without stopping the server or restoring a backup. It can also turn binlog events into readable SQL, report DML statistics per table, list big and long transactions and all DDL. It reads binlog files directly or pulls them from a primary as a replica. The documentation is in Chinese.
