---
title: "Restarting the server dropped calls, and nearly dropped payments"
date: 2026-12-14
summary: "Every deploy of a mobile-money backend refused connections for up to 75 seconds. Fixing that with a gunicorn reload turned up a worse problem: payments running in threads that a deploy would kill halfway."
---

I work on the backend of a mobile-money service. Customers use it over USSD, the `*123#` menus on any phone, and partner systems call its API. It's a Django app under gunicorn, run by Supervisor behind nginx, and every deploy ended with `supervisorctl restart`.

Each deploy, USSD sessions and partner calls failed. This note covers why, the fix, and the more serious problem the fix uncovered.

## Why a restart refuses connections

`supervisorctl restart` stops gunicorn, then starts it. On SIGTERM, gunicorn closes its listening socket at once, then gives workers up to `--graceful-timeout` (75 s here) to finish their requests. Until a new gunicorn has booted, nothing listens on the port, so nginx gets "connection refused" and returns 502.

How long that lasts depends on the slowest request in flight. With nothing in flight, it's a few seconds. With a call to the core-banking system in flight, which can take 60 s, it's most of the 75.

The failed requests never reached Django, so no money moved. But a USSD session that gets an error is gone, and the customer has to dial again from the start.

## Reload instead of restart

gunicorn has a second way to pick up new code: send the master process `HUP`. The master keeps the socket open, boots new workers that import the new code, and tells the old workers to finish what they're doing and exit. New connections wait in the socket's queue for a moment instead of being refused.

```bash
sudo supervisorctl signal HUP web
```

## The process in between

Supervisor wasn't running gunicorn. It was running `uv run gunicorn ...`, and `supervisorctl signal` sends the signal to the process Supervisor started, which was `uv`. Whether `uv` passes `HUP` on depends on its version.

I didn't test it. I pointed Supervisor at `.venv/bin/gunicorn` instead, which removed the question. It also fixed something I hadn't noticed: `uv run` syncs the environment every time it starts, including the dev dependencies that the deploy step had just removed with `--no-dev`. So every restart was quietly reinstalling test tools on the production server.

After the change, `ps --forest` showed the gunicorn master as a direct child of supervisord, with four workers under it.

## The test

I sent `HUP` and read the log. The master kept its pid. Four new workers booted, and the four old ones exited, all in the same second.

The log also had four lines like this:

```
[ERROR] Worker (pid:12345) was sent SIGTERM!
```

They look alarming, but gunicorn 23 logs this at error level for every worker it stops during a reload. It's noise.

## What else the log showed

Just above the reload, one of the old workers had handled a payment. Measured from when the request came in:

| | |
|---|---|
| USSD request arrives | 0.0 s |
| Response sent ("your request is being processed") | 1.1 s |
| Background thread calls the mobile-money provider | 2.1 s |
| Thread finishes and records the result | 4.7 s |
| **Worker exits for the reload** | **5.2 s** |

The request returned in about a second, but the payment itself ran in a background thread, started with `daemon = True` so the request didn't wait for it. Every payment flow worked this way.

`--graceful-timeout` waits for requests, not threads. When a worker exits, Python kills daemon threads on the spot. This payment finished half a second before its worker exited. If the provider had been slower, the thread would have been killed between moving the money and recording it, and someone would have had to reconcile that payment by hand.

This wasn't new. Every `restart` before it had the same risk. The reload just put a payment and an exit close enough together in one log for me to see it.

## The fix: let the threads finish

```python
threading.Thread(target=run_payment, args=[payment_id], daemon=False).start()
```

When a process exits, Python waits for its non-daemon threads. The gunicorn master still kills a worker after `--graceful-timeout`, so a thread stuck on a hung provider can't hold up a deploy for ever.

## How long is long enough

The grace period has to cover the slowest payment that's still legitimate. I added up the timeouts on a withdrawal, the longest flow:

| Step | Worst case |
|---|---|
| Initial delay | 1 s |
| Provider token, then payout | 30 + 30 s |
| Core banking: validate, then post | 30 + 60 s |
| SMS token, then send | 15 + 30 s |
| **Total** | **196 s** |

A normal withdrawal takes a few seconds. But when a provider is hanging is exactly when a cut-off payment is most likely, so I set `--graceful-timeout=200`, and Supervisor's `stopwaitsecs=210` so it doesn't kill gunicorn before gunicorn has finished waiting.

With reloads, the only cost is that old workers stay in memory longer. During a reload, old and new workers run side by side, so the server needs room for twice the workers' memory and database connections.

## The deploy script

The steps went into one script that stops at the first failure: pull, install locked dependencies, run Django's `check` (so code that doesn't import fails before the database is touched), migrate, collect static files, send `HUP`, then wait until a full set of new workers has booted. If the master's pid changes, the reload went wrong, and the script says so.

## What I'd check on any Python web service

- **Who receives the signal.** If Supervisor, systemd or a container runtime starts a wrapper (`uv run`, a shell script), make sure the signal reaches the app, or run the app directly.
- **What runs outside the request.** Graceful shutdown covers requests. Threads, `asyncio` tasks and fire-and-forget work need their own answer.
- **Every timeout in the chain.** The grace period, the process manager's stop timeout and the proxy's read timeout (nginx's default is 60 s) all have to fit the slowest legitimate request.
- **The log around a deploy.** Deploying under real traffic and then reading the log is how I found this.
