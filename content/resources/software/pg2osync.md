---
title: "pg2osync"
link: "https://github.com/emresimseeek/pg2osync"
github: "emresimseeek/pg2osync"
description: "Real-time replication from PostgreSQL WAL or the MySQL binlog into OpenSearch, Elasticsearch, Meilisearch, pgvector or Qdrant."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

pg2osync keeps a search index in sync with a database from one binary, without Logstash, Kafka or a JVM. It reads changes from PostgreSQL's WAL or MySQL's binlog and writes them to OpenSearch, Elasticsearch, Meilisearch, a pgvector table or Qdrant within milliseconds.

Licensed under Apache-2.0.
