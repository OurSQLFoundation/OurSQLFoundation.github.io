---
title: "SQLParser (iamcal)"
link: "https://github.com/iamcal/SQLParser"
github: "iamcal/SQLParser"
description: "PHP library that parses MySQL CREATE TABLE statements into a data structure describing the table, its columns and indexes."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
pricing:
  - Open Source
---

SQLParser by Cal Henderson is a fast PHP library that takes MySQL `CREATE TABLE` statements and returns a data structure describing the table they define. MySQL 5.7 syntax is supported.

It does not validate input: the goal is to deconstruct valid `CREATE TABLE` statements, for example to compare schemas or generate code from them. It is installed with Composer as `iamcal/sql-parser` and is one of the most downloaded MySQL-related packages on Packagist.

Licensed under MIT.
