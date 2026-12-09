---
title: "OLake"
link: "https://olake.io/"
github: "datazip-inc/olake-go"
description: "An open-source ingestion engine that replicates MySQL and other databases into Apache Iceberg or Parquet, with full loads, CDC, and schema evolution — no Spark, Flink, Kafka, or Debezium required."
subcategories:
  - Data Warehouse & Analytics
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

OLake Go replicates transactional databases — MySQL, PostgreSQL, MongoDB, Oracle, DB2, and SQL Server — as well as Kafka and S3 into Apache Iceberg tables or plain Parquet files. It handles full loads and change data capture with automatic schema discovery and evolution, and writes to Glue, Hive, JDBC, or REST Iceberg catalogs.

It ships with a web UI and a CLI and is deployed with Docker Compose. The project publishes its own MySQL-to-Iceberg benchmarks. It's developed by Datazip and licensed under Apache-2.0.
