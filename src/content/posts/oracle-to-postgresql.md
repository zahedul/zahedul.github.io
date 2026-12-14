---
title: 'Moving 40 million rows from Oracle to PostgreSQL'
description: 'How we planned and ran an Oracle to PostgreSQL migration for enterprise ERP platforms, and what I would do differently.'
publishedAt: 2026-12-14
tags: ['PostgreSQL', 'Oracle', 'Migrations', 'Architecture']
isDraft: true
---

> **Draft outline.** Replace each prompt below with your own story, then set `isDraft: false` in the front matter above and update `publishedAt` to publish.

## Why we moved

What pushed the team off Oracle? Licence cost, hosting on AWS, hiring, tooling? Who had to be convinced, and what was the one argument that worked?

## What we were dealing with

- Size of the data: 40M+ records across how many tables and schemas?
- Oracle-specific features in use: sequences, packages, PL/SQL, `NUMBER` precision, `DATE` vs `TIMESTAMP`, empty string vs `NULL`.
- How much downtime the business could accept.

## The plan

How you split the work: schema conversion, data copy, application changes, verification, cutover. What tools you used and which ones you dropped.

```sql
-- Example: replace with a real query you used to compare row counts or checksums.
SELECT table_name, COUNT(*) AS row_count
FROM information_schema.tables
GROUP BY table_name;
```

## What went wrong

The surprises. A data type that didn't map cleanly, a query that was fast on Oracle and slow on PostgreSQL, an index you forgot.

## Results

Before and after: query times, cost, deploy speed, how the team felt about it.

## What I'd do differently

Three things you'd tell another team starting the same migration tomorrow.
