---
title: "TQDBProxy"
link: "https://github.com/mevdschee/tqdbproxy"
github: "mevdschee/tqdbproxy"
description: "Proxy for MariaDB and PostgreSQL with query caching, write batching, read replicas, sharding and Prometheus metrics."
subcategories:
  - Proxies & Traffic Management
compatibility:
  - MariaDB
pricing:
  - Open Source
---

TQDBProxy is a proxy for MariaDB and PostgreSQL. It caches SELECT queries with configurable TTL and thundering-herd protection, batches writes, routes reads to replicas and queries to shards, tracks the caller's source file and line, and exposes Prometheus metrics. Transactions are fully supported.

Licensed under MIT.
