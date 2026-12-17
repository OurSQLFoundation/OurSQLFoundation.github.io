---
title: "BinlogServer"
link: "https://github.com/Fanduzi/BinlogServer"
github: "Fanduzi/BinlogServer"
description: "A centralized MySQL/MariaDB binlog backup service with durable local files, S3/MinIO upload, failover, a web console and an API."
subcategories:
  - Backup & Recovery
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

BinlogServer pulls binlog streams from MySQL and MariaDB instances into durable local files and can upload them to S3 or MinIO without stalling capture. Checkpoints advance only after `fsync`, and several workers share tasks through leases stored in a metadata MySQL database, with automatic takeover if one crashes.

It has an embedded web console, a Swagger API and Prometheus metrics for replication lag.

Licensed under Apache-2.0.
