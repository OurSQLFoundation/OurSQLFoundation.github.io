---
title: "check_mysql_health"
link: "https://labs.consol.de/nagios/check_mysql_health"
github: "lausser/check_mysql_health"
description: "A monitoring plugin from ConSol for Nagios, Icinga, Naemon and similar systems that checks MySQL connection time, replication, buffer hit rates and other health metrics."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

check_mysql_health is a monitoring plugin that runs a set of checks against a MySQL server and returns results in the standard plugin format, so it fits into Nagios, Icinga, Naemon, Shinken and similar systems. Checks cover connection time, uptime, threads, replication lag and status, buffer and cache hit rates, slow queries, long-running processes, and custom SQL.

It is written in Perl by ConSol Labs and released under GPL-2.0.
