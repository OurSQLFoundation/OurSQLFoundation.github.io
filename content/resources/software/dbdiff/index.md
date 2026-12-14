---
title: "DBDiff"
link: "https://dbdiff.dev"
github: "DBDiff/DBDiff"
description: "Compares two MySQL, PostgreSQL or SQLite databases and writes the up and down migrations, schema and data, that turn one into the other."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

DBDiff compares two databases, local or remote, and generates the SQL migration that turns one into the other, covering both schema and data, with a matching down migration that reverts it.

It supports MySQL, PostgreSQL and SQLite through a `--driver` option. Used with a compatible migration tool, it helps bring databases under version control in a team.

Licensed under MIT.
