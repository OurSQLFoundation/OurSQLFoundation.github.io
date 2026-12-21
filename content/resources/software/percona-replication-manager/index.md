---
title: "Replication Manager for PXC and MariaDB"
link: "https://github.com/percona/replication-manager"
github: "percona/replication-manager"
description: "A Percona tool that manages asynchronous replication links between Percona XtraDB Cluster or MariaDB Galera clusters."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
  - Galera
  - Percona Server
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
member: founding
---

This tool helps manage asynchronous replication between Percona XtraDB Cluster or MariaDB clusters. A typical use is a master-master replication link between two separate PXC clusters, but it also supports more complex topologies such as several data centers replicating from one another.

In each cluster any node can act as the replica of another cluster and point to any of the remote nodes as its source. The existing Galera communication layer is used within a cluster for quorum and to exchange information between the nodes.
