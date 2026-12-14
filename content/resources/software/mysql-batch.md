---
title: "mysql-batch"
link: "https://github.com/gabfl/mysql-batch"
github: "gabfl/mysql-batch"
description: "Python tool that runs large MySQL UPDATE and DELETE queries in small batches to avoid table and row locks."
subcategories:
  - Database Management & GUI
compatibility:
  - MySQL
pricing:
  - Open Source
---

Updating or deleting many rows in MySQL creates locks that can block other queries. mysql-batch runs UPDATE and DELETE queries in small batches to avoid table-level and row-level locking with InnoDB. It is installed with pip.

Licensed under MIT.
