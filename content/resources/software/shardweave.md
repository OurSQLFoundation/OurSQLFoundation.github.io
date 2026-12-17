---
title: "shardweave"
link: "https://github.com/acorndb/shardweave"
github: "acorndb/shardweave"
description: "A MySQL sharding proxy in Go with single, read/write-split and sharding topologies over one data path."
subcategories:
  - Proxies & Traffic Management
  - Sharding & Horizontal Scaling
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

shardweave implements the MySQL wire protocol and routes queries in single-server, read/write-split or sharding mode. Each statement is either supported correctly across shards, proven to hit a single shard, or rejected with a reason, so it never silently returns wrong results.

It supports hash sharding, `EXPLAIN ROUTE`, cross-shard ORDER BY/LIMIT and aggregates, and sticky routing of transactions to the primary. The documentation is in Chinese.

Licensed under Apache-2.0.
