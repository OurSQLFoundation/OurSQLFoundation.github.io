---
title: "SMProxy"
link: "https://github.com/louislivi/SMProxy"
github: "louislivi/SMProxy"
description: "MySQL connection pool and read/write-splitting proxy built on Swoole, speaking the native MySQL protocol."
subcategories:
  - Proxies & Traffic Management
compatibility:
  - MySQL
pricing:
  - Open Source
---

SMProxy (Swoole MySQL Proxy) is a lightweight middleware that keeps database connections in a pool and hands idle connections to clients instead of opening new ones. It was written to solve the connection bottleneck of PHP applications under high concurrency.

It supports read/write splitting, multiple databases and users, transactions and the HandshakeV10 protocol, and works with MySQL 5.5 through 8.0. Because it speaks the MySQL protocol, it can be used from any language. The main documentation is in Chinese, with an English README.

Licensed under MIT.
