---
title: "MySQL Dump (dg)"
link: "https://github.com/dg/MySQL-dump"
github: "dg/MySQL-dump"
description: "PHP utility by David Grudl that dumps a MySQL database over MySQLi to an SQL file for backup or transfer to another server."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

MySQL Dump is a backup utility in PHP by David Grudl, the author of Nette and Dibi. It dumps a database for backup or transfer to another MySQL server, producing SQL statements that create the tables, populate them, or both.

It works over a MySQLi connection, so the `mysqldump` binary is not needed, and the export mode can be set per table or view. A companion class imports such a dump. It requires PHP 8.2 or later.

Licensed under BSD-3-Clause.
