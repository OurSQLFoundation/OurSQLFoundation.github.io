---
title: "Ghostferry"
link: "https://shopify.github.io/ghostferry"
github: "Shopify/ghostferry"
description: "Shopify's library for copying data between MySQL instances with minimal downtime, either whole databases or selected rows."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

Ghostferry copies data from one MySQL instance to another while the source keeps taking writes, then cuts over with minimal downtime. It was inspired by gh-ost, but moves data between databases rather than within one, and can copy only part of the data, for example a single tenant. The included ghostferry-copydb tool copies a whole database between hosts.

Its copy algorithm is described in a TLA+ model in the repository. Written in Go by Shopify under the MIT license.
