---
title: "Cake"
link: "https://github.com/inoas/gleam-cake"
github: "inoas/gleam-cake"
description: "SQL query builder for Gleam that composes queries for MariaDB, MySQL, PostgreSQL and SQLite."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

Cake is a Gleam library for composing SQL queries that target MariaDB, MySQL, PostgreSQL and SQLite. Queries are built from composable Gleam values and turned into prepared statements for the chosen dialect.

Separate adapter packages pass the prepared statements to Gleam's MySQL and MariaDB client libraries for execution.

Licensed under MPL-2.0.
