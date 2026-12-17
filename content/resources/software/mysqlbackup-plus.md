---
title: "MySQLBackupPlus"
link: "https://github.com/qcybb/mysqlbackup-plus"
github: "qcybb/mysqlbackup-plus"
description: "A shell script for scheduled MySQL backups of whole databases or single tables, with compression, rotation and table optimization."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

MySQLBackupPlus backs up whole databases or specific tables and is scheduled with crontab. It supports five compression methods, keeps daily, weekly and monthly backups with rotation, and can send email status reports.

It can also run `OPTIMIZE TABLE` on MyISAM tables and `ANALYZE TABLE` on InnoDB tables. Credentials are read from `~/.my.cnf`.

Licensed under GPL-3.0.
