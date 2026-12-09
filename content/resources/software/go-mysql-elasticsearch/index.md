---
title: "go-mysql-elasticsearch"
link: "https://github.com/go-mysql-org/go-mysql-elasticsearch"
description: "A service that syncs MySQL data into Elasticsearch, using mysqldump for the initial load and the binlog for ongoing changes."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

go-mysql-elasticsearch first dumps existing data with mysqldump, then follows the MySQL binary log to apply inserts, updates and deletes to Elasticsearch indexes in near real time. Rules map tables to indexes and types, including wildcard tables and parent-child relationships.

It is built on the go-mysql library and released under the MIT license. The repository has had no commits since 2023.
