---
title: "MasKING"
link: "https://github.com/kibitan/masking"
github: "kibitan/masking"
description: "A command-line tool that anonymizes MySQL and MariaDB data by parsing a SQL dump and writing a new dump with sensitive values masked."
subcategories:
  - Security
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

MasKING works on the dump stream rather than the live database — for example `mysqldump | masking > anonymized.sql` — using a YAML config that maps tables and columns to replacement values. Written in Ruby and MIT-licensed.
