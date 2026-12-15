---
title: "MyBack"
link: "https://github.com/axllent/myback"
github: "axllent/myback"
description: "Client/server tool for backing up MySQL and MariaDB over HTTP(S), downloading only changed tables."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

The MyBack server authenticates clients with MySQL users, streams `mysqldump` output over HTTP or HTTPS, and the client downloads only tables that changed. Backups are stored per table, optionally compressed with zstd, with filters for databases, tables and table data.

Licensed under MIT.
