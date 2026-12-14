---
title: "Dumpling"
link: "https://docs.pingcap.com/tidb/stable/dumpling-overview/"
github: "pingcap/tidb"
description: "PingCAP's logical export tool that dumps data from TiDB or MySQL to SQL or CSV files, locally or to S3, GCS and Azure Blob."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - TiDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

Dumpling is PingCAP's logical export tool, part of the TiDB Toolkit. It dumps data from TiDB or MySQL to SQL or CSV files for full backups and exports, writing to a local path or to Amazon S3, Google Cloud Storage or Azure Blob Storage.

The `--consistency` option chooses between flush, snapshot, lock and none, and its auto mode uses flush for MySQL and snapshot for TiDB. Exports can be split by file size, run with in-table concurrency, filtered with `--where` and table filters, and compressed with gzip, snappy or zstd. On TiDB, `--snapshot` exports data as of a given TSO or time.

Install it with `tiup install dumpling` or from the TiDB Toolkit package. The source lives in the TiDB repository under the Apache-2.0 license.
