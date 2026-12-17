---
title: "lazy_wire_fire"
link: "https://github.com/kirmorozov/lazy-wire-fire"
github: "kirmorozov/lazy-wire-fire"
description: "Runs change-triggered actions from the MySQL binlog, sending templated results to HTTP, SQS, Kinesis, Lambda and other targets."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

lazy_wire_fire (`lazywf`) watches the MySQL binlog for changes in registered tables. For each changed key a rule runs its queries, merges the rows into a JSON document, renders a Handlebars template and sends the result to a target such as an HTTP endpoint, Amazon SQS, Amazon Kinesis, AWS Lambda, S3, mail, Redis or SQL.

Licensed under MIT.
