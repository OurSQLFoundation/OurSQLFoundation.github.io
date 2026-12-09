---
title: "Debezium Server"
link: "https://debezium.io/documentation/reference/stable/operations/debezium-server.html"
github: "debezium/debezium-server"
description: "A standalone runtime for Debezium connectors, including MySQL, that streams change events to Kinesis, Pub/Sub, Pulsar, Redis and other sinks without Kafka Connect."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

Debezium Server runs Debezium source connectors, such as the MySQL and MariaDB connectors, as a standalone application. Instead of needing a Kafka Connect cluster, it sends change events to a configured sink, such as Amazon Kinesis, Google Cloud Pub/Sub, Apache Pulsar, Redis Streams, NATS, or HTTP.

It is part of the Debezium project, released under Apache-2.0.
