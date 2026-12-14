---
title: "Jelastic MySQL/MariaDB/Percona Auto-Clustering"
link: "https://github.com/jelastic-jps/mysql-cluster"
github: "jelastic-jps/mysql-cluster"
description: "A packaged auto-clustering solution for MySQL, MariaDB, and Percona on Jelastic/Virtuozzo platforms, with ProxySQL load balancing, Orchestrator, and a choice of replication types."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
  - Percona Server
  - Galera
deployment:
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

The package deploys a highly available, auto-scalable cluster on managed Docker stack templates: primary–replica or primary–primary replication, or Galera-based clustering, fronted by ProxySQL and managed with Orchestrator. Apache-2.0 licensed.
