---
title: "DolphinBeat"
link: "https://github.com/bytewatch/dolphinbeat"
github: "bytewatch/dolphinbeat"
description: "Highly available server that pulls and parses MySQL and MariaDB binlogs and pushes changes to Kafka and other sinks."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

DolphinBeat reads the binary log, parses it and pushes incremental changes to sinks such as Kafka. It supports GTID and non-GTID setups, survives MySQL failover with GTID, tracks DDL in its own schema copy, resumes from persistent metadata after a crash, and can run with leader election. It offers an HTTP API and Prometheus metrics.

Licensed under Apache-2.0.
