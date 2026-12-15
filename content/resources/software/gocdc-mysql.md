---
title: "gocdc-mysql"
link: "https://github.com/yuanqinguo/gocdc-mysql"
github: "yuanqinguo/gocdc-mysql"
description: "MySQL CDC in a single Go binary that replicates binlog changes to MySQL, Kafka and RocketMQ with built-in HA."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

gocdc-mysql reads the binary log and writes changes to MySQL, Kafka or RocketMQ. It uses etcd for leader election and hot standby, handles up to 64 sources in one cluster, supports full plus incremental sync, DDL approval, field masking and has an embedded web console.

Licensed under Apache-2.0.
