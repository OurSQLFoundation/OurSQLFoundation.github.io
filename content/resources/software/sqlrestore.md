---
title: "sqlrestore"
link: "https://github.com/intelligentwolf/sqlrestore"
github: "intelligentwolf/sqlrestore"
description: "Fast MariaDB/MySQL dump restore that skips the structure and data of chosen tables."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

sqlrestore streams a `mysqldump`-format `.sql` or `.sql.gz` file into the `mariadb` client, skipping the structure and data of any tables named on the command line. It never loads the dump into memory, so it works with dumps of any size.

Licensed under MIT.
