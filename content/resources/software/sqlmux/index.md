---
title: "sqlmux"
link: "https://github.com/kackerx/sqlmux"
github: "kackerx/sqlmux"
description: "A tmux-style terminal database client with Vim keybindings for MySQL, PostgreSQL, SQLite, DuckDB, SQL Server, and Redis, side by side in one session."
subcategories:
  - Database Management & GUI
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

sqlmux shows several connections in one tree and session, tmux-style, and is driven with Vim keybindings. Read-only connections are enforced twice — sqlmux refuses any run that would write, and the session is also set read-only on the server. Written in Go and MIT-licensed.
