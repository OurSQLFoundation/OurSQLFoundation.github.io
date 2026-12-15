---
title: "syncClient"
link: "https://github.com/sasou/syncClient"
github: "sasou/syncClient"
description: "Canal-based middleware that syncs MySQL table changes in real time to Kafka, Redis, Elasticsearch and HTTPMQ."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

syncClient subscribes to the row changes that Canal parses from the MySQL binary log and pushes them to Kafka, Redis, Elasticsearch, HTTPMQ or SSDB. If a target fails, it rolls back the batch so that no changes are lost. The documentation is in Chinese.
