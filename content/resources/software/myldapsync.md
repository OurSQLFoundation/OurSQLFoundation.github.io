---
title: "myldapsync"
link: "https://github.com/6eh01der/myldapsync"
github: "6eh01der/myldapsync"
description: "A Python tool, forked from EnterpriseDB's pgldapsync, that synchronizes MySQL or MariaDB users with users in an LDAP directory."
subcategories:
  - Security
compatibility:
  - MySQL
  - MariaDB
  - Percona Server
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

myldapsync synchronizes MySQL or MariaDB users with users in an LDAP directory. It is a fork of `pgldapsync` by EnterpriseDB adapted for MySQL and MariaDB.

It requires MySQL 8 with the LDAP authentication plugin or the PAM plugin; PAM also works with MySQL 5.7, Percona Server and MariaDB. Settings go in a `config.ini` file.

Licensed under GPL.
