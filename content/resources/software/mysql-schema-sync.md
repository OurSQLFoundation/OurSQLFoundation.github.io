---
title: "mysql-schema-sync"
link: "https://github.com/hidu/mysql-schema-sync"
github: "hidu/mysql-schema-sync"
description: "A Go tool that syncs MySQL schema changes — new tables, columns, and indexes — from one database to another, such as from production to a local test environment."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
pricing:
  - Open Source
---

mysql-schema-sync compares two schemas and generates or applies the `ALTER` statements needed to bring the target in line, syncing structure only, never data. It can run once or on a schedule and email a report. MIT-licensed; documentation is in Chinese.
