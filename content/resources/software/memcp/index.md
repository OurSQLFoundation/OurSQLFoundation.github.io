---
title: "MemCP"
link: "https://memcp.org"
github: "launix-de/memcp"
description: "Open-source column-oriented in-memory SQL database with MySQL wire protocol support, for continuous updates combined with search and analytics."
subcategories:
  - Database Software
  - Data Warehouse & Analytics
compatibility:
  - MySQL
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

MemCP is a persistent, column-oriented SQL database for applications that update data continuously while also searching and analyzing large datasets. Stable data is kept in compressed columns and recent changes in a write-friendly delta that is merged in the background; data can be evicted from RAM and reloaded on demand.

Existing MySQL clients and connectors can connect through its MySQL wire-protocol server.

Licensed under GPL-3.0.
