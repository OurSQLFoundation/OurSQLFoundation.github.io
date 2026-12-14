---
title: "spatie/db-dumper"
link: "https://github.com/spatie/db-dumper"
github: "spatie/db-dumper"
description: "PHP class from Spatie that dumps MySQL, MariaDB, PostgreSQL, SQLite and MongoDB databases by driving mysqldump, mariadb-dump and similar tools."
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

spatie/db-dumper is an easy-to-use PHP class for dumping a database. It supports MySQL, MariaDB, PostgreSQL, SQLite and MongoDB, and behind the scenes it runs `mysqldump`, `mariadb-dump`, `pg_dump`, `sqlite3` or `mongodump`.

A dump is configured with a fluent API, such as `MySql::create()->setDbName(...)->dumpToFile('dump.sql')`, with options to include or exclude tables and pass extra flags to the dump tool.

Licensed under MIT.
