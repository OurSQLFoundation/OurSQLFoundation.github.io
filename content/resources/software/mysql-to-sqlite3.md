---
title: "mysql-to-sqlite3"
link: "https://techouse.github.io/mysql-to-sqlite3/"
github: "techouse/mysql-to-sqlite3"
description: "A Python CLI that copies a MySQL or MariaDB schema and data into a SQLite 3 database file."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
---

mysql2sqlite reads the source schema from MySQL or MariaDB, creates matching SQLite tables, indexes, views and foreign keys where possible, and then transfers the table data into a SQLite file. It is handy for test fixtures, offline copies and local development.

It needs Python 3.9 or newer, or can run from a Docker image, and is released under the MIT license. Its companion tool, sqlite3-to-mysql, goes the other way.
