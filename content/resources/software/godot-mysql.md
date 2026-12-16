---
title: "MySQL Module for Godot 4"
link: "https://github.com/Malkverbena/mysql"
github: "Malkverbena/mysql"
description: "A C++ module that wraps Boost.MySQL so Godot 4 projects can talk to a MySQL/MariaDB server directly."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

This custom Godot 4 module wraps Boost.MySQL, a MySQL/MariaDB client built on Boost.Asio, so Godot projects can connect to a MySQL or MariaDB server without a separate backend process. It is written in C++17 without exceptions, like Godot itself.

The author says it is meant for headless Godot servers and internal tools, never for games shipped to players. The `4.x` branch is a full rewrite that breaks compatibility with earlier versions.

Licensed under MIT.
