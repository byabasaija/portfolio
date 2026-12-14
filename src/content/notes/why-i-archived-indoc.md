---
title: "Why I archived indoc"
date: 2026-12-14
summary: "indoc worked, but nobody needed it. The signals, one last idea tested on 100 real repositories before building it, and what I'd do differently."
---

[indoc](https://github.com/byabasaija/indoc) ties Markdown documentation to the code it describes and fails CI when the two drift apart. The engineering held up: I got its false alarms down to about 4% of commits by replaying real history, and its parsers agree with each language's own compiler (the [accuracy note](/notes/indoc-false-alarms/) has the numbers). Six weeks after I started it, I archived it. This note explains why.

## The signals

- **No users.** No issues or pull requests from anyone else, one star, and 2 views of the repository page in 14 days.
- **Direct feedback.** A builder I showed it to said it wasn't necessary.
- **Where my effort went.** I released 0.1 to 0.8 in four days (17 to 20 November). Most of the releases after the first were about the docs site: landing pages, themes, a GitHub card, publishing to eight frameworks. The check, which was the new idea, barely changed after 0.1. The site competes with Docusaurus and MkDocs, and nobody switches docs tools to try a small project.

So the tool was well built, but I had kept adding features instead of finding out whether anyone needed the core.

## One last idea, tested before building

My guess at the builder's point was that coding agents read the code, so hand-written docs matter less. But agents do read one kind of doc on every session: agent files such as `CLAUDE.md` and `AGENTS.md`. These say things like "run `make test`" or "routes live in `src/api/`", and when the code moves on, the agent follows instructions that are no longer true. A small check for those files looked like a better use of indoc. This time I measured the problem first.

**Method.** I searched GitHub for these files and kept repositories with at least 20 stars, not forks, and pushed to since September: 100 agent files. A script pulled out every command (Make targets, npm, pnpm, yarn and bun scripts, `just` recipes, `go run ./path`) and every path written in backticks or shell blocks, and compared them with each repository. Then I read every flagged line in context to decide whether the file was really wrong.

| | |
|---|---|
| Commands checked | 187 |
| Paths checked | 873 |
| Flags raised | 46, in 20 files |
| **Real problems** | **5, in 5 files** |
| Wrong commands | **0** |

The five real problems were moved or missing folders. The other 41 flags were wrong, and almost all needed someone to read the sentence to rule them out:

| Why the flag was wrong | Flags |
|---|---|
| The path is in another repository ("the toolkit's `docs/user/API_CATALOG.md`") | 13 |
| A placeholder or example (`include/yojimbo_X.h`, "e.g. `docs/design.md`") | 7 |
| The file says it's gone ("`transport/wing/` was removed in v1.3.0") | 5 |
| Not a path at all (package export names, data keys) | 5 |
| A Git submodule | 4 |
| Not created yet, or written at runtime ("create it when needed") | 4 |
| A command run from a subfolder ("from `site/`: `npm run dev`") | 3 |

Those numbers came after tightening the rules. A path needs a slash and an existing top folder, and placeholders and build folders are skipped. An earlier version raised 209 flags on 61 files, so the strict rules also miss some real problems. This is one snapshot, labelled by me.

## The decision

- **The problem is rare.** 5% of files had a wrong path, and none had a wrong command.
- **It's cheap when it happens.** An agent that looks for a moved file usually finds out at once and searches for it.
- **A simple check would cry wolf.** About 9 in 10 of its warnings would have been wrong. Telling them apart needs a language model, and the agent reading the file already is one.

The builder was right. I archived indoc instead of growing it. The code, releases and [docs](https://byabasaija.github.io/indoc/) stay up for anyone who wants to build on them.

## What I'd do differently

- **Measure the problem before building the tool.** The agent-file check took an hour to rule out. I spent two weeks on indoc's first release before asking whether anyone needed it.
- **Find users before adding features.** Every release after the first made indoc bigger without telling me whether it was useful.
- **Treat finishing as an outcome.** A finished, archived project with honest numbers is better evidence than a repository that claims to be active and isn't.
