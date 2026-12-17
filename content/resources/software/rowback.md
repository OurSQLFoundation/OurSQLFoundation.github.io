---
title: "rowback"
link: "https://github.com/albertovincenzi/rowback"
github: "albertovincenzi/rowback"
description: "Restores rows removed by a DELETE from a large MySQL/MariaDB dump, including their foreign-key children, as replayable SQL."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

rowback helps after a `DELETE` you regret when all you have is a large `mysqldump`. You paste the query, and it extracts from the dump exactly the rows it would have removed, plus their foreign-key-linked children, and writes replayable restore SQL. No staging database or full restore is needed.

Licensed under MIT.
