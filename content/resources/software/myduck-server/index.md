---
title: "MyDuck Server"
link: "https://myduck.io"
github: "apecloud/myduckserver"
description: "An analytics server that speaks the MySQL and PostgreSQL wire protocols and runs queries on DuckDB, with replication from a MySQL primary."
subcategories:
  - Data Warehouse & Analytics
compatibility:
  - MySQL
  - DuckDB
deployment:
  - Docker
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

MyDuck Server from ApeCloud puts DuckDB behind MySQL and PostgreSQL interfaces, so existing clients and tools can run analytical queries at DuckDB speed. It can replicate data from a MySQL (or Postgres) primary to act as an HTAP read replica for analytics, connect to cloud-hosted MySQL, query Parquet files, and back up to object storage.

Written in Go under Apache-2.0, it runs as a Docker container.
