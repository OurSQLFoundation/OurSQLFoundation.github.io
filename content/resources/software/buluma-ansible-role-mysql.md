---
title: "ansible-role-mysql (buluma)"
link: "https://github.com/buluma/ansible-role-mysql"
github: "buluma/ansible-role-mysql"
description: "An Ansible role that installs and configures MySQL or MariaDB, using the ansible.mysql and ansible.mariadb collections."
subcategories:
  - DevOps & Deployment
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

This role installs and configures MySQL or MariaDB servers. It uses the `ansible.mysql` collection for MySQL and `ansible.mariadb` for MariaDB, and other roles can call its `detect_engine` task to identify an existing server without provisioning it. It is tested with Molecule.

Licensed under Apache-2.0.
