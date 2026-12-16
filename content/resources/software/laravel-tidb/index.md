---
title: "laravel-tidb"
link: "https://github.com/colopl/laravel-tidb"
github: "colopl/laravel-tidb"
description: "A Laravel database driver for TiDB from COLOPL, with AUTO_RANDOM primary keys in migrations."
subcategories:
  - Connectors & Drivers
compatibility:
  - TiDB
pricing:
  - Open Source
images:
  - logo.png
---

laravel-tidb is a Laravel database driver for TiDB 7.0 or newer. After installation the connection is used as usual.

It adds `autoRandom()` to column definitions, and `$table->id()` creates a `PRIMARY KEY AUTO_RANDOM` instead of `AUTO_INCREMENT` so data is spread evenly.

Licensed under Apache-2.0.
