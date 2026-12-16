---
title: "mariadb2tidb"
link: "https://github.com/developer-Bushido/mariadb2tidb"
github: "developer-Bushido/mariadb2tidb"
description: "A Go command-line tool that converts MariaDB schemas into TiDB-compatible SQL with migration warnings."
subcategories:
  - Schema Management & Migration
compatibility:
  - MariaDB
  - TiDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

mariadb2tidb reads real `mariadb-dump` output from MariaDB 10.x–11.x, including `DELIMITER` blocks, executable comments, MariaDB 11 collations, MariaDB-specific types and sequences. It transforms the schema into the TiDB dialect with rules for collations, engines, index key lengths, defaults, JSON checks and zero dates, and can optionally add `AUTO_RANDOM` or `SHARD_ROW_ID_BITS`.

It also lists migration warnings for everything that changed meaning.

Licensed under Apache-2.0.
