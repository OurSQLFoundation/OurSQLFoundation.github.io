---
title: "MyFlash"
link: "https://github.com/Meituan-Dianping/MyFlash"
description: "Meituan's flashback tool for MySQL: it reads binary logs and generates reverse events to roll data back to an earlier point."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

MyFlash, open-sourced by Meituan-Dianping, rolls back DML changes on MySQL by parsing row-based binary logs and writing a new binlog file with the inverse events, which can then be replayed with mysqlbinlog. It adds more filtering options than earlier rollback tools, such as by database, table and SQL type.

It requires row-based binlogs with binlog_row_image=FULL, rolls back DML only (INSERT, UPDATE, DELETE), and supports GTID. The README lists support for MySQL 5.6 and 5.7 only; the repository has not been updated since 2020. Documentation is in Chinese.
