---
title: "mysqlbackup_plugin"
link: "https://github.com/svetasmirnova/mysqlbackup_plugin"
github: "svetasmirnova/mysqlbackup_plugin"
description: "MySQL plugin that adds a BACKUP SERVER statement using mysqldump, XtraBackup, MySQL Enterprise Backup or mysqlpump."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
---

mysqlbackup_plugin uses the query rewrite pre-parse plugin API to provide an SQL interface for backups: `BACKUP SERVER` runs a full backup with the configured tool. It works with MySQL 5.7 or later and was written by Sveta Smirnova.

Licensed under GPL-2.0.
