---
title: "myps"
link: "https://github.com/kazeburo/myps"
github: "kazeburo/myps"
description: "Command-line tool that greps the MySQL processlist and kills matching threads, like pgrep and pkill."
subcategories:
  - Monitoring & Observability
  - Database Management & GUI
compatibility:
  - MySQL
pricing:
  - Open Source
---

myps filters `INFORMATION_SCHEMA.PROCESSLIST` by time, user, database, command, state or query text and can kill the matching threads. It reads connection settings from `my.cnf` when `my_print_defaults` is installed.

Licensed under MIT.
