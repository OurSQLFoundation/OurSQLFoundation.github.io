---
title: "mhp (Multi-dimensional Heap Profiler)"
link: "https://github.com/PrzemekMalkowski/mhp"
github: "PrzemekMalkowski/mhp"
description: "A live memory profiler for MySQL, Percona Server and MariaDB that shows in the browser where a running mysqld's memory goes: by thread, sub-system, and call stack."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
  - Percona Server
pricing:
  - Open Source
---

mhp answers questions like "why is RSS 20 GB when the buffer pool is 12 GB?" or "which part of the server is still growing?". It breaks a running server's memory down per thread, per sub-system (InnoDB, Performance Schema, SQL layer, TempTable and others) and down to the C++ function and call path that allocated it, with each view filtering the others. For MySQL-family servers it also names sub-systems, cross-checks against Performance Schema, and links to the server source.

It can start mysqld under the profiler to record every allocation from startup at about 2% overhead, or attach to an already running server without a restart, using an injected library, eBPF, or a cheap page-fault and `/proc` view. Sessions can be recorded and replayed, and example recordings are available on the [project site](https://przemekmalkowski.github.io/mhp/). It also supports MongoDB.

mhp runs on Linux x86_64, is open source under GPL-3.0, and is currently in beta. It is developed by Przemek Malkowski.
