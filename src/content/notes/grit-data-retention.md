---
title: "Deleting data on a schedule without breaking a promise"
date: 2026-11-27
summary: "Adding per-resource data retention to grit, a Go framework: two merged PRs, one rule behind every edge case, and a bug I shipped and then fixed."
---

Privacy policies make promises like "messages are deleted after 90 days". [grit](https://github.com/MUKE-coder/grit), a Go and React framework, had a trash bin, GDPR erasure and a weekly audit-log prune. None of them could keep that promise. [Issue #260](https://github.com/MUKE-coder/grit/issues/260) asked for it:

```bash
grit generate resource ChatMessage --fields "body:text,attachment:file" --retain 90d
```

I built it in two pull requests, [#310](https://github.com/MUKE-coder/grit/pull/310) and [#312](https://github.com/MUKE-coder/grit/pull/312). This note covers the decisions that mattered, and a bug I merged in the first one and fixed in the second.

## Read the codebase before proposing anything

Before writing code I went through how trash, erasure and the audit prune work, and generated a test project to see what grit actually produces. Erasure already had a good pattern: a resource registers itself in its own model file. I proposed the same for retention:

```go
func init() { retention.Register(&ChatMessage{}, 90*24*time.Hour) }
```

Because the policy lives in the model file, `grit remove resource` deletes the policy along with the model. Nothing needs a matching removal step, so nothing can be left behind. One nightly job, `retention:sweep`, goes through everything registered and hard-deletes expired rows 500 at a time.

The maintainer's reply was "just create 2 PRs". The design choices were mine to make, so I made them visible in the PR descriptions, where they could be reviewed.

## Reuse the delete path, don't write a second one

In the issue I had said files would be deleted before their rows. While building it, I found that grit's trash already purges rows carefully. It releases each row's uploads, and a nightly orphan sweep deletes them, including image renditions and kept originals, while sparing any file that another record still uses. A comment in the code warns against a second copy of those rules.

So retention calls the same `purge`, and the PR says plainly that this departs from what I'd promised, and why. Files go about 15 minutes after their rows, the same night. The maintainer singled this one out:

> This is the call I would have most wanted you to get right and you did, for the reason you give. The file rules are genuinely subtle (…) and a second copy is a second place for them to drift.

## One rule behind every edge case: never delete early

A retention window is a promise about the latest a row can survive. A row that stays a night too long can be swept the next night. A row deleted early is gone, and the promise is broken. That rule decided every edge case:

- **Months and years are refused.** "1 month" read as 30 days deletes early in every 31-day month. Windows are days, weeks or hours.
- **Combinations that would be silently ignored are refused.** On a desktop project, the generator stops before it reads the flag, so `--retain` would be accepted and never enforced. Refusing it is better than a promise nobody keeps.
- **Trees keep the parent.** In a category tree a parent is always older than its children. When "Electronics" expires but "Cameras" hasn't, the sweep could delete the young child, move it up a level, or keep the parent. I put the three options to the maintainer, and he chose to keep the parent until its last child expires, because it's the only option that never deletes anything early.

## The bug I merged, and fixed in the next PR

The second PR added retention for records with lines (an invoice and its items) and for trees, which meant thinking hard about rows the database refuses to delete because another row still points at them. That's how I found a bug in my own merged code.

In #310, a refused row failed its whole page of 500. Pages were read in id order, so one invoice still referenced elsewhere held back the 499 rows behind it, and every page after those, every night, for ever. The docs said "the rest of the sweep carries on". It didn't.

The fix in #312 has two parts:

- **A refused page is retried one row at a time.** Only the refused rows stay, and they are reported.
- **Pages are read by position, not with an exclusion list.** Each page starts after the last id seen (`id > last`), instead of `NOT IN (...)` over every refused id. Thousands of refused rows then don't slow the query down or break it.

Each page also runs in one transaction. If a new line is added to an invoice in the middle of the sweep, the database refuses the invoice, and its already-deleted lines roll back with it. A record never survives without its lines.

The maintainer checked the fix by reverting it. Without it, one test left all 3 records, and another left 602 where 600 were expected.

## Tests that would catch the wrong thing

Retention bugs are silent: nothing crashes, and data just stays or goes. So the tests had to prove they could fail.

- **Check the safety net is on.** SQLite only enforces foreign keys when asked. The tests first assert that enforcement is on and that the keys exist. Without that, a sweep that deletes in the wrong order would pass.
- **Break it on purpose.** I broke the sweep three ways (skipping lines, treating a tree as a flat table, and judging a tree's lines by their node's age alone). Each broken version had to fail a test.
- **Chase the flake.** One test failed 2 times in 30. The test helper migrated tables in Go's random map order, and SQLite only creates the foreign key when the tables are migrated in the right order. After migrating them in one call, 60 runs in a row passed.
- **Say what wasn't tested.** I ran everything on SQLite only, and the PR says so.

## What I'd do on any open-source PR

- **Read the code and generate real output** before proposing a design.
- **Say where you departed from your own plan,** and why, in the PR description.
- **Ask design questions as options,** each with its consequence. It's quick for a maintainer to answer, and it shows you've done the thinking.
- **Leave the release ritual alone.** I suggested changelog entries in the PR descriptions and left the changelog and version bump to the maintainer.
- **Report what you find along the way.** While reading erasure, I found that erasing a user could leave files attached to their records in storage, when someone else had uploaded those files. Nobody had reported it, so I filed it as [#311](https://github.com/MUKE-coder/grit/issues/311).

Both PRs were merged, and the feature shipped in v3.582.0. The maintainer's comment on #310:

> Merged. Thank you, this is a genuinely good first contribution and the write-up made reviewing it quick.
