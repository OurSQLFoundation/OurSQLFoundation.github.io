---
title: "phpMiniAdmin"
link: "http://phpminiadmin.sourceforge.net/"
github: "osalabs/phpminiadmin"
description: "Extremely lightweight alternative to phpMyAdmin: a single PHP file for quick web access to MySQL databases."
subcategories:
  - Database Management & GUI
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

phpMiniAdmin is a minimal web interface for MySQL, shipped as a single `phpminiadmin.php` file. You upload it to a web server and open it in a browser to browse databases and run SQL.

It uses PDO with the `pdo_mysql` driver when available and falls back to `mysqli`. Setting the `$ACCESS_PWD` variable adds password protection, which the project recommends for any public server.
