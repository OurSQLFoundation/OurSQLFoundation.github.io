---
title: "gt-checksum"
link: "https://github.com/GreatSQL/gt-checksum"
github: "GreatSQL/gt-checksum"
description: "GreatSQL community's data checksum and repair tool for MySQL, Percona Server, GreatSQL, MariaDB and Oracle, an alternative to pt-table-checksum."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
  - Percona Server
pricing:
  - Open Source
images:
  - logo.png
---

gt-checksum is the GreatSQL community's open-source tool for verifying and repairing data consistency across MySQL-family databases (MySQL, Percona Server, GreatSQL, MariaDB) and Oracle. It targets scenarios where pt-table-checksum and pt-table-sync are hard to use, such as MGR, multi-node HA, cloud migrations and cross-version upgrades.

It supports resuming long tasks, rollback SQL for repairs, custom data type mapping and SSL connections. The documentation is in Chinese.

Licensed under Apache-2.0.
