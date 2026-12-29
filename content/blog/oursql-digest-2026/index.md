---
title: "OurSQL Digest: 2026 Year in Review in the MySQL Ecosystem"
description: "The MySQL ecosystem in 2026: Oracle’s new governance and release model, MySQL 9.7 LTS, MariaDB and new forks, DuckDB, vector search, AI agents, and what to watch in 2027."
date: 2026-12-29
tags:
- Digest
author: "Maria Nesterova"
author_page: "/resources/member-directory/maria-nesterova"
image: "cover.png"
hero_image: false
digest:
  period: "2026 Year in Review"
  tagline: "Curated MySQL ecosystem news, the year in one issue"
  sections:
    - {id: "mysql-future", label: "Who decides MySQL’s future"}
    - {id: "release-cycle", label: "New release cycle"}
    - {id: "wider-ecosystem", label: "Wider than the forks"}
    - {id: "analytics", label: "Analytics next to InnoDB"}
    - {id: "vectors-search-agents", label: "Vectors, search & AI agents"}
    - {id: "tools", label: "Tools find new homes"}
    - {id: "production-story", label: "A story from production"}
    - {id: "where-heading", label: "Where the ecosystem is heading"}
    - {id: "watch-2027", label: "What to watch in 2027"}
---

Hi everyone! What a year. In January, people were seriously asking whether MySQL had a future. In December, the MySQL development branch had a preview of native vector indexes, with contributions from Google Cloud SQL, Percona and Oracle. A lot happened between these two points, and not only around Oracle’s MySQL.

