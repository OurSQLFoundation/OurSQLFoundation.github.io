---
title: "Koriym.SqlQuality"
link: "https://packagist.org/packages/koriym/sql-quality"
github: "koriym/Koriym.SqlQuality"
description: "MySQL query analysis for coding agents and CI: runs EXPLAIN and related checks against a real database and prints JSON."
subcategories:
  - Monitoring & Observability
  - AI & Ecosystem Skills
compatibility:
  - MySQL
pricing:
  - Open Source
---

Koriym.SqlQuality analyzes MySQL queries against a real database so coding agents and CI can check whether a rewrite returns the same rows or whether MySQL will use an index. It runs `EXPLAIN FORMAT=JSON`, `EXPLAIN ANALYZE` and `SHOW WARNINGS` and prints the results as JSON.

It is a PHP 8.1+ package installed with Composer.

Licensed under MIT.
