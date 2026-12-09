---
title: "Materialize"
link: "https://materialize.com/docs/ingest-data/mysql/"
github: "MaterializeInc/materialize"
description: "A real-time data platform that ingests MySQL changes through binlog-based CDC and keeps SQL views incrementally up to date."
subcategories:
  - Data Warehouse & Analytics
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Commercial
images:
  - logo.png
---

Materialize can use MySQL 8.0.1 or later as a real-time source: it reads the binary log and maintains SQL views and indexes incrementally as the upstream data changes. The source requires GTID-based replication (`gtid_mode=ON`) and row-based binary logging with full row images and full row metadata; it can also connect to a read replica.

MariaDB, Vitess, and PlanetScale are not supported as sources. Materialize is available as a managed cloud service and as a self-managed deployment.
