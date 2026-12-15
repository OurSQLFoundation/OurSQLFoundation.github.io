---
title: "reverse_sql"
link: "https://github.com/hcymysql/reverse_sql"
github: "hcymysql/reverse_sql"
description: "Python tool that parses MySQL row-format binlogs and generates the original and reverse SQL for data recovery."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
---

reverse_sql turns the changes recorded in the binary log into readable original SQL and reverse (undo) SQL, with filters by time range, table and DML type, and parses binlogs in parallel threads. It only generates the SQL; it does not run it against the database. The documentation is in Chinese.
