---
title: "Audit Plugin for MySQL Server"
link: "https://github.com/aws/audit-plugin-for-mysql"
github: "aws/audit-plugin-for-mysql"
description: "The audit plugin Amazon RDS for MySQL uses to log server activity for security and compliance, published by AWS as open source — a port of the MariaDB Audit Plugin to the MySQL 8.0 plugin API."
subcategories:
  - Security
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

The MariaDB Audit Plugin worked with older MySQL versions, but the MySQL 5.7 and 8.0 plugin APIs diverged. Amazon RDS created this modified version, which keeps the original plugin's functionality where possible on the MySQL 8.0 API; a MySQL 5.7 version lives on a separate branch.

AWS publishes the source as a service to the community without warranty or support; it's aimed at C++ developers who can compile it themselves. GPL-2.0 licensed.
