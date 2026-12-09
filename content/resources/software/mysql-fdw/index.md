---
title: "mysql_fdw"
link: "https://github.com/EnterpriseDB/mysql_fdw"
description: "EDB's PostgreSQL foreign data wrapper for MySQL: query and modify MySQL tables from PostgreSQL as if they were local."
subcategories:
  - Connectors & Drivers
  - Schema Management & Migration
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

mysql_fdw lets PostgreSQL read and write MySQL tables through foreign tables. It pushes down WHERE clauses, joins and aggregates to MySQL where possible, supports IMPORT FOREIGN SCHEMA, and keeps a connection pool. It is often used for migrations and for reporting across both databases.

Maintained by EnterpriseDB, it works with PostgreSQL, EDB Postgres Advanced Server and EDB Postgres Extended Server 14 to 19.
