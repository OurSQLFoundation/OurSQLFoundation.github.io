---
title: "Readyset ProxySQL Scheduler"
link: "https://github.com/readysettech/proxysql_scheduler"
github: "readysettech/proxysql_scheduler"
description: "ProxySQL scheduler that finds slow queries and automatically caches them in Readyset."
subcategories:
  - Proxies & Traffic Management
compatibility:
  - MySQL
pricing:
  - Open Source
---

The scheduler checks the health of Readyset servers configured in ProxySQL and adjusts their status. It analyzes the query digest to find queries that Readyset can cache, creates the caches and adds ProxySQL query rules that route those queries to Readyset, with no application changes.

Licensed under Apache-2.0.
