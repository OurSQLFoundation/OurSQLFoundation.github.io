---
title: "SB-OSC"
link: "https://github.com/sendbird/sb-osc"
github: "sendbird/sb-osc"
description: "Sendbird's multithreaded online schema change tool for Aurora MySQL, built for very large tables, with pause and resume."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
  - RDS MySQL
deployment:
  - Docker
  - Kubernetes
pricing:
  - Open Source
images:
  - logo.png
---

SB-OSC is Sendbird's online schema change tool for Aurora MySQL. It uses multithreading in every stage of the migration to speed up schema changes on large tables.

Tasks can be paused and resumed to handle long-running changes, and a built-in monitor throttles the heavy DML load based on Aurora's performance metrics. It is a containerized application that runs on Kubernetes or Docker. It was designed to overcome limitations that tools such as pt-osc and gh-ost face with very large tables.

Licensed under Apache-2.0.
