---
title: "Doctrine MySQL Index Hints"
link: "https://github.com/shipmonk-rnd/doctrine-mysql-index-hints"
github: "shipmonk-rnd/doctrine-mysql-index-hints"
description: "ShipMonk's library for adding MySQL index hints to Doctrine DQL queries without native SQL."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

This library from ShipMonk adds MySQL index hints (USE, FORCE and IGNORE INDEX) to SELECT queries written in Doctrine Query Language, through a custom SQL walker, so you don't need native queries.
