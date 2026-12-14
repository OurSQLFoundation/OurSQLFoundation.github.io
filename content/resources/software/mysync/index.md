---
title: "MySync"
link: "https://github.com/yandex/mysync"
github: "yandex/mysync"
description: "Yandex's production-ready high-availability tool that switches the primary of a MySQL cluster manually or automatically without data loss."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

MySync is a high-availability and cluster configuration tool for MySQL from Yandex. It switches the primary in a homogeneous MySQL cluster, manually or automatically, without data loss, and is used in large production setups.

It requires MySQL 5.7 or later with GTIDs enabled and uses ZooKeeper to keep state and locks.
