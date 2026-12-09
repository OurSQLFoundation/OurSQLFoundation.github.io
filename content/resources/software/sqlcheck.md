---
title: "sqlcheck"
link: "https://github.com/jarulraj/sqlcheck"
description: "A command-line tool that automatically finds common SQL anti-patterns in queries and schema definitions."
subcategories:
  - Testing & Benchmarking
  - Schema Management & Migration
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

sqlcheck scans SQL statements and flags anti-patterns that often slow down queries or cause design problems: missing primary or foreign keys, multi-valued attributes, entity-attribute-value tables, SELECT *, wildcard searches, and many more, each with an explanation. It targets all major SQL dialects, including MySQL.

Written in C++ by Joy Arulraj under Apache-2.0. The repository has had few changes since 2024.
