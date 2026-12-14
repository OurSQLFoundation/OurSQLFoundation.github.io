---
title: "nxs-data-anonymizer"
link: "https://github.com/nixys/nxs-data-anonymizer"
github: "nixys/nxs-data-anonymizer"
description: "Nixys tool that anonymizes MySQL, MariaDB, Percona and PostgreSQL dumps with configurable rules, for safe use of production data in development."
subcategories:
  - Security
compatibility:
  - MySQL
  - MariaDB
  - Percona Server
pricing:
  - Open Source
images:
  - logo.png
---

nxs-data-anonymizer anonymizes database dumps from MySQL, MariaDB and Percona Server (5.7, 8.0 and later) as well as PostgreSQL. It reads a dump, applies the rules in its configuration file to chosen tables and columns, and writes an anonymized dump.

Rules can use templates and functions to generate realistic fake values. It is meant for giving developers and test environments production-like data without exposing personal information.

Licensed under Apache-2.0.
