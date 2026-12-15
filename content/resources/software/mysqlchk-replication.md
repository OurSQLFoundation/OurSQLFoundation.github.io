---
title: "mysqlchk for MySQL Replication"
link: "https://github.com/ashraf-s9s/mysqlchk"
github: "ashraf-s9s/mysqlchk"
description: "HAProxy health-check script that detects primary and replica roles and replication lag in MySQL replication."
subcategories:
  - Proxies & Traffic Management
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

This version of ClusterControl's `mysqlchk` script reports whether a node is a writable primary, a healthy replica within the allowed lag, or down. HAProxy can then use separate listeners for writes and reads.
