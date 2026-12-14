---
title: "MySQL/MariaDB Binary Log Analyzer"
link: "https://github.com/SHWorX/mysql-binary-logs-queries-analyzer"
github: "SHWorX/mysql-binary-logs-queries-analyzer"
description: "Python CLI that counts INSERT, UPDATE, DELETE, TRUNCATE and DROP operations per table in MySQL or MariaDB binary logs."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

This command-line Python tool analyzes MySQL or MariaDB binary logs and reports how many INSERT, UPDATE, DELETE, TRUNCATE and DROP operations were recorded for each table during a configurable time window. It delegates decoding to `mysqlbinlog` and can optionally save sample SQL statements.

Licensed under GPL-3.0.
