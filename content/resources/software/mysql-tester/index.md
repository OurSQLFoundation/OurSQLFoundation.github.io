---
title: "MySQL Tester"
link: "https://github.com/pingcap/mysql-tester"
github: "pingcap/mysql-tester"
description: "PingCAP's Go implementation of the MySQL Test Framework: runs .test files against a MySQL-compatible server and compares results."
subcategories:
  - Testing & Benchmarking
compatibility:
  - MySQL
  - TiDB
pricing:
  - Open Source
images:
  - logo.png
---

MySQL Tester is PingCAP's Go implementation of the MySQL Test Framework (mysqltest). Test files go in `t/` and expected results in `r/`; the tester runs each test against a MySQL-protocol server and compares the output.

PingCAP uses it to test TiDB's MySQL compatibility, and it works with any MySQL-compatible server.

Licensed under Apache-2.0.
