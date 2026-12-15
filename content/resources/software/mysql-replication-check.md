---
title: "MySQL Replication Check"
link: "https://github.com/BenMorel/mysql-replication-check"
github: "BenMorel/mysql-replication-check"
description: "Read-only PHP script that uses CHECKSUM TABLE to verify that a MySQL or MariaDB replica matches its primary."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

This standalone script compares checksums of every table on the primary and the replica. Unlike other checksum tools, it does not write to the database; it locks one table at a time for as short a time as possible. It was tested with MySQL 5.7, 8.0 and MariaDB.

Licensed under MIT.
