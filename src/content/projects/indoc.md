---
title: indoc
summary: Documentation that fails CI when it stops matching the code.
lang: Go
order: 1
repo: https://github.com/byabasaija/indoc
docs: https://byabasaija.github.io/indoc/
archived: true
---

Docs rot quietly. A function gains a parameter, and the guide that explains it keeps describing the old one until a user hits it. indoc ties every Markdown page to the code it describes, and fails the pull request when the two drift apart.

## How it works

- Each page lists the source files it covers and cites the functions it explains.
- `indoc check` compares the code with what each page was last checked against. A changed signature fails the build and names the page. A changed function body is reported without failing, unless the page is marked strict.
- Comments, formatting, docstrings and private helpers are ignored, so it doesn't cry wolf. Tuned on 100 commits of real history, about 3–4% of commits would have failed CI wrongly.
- Routes, env vars and CLI commands are extracted straight from Django, FastAPI, Express, Next.js, NestJS and Cobra projects, and checked against each framework's own route table.
- Builds a static docs site with search and dark mode.

One binary. No Node, no Python, no API key. A coding agent writes the pages; indoc itself never calls a model.

Design write-up: [A docs check that cries wolf gets switched off](/notes/indoc-false-alarms/).
