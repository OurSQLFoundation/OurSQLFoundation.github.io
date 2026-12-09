---
title: "RisingWave"
link: "https://risingwave.com/"
github: "risingwavelabs/risingwave"
description: "A Postgres-compatible streaming database that can ingest MySQL changes directly through CDC and keep materialized views up to date."
subcategories:
  - Data Warehouse & Analytics
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
  - Kubernetes
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

RisingWave is a streaming database: it ingests event streams, transforms them with SQL, and serves continuously updated results. Its built-in MySQL CDC source reads the binlog directly, without Debezium or Kafka, so MySQL tables can feed real-time materialized views and downstream sinks.

It is written in Rust under Apache-2.0, with a managed cloud offering from RisingWave Labs.
