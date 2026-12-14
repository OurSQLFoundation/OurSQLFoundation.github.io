---
title: "lb-driver"
link: "https://github.com/netease-im/lb-driver"
github: "netease-im/lb-driver"
description: "NetEase's load-balancing wrapper around the MySQL JDBC driver for proxy-based databases such as TiDB and OceanBase."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - TiDB
pricing:
  - Open Source
images:
  - logo.png
---

lb-driver (Load-Balance-Driver) from NetEase wraps the MySQL JDBC driver to move load balancing from network load balancers into the driver. Applications connect directly to SQL proxy nodes of databases with a proxy architecture, such as TiDB or OceanBase, which spreads load more evenly and shortens the network path. The documentation is in Chinese and English.

Licensed under MIT.
