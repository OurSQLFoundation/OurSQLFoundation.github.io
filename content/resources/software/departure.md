---
title: "Departure"
link: "https://github.com/departurerb/departure"
github: "departurerb/departure"
description: "ActiveRecord connection adapter that runs Rails migrations through Percona's pt-online-schema-change."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
pricing:
  - Open Source
---

Departure lets Rails applications run MySQL online, non-blocking DDL through regular `ActiveRecord::Migration` code. Each `ALTER TABLE` is executed with `pt-online-schema-change` from Percona Toolkit. The project was formerly known as Percona Migrator.
