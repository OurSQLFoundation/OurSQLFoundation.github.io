---
title: "November at OurSQL Foundation: DuckDB Day, Webinars, and a Shared Booth at FOSDEM"
description: "A recap of November 2026: our first conference, DuckDB × MySQL Day, three webinars with recordings, a booth at FOSDEM 2027 that we are sharing with small MySQL ecosystem projects, and the M-Ecosystem devroom we are co-organizing."
date: 2026-11-30
tags:
- Recap
author: "Maria Nesterova"
author_page: "/resources/member-directory/maria-nesterova"
image: "cover.jpg"
hero_image: false
---

November was our busiest month so far. We ran our first conference, hosted three webinars, and got some good news from Brussels: we will have a booth at FOSDEM 2027. And we are not going there alone.

## DuckDB × MySQL Day: done, and recorded

On November 17 we ran our first conference. One afternoon, eight talks, one question: can DuckDB finally make analytics on MySQL boring?

We heard three different ways to bring DuckDB inside the MySQL world: in [AliSQL](/resources/software/alisql/) (Zongzhi Chen), as a [VillageSQL](/resources/software/villagesql/) extension (Dominic Preuss), and as a [MariaDB](/resources/software/mariadb-server/) storage engine (Roman Nozdrin). We also heard two ways to keep it next door: analytical replication with [dbtrail](/resources/software/dbtrail/) (Daniel Guzmán Burgos) and DuckDB inside [ProxySQL](/resources/software/proxysql/) (René Cannaò). Vadim Tkachenko opened with twenty years of bolting analytics onto MySQL. Peter Zaitsev explained columnar databases to MySQL old timers. Evgeniy Patlan closed the day with an independent benchmark.

Thank you to all speakers and everyone who came and asked questions. Projects that usually compete for the same users shared one stage for a day, and that is exactly what a vendor-neutral foundation is for.

[Watch the recordings →](/events/duckdb-mysql-day/)

## Three webinars you can watch now

If you missed them live, all three have recordings and slides:

- **[Beyond the Proxy: The Expanding ProxySQL Ecosystem](/community/webinars/beyond-the-proxy-proxysql-ecosystem/)** (Nov 3). René Cannaò and Alkin Tezuysal on ProxySQL beyond proxying: PostgreSQL support, DuckDB, the cloud, and where Orchestrator and dbdeployer fit in.
- **[What Happened to the MySQL Query Cache?](/community/webinars/mysql-query-cache/)** (Nov 18). Marcelo Altmann of Readyset on why the old Query Cache fell apart, and how a transparent cache can keep reads fast *and* correct.
- **[Stop Hand-Tuning MySQL](/community/webinars/autopilot-mysql-kubernetes-operator/)** (Nov 24). Kate Obiidykhata of Percona on Autopilot Mode in the Percona Operator for MySQL: the config follows your pod's resources, so you don't have to.

## FOSDEM 2027: we got a booth, and we are sharing it

Good news: FOSDEM accepted our booth. OurSQL Foundation will be in Brussels on **January 30–31, 2027**.

We did not want a booth only about ourselves. At Percona Live Amsterdam we tried something different: we [gave our booth to smaller projects](/blog/mysql-ecosystem-spotlight-recap/), and it worked really well. So we are doing it again, on a bigger stage.

We are inviting **up to five open source MySQL-compatible projects** to share the booth with us. Tools, connectors, proxies, storage engines, extensions: anything that lives in the ecosystem, built by a team or by one person. Each selected project gets:

- **a place at our booth** to demo, show their work, and meet users
- **up to $1,000 of support** for marketing materials, swag, or part of the travel: the project decides what helps most

Small and young projects are especially welcome. This is exactly who we want to help: the projects that do great work but don't have a marketing budget.

**Applications close today, November 30.** If you build something in the ecosystem, there is still time. We will contact every project that applies.

[Read the details and apply →](/blog/fosdem-2027-booth-call-for-projects/)

## The M-Ecosystem devroom

FOSDEM news number two: we are co-organizing **The M-Ecosystem** devroom together with MySQL, MariaDB, Percona, and VillageSQL. It's the old "MariaDB, MySQL & Friends" devroom with a wider door: database servers, but also storage engines, connectors, proxies, and tools.

- **When:** Sunday, January 31, 2027
- **Where:** ULB Solbosch campus, Brussels

The call for proposals closed on November 29. Thank you to everyone who submitted. The program committee is reviewing now, and we will share the schedule as soon as it's ready.

[More about the devroom →](/blog/m-ecosystem-devroom-fosdem-2027/)

## People Behind MySQL: two new interviews

This month we talked to two people who know MySQL very well. Both are a bit critical, and both are more hopeful than they were a year ago.

### Vinicius Grippa: "MySQL is not dead, but it needs physiotherapy"

In January, Vinicius publicly asked whether MySQL was dead. Ten months later we asked him again. Vinicius spent years in Percona Support, works at [Readyset](/resources/software/readyset/) today, maintains [MyFlames](/resources/software/myflames/), and helps run the MySQL community in Brazil. We talked about:

- why he splits the blame for production problems half and half between MySQL and the teams using it
- the one thing he would put on the MySQL roadmap: a core that is open enough for extensions and AI work, so projects like VillageSQL can plug in
- why AI agents writing SQL will need DBA agents on the other side
- how MySQL Brazil grew from small meetups to a 180-person conference with three tracks
- his advice to junior engineers: don't treat MySQL vs Postgres as a political choice, learn both

His answer to the January question: not dead, and not close to dead anymore, but it needs a lot of physiotherapy.

[Read the interview →](/blog/vinicius-grippa-interview/)

### David Stokes: "Nine times out of ten, it's MySQL"

David has been part of MySQL's story under every owner: MySQL AB, Sun, and Oracle, where he spent about a decade on the MySQL Community team with lefred. Today he works at DBeaver, a tool that connects to more than 170 databases, so he sees the whole market. We talked about:

- what it was like to live through the Sun and Oracle deals in about fifteen months
- why he left Oracle when HeatWave became the main focus, and why he is less pessimistic now
- Postgres as "free as in puppy": free to get, with ongoing costs to keep it running
- whether many MySQL forks mean more choice or more fragmentation
- why the database should be the source of truth again, especially with AI agents in the picture

There is also a video version of this one. And his advice to us for our first year: "Deliver, deliver, deliver. Be at FOSDEM and talk about what you are doing." We are working on it.

[Read or watch the interview →](/blog/david-stokes-interview/)

## Coming up in December

Two webinars next week:

- **[MySQL + Vitess @ Slack](/community/webinars/mysql-vitess-slack/)** — Dec 2 · Eduardo Ortega Urrego on running tens of thousands of MySQL shards behind Vitess for more than a billion messages a day. [Read the preview](/blog/mysql-vitess-slack-webinar-preview/) · [Register](https://us06web.zoom.us/webinar/register/WN_yzIQvwVHQMa0Vu011xkT3A)
- **[What Is the Fastest Database?](/community/webinars/fastest-database-hammerdb/)** — Dec 3 · Steve Shaw, creator of HammerDB, on open benchmarking you can trust, and what's new in HammerDB v6.0. [Register](https://us06web.zoom.us/webinar/register/WN_vxFUnMo2T8W82JYzm9j8fA)

Both at **10:00 AM ET · 16:00 CET**.

---

Will you be at FOSDEM? Tell us in our [Slack](https://join.slack.com/t/oursqlfoundation/shared_invite/zt-480k6h62a-t0HalCPwvXUC_lpd4aNylA), we would love to meet you in Brussels.
