---
title: "dokku-mariadb"
link: "https://github.com/dokku/dokku-mariadb"
github: "dokku/dokku-mariadb"
description: "The official Dokku plugin for running MariaDB services for Dokku apps — linking, backups to S3, and scheduled encrypted backups."
subcategories:
  - DevOps & Deployment
compatibility:
  - MariaDB
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

dokku-mariadb adds MariaDB services to Dokku, the self-hosted Heroku-style platform. It creates MariaDB containers from the official Docker image, links them to apps through environment variables, and handles imports and exports, backups to S3-compatible storage with optional encryption and schedules, and upgrades. MIT-licensed.
