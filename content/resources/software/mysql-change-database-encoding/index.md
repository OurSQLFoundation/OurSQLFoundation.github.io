---
title: "mysql_change_database_encoding"
link: "https://github.com/durableprogramming/mysql_change_database_encoding"
github: "durableprogramming/mysql_change_database_encoding"
description: "Tool that changes the character set and collation of all tables in a MySQL database, using pt-online-schema-change when available."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

mysql_change_database_encoding changes a database's character set, collation or both, for example converting legacy tables to `utf8mb4`. It can use pt-online-schema-change for online changes, with a fallback to direct ALTER TABLE. Packages are provided for Debian, Ubuntu and Red Hat systems.
