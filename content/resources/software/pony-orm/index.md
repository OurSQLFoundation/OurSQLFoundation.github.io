---
title: "Pony ORM"
link: "https://ponyorm.org"
github: "ponyorm/pony"
description: "A Python object-relational mapper that lets you write database queries as Python generator expressions and lambdas, translated to SQL for MySQL, PostgreSQL, SQLite, and Oracle."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

Pony analyses the abstract syntax tree of a generator expression — for example `select(p for p in Product if p.cost <= 1000)` — and translates it into efficient SQL for the target dialect. Apache-2.0 licensed.
