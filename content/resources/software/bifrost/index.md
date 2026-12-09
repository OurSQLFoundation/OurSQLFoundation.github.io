---
title: "Bifrost"
link: "https://www.xbifrost.com"
github: "brokercap/Bifrost"
description: "A middleware that syncs MySQL and MariaDB data, both full and real-time, to Redis, ClickHouse, StarRocks, Doris, Kafka, MongoDB and other targets."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

Bifrost reads MySQL and MariaDB data, both as a full copy and as a real-time change stream, and writes it to several targets at once: Redis, MongoDB, MySQL, ClickHouse, StarRocks, Doris, Memcache, RabbitMQ, ActiveMQ, Kafka (in Canal or Debezium format), and custom HTTP or RPC services. DDL is propagated to targets that support it, such as MySQL, ClickHouse and Kafka.

It is written in Go under Apache-2.0 and managed through a web interface. Documentation is mainly in Chinese, with an English README.
