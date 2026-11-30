---
title: "A Billion Messages a Day: How Slack Keeps MySQL and Vitess Running"
description: "Slack runs tens of thousands of MySQL shards behind Vitess for more than a billion messages a day, with automation doing almost all of the operational work. A preview of the December 2 webinar with Eduardo Ortega Urrego."
date: 2026-11-30
tags:
- Webinar
author: "Maria Nesterova"
author_page: "/resources/member-directory/maria-nesterova"
image: "cover.png"
hero_image: false
---

Here is a sentence I did not expect to hear from a database engineer:

> We don't operate the database server fleet. We try to not interact with it as much as we can.

It comes from [Eduardo Ortega Urrego](/resources/member-directory/people/eduardo-ortega-urrego/), Staff Software Engineer on the Datastores team at Slack. On **December 2** he will explain on our webinar how that works.

## The numbers first

Slack sends more than a billion messages a day. Behind it:

- tens of [Vitess](/resources/software/vitess/) keyspaces, some of them very large
- **tens of thousands of shards**, and every shard is a MySQL replica set (to be precise, [Percona Server for MySQL](/resources/software/percona-server-for-mysql/))
- tens of thousands of application servers talking to all of this
- **tens of millions of queries per second**

And it is not only people anymore. Agents talk to people in Slack, and agents talk to other agents. Eduardo expects this to scale a lot faster than people talking to people.

At this size something is broken every day. Eduardo says it's not one failure a day, it's more like tens. A process crashes. AWS decides your instance is too old and has to go. Backups, patches and upgrades also never stop. If every one of those needs a human, the team never sleeps.

## Vitess is not the whole answer

Vitess gives you sharded MySQL. Eduardo is very honest about what it does *not* give you at Slack's scale. There is no automatic shard balancing. Vitess is supposed to make sure every shard always has a primary, but Slack hit cases where this did not happen reliably enough, so they built a plan B. A reshard is a long list of steps, and sometimes you have to wait for one step to finish before the next.

So Slack built a whole layer around Vitess: in-host agents, workflows that replace hosts, reshard and change schemas, a capacity planner that reads millions of metric points, and something called **Conductor**. Other tools flag problems, and Conductor picks the right fix for each one, watches it run, and pages a human only when the automation fails and the problem is critical enough.

What I like most is the guardrails. Even automation can go wrong, so it needs limits too. For example: what should automation do when it suddenly wants to replace many more hosts than usual? Eduardo has an answer for that.

## The application is the other half

The part that surprised me more is the application side. Most of us think about overload from inside the database. Slack also works on the client side, so that the application doesn't take the database down when traffic spikes.

Some things Eduardo will talk about:

- a proxy that sits next to the application and speaks MySQL on one side and gRPC on the other. It keeps spare connections open, and only one of them serves queries. Why?
- a way to **test a new MySQL version or config change on real production traffic**, compare results and latency, without affecting customers
- a circuit breaker based on client-side throttling from the Google SRE book. Slack decided it reacts too late, so they built an overload monitor that warns the application *before* errors start. Eduardo openly says it worked well in some cases and not so well in others.
- and a newer mechanism inside VTTablet, still a work in progress, with a funny name. I will not explain the joke here. Come and hear it from him.

## Why you should come

If you run Vitess, or plan to, this is a rare chance to hear what operating it at a really large scale costs, and which parts you will have to build yourself. If you run plain MySQL, I think you will still find ideas you can use on Monday: the guardrails, the "check before acting" rule, owning how your application connects to and uses the database.

At the webinar there will be time for the details and for your questions.

**December 2, 2026 · 10:00 AM ET / 16:00 CET · online**

[**Register here**](https://us06web.zoom.us/webinar/register/WN_yzIQvwVHQMa0Vu011xkT3A) · [Webinar page](/community/webinars/mysql-vitess-slack/)
