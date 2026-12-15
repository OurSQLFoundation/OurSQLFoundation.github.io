---
title: "TDH_Socket"
link: "https://github.com/alibaba/TDH_Socket"
github: "alibaba/TDH_Socket"
description: "MySQL plugin from Alibaba, similar to HandlerSocket, that accesses InnoDB tables directly through the handler interface."
subcategories:
  - Database Software
compatibility:
  - MySQL
pricing:
  - Open Source
---

TDH_Socket bypasses SQL parsing and talks to the MySQL storage engine handler directly for higher performance, using a thread pool and connection multiplexing on a single port. It supports streaming output for large reads and concurrent modifications, and has a Java client with JDBC support. The project is no longer actively developed.

Licensed under GPL-2.0.
