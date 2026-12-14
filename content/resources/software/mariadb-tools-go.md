---
title: "mariadb-tools"
link: "https://github.com/tanji/mariadb-tools"
github: "tanji/mariadb-tools"
description: "Small Go command-line and HTTP utilities for operating MariaDB servers and clusters: status reports, a top-like monitor and Galera health checks."
subcategories:
  - Monitoring & Observability
compatibility:
  - MariaDB
  - Galera
pricing:
  - Open Source
---

mariadb-tools is a Go module with small, independent command-line and HTTP utilities for operating MariaDB servers and clusters:

- `mariadb-report` prints a compact report of server configuration and runtime status.
- `mariadb-status` shows sysstat-style activity counters at a fixed interval.
- `mariadb-top` is a process-list monitor similar to mytop.
- `mariadb-msm` monitors multi-source replication channels and can send email alerts.
- `galeracheck` and `servercheck` serve HTTP health checks for Galera nodes and replicas, for use behind load balancers.

Licensed under GPL-2.0.
