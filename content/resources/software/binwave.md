---
title: "binwave"
link: "https://github.com/thealexjo/binwave"
github: "thealexjo/binwave"
description: "Real-time replication of MySQL changes into ClickHouse through the binlog, as a single Go binary."
subcategories:
  - Replication & High Availability
  - Data Warehouse & Analytics
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

binwave connects to MySQL as a replica, reads the binlog by GTID and writes every change into ClickHouse, with no Kafka or connectors and nothing written to MySQL. It resumes after a crash or restart, and schema changes, including online migrations with gh-ost and pt-online-schema-change, follow the source.

Licensed under Apache-2.0.
