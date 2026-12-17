---
title: "Binsight"
link: "https://github.com/adrijshikhar/binsight"
github: "adrijshikhar/binsight"
description: "A local MySQL and MariaDB binlog viewer that indexes events into SQLite and browses them in a web interface."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

Binsight decodes raw binlog files once into a SQLite metadata index and serves a local browser interface for navigating millions of events, transaction boundaries and rollbacks. It replaces reading `mysqlbinlog --verbose` output when investigating broken replication or missing data.

Licensed under MIT.
