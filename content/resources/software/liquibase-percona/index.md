---
title: "Liquibase Percona Extension"
link: "https://github.com/liquibase/liquibase-percona"
github: "liquibase/liquibase-percona"
description: "A Liquibase extension that runs supported schema changes through Percona Toolkit's pt-online-schema-change, for non-locking migrations on MySQL and MariaDB."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
  - MariaDB
  - Percona Server
pricing:
  - Open Source
images:
  - logo.png
---

The extension replaces several of Liquibase's default changes, such as adding columns or indexes, with pt-online-schema-change calls, so tables aren't locked during upgrades. It only activates against MySQL or MariaDB and falls back to plain SQL otherwise. Apache-2.0 licensed.
