---
title: "MygramDB"
link: "https://mygramdb.libraz.net"
github: "libraz/mygram-db"
description: "An in-memory full-text search engine kept in sync with MySQL or MariaDB through GTID binlog replication."
subcategories:
  - Replication & High Availability
  - Data Warehouse & Analytics
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
---

MygramDB serves full-text search from memory while MySQL or MariaDB stays the source of truth. It follows INSERT, UPDATE, DELETE and supported DDL through GTID binlog replication from MySQL 8.4 and later and MariaDB 10.11 and later.

It offers n-gram search with CJK support, boolean and phrase queries, filters, sorting, BM25 ranking, highlighting, fuzzy matching, facets and synonyms.

Licensed under MIT.
