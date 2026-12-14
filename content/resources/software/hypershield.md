---
title: "Hypershield"
link: "https://github.com/ankane/hypershield"
github: "ankane/hypershield"
description: "A Ruby gem that shields sensitive data in MySQL and PostgreSQL by creating views that hide sensitive tables and columns — great for BI tools."
subcategories:
  - Security
compatibility:
  - MySQL
pricing:
  - Open Source
---

Hypershield creates shielded views in a separate schema that leave out sensitive columns, so analysts and tools such as Blazer can use `SELECT *` safely. It refreshes the views after migrations in Rails apps. MIT-licensed.
