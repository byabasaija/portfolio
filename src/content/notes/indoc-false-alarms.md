---
title: "A docs check that cries wolf gets switched off"
date: 2026-11-17
summary: "indoc fails CI when documentation stops matching the code. Getting its false alarms from 43% of commits down to about 4%, by replaying real history."
---

Docs go stale quietly. A function gains a parameter, and the guide that explains it keeps describing the old one until a user hits it. [indoc](https://github.com/byabasaija/indoc) ties each Markdown page to the code it cites and fails CI when the two drift apart.

Detecting that code changed is easy. The hard part is not failing on changes that don't matter. A check that blocks pull requests for nothing gets acknowledged without being read, then switched off. This note is about how I measured indoc's false alarms on real history and tuned the rules until the check was worth keeping.

## What real code changes look like

Before writing any rules, I classified every change in a production Django API: 411 commits and 1,072 changes to non-test source files.

| Change kind | Share |
|---|---|
| Function bodies only | 67% |
| Signatures, routes, environment variables | 29% |
| Whitespace or comments only | 3.5% |

87% of commits touched source code. If any change to a page's files made the page stale, nearly every commit would fail CI. So indoc compares symbols, not files, and has two levels:

- **Stale:** something a reader relies on changed, such as a cited function's signature. The check fails.
- **Drift:** something changed underneath, such as a function body. It's reported, and the check passes.

## Two hashes per function

A page cites the functions it describes, such as `checkout/views.py::create_order`. For each citation, indoc stores two hashes in a lock file that is committed with the docs:

```json
"tools/replay/main.go::main": {
  "surface": "d9d99ddd4952251a",
  "body": "f6f9367267a81972",
  "raw": "f4f046bf256d7592",
  "hasher": "go/2"
}
```

- **Surface** is the decorators and the signature, up to the body. In Django or FastAPI a route lives in a decorator, so a changed route is a surface change.
- **Body** is everything inside.

Both are computed from parse-tree tokens, not text. Reformatting a file or editing a comment changes neither hash. `indoc check` recomputes the hashes and compares them with the lock. A changed surface makes the page stale, and a changed body is drift.

## Replaying 100 commits

Rules that sound right can still be wrong, so I tested them against history. I wrote seven pages for the same Django codebase the way a coding agent would write them, three of them marked `strict` (their exact behaviour matters, as with webhooks or partner APIs). Then a replay tool walked 100 consecutive commits, ran `check` at each one, and re-recorded flagged pages the way a developer would.

There were two targets:

- **Few false blocks:** at most 5% of commits fail with nothing wrong in the docs.
- **Precision:** at least 80% of 20 randomly sampled flags point at a real problem.

| Iteration | Rule change | Commits failing | Sampled precision |
|---|---|---|---|
| 1 | Initial rules | 43% | not sampled |
| 2 | Ignore docstrings and logging calls; a class citation covers its interface, not every method body | 30% | 10/20 |
| 3 | Ignore trailing commas; a cited body change is drift unless the page is `strict` | 20% | **17/20** |
| 4 | Changes to private helpers are drift | **17%** | ≥ 17/20 |

The first version failed on 43% of commits, mostly on noise: a reworded docstring, an added log line, or a trailing comma from a formatter. Each iteration removed one class of noise and was measured again, and the sampled precision is what kept the changes honest. Iteration 2 cut failures but half its flags were still wrong. Iteration 3 fixed that.

Of the 17 commits that still failed, about 3 or 4 had nothing really wrong, so **roughly 3–4% of commits would have blocked CI wrongly.** The rest were real. A page still described a security check that had been removed. A validation rule changed. New endpoints and error responses appeared. A restructure moved files a page covered.

One target was missed on the way. My first goal was for at most 15% of commits to fail at all. Four iterations got to 17%, and most of the remaining failures were real problems. I recorded the miss in the roadmap rather than tune the test until it passed.

## Trusting the parser everything rests on

Every hash depends on knowing exactly where each function starts and ends. indoc parses Python and TypeScript itself with tree-sitter, so it never needs your project's runtime installed. A parser that's slightly wrong would make every number above meaningless, so I compared each one with the language's own compiler, symbol by symbol:

| Language | Compared with | Result |
|---|---|---|
| Python | CPython 3.13's `ast` | 34,120 of 34,121 files agree (454,837 symbols) |
| JavaScript and TypeScript | The TypeScript compiler | all 56,396 symbols in 9,436 files agree |
| Go | Go's own `go/parser` | exact by construction |

The one Python file that disagrees is CPython's compiler stress test.

## What I'd keep for any check that can block a merge

- **Measure the false alarm rate before shipping.** Replaying real history turned a 43% failure rate into one worth keeping.
- **Use two levels, not one threshold.** "Fails" and "reported" let the check be strict about interfaces without being noisy about implementations. Pages that need it can opt into the stricter level.
- **Sample the flags by hand.** The failure rate alone would have accepted iteration 2, where half the flags were wrong.
- **Version your hashing rules.** Every lock entry records which parser and rules produced it (`"hasher": "go/2"`). After an upgrade, if a file's bytes are unchanged nothing is reported. If they changed, it's drift, never a fake stale. An upgrade never fails anyone's CI.

The method and the commands to rerun every measurement are on indoc's [accuracy page](https://byabasaija.github.io/indoc/concepts/accuracy/).
