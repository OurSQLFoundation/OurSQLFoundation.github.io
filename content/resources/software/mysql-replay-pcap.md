---
title: "mysql-replay"
link: "https://github.com/bob34007/mysql-replay"
github: "bob34007/mysql-replay"
description: "Go tool that parses MySQL traffic from tcpdump captures, replays it on another server and compares the result sets."
subcategories:
  - Testing & Benchmarking
compatibility:
  - MySQL
pricing:
  - Open Source
---

mysql-replay reads network packets captured in production, parses the MySQL protocol, replays the queries in a test environment and stores both result sets for comparison. It is a fork of zyguan/mysql-replay and is useful for validating upgrades and migrations.
