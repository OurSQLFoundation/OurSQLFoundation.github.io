---
title: "mysql-component-profiler"
link: "https://github.com/lefred/mysql-component-profiler"
description: "A set of MySQL components by lefred that profile server CPU and memory from inside mysqld using tcmalloc or jemalloc."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

mysql-component-profiler extends MySQL with components built on gperftools. With tcmalloc it can profile memory, CPU or both; with jemalloc it profiles memory. Reports are produced with pprof (tcmalloc) or jeprof (jemalloc) as text or dot output.

There are four components: a main component_profiler plus separate CPU, tcmalloc memory and jemalloc memory profilers that are installed into the MySQL plugin directory. It is written by Frédéric Descamps (lefred).
