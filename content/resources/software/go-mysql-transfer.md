---
title: "go-mysql-transfer"
link: "https://github.com/wj596/go-mysql-transfer"
description: "A real-time incremental sync tool that reads the MySQL binlog and sends changes to Redis, MongoDB, Elasticsearch, Kafka, RocketMQ, RabbitMQ or HTTP endpoints."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

go-mysql-transfer connects to MySQL as a replica, parses binlog changes and turns them into messages for the configured receivers: Redis, MongoDB, Elasticsearch, RocketMQ, Kafka, RabbitMQ or an HTTP API. Mapping rules, templates and Lua scripts control how rows become messages.

It ships with a web admin page, Prometheus metrics, retry on failure, full initial sync, and a high-availability cluster mode. Written in Go under Apache-2.0; documentation is in Chinese, and the repository has had no commits since 2023.
