---
title: "quiver"
link: "https://github.com/jongleb/quiver"
github: "jongleb/quiver"
description: "Tool for parallel, consistent dumps, loads, copies and streams of MySQL, MariaDB and TiDB data."
subcategories:
  - Backup & Recovery
  - Schema Management & Migration
compatibility:
  - MySQL
  - MariaDB
  - TiDB
pricing:
  - Open Source
---

quiver dumps, loads, copies and streams data from one consistent snapshot. It implements the MySQL protocol itself, decodes rows into Arrow-layout columnar batches and sends them over many TCP streams, so agents near the source can feed several targets at once. It includes a data masking language. It is written in OCaml.

Licensed under AGPL-3.0.
