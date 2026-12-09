---
title: "Jepsen"
link: "https://jepsen.io/"
github: "jepsen-io/jepsen"
description: "A framework for testing distributed databases under faults, whose published analyses include MySQL, MariaDB Galera Cluster, Percona XtraDB Cluster and TiDB."
subcategories:
  - Testing & Benchmarking
compatibility:
  - MySQL
  - MariaDB
  - Galera
  - TiDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

Jepsen runs operations against a distributed system while injecting network partitions, clock skew, crashes and other faults, then checks whether the results match the consistency guarantees the system claims. Kyle Kingsbury's published analyses using it include MySQL 8.0's transaction isolation, MariaDB Galera Cluster, Percona XtraDB Cluster and TiDB.

The framework is written in Clojure.
