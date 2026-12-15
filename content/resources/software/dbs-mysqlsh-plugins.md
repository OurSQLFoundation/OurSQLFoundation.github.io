---
title: "DBS MySQL Shell Plugins"
link: "https://github.com/dbsmedya/mysqlsh-plugins"
github: "dbsmedya/mysqlsh-plugins"
description: "MySQL Shell plugins from DBS Medya, including a plugin that syncs MySQL user accounts into ProxySQL."
subcategories:
  - Database Management & GUI
  - Proxies & Traffic Management
compatibility:
  - MySQL
pricing:
  - Open Source
---

This repository is also a MySQL Shell plugin repository that you register once and install plugins from. All commands live under a shared `dbs` object. The first plugin, `dbs_proxysql_admin`, keeps ProxySQL users in sync with MySQL accounts, including password updates, orphan cleanup and several ProxySQL targets.

Licensed under GPL-2.0.
