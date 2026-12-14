---
title: "BinWatch"
link: "https://github.com/freepik-company/binwatch"
github: "freepik-company/binwatch"
description: "Freepik's tool that subscribes to a MySQL binlog and sends table changes in real time to webhooks or Google Pub/Sub."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Kubernetes
pricing:
  - Open Source
images:
  - logo.png
---

BinWatch subscribes to a MySQL database's binlog and tracks changes in its tables. The changes are sent in real time to connectors such as webhooks and Google Cloud Pub/Sub. It uses the go-mysql library to read the binlog and was built to track changes without complex external tooling. The recommended deployment is the project's Helm chart.

Licensed under Apache-2.0.
