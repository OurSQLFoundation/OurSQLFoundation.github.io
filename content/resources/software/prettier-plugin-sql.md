---
title: "prettier-plugin-sql"
link: "https://github.com/un-ts/prettier/tree/master/packages/sql"
github: "un-ts/prettier"
description: "Prettier plugin that formats SQL files through sql-formatter or node-sql-parser, with a MySQL dialect among the options."
subcategories:
  - Database Management & GUI
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

prettier-plugin-sql adds SQL formatting to Prettier, so `.sql` files can be formatted in the same pipeline, editor integration and CI check as the rest of a codebase.

Its printer wraps sql-formatter or node-sql-parser, chosen with the `formatter` option, and the target dialect, such as MySQL or MariaDB, is set in the configuration. The project notes that the plugin is still under development and its output may sometimes differ from Prettier's own style.

Licensed under MIT.
