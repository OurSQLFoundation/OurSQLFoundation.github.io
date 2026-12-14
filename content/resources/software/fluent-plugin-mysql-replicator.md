---
title: "fluent-plugin-mysql-replicator"
link: "https://rubygems.org/gems/fluent-plugin-mysql-replicator"
github: "y-ken/fluent-plugin-mysql-replicator"
description: "Fluentd input plugin that tracks insert, update and delete events in MySQL tables and can replicate them to Elasticsearch or Solr."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

fluent-plugin-mysql-replicator is a Fluentd input plugin that tracks insert, update and delete events on a MySQL server by polling tables. The events become Fluentd records, so one or many tables can be replicated into Elasticsearch, Solr or any other Fluentd output.
