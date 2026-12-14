---
title: "Debezium Connector for Vitess"
link: "https://debezium.io/documentation/reference/stable/connectors/vitess.html"
github: "debezium/debezium-connector-vitess"
description: "An incubating Debezium change data capture connector that streams row-level changes from Vitess keyspaces to Kafka and other Debezium sinks."
subcategories:
  - Connectors & Drivers
compatibility:
  - Vitess
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

The connector reads Vitess's VStream API to capture inserts, updates, and deletes across shards and publishes them as Debezium change events. It's still in an early stage of development. Apache-2.0 licensed.
