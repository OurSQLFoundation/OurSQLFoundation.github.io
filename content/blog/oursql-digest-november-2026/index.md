---
title: "OurSQL Digest: What Matters in the MySQL Ecosystem in November 2026"
description: "November in the MySQL ecosystem: security updates, upgrades, public development, analytics and search, AI tools, releases and upcoming events."
date: 2026-12-10
tags:
- Digest
author: "Maria Nesterova"
author_page: "/resources/member-directory/maria-nesterova"
image: "cover.png"
hero_image: false
digest:
  issue: 2
  period: "November 2026"
  tagline: "Curated MySQL ecosystem news, once a month"
  sections:
    - {id: "security-updates", label: "Security updates"}
    - {id: "upgrades-and-operations", label: "Upgrades & operations"}
    - {id: "mysql-development", label: "MySQL development"}
    - {id: "analytics-and-search", label: "Analytics & search"}
    - {id: "ai-tools", label: "AI tools"}
    - {id: "releases", label: "More releases"}
    - {id: "coming-up", label: "From OurSQL & coming up"}
    - {id: "news-sources", label: "Where we find the news"}
---

Hi everyone! November was a month of practical work. Security builds got a fourth number in the version, MariaDB 13.1 decided that `utf8` now means utf8mb4, and managed services added new LTS versions and safer upgrade paths. Around that, more MySQL development happened in public pull requests, DuckDB and friends moved closer to MySQL, and AI tools took on different jobs around the database.

