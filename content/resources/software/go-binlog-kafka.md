---
title: "go-binlog-kafka"
link: "https://github.com/yangyin5127/go-binlog-kafka"
github: "yangyin5127/go-binlog-kafka"
description: "Simple Go tool that parses MySQL binlog changes into JSON and pushes them to Kafka."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

go-binlog-kafka reads the MySQL binlog, turns each insert, update and delete into a JSON record with binlog position information, and pushes it to a Kafka topic. It can start from a given GTID.

Licensed under MIT.
