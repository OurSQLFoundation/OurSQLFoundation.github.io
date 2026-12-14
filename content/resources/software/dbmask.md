---
title: "dbmask"
link: "https://sealandseacat.github.io/dbmask/"
github: "sealandseacat/dbmask"
description: "A Python tool that discovers which columns hold sensitive data, masks them with realistic deterministic fakes, and verifies the masking — one auditable workflow for safe database copies."
subcategories:
  - Security
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

dbmask runs a scan → mask → validate workflow and is installed with `pip install dbmask`. It works through SQLAlchemy, so MySQL and MariaDB are supported alongside PostgreSQL and SQLite, with other dialects wired up but less tested. MIT-licensed.
