---
title: "Ecto MySQL Extras"
link: "https://github.com/timothyvanderaerden/ecto_mysql_extras"
github: "timothyvanderaerden/ecto_mysql_extras"
description: "Elixir library that gives performance insight into MySQL and MariaDB databases through Ecto, and feeds Phoenix LiveDashboard."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

Ecto MySQL Extras provides performance insight information for MySQL and MariaDB databases used from Elixir with Ecto. It is based on Ecto PSQL Extras and reuses most of its design.

It is an optional dependency of Phoenix LiveDashboard, where its queries appear as an Ecto stats page. Only InnoDB is fully supported; other storage engines may not return complete data.

Licensed under Apache-2.0.
