---
title: "pyinnodb"
link: "https://github.com/WinChua/pyinnodb"
github: "WinChua/pyinnodb"
description: "Python tool that dumps DDL and data directly from InnoDB .ibd files for MySQL 5.7 and 8.0+."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
---

pyinnodb reads InnoDB `.ibd` files directly and dumps the table definition and data as SQL, without a running server. It supports MySQL 5.7 and 8.0+ (5.7 tables also need the `.frm` file) and is distributed as a single shell script that requires Python 3.8+.

Licensed under MIT.
