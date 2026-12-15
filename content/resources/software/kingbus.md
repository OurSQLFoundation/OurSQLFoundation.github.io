---
title: "Kingbus"
link: "https://github.com/flike/kingbus"
github: "flike/kingbus"
description: "Distributed MySQL binlog store built on Raft that acts as an intermediate master for replicas."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

Kingbus pulls binary logs from a MySQL primary in GTID mode and serves them to replicas the same way an intermediate MySQL master does. The binlog data is replicated between Kingbus nodes with Raft, so the event order is identical on every node.

This takes replication load off the primary, supports geo-replication and keeps binlog replication available when individual nodes fail.

Licensed under Apache-2.0.
