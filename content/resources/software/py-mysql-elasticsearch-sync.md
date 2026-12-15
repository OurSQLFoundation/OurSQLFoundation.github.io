---
title: "py-mysql-elasticsearch-sync"
link: "https://github.com/zhongbiaodev/py-mysql-elasticsearch-sync"
github: "zhongbiaodev/py-mysql-elasticsearch-sync"
description: "Python tool that loads a MySQL table into Elasticsearch from mysqldump and keeps it in sync from the binlog."
subcategories:
  - Replication & High Availability
  - Data Warehouse & Analytics
compatibility:
  - MySQL
pricing:
  - Open Source
---

py-mysql-elasticsearch-sync first initializes Elasticsearch by parsing `mysqldump` output, then keeps the index in sync by processing the MySQL binary log. It saves the binlog position so it can resume after a restart.

Licensed under MIT.
