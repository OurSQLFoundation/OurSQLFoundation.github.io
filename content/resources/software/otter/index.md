---
title: "Otter"
link: "https://github.com/alibaba/otter"
description: "Alibaba's distributed database sync system, built on Canal, for replicating MySQL across data centers, including bidirectional sync."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

Otter was built at Alibaba to keep MySQL data in sync between distant data centers. It uses Canal to read the binlog and a manager-and-node architecture to move and load changes, with support for one-way and two-way replication and conflict handling.

It is written in Java under Apache-2.0. Documentation is mostly in Chinese, and the repository has seen few updates since 2024.
