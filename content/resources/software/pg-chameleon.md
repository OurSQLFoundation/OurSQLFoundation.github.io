---
title: "pg_chameleon"
link: "http://www.pgchameleon.org"
github: "the4thdoctor/pg_chameleon"
description: "A Python replica system that streams MySQL changes into PostgreSQL, used for migrations and ongoing MySQL-to-PostgreSQL replication."
subcategories:
  - Schema Management & Migration
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

pg_chameleon reads row images from MySQL with the python-mysql-replication library, stores them in PostgreSQL as JSONB, and replays them with a PL/pgSQL function. It can initially copy schemas and data, then keep a PostgreSQL copy in sync, which makes it useful for migrations off MySQL with a short cutover.

It is written in Python 3, available on PyPI, and released under the BSD-2-Clause license.
