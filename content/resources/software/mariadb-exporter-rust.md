---
title: "mariadb_exporter"
link: "https://github.com/nbari/mariadb_exporter"
github: "nbari/mariadb_exporter"
description: "A MariaDB metrics exporter for Prometheus written in Rust, with metric names aligned to mysqld_exporter."
subcategories:
  - Monitoring & Observability
compatibility:
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

mariadb_exporter exposes MariaDB metrics to Prometheus. Collectors are modular: availability, InnoDB and replication metrics are on by default, and heavier collectors are opt-in. Metric names follow `mysqld_exporter` with a `mariadb_` prefix.

Licensed under BSD-3-Clause.
