---
title: "binlog2sql"
link: "https://github.com/danfengcao/binlog2sql"
description: "A Python tool that parses MySQL binary logs into SQL, including rollback SQL for flashing back accidental changes."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

binlog2sql reads MySQL row-based binary logs and turns them into the original SQL statements, rollback (flashback) SQL that undoes them, or INSERTs without primary keys. Typical uses are quickly undoing a bad UPDATE or DELETE and repairing data lost on a new primary after a failover.

It is written in Python and released under GPL-3.0. The README lists testing on MySQL 5.6 and 5.7; the repository has not been updated since 2022. Documentation is in Chinese.
