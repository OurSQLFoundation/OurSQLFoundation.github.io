---
title: "ProxySQL MySQL Binlog Reader"
link: "https://github.com/sysown/proxysql_mysqlbinlog"
github: "sysown/proxysql_mysqlbinlog"
description: "Service that runs on MySQL hosts, tracks executed GTIDs and reports them to ProxySQL for causal reads."
subcategories:
  - Proxies & Traffic Management
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

The ProxySQL binlog reader reads the binary log on each MySQL server and streams executed GTIDs to ProxySQL. ProxySQL uses this information for adaptive query routing, sending a read to a replica only after it has applied the writes the client needs. Packages are provided for CentOS, Debian and Ubuntu.

Licensed under GPL-2.0.
