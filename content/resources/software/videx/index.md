---
title: "VIDEX"
link: "https://github.com/bytedance/videx"
github: "bytedance/videx"
description: "ByteDance's virtual index engine for what-if analysis in MySQL and MariaDB: simulate query plans and join orders for hypothetical indexes using only statistics, without real data."
subcategories:
  - Testing & Benchmarking
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

VIDEX runs on a standalone instance and doesn't touch production. It imitates the optimizer's view of tables from statistical information and algorithm models — optionally AI-enhanced cardinality and NDV estimates — so you can test index recommendations and plan changes safely. The MySQL engine part is GPL-2.0; other code is MIT.
