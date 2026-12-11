---
title: "thread_pool_hybrid"
link: "https://github.com/Damienkatz/thread_pool_hybrid"
github: "Damienkatz/thread_pool_hybrid"
description: "An open-source thread pool plugin for MySQL by Damien Katz that runs connection-per-thread at low load and switches to epoll multiplexing at high connection counts."
subcategories:
  - Proxies & Traffic Management
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

thread_pool_hybrid replaces MySQL Community Edition's one-thread-per-connection handler. At low client counts each thread serves a single socket, keeping latency as low as the default handler; when the thread count reaches its configured maximum, threads switch to epoll and can serve any connection in their pool, preventing the throughput collapse caused by thousands of threads. Connections are spread round-robin over independent pools, one per CPU by default.

Its author, Damien Katz, wrote the first version of MySQL's thread pool in 2006. The plugin is built inside the MySQL source tree, loaded with `plugin-load-add`, runs on Linux, and is published under the Apache-2.0 license; a companion repository holds benchmarks against connection-per-thread on MySQL 8.0.
