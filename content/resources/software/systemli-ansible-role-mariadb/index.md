---
title: "ansible-role-mariadb (systemli)"
link: "https://github.com/systemli/ansible-role-mariadb"
github: "systemli/ansible-role-mariadb"
description: "An Ansible role from systemli that installs and configures MariaDB on Debian, including automysqlbackup and memory-based InnoDB tuning."
subcategories:
  - DevOps & Deployment
compatibility:
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

This role installs and configures the MariaDB server on Debian 12 and 13. By default it installs `automysqlbackup`, sets `innodb_buffer_pool_instances` to the number of vCPUs and `innodb_buffer_pool_size` to half of the total memory.

Licensed under GPL-3.0.
