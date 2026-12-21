---
title: "dbgate-mysql-dumper"
link: "https://github.com/dbgate/dbgate-mysql-dumper"
github: "dbgate/dbgate-mysql-dumper"
description: "A standalone Node.js library from DbGate that dumps and restores MySQL and MariaDB over a connection, without mysqldump."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

dbgate-mysql-dumper produces an ordinary plain-SQL dump and restores it back entirely over a MySQL connection, without running `mysqldump`, the `mysql` client or MySQL Shell. It streams in both directions, so multi-gigabyte databases work, and its output closely matches `mysqldump --routines --events --triggers --hex-blob`. It does not depend on DbGate internals.

Licensed under GPL-3.0.
