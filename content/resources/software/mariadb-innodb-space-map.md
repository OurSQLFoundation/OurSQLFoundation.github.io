---
title: "mariadb-innodb-space-map"
link: "https://github.com/lefred/mariadb-innodb-space-map"
github: "lefred/mariadb-innodb-space-map"
description: "Offline, read-only analyzer for MariaDB InnoDB tablespace files that draws fragmentation maps and page-temperature heatmaps."
subcategories:
  - Monitoring & Observability
compatibility:
  - MariaDB
pricing:
  - Open Source
---

mariadb-innodb-space-map, by lefred, is an offline, read-only analyzer for MariaDB InnoDB tablespace files. It produces interactive SVGs, PNGs and terminal output showing a physical fragmentation map with page types and index-page fill, a page-temperature heatmap based on each page's latest LSN, and a capacity map for the InnoDB-backed binary log. It never modifies the tablespace.