We grouped the month into five themes. Of course this is our choice, so it is opinionated. If you think we missed something or got something wrong, tell us in OurSQL Foundation [Slack](https://join.slack.com/t/oursqlfoundation/shared_invite/zt-480k6h62a-t0HalCPwvXUC_lpd4aNylAl). We really like it when people do this.

## Patch the tools, not only the servers {#security-updates}

Oracle published its [November Critical Security Patch Update](https://www.oracle.com/security-alerts/cspunov2026.html) on November 17. For MySQL there are [ten fixes](https://www.percona.com/blog/oracle-november-2026-cspu-mysql/), and three can be exploited over the network without authentication: CVSS 9.8 in the Python bundled with MySQL Shell, 9.1 in client programs and 8.1 in the bundled curl.

Community builds came on November 24: [8.4.13.1](https://dev.mysql.com/doc/relnotes/mysql/8.4/en/news-8-4-13-1.html), [9.7.4.1](https://dev.mysql.com/doc/relnotes/mysql/9.7/en/news-9-7-4-1.html) and [26.10.0.1](https://dev.mysql.com/doc/relnotes/mysql/26.10/en/news-26-10-0-1.html), with a [Community security advisory](https://dev.mysql.com/community/security/advisories/2026-11-24/). [Percona Server 8.4.13-13](https://docs.percona.com/percona-server/8.4/release-notes/8.4.13-13.html) followed on November 30. For the curl issue, Percona's [write-up](https://www.percona.com/blog/oracle-november-2026-cspu-mysql/) recommends updating the OS package too. MySQL 8.0 is not in the advisory because its support ended in April, so there are no 8.0 fixes to install. One more reason to plan the move to 8.4.

The proxy layer had its own patch day. [ProxySQL 3.0.12](https://proxysql.com/blog/announcing-proxysql-3-0-12/) (November 5) fixes eight security issues, four rated high. It also fixes a correctness bug: if a backend failed after the application already got part of a batch's results, ProxySQL could replay the batch and run the first statements twice. Now it reports the failure.

### About that fourth digit

Oracle [finalized the four-part version format](https://blogs.oracle.com/mysql/mysql-cpu-and-cspu-versioning-for-more-frequent-security-updates) in August, but for many teams November was the first time they needed such a Community release. And a small surprise: an 8.4.13.1 server still introduces itself as 8.4.13. [`VERSION()`](https://dev.mysql.com/doc/refman/8.4/en/information-functions.html#function_version), `@@version` and `mysqld --version` keep three parts for compatibility; the full identity is in the new [`VERSION_WITH_UPDATE()`](https://dev.mysql.com/doc/refman/8.4/en/information-functions.html#function_version-with-update) function and the `version_with_update` variable.

Jean-François Gagné [reported this as a bug](https://bugs.mysql.com/bug.php?id=121951), and the answer was that it's intended. He also noticed that `--version-with-update` works for `mysqld` but not for the `mysql` client, and filed requests for clearer docs ([#121853](https://bugs.mysql.com/bug.php?id=121853), [#122001](https://bugs.mysql.com/bug.php?id=122001), [#122002](https://bugs.mysql.com/bug.php?id=122002), [#122005](https://bugs.mysql.com/bug.php?id=122005)). The first is already closed with the docs updated, and on December 8 Oracle published [a longer explanation of the update component](https://blogs.oracle.com/mysql/mysql-four-part-version-numbers-introducing-the-update-component). Tooling is catching up too: [dbdeployer 2.5.0](https://proxysql.com/blog/dbdeployer-2-5-0/) (November 27) keeps 8.4.13 and 8.4.13.1 side by side and adds MySQL 9.7 and 26.7 sandboxes.

**A request from us:** please test the four-part versions, even if you won't run them in production yet. Point your monitoring, backup and provisioning scripts at one, anything that parses or compares versions. A tool that reads the full string may not expect a fourth number. Better to find these bugs now than on the next CSPU day, December 15. The quarterly CPU follows on January 19.

{{% why-it-matters %}}
The most severe issues are in the tools, so jump hosts and CI runners need this update as much as database servers. And any script that answers "is this server patched?" now has to read `VERSION_WITH_UPDATE()`.
{{% /why-it-matters %}}

## Upgrades and everyday operations {#upgrades-and-operations}

**MySQL 9.7 LTS on RDS.** [Amazon RDS for MySQL 9.7](https://aws.amazon.com/blogs/database/amazon-rds-for-mysql-lts-version-9-7-is-now-generally-available/) became generally available on November 18, starting with 9.7.4. Before you plan:

- Upgrades go LTS to LTS only: 8.0 → 8.4 → 9.7.

- `mysql_native_password` is gone and `require_secure_transport` is ON by default, so old drivers and accounts without TLS will notice first.

- Multi-AZ DB clusters (two readable standbys) aren't supported at launch.

- For the November security fixes on RDS, read AWS's release notes; the upstream version number won't tell you.

And for the brave people still on 5.7: Extended Support now runs until June 30, 2029.

**Blue-green upgrades on Cloud SQL.** [Blue-green deployments for Cloud SQL for MySQL](https://docs.cloud.google.com/sql/docs/mysql/release-notes) are generally available since November 17. You prepare a change, like the upgrade from 8.0 to 8.4, in a "green" copy and switch over with minimal downtime.

**In MariaDB 13.1, `utf8` means utf8mb4.** [MariaDB 13.1.2](https://mariadb.org/mariadb-server-13-1-is-now-stable-and-13-2-reaches-release-candidate/) is stable since November 23, and 13.2 is in RC. You get DENY privileges and the `->` / `->>` JSON operators. The charset change is the one to test: the old behaviour stays available through a deprecated `old_mode` flag, and WordPress tests already [tripped over it](https://core.trac.wordpress.org/ticket/66072). 13.1 is a rolling release; for long-term support the MariaDB Foundation points to 12.3 LTS.

**MariaDB Raft Cluster.** MariaDB plc [announced Enterprise Platform 2027](https://mariadb.com/resources/blog/introducing-mariadb-enterprise-platform-2027-one-foundation-for-the-agentic-enterprise/) on November 4. Raft Cluster is generally available, while AI Retrieval is a public preview on MariaDB Cloud. The [Raft design](https://mariadb.com/resources/blog/mariadb-raft-cluster-consistency-without-waiting-on-your-slowest-node/) has one write leader and commits once a majority of nodes has the write. You can't mix Raft and Galera nodes in one cluster. It ships in Enterprise Server 12.3 and needs an Enterprise Platform Plus subscription.

**MariaDB binlogs that don't go away.** lefred [explained](https://lefred.be/content/learning-from-benchmarks-understanding-mariadb-binary-log-retention/) why binlogs filled the disk during a recent benchmark: since MariaDB 11.4, an expiry interval alone doesn't guarantee purging, because `slave_connections_needed_for_purge` blocks it until enough replicas are connected. On a standalone server used only for point-in-time recovery, `0` can make sense; with replicas or CDC consumers, leave it alone. A benchmark config is not a production recommendation.

**VillageSQL 0.0.8.** [This release](https://villagesql.com/blog/008/) makes extensions easier to use from applications: functions with custom types work in prepared statements, and the SDK can tell raw bytes from text. A C++ exception in an extension now fails only that statement, the server keeps running. Custom indexes are still a preview. Careful with the upgrade: 0.0.8 doesn't load extensions built for protocol 4, so a 0.0.7 server with one installed won't start. The post explains how to find them and dump and reload.

**PlanetScale.** [Emergency backups for Vitess](https://planetscale.com/changelog/vitess-emergency-backups) (November 3) copy data straight from a running primary or replica, without building on the last backup. The [Terraform provider 1.18.0](https://planetscale.com/changelog/vitess-parameters-terraform) can now manage VTGate, VTTablet and MySQL parameters.

**TiDB Cloud.** The [November updates](https://docs.pingcap.com/tidbcloud/tidb-cloud-release-notes/) added IP allow lists for API keys, organization-level customer-managed encryption keys for Premium, and an easier way to restore Dedicated backups into Essential or Premium instances. PingCAP also [plans to open-source](https://www.hpcwire.com/bigdatawire/this-just-in/tidb-expands-cloud-platform-to-support-enterprise-and-ai-applications-on-one-data-foundation/) the core of TiDB X by the end of 2026, which we'll watch.

**Vitess and the MariaDB archive.** Vitess 23 reached end of life on November 4, so [v24 is the only supported line](https://vitess.io/docs/releases/). And CI traffic was [overloading archive.mariadb.org](https://mariadb.org/archive-mariadb-org-is-for-history-not-for-production/), so requests for supported versions now redirect to mirror.mariadb.org. Run `grep -r archive.mariadb.org` over your Dockerfiles, CI and Ansible roles and fix the URL. One line, and your builds stop depending on a redirect.

{{% why-it-matters %}}
Many defaults changed in one month: authentication and TLS on RDS 9.7, `utf8` in MariaDB 13.1, the extension protocol in VillageSQL. These break in applications and scripts first, so test with your real drivers and schemas before you pick an upgrade date.
{{% /why-it-matters %}}

## MySQL development you can watch {#mysql-development}

The third [MySQL Contributor Summit](https://blogs.oracle.com/mysql/november-2026-mysql-contributor-summit-advancing-community-collaboration) of the year was online on November 4 and 5. More work is now visible on GitHub.

**AWS BOLT** targets very large transactions. Today the commit copies the whole transaction into the binlog while holding a global lock; BOLT promotes the transaction's spill file into the binlog instead. In [AWS's own tests](https://aws.amazon.com/blogs/database/aws-contributes-a-large-transaction-binary-log-optimization-to-mysql/), a 50 GiB commit went from about 7 minutes to about 2.5 seconds. AWS says it contributed BOLT on October 29 for a future innovation release; the code is public as [PR #722](https://github.com/mysql/mysql-server/pull/722), but it isn't in release notes yet. And with `replica_preserve_commit_order`, AWS notes, nothing else commits on a replica until the large transaction does. So keep splitting big backfills into batches.

For another reason why BOLT is interesting, read Jean-François Gagné's [story about filling and then freeing the disk](https://jfg-mysql.blogspot.com/2025/06/interesting-troubleshooting-crash-filling-then-freeing-disk.html). He mentions a similar optimization contributed by Alibaba in MariaDB.

**Consistent snapshot coordinates.** Readyset [described](https://readyset.io/blog/readyset-contributes-to-mysql-and-percona-server-stwcs-with-gtid-in-the-ok-packet) a change where `START TRANSACTION WITH CONSISTENT SNAPSHOT` returns the exact GTID set. For tools that copy data and then follow the binlog, that's one round trip instead of a four-statement recipe, and no `FLUSH TABLES WITH READ LOCK`. [PR #892](https://github.com/mysql/mysql-server/pull/892) was still open in early December. Its description is open about the edges: read views are created briefly under `LOCK_commit`, and prepared XA transactions are a known limitation.

**Vector indexes.** Oracle [described the work in progress](https://blogs.oracle.com/mysql/mysql-development-as-it-happens-part-2-vector-indexes) on native vector indexes, including ScaNN, which Google sent as an experimental [pull request](https://github.com/mysql/mysql-server/pull/759). No release target yet.

{{% why-it-matters %}}
The process is more open than a year ago, and we like that. Still, "contributed", "accepted" and "released" are three different steps, and only the last one lands on your servers.
{{% /why-it-matters %}}

## Analytics and search come closer to MySQL {#analytics-and-search}

On November 17 we hosted [DuckDB × MySQL Day](https://oursqlfoundation.org/blog/november-2026-recap/), eight talks about one question: how to run analytics next to MySQL without breaking the transactional side. The recordings are on [YouTube](https://youtube.com/playlist?list=PLSdn798IJZrM).

dbtrail [measured DuckDB 2.0](https://blog.dbtrail.com/duckdb-2-0-on-a-mysql-analytical-replica-what-we-measured/) on its MySQL analytical replica: 14 queries finished about 15% sooner than on 1.4, but one got up to 82% slower, and the DuckDB team confirmed a bug behind part of it. Check your heaviest joins, not only the total. The same team then [read MySQL tables from four open-source Iceberg catalogs](https://blog.dbtrail.com/mysql-tables-in-four-open-source-iceberg-catalogs-read-by-trino-and-duckdb/) with Trino and DuckDB. Nessie worked as is, LakeKeeper after turning off remote signing, and Polaris and Gravitino need their next releases. It was a small dataset with no writes during the test.

[SingleStore Flow 4.6.0](https://docs.singlestore.com/db/v8.1/load-data/load-data-with-singlestore-flow/singlestore-flow-release-notes/) (November 16) made MySQL Fast CDC the default for new pipelines, deprecated the older Log and Continuous CDC modes and added MariaDB as a source.

A [rerun of an HTAP comparison](https://www.proxysql.com/blog/mariadb-htap-measured-again) on the ProxySQL blog measured about 0.55 ms of routing overhead per primary-key lookup. More useful is its list of problems: a MariaDB replica with DuckDB-engine tables stopped at the first replicated UPDATE, and collation mismatches broke some lookups. One setup, one test: use it as a checklist.

**OceanBase connects analytics and search.** OceanBase [introduced OceanLake and announced OceanSeek's open-source release on November 24](https://www.prnewswire.com/apac/news-releases/oceanbase-international-revenue-doubles-as-global-expansion-accelerates-launches-integrated-lakebase-ai-data-platform-302949155.html). OceanLake combines transactional processing, analytics and data-lake storage. [OceanSeek](https://github.com/oceanbase/oceanseek) is available under Apache 2.0, with MySQL mode, MySQL-driver compatibility and hybrid search. [OceanSeek 4.6.3](https://www.oceanbase.com/docs/common-oceanseek-1000000007251127) adds vector-search profiling, online HNSW parameter changes and column-store table and database forking, and Java and Python UDFs can run in separate processes. Its asynchronous search indexes are still experimental and eventually consistent, so new rows can take a moment to become searchable.

{{% why-it-matters %}}
Analytics and search can now sit inside the server, on a replica, behind a CDC pipeline or in a MySQL-compatible engine. Compare how fresh the data must be, how SQL behaves and how many extra components you'll run. MySQL-driver compatibility is a start, not a promise of the same behaviour.
{{% /why-it-matters %}}

## AI tools: propose, diagnose, operate {#ai-tools}

Three November stories, three different jobs.

**Proposing changes.** PlanetScale's [Insights Agent](https://planetscale.com/blog/introducing-insights-agent) (November 17) combines query data, the schema and your application code, and opens a pull request (on Vitess, also a deploy request) when the evidence supports a fix. Nothing merges or deploys by itself, and runs are billed by tokens with spend limits. PlanetScale's [own experience](https://planetscale.com/blog/building-planetscale-with-insights-agent) shows why the review matters: one recommended index made a query slower, from 27.3 ms to 47.6 ms, because the normalized query hid an `IN` list with 645 values. Review the evidence, not only the SQL.

**Diagnosing problems.** Percona [tested Sixta](https://www.percona.com/blog/putting-sixta-to-the-test-ai-assisted-mysql-troubleshooting-with-pmm/), a third-party agent connected to PMM, on five MySQL scenarios without direct server access. It traced problems like replication lag and failed writes, and also showed where metrics stop: PMM pointed to a long transaction blocking purge, but naming the session still needed a query on the database, and metrics couldn't say why a server restarted.

**Carrying out operations.** Percona also open-sourced the [Percona Database Service](https://www.percona.com/blog/percona-database-service-open-source/) (Apache 2.0, experimental alpha), a control plane for MySQL and PostgreSQL on Kubernetes built on OpenEverest and Percona's operators. Its MCP interface lets agents provision databases, check status and run supported operations within explicit permissions. If you try it, start with which operations an agent may run, what authorization they need and how you'll check the result.

On a smaller scale, VillageSQL [lets an AI agent run every documentation example](https://villagesql.com/blog/documentation/) on a live server before a human reviews it.

{{% why-it-matters %}}
An agent that only sees metrics stops where a database query is needed, and an agent that can act needs clear permissions and a way to check its result. Decide both before you connect one to production.
{{% /why-it-matters %}}

## More releases {#releases}

| Date | Release | What to check |
| --- | --- | --- |
| Nov 10 | [MySQL 26.10 on RDS Preview](https://aws.amazon.com/about-aws/whats-new/2026/11/rds-mysql-26-10-preview-environment/) | Evaluation only; instances are deleted after at most 60 days. |
| Nov 16 | [MariaDB 12.3.4, 11.8.10, 11.4.14, 10.11.20](https://mariadb.org/mariadb-server-12-3-11-8-11-4-and-10-11-q4-2026-maintenance-releases/) | Quarterly security, crash recovery and Galera fixes. |
| Nov 20 | [Orchestrator 4.32.1](https://proxysql.com/blog/announcing-orchestrator-4-32-1/) | Raft restart crash and false GTID alarms in cascading replication fixed. ProxySQL maintains it [since April](https://www.proxysql.com/blog/announcing-proxysql-takes-over-orchestrator). |
| Nov 25 | [seekdb 1.4.1](https://docs.seekdb.ai/seekdb/releasenote-v1.4.1/) | Runs in the browser via WebAssembly, embeds in iOS apps, Windows fixes. Separate from OceanSeek. Upgrades from 1.4.0 or earlier need a dump and load. |

VillageSQL also [explained its public planning and review process](https://villagesql.com/blog/open-source/): GitHub Issues as the source of truth, weekly triage and the same review rules for everyone.

For further reading, Dolt's [performance retrospective](https://www.dolthub.com/blog/2026-11-24-thankful-for-dolt-performance/) walks through a year of changes to data structures and row serialization, with numbers from the project's own runs.

## From OurSQL and coming up {#coming-up}

Our [November recap](https://oursqlfoundation.org/blog/november-2026-recap/) also covers three webinars: ProxySQL beyond proxying, why the old Query Cache failed, and automatic MySQL tuning in the Percona Operator for Kubernetes. For FOSDEM we co-organize the M-Ecosystem devroom with MySQL, MariaDB, Percona and VillageSQL, and share our booth with small open-source MySQL-compatible projects.

| Date | Event | Format | Where |
| --- | --- | --- | --- |
| Dec 10 | [BCOUG Meetup](https://www.eventbrite.ca/e/the-golden-hour-an-oracle-data-ai-evening-tickets-2004869480586) with a MySQL talk | In person | Vancouver |
| Dec 10 | [MyNA Year-End Lightning Talks](https://mysql.connpass.com/event/411604/) | In person | Tokyo |
| Dec 15 | Next Oracle CSPU | — | — |
| Jan 19 | Oracle quarterly CPU | — | — |
| Jan 28–29 | [MySQL Belgian Days](https://blogs.oracle.com/mysql/mysql-belgian-days-2027) | In person | Brussels |
| Jan 29, evening | [MySQL, MariaDB and Friends community dinner](https://www.mysqlandfriends.eu/post/belgian-mysql-mariadb-and-friends-community-dinner-friday-29-january-2027/) | In person | Brussels |
| Jan 30 | [MariaDB Day Brussels](https://mariadb.org/event/mariadb-day-brussels-2027/) | In person | Brussels |
| Jan 30 | [Open Source Conference Osaka](https://event.ospn.jp/osc2027-osaka/), MySQL booth and session | In person | Osaka |
| Jan 30–31 | [FOSDEM](https://fosdem.org/2027/), [M-Ecosystem devroom](https://mariadb.org/event/fosdem-2027-m-ecosystem-devroom/) on Jan 31 | In person | Brussels |
| Feb 24–26 | [ConFoo Montreal](https://confoo.ca/en/2027), some MySQL sessions | In person | Montreal |
| Mar 15–18 | [CloudFest](https://www.cloudfest.com/) | In person | Rust, Germany |

## Where we find the news {#news-sources}

We start every issue with [Planet for the MySQL Community](https://planet.oursqlcommunity.org/), which collects blogs from across the ecosystem in one feed. If you write about MySQL, MariaDB or the tools around them, add your blog there, and we'll see it too. We also read [Planet MySQL](https://planet.mysql.com/), VillageSQL's weekly [Village News](https://villagesql.com/blog/), project release notes and bug trackers, and discussions on Hacker News, Reddit and LinkedIn. And of course #news in our [Slack](https://join.slack.com/t/oursqlfoundation/shared_invite/zt-480k6h62a-t0HalCPwvXUC_lpd4aNylAl), where you can drop a link any time.

That's November. If we missed something, or you tried one of these projects and have results to share, let us know.

See you next month, Maria
