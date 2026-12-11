---
title: "dokku-mysql"
link: "https://github.com/dokku/dokku-mysql"
github: "dokku/dokku-mysql"
description: "The official Dokku plugin for running MySQL services for Dokku apps — linking, backups to S3, and scheduled encrypted backups."
subcategories:
  - DevOps & Deployment
compatibility:
  - MySQL
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

dokku-mysql adds MySQL services to Dokku, the self-hosted Heroku-style platform. It creates MySQL containers from the official Docker image, links them to apps through environment variables, and handles imports and exports, backups to S3-compatible storage with optional encryption and schedules, and upgrades. MIT-licensed.
