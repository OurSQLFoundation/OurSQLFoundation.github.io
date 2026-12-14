---
title: "ducksdb-mysql-engine"
link: "https://github.com/EvgeniyPatlan/ducksdb-mysql-engine"
github: "EvgeniyPatlan/ducksdb-mysql-engine"
description: "In-tree DuckDB storage engine for MySQL 9.7: tables with ENGINE=DuckDB run analytical queries in DuckDB automatically."
subcategories:
  - Database Software
  - Data Warehouse & Analytics
compatibility:
  - MySQL
pricing:
  - Open Source
---

ducksdb-mysql-engine adds a DuckDB storage engine to MySQL 9.7. Tables created with `ENGINE=DuckDB` run analytical queries inside DuckDB's columnar, vectorized engine automatically, without the secondary-engine setup, so one server serves one SQL interface. The engine is built into `mysqld`.

Licensed under GPL-2.0.
