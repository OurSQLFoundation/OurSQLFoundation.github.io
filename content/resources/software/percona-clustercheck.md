---
title: "Percona Clustercheck"
link: "https://github.com/olafz/percona-clustercheck"
github: "olafz/percona-clustercheck"
description: "Health-check script that lets HAProxy route only to healthy Percona XtraDB Cluster nodes."
subcategories:
  - Proxies & Traffic Management
  - Replication & High Availability
compatibility:
  - MySQL
  - Percona Server
  - Galera
pricing:
  - Open Source
---

clustercheck is a small shell script that answers HTTP health checks, usually on port 9200, after checking that the local Percona XtraDB Cluster node is synced. HAProxy uses it to send application traffic only to nodes that can serve it, so the cluster looks like a single MySQL server to the application.

Licensed under BSD-3-Clause.
