---
title: "meilisync"
link: "https://github.com/long2ice/meilisync"
github: "long2ice/meilisync"
description: "Real-time sync of data from MySQL, PostgreSQL, or MongoDB to the Meilisearch search engine, with an optional web admin dashboard."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
---

meilisync reads changes from the MySQL binlog (or PostgreSQL and MongoDB change streams) and keeps Meilisearch indexes up to date, with a YAML config for sources, indexes, and field mappings. A separate meilisync-admin project adds a web dashboard. Apache-2.0 licensed.
