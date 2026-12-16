---
title: "Private Dump"
link: "https://github.com/carandclassic/private-dump"
github: "carandclassic/private-dump"
description: "A PHP CLI tool that creates an anonymised dump of a MySQL database for development or staging."
subcategories:
  - Security
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

Private Dump creates an anonymised dump of a MySQL database, usually for development or staging use. A JSON configuration file maps which table columns should be modified and how, and the dump is written to stdout so it can be piped to compression, transfer or encryption.

It requires PHP 7.3 or newer and can be installed with Composer or as a single binary.

Licensed under MIT.