This is our year in review. Most of you followed the news as it happened. Here we step back and connect the stories, because only then the big picture and the trends become clear. We grouped the year into six themes and added where we think the ecosystem is going. This is our choice, so it’s opinionated. If we missed something important, tell us in OurSQL Foundation [Slack](https://oursqlfoundation.org/resources/community/oursql-foundation-slack/).

## Who decides MySQL’s future: from a trust crisis to new rules {#mysql-future}

The year started badly. In January [The Register reported](https://www.theregister.com/2026/01/23/mysql_post_oracle/) on job cuts in Oracle’s MySQL team. The public `mysql-server` repository had gone quiet, too. When Percona [looked at the commit data](https://www.percona.com/blog/separating-fud-and-reality-has-mysql-really-been-abandoned/), it pointed out that Oracle still developed MySQL internally and published changes to GitHub in batches, so the gaps alone proved little. At community meetings in San Francisco and Brussels, the talk was mostly about the future.

Then things moved quickly. On February 12, Oracle published “[New Era of MySQL Community Engagement](https://blogs.oracle.com/mysql/new-era-of-mysql-community-engagement)”. On February 16, Frédéric Descamps (lefred), a familiar face to MySQL users during his years at Oracle, [announced his move to the MariaDB Foundation](https://lefred.be/content/i-joined-the-mariadb-foundation/). The [next day](https://www.percona.com/blog/an-open-letter-to-oracle-lets-talk-about-mysqls-future/), community members published an [open letter](https://letter.3306-db.org/) inviting Oracle to discuss setting up a nonprofit foundation together. As of December 28, the letter had 612 signatures. When Percona and VillageSQL presented it on March 5, Oracle declined to participate in the proposed foundation.

Over the next months, Oracle held public roadmap discussions, published early access builds and design proposals, and in June [opened up the bug process](https://blogs.oracle.com/mysql/opening-up-the-mysql-bug-process). There were [three Contributor Summits](https://blogs.oracle.com/mysql/mysql-community-2026-growing-together) in May, August and November. In June, Oracle introduced a [governance model](https://blogs.oracle.com/mysql/the-next-phase-of-mysql-community-engagement-accelerating-participation-and-collaboration) and announced a Steering Committee to advise on long-term priorities. Its first external members came from AWS, Booking.com, Google and JPMorganChase. The committee [first met on October 27](https://dev.mysql.com/community/steering-committee/meeting-summaries/2026-10-27/).

We were part of this story too. The OurSQL Foundation was [presented at Percona Live on May 27](https://perconalive.com/2026-usa/talks/oursql-foundation-the-future-of-mysql-ecosystem/), with the goal of giving the community an independent voice. Our work has only started, and we have big plans for 2027.

{{% why-it-matters %}}
For MySQL, 2026 was a turning point. The community showed that it is strong and can really influence how the product is made. And Oracle deserves real credit too. It heard the community and changed the way MySQL is developed, and did it in a few months. Both sides did good work this year, and this is why we look at 2027 with optimism.
{{% /why-it-matters %}}

## A new release cycle for MySQL 9.7 LTS and beyond {#release-cycle}

April 21 was the big day. MySQL 8.0.46 was the [last 8.0 release](https://dev.mysql.com/doc/relnotes/mysql/8.0/en/), and [9.7.0 LTS](https://dev.mysql.com/doc/relnotes/mysql/9.7/en/news-9-7-0.html) arrived the same day. Five components moved from Enterprise to Community Edition (Replication Applier Metrics, three Group Replication components and Telemetry), and the Hypergraph optimizer became available in Community, though it’s [off by default](https://dev.mysql.com/worklog/task/?id=17265). The [February announcement](https://blogs.oracle.com/mysql/new-era-of-mysql-community-engagement) mentioned new vector functions under consideration. In Oracle’s MySQL 9.7, `DISTANCE()` is still [exclusive to HeatWave on OCI and MySQL AI](https://dev.mysql.com/doc/refman/9.7/en/vector-functions.html).

In June, Oracle described its [new release model](https://blogs.oracle.com/mysql/a-more-predictable-mysql-release-model-calendar-versions-lts-and-innovation). Critical Patch Updates (CPUs) stay quarterly. In between, Oracle can issue [Critical Security Patch Updates (CSPUs)](https://blogs.oracle.com/mysql/mysql-cpu-and-cspu-versioning-for-more-frequent-security-updates), up to monthly, when an urgent fix is needed. MySQL 26.7 in July was the first Innovation release with a calendar version, followed by 26.10 in October. November’s CSPU was the first to use [four-part release numbers](https://blogs.oracle.com/mysql/mysql-four-part-version-numbers-introducing-the-update-component): 26.10.0.1, 9.7.4.1 and 8.4.13.1. Yes, four numbers now. Your version-parsing regex may want a word with you.

Other changes included OpenSSL 3.5 in packages that bundle it, an optional PBKDF2-SHA512 storage format for `caching_sha2_password`, and [post-quantum key exchange for TLS](https://blogs.oracle.com/mysql/mysql-community-public-meeting-6) in 26.7. An out-of-cycle June release prompted Percona to [skip 8.4.9 and 9.7.0](https://www.percona.com/blog/percona-server-mysql-8-4-9-9-7-0-skipped/).

The rest of the family adjusted. Percona shipped its [last Community 8.0 release](https://docs.percona.com/percona-server/8.0/release-notes/8.0.46-37.html) in June and its [first 9.7 LTS build](https://docs.percona.com/percona-server/9.7/release-notes/9.7.1-1.html), 9.7.1-1, in August. Aurora MySQL 8.4 became GA in May with [version numbers aligned to community MySQL](https://aws.amazon.com/about-aws/whats-new/2026/05/amazon-aurora-mysql/8-4/), [RDS got 9.7](https://aws.amazon.com/blogs/database/amazon-rds-for-mysql-lts-version-9-7-is-now-generally-available/) in November, and [Cloud SQL for MySQL](https://docs.cloud.google.com/sql/docs/release-notes) got blue-green upgrades. Oracle also replaced Workbench 8.0 with [Workbench 26](https://blogs.oracle.com/mysql/introducing-mysql-workbench-26), built on MySQL Shell.

{{% why-it-matters %}}
MySQL 8.0 has reached the end of Community support. On newer versions, check what your inventory scripts record. On MySQL 9.7.4.1, `VERSION()` and `@@version` still show 9.7.4. Use [`SELECT VERSION_WITH_UPDATE();`](https://blogs.oracle.com/mysql/mysql-four-part-version-numbers-introducing-the-update-component) to see the full number on builds that support it.
{{% /why-it-matters %}}

## The ecosystem is wider than the forks {#wider-ecosystem}

**MariaDB** had a busy year. [12.3 became the new LTS](https://mariadb.com/docs/release-notes/community-server/12.3/12.3.2) on May 28 when 12.3.2 shipped. [Maintenance runs through June 2029](https://mariadb.com/docs/release-notes/community-server/12.3/mariadb-12.3-changes-and-improvements). Before upgrading, test the new default [`innodb_snapshot_isolation=ON`](https://mariadb.org/mariadb-server-12-3-lts-released/), which affects REPEATABLE READ. On July 6, [10.6 reached end of life](https://mariadb.org/mariadb-server-10-6-reaches-end-of-life-on-july-6th/). [13.0 became stable](https://mariadb.com/resources/blog/announcing-mariadb-community-server-13-0-ga/) in September with single-table `UPDATE ... RETURNING`, and in [13.1](https://mariadb.org/mariadb-server-13-1-is-now-stable-and-13-2-reaches-release-candidate/) `utf8` defaults to `utf8mb4`.

In August, the MariaDB Foundation published a [governance framework](https://mariadb.org/hear-ye-hear-ye-a-guide-to-mariadbs-governance-model/) describing the roles of subsystem maintainers and stewards. Adobe now [names MariaDB the default and recommended database](https://experienceleague.adobe.com/en/docs/support-resources/adobe-support-tools-guide/adobe-commerce-support/mysql-end-of-support-notice-and-database-compatibility-guidance-for-adobe-commerce) for Adobe Commerce, and MySQL 8.4 is the last MySQL version it will certify. On the company side, MariaDB plc [completed the GridGain acquisition](https://mariadb.com/newsroom/press-releases/mariadb-completes-gridgain-acquisition-to-power-the-next-generation-of-agentic-ai/) in March and made [Raft Cluster](https://mariadb.com/resources/blog/introducing-mariadb-enterprise-platform-2027-one-foundation-for-the-agentic-enterprise/) generally available in its Enterprise Platform in November.

**Galera** was a story of its own. In February, the [MariaDB 12.3.1 release candidate](https://mariadb.com/docs/release-notes/community-server/12.3/12.3.1) dropped Galera from the server’s dependencies and from the repositories. After community feedback, MariaDB [confirmed that Galera would stay](https://mariadb.org/galera-continuity-and-responsibility-how-the-foundation-and-mariadb-plc-move-forward/) in 12.3, and the [GA upgrade notes](https://mariadb.com/docs/release-notes/community-server/12.3/12.3.2) tell Galera users to install `mariadb-server-galera` explicitly. In March, [Jepsen reported](https://jepsen.io/analyses/mariadb-galera-cluster-12.1.2) that MariaDB Galera Cluster 12.1.2 could lose committed transactions under certain crash and network failure scenarios. On September 30, [support ended for Galera Cluster for MySQL](https://www.continuent.com/resources/blog/mysql-galera-cluster-eol-your-practical-paths-forward). MariaDB Galera Cluster and Percona XtraDB Cluster have separate support lifecycles.

**New and returning servers.** [VillageSQL Server](https://villagesql.com/blog/series-a/), an open-source tracking fork of MySQL built around an extension framework, launched in February. The company announced $35 million in seed and Series A funding. In August, it [added builds for MySQL 9.7 and Percona Server 8.4](https://villagesql.com/blog/2026/). Alibaba’s [AliSQL 8.0 returned to open source](https://alisql.net/docs/releases/) in January with a native DuckDB engine. The July release added native vector search.

**Smaller projects, and there were many.** TidesDB, an LSM storage engine, came to MariaDB as [TideSQL](https://mariadb.com/docs/server/server-usage/storage-engines/tidesql). After Percona [tried it with MySQL 9.7](https://www.percona.com/blog/running-tidesdb-as-a-mysql-9-7-storage-engine/) in May, it [became a plugin engine for MySQL](https://tidesdb.com/articles/tidesdb-now-available-for-mysql/) in October. [DBTrail](https://www.percona.com/blog/dbtrail-analytical-reports-on-your-mysql-data-without-running-them-on-mysql-part-1/), an Apache 2.0 project by Daniel Guzmán Burgos, follows MySQL like a replica and keeps a columnar copy for heavy reports. [MyVector](https://github.com/askdba/myvector) added a component build alongside its plugin. Airbnb open-sourced [Skipper](https://www.thestack.technology/airbnb-just-gave-away-its-skipper), its workflow engine, with a [MySQL adapter for production](https://skipper.airbnb.tech/docs/storage/). And [Otaria](https://mariadb.org/meet-otaria-the-mariadb-client-that-stops-treating-mariadb-like-mysql/) appeared as a new MIT-licensed client made for MariaDB. The name comes from a sea lion genus, which fits MariaDB’s logo nicely.

**MySQL-compatible engines** kept moving too. PingCAP [announced plans](https://www.pingcap.com/press-release/tidb-scaile-2026-announcements/) to open-source the core of TiDB X by the end of 2026. OceanBase, which [open-sourced seekdb in November 2025](https://www.prnewswire.com/apac/news-releases/oceanbase-unveils-and-open-sources-ai-native-database-seekdb-at-2025-annual-conference-302618360.html), [followed up this year](https://www.oceanbase.com/blog/oceanbase-2026-oceanlake-ai-data-platform-launch) with [OceanSeek](https://github.com/oceanbase/oceanseek) under Apache 2.0. [Dolt reached 2.0](https://www.dolthub.com/blog/2026-05-11-dolt-2-dot-0/). And one quieter change: Meta’s `facebook/mysql-5.6` repository, home of MyRocks, was [archived on March 1](https://github.com/facebook/mysql-5.6). MyRocks remains available for [Percona Server](https://docs.percona.com/percona-server/9.7/install-myrocks.html) and [MariaDB](https://mariadb.com/docs/server/server-usage/storage-engines/myrocks/about-myrocks-for-mariadb).

{{% why-it-matters %}}
“MySQL” now means a family of servers with different licenses, release models and features. And this family is growing again. In one year we got a new fork built for extensions, new storage engines, new analytics and search projects, most of them open source and many from small teams. This is what a living ecosystem looks like, and it is the best answer to January’s question.
{{% /why-it-matters %}}

## Analytics next to InnoDB: DuckDB everywhere, CDC everywhere else {#analytics}

DuckDB showed up everywhere this year. If the MySQL world had a bird of the year in 2026, it was a duck. [AliSQL 8.0.44-1](https://alisql.net/docs/releases/alisql-8-0-44-1/) shipped with DuckDB on January 20. [MariaDB 13.0](https://mariadb.org/mariadb-foundation-newsletter-october-2026/) included a DuckDB storage engine, and VillageSQL showed how to integrate DuckDB through an extension. In Percona’s [experimental MySQL 9.7 build](https://www.percona.com/blog/running-duckdb-as-a-mysql-9-7-storage-engine/), DuckDB tables completed all 22 TPC-H queries at scale factor 10. InnoDB timed out on six in the same vendor test. DBTrail used a replica-style approach, and the ProxySQL 4.0 prerelease line added a [DuckDB plugin](https://proxysql.com/documentation/duckdb/installation).

On November 17, we brought these approaches together at [DuckDB × MySQL Day](https://oursqlfoundation.org/events/duckdb-mysql-day/). The eight talks covered storage engines, extensions, proxies and replicas. Choosing between them? The recordings on the event page let you compare the tradeoffs yourself.

The other path is to move data out. MySQL CDC in ClickHouse ClickPipes [became GA](https://clickhouse.com/blog/mysql-cdc-connector-for-clickpipes-is-now-generally-available) on September 2. Microsoft offered [mirroring from Azure Database for MySQL into Fabric](https://learn.microsoft.com/en-us/fabric/mirroring/azure-database-mysql) in preview. SingleStore Flow made [MySQL Fast CDC](https://docs.singlestore.com/db/v8.1/load-data/load-data-with-singlestore-flow/singlestore-flow-release-notes/) the default for new MySQL pipelines.

{{% why-it-matters %}}
Teams now have a real choice between analytics inside MySQL, on a replica, or in a separate system fed by CDC. The tradeoffs are freshness, SQL behaviour and how many components you run.
{{% /why-it-matters %}}

## Vectors, search and AI agents: MySQL learns new jobs {#vectors-search-agents}

Vector search was the long story of 2026, and it got a nice ending, just in time for the holidays. On December 20, Oracle [opened a preview of native vector indexes](https://blogs.oracle.com/mysql/an-early-gift-for-mysql-native-vector-indexes-you-can-try-today) in the MySQL development branch. No release target is named. On [December 7](https://docs.percona.com/new/2026/12/07/percona-server-for-mysql-974-4-has-been-released/), Percona Server for MySQL 9.7.4-4 shipped with [HNSW indexes as a tech preview](https://www.percona.com/blog/introducing-vector-search-in-percona-server-for-mysql/). On December 23, Percona [compared them](https://www.percona.com/blog/hnsw-vector-search-at-500k-percona-server-9-7-vs-mariadb-pgvector-myvector-and-villagesql/) with MariaDB, pgvector, MyVector and VillageSQL. The vendor benchmark used a single client on cached data and did not cover concurrency or filtered search.

Earlier in the year, MariaDB 12.3 got [faster vector search](https://mariadb.com/resources/blog/mariadb-12-3-faster-vector-search-with-matryoshka-optimization/) with a Matryoshka-aware optimization, and Google’s ScaNN featured in a [MySQL pull request](https://blogs.oracle.com/mysql/mysql-development-as-it-happens-part-2-vector-indexes).

Full-text search got some attention, too. In December, VillageSQL introduced [vsql-textsearch](https://villagesql.com/blog/bm25/), an extension that adds BM25 ranking as a transactional index inside the database. [MySQL’s manual](https://dev.mysql.com/doc/refman/9.7/en/fulltext-boolean.html) describes InnoDB’s Boolean full-text ranking as drawing on both BM25 and TF-IDF. The VillageSQL extension is a preview and requires an explicit opt-in.

Agents became a more familiar kind of database user. [MariaDB](https://mariadb.com/resources/blog/build-smarter-with-mariadb-mcp-server-ai-ready-vector-enabled/) had already introduced an MCP server in 2025. [PlanetScale](https://planetscale.com/blog/introducing-planetscale-mcp-server) announced its server in January, and [ProxySQL](https://proxysql.com/blog/bringing-genai-to-every-mysql-instance-proxysql-v4-0) demonstrated an MCP server in February as part of its [4.0 prerelease series](https://proxysql.com/blog/releasing-proxysql-v3-1-14-and-v4-0-14/). Other options include [Cloud SQL for MySQL](https://docs.cloud.google.com/sql/docs/mysql/use-cloudsql-mcp), [Readyset](https://readyset.io/blog/your-ai-now-speaks-readyset-announcing-the-mcp-server) and askdba’s read-only [MySQL MCP Server](https://github.com/askdba/mysql-mcp-server).

What can those agents actually do? PlanetScale’s [Insights Agent](https://planetscale.com/blog/introducing-insights-agent) opens pull requests for review and leaves merging and deployment to the user. Percona’s [Database Service](https://www.percona.com/blog/percona-database-service-open-source/) lets authorized agents provision and manage databases within their permissions.

{{% why-it-matters %}}
Check which search features your server and version support. For agents, decide what they can see and what they can change before you connect one to production. You wouldn’t give a new colleague root on the first day either.
{{% /why-it-matters %}}

## Tools find new homes {#tools}

ProxySQL had a busy spring: it took over maintenance of [dbdeployer](https://proxysql.com/blog/proxysql-dbdeployer-intro/) and [Orchestrator](https://proxysql.com/blog/announcing-proxysql-takes-over-orchestrator), two tools many MySQL teams depend on. Both now support PostgreSQL too: dbdeployer [sets up PostgreSQL sandboxes](https://proxysql.com/blog/dbdeployer-postgresql-proxysql-demo/), and Orchestrator can manage failover for streaming replication.

[Vitess 24](https://vitess.io/blog/2026-04-30-announcing-vitess-24/) shipped in April. Readyset launched [its platform in July](https://readyset.io/blog/july-2026-product-update) and added [GTID-based failover for MySQL](https://readyset.io/blog/introducing-automatic-failover-and-multi-server-support).

Percona’s Operator for MySQL added [InnoDB ClusterSet management](https://docs.percona.com/new/2026/07/03/percona-operator-for-mysql-120-has-been-released/) for disaster recovery and [binlog encryption](https://docs.percona.com/percona-operator-for-mysql/latest/ReleaseNotes/Kubernetes-Operator-for-PS-RN1.3.0.html) for its [point-in-time recovery preview](https://docs.percona.com/percona-operator-for-mysql/latest/limitations.html). Percona also sped up [incremental backup preparation in XtraBackup](https://www.percona.com/blog/xtrabackup-incremental-prepare-phase-is-2x-3x-faster/). The MyDumper project introduced [`SAFE_NO_LOCK`](https://www.percona.com/blog/mydumper-locking-mechanisms-revisited-introducing-safe_no_lock/). Oracle brought [OpenTelemetry metrics](https://blogs.oracle.com/mysql/all-is-calm-until-the-queries-start-mysql-opentelemetry-meets-grafana) to MySQL Community Edition.

{{% why-it-matters %}}
For a team that relies on Orchestrator, knowing who will review fixes and ship the next release makes a difference. We’re curious whether PostgreSQL support brings more testers and contributors to both projects.
{{% /why-it-matters %}}

## A story from production {#production-story}

One post we kept coming back to this year came from a MySQL user. In May, Shopify described [how it moved checkout inventory reservations from Redis to MySQL](https://shopify.engineering/scaling-inventory-reservations). The two-system design couldn’t update reservations and the ledger atomically. The new one uses `SKIP LOCKED` and `READ COMMITTED` over a pool of available units, one row per unit, capped at 1,000 rows per item and location. To find out why connections ran out, Shopify tagged each query and used ProxySQL to measure how long each caller held a connection. Other parts of checkout held them longer than necessary. A familiar lesson: the bottleneck is often not where you look first. The [Hacker News thread](https://news.ycombinator.com/item?id=49226536) about the one-row-per-unit design is worth reading on its own.

## Where the ecosystem is heading {#where-heading}

Looking back, we see five directions.

1. **More people have a say in MySQL’s future.** The open letter, Oracle’s Steering Committee, the OurSQL Foundation and MariaDB Server’s governance framework all give contributors a voice. The community also put together a shared [M-Ecosystem devroom for FOSDEM 2027](https://www.fosdem.org/2027/schedule/track/m-ecosystem/).
2. **MySQL is becoming a platform for extensions.** VillageSQL extensions, MySQL components, new storage engines.
3. **Analytics, vectors and search come inside MySQL or sit right next to it.** DuckDB engines, CDC into ClickHouse and Fabric, multiple vector indexing options, BM25 as an extension.
4. **AI agents are a new kind of user.** MCP servers in proxies, caches, managed services and community tools.
5. **More tools serve both MySQL and PostgreSQL.** [ProxySQL](https://proxysql.com/blog/proxysql-expands-database-support-to-postgresql-in-version-3-0-0-alpha/) added PostgreSQL in 2024 (alpha), [PlanetScale](https://planetscale.com/blog/planetscale-for-postgres-is-generally-available) in 2025 (GA), and this year [TiDB Cloud Starter](https://www.pingcap.com/press-release/tidb-scaile-2026-announcements/) got it in public preview.

## What to watch in 2027 {#watch-2027}

- MySQL 27.1 is planned for January. The [Early Access build](https://blogs.oracle.com/mysql/a-first-look-at-mysql-27-1) already includes [AWS’s BOLT optimization](https://blogs.oracle.com/mysql/an-early-gift-from-aws-for-mysqls-biggest-transactions) for large transactions. Oracle also plans to [backport post-quantum cryptography](https://blogs.oracle.com/mysql/mysql-community-public-meeting-6) to 9.7 and 8.4 in January, if the timing holds.
- Whether native vector indexes move from the development branch into a release, and whether MySQL accepts [Readyset’s proposal](https://readyset.io/blog/november-product-update-2026) to return the GTID set of a consistent snapshot.
- Progress on Oracle’s [plan to make the public `mysql-server` repository the upstream development home](https://blogs.oracle.com/mysql/mysql-community-2026-growing-together).
- How the Steering Committee’s recommendations shape the roadmap.
- MariaDB 13.3 LTS, [planned for May](https://mariadb.com/resources/blog/announcing-yearly-lts-releases-for-mariadb-community-server/).
- How PingCAP’s planned [October 2027 upgrade path](https://www.pingcap.com/blog/tidb-scaile-2026-keynote-tidb-x-ai-agents/) from classic TiDB to TiDB X takes shape.
- How many of this year’s small projects grow into tools people run in production. We’ll keep counting.

For anyone planning upgrades, the next MySQL LTS is [planned as 28.4 in April 2028](https://blogs.oracle.com/mysql/a-more-predictable-mysql-release-model-calendar-versions-lts-and-innovation). So all four series planned for 2027 are Innovation releases, and existing LTS lines keep getting maintenance updates.

## Where we find the news {#news-sources}

We start every issue with [Planet for the MySQL Community](https://planet.oursqlcommunity.org/), which collects ecosystem blogs in one feed. If you blog about MySQL, MariaDB or their tools, add yours there. We also read [Planet MySQL](https://planet.mysql.com/), VillageSQL’s [Village News](https://villagesql.com/blog/), release notes and bug trackers, and discussions on Hacker News, Reddit and LinkedIn. And #news in our [Slack](https://oursqlfoundation.org/resources/community/oursql-foundation-slack/) is always open for your links.

---

Thank you for reading us this year, and for every correction and link you sent. Have a good holiday, may your replicas never lag and your upgrades be boring. See you in 2027!

Maria
