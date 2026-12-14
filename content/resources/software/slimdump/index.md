---
title: "slimdump"
link: "https://github.com/webfactory/slimdump"
github: "webfactory/slimdump"
description: "webfactory's tool for configurable dumps of large MySQL databases: per table, dump only the schema, all data, filtered rows or masked columns."
subcategories:
  - Backup & Recovery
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

slimdump creates configurable dumps of large MySQL databases. It works from one or more configuration files, and for each table you can dump only the schema, the full data, or a subset of rows, and replace column values with blanks or fake data.

The authors built it to pull relevant, reproducible subsets of production data, something that is hard to describe with `mysqldump` flags alone. It is a PHP tool installed with Composer.

Licensed under MIT.
