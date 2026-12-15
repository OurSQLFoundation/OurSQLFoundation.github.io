---
title: "Alterity"
link: "https://github.com/antiwork/alterity"
github: "antiwork/alterity"
description: "Ruby gem that runs Rails migrations' table alterations with Percona's pt-online-schema-change."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
pricing:
  - Open Source
---

With Alterity in the Gemfile, `rails db:migrate` runs each `ALTER TABLE` through `pt-online-schema-change` instead of directly. It aims to be a simpler alternative to Departure and does not depend on many Rails internals.

Licensed under MIT.
