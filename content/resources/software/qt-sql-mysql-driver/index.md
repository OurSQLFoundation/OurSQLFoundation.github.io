---
title: "Qt SQL Driver for MySQL and MariaDB (QMYSQL)"
link: "https://doc.qt.io/qt-6/sql-driver.html"
description: "Qt's QMYSQL plugin that gives Qt SQL applications access to MySQL and MariaDB 5.6 and later through libmysqlclient or libmariadb."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

QMYSQL is the Qt SQL driver plugin for MySQL and MariaDB. One plugin serves both servers, version 5.6 and later, and lets Qt applications use them through the standard `QSqlDatabase` and `QSqlQuery` classes.

It is built against the MySQL or MariaDB client library: `libmysqlclient` or `libmariadb` on Unix and macOS, and `libmysql` or MariaDB Connector/C on Windows. Connection options include SSL mode, reconnect, `LOCAL INFILE` and timeouts. Since Qt 6.8 the driver sets the session time zone to UTC and stores `QDateTime` values as UTC.

Qt is available under open-source (GPL and LGPL) and commercial licenses. Homebrew packages the driver as `qt-mysql` and `qt-mariadb`.
