---
title: "HashiCorp Vault"
link: "https://developer.hashicorp.com/vault/docs/secrets/databases/mysql-maria"
github: "hashicorp/vault"
description: "A secrets management tool whose database secrets engine creates short-lived MySQL and MariaDB credentials on demand."
subcategories:
  - Security
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
  - Kubernetes
pricing:
  - Open Source & Open Core
images:
  - logo.png
---

Vault's MySQL/MariaDB database plugin generates database users dynamically, each with a lease and an automatic expiry, so applications never hold long-lived passwords. It can also rotate the root credentials Vault uses and manage static roles for existing users.

Vault is made by HashiCorp. OpenBao, already in this catalog, is a community fork.
