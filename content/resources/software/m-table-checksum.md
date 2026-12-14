---
title: "m-table-checksum"
link: "https://github.com/lefred/m-table-checksum"
github: "lefred/m-table-checksum"
description: "Checks that MySQL and MariaDB replicas hold the same data as their source under row-based replication, replacing pt-table-checksum."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
  - Percona Server
pricing:
  - Open Source
---

m-table-checksum, by lefred, checks that MySQL and MariaDB replicas hold the same data as their source when replication is row-based. It replaces pt-table-checksum, whose approach depends on statement-based replication.

Licensed under GPL-2.0.
