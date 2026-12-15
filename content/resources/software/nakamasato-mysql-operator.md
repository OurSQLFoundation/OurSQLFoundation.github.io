---
title: "MySQL Operator (nakamasato)"
link: "https://github.com/nakamasato/mysql-operator"
github: "nakamasato/mysql-operator"
description: "Kubernetes operator that manages databases, schemas, users and permissions in existing MySQL servers."
subcategories:
  - DevOps & Deployment
  - Security
compatibility:
  - MySQL
pricing:
  - Open Source
---

Unlike operators that run MySQL clusters, this operator manages objects inside servers you already have. It creates MySQL users and the Kubernetes Secrets for their passwords, databases and schema migrations from custom resources, so they can be deployed together with the applications that use them.
