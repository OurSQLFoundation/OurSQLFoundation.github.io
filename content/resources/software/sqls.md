---
title: "sqls"
link: "https://github.com/sqls-server/sqls"
description: "A SQL language server written in Go that brings completion and other editor features for MySQL and other databases to any LSP-capable editor."
subcategories:
  - Database Management & GUI
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

sqls implements the Language Server Protocol for SQL, so editors such as Neovim, VS Code, Emacs or Helix get completion, hover, signature help, formatting and query execution. It connects to the database to read schema information; MySQL support uses the Go-MySQL-Driver, and PostgreSQL, SQLite, SQL Server, H2 and Vertica are also supported.

The project is still under development without a stable release. MIT license.
