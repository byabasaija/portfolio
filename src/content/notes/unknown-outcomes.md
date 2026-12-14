---
title: "When the bank doesn't answer, you don't know if the money moved"
date: 2026-12-14
summary: "A payment call has three answers: yes, no and silence. Why a mobile-money backend never retries a call that went unanswered, and what it does with one instead."
---

I work on the backend of a mobile-money service. A withdrawal touches two outside systems: a mobile-money provider sends the money to the customer's phone, and a core-banking system takes it off their savings account. Either call can time out, or be cut off when a worker is killed during a deploy ([that story is here](/notes/restart-dropped-payments/)).

The obvious fix for a failed call is to retry it. For payment calls, that's how you take a customer's money twice.

## Three answers, not two

A call to another system can come back three ways:

- **Yes.** It worked.
- **No.** It was refused, with a clear rejection.
- **Silence.** The connection dropped, the read timed out, or the process making the call was killed.

Silence isn't a no. The request may have reached the other side and been processed, and only the answer was lost. Code that treats a timeout as a failure, marks the payment failed and lets someone retry it will sooner or later post the same money twice: a customer debited twice, or credited twice at the organisation's expense.

## What the core-banking system actually did

Reading production logs alongside reports from the organisations using the system, we found both outcomes of a cut-off call:

- **It kept the reference without posting.** Every retry under the same reference was refused with "reference already exists", so the payment was stuck: never posted, and impossible to post.
- **It posted, then accepted the same reference again.** The retry went through too, and the same money was posted twice.

So the system's duplicate check, the thing that should make retries safe, couldn't be relied on. Its status lookup didn't help either: it returned the same code for every reference we sent, whether that payment had posted or not.

An idempotency key only protects you if the other side honours it. Here, our side had to assume it wouldn't.

## Tell "never sent" apart from "maybe arrived"

Not every error is silence. Some errors prove the request never left:

- **Never sent:** connection refused, a DNS failure, a timeout while connecting, a malformed URL. Nothing reached the provider, so it's safe to call it a failure.
- **Maybe arrived:** a timeout while waiting for the response, a 5xx, a 2xx body we couldn't read, a worker killed mid-call. The outcome is unknown.

Only an explicit rejection, such as a 4xx from the mobile-money provider or a clear error code from core banking, counts as a no. Everything in the second group is recorded as unknown, never as failed.

## Record the call before making it

The core of the fix is a write-ahead record. Before any posting call goes out, the backend writes an attempt row and commits it:

```python
attempt = record_attempt(payment, status=NO_ANSWER, message="Sent, waiting for a response")
# commit, then call the bank outside any lock
result = call_bank(payment)
attempt.update_from(result)
```

If the answer comes back, the row is updated with it. If the thread is killed, the server restarts or the read times out, the row stays as "no answer". The evidence that a call went out survives whatever happened to the process that made it.

## Never post over an unanswered call

Every path that can post a payment (the thread that runs the payment, the background job that finishes pending ones, a staff member pressing "retry") checks for an unanswered attempt first:

- **If it's recent,** under three minutes old (the longest posting timeout plus a margin), the call may still be in flight. Do nothing and say "in progress".
- **If it's older,** no live process is behind it any more. Mark the payment for a manual check, with the message "No response from the banking system. Check before retrying."

The check runs inside a row lock on the payment, so two paths can't both decide it's safe at once. The bank call itself happens after the lock is released, so a slow bank doesn't hold the lock for a minute.

## Hand the unknowns to a person

A human with access to the core-banking screens can answer the question the API can't: did this post?

So the staff "retry" button changes when a payment is in doubt. It shows a warning ("Retrying a transaction that is already posted will post it twice"), and it won't run until the staff member ticks a box: *"I confirmed in the banking system that this transaction was not posted."* Where the bank allows it, the retry goes out under a fresh reference, because the bank may still be holding the old one.

That's slower than an automatic retry. It's also the only version that can't post the same payment twice.

## Order the two calls so the safe one goes first

For a withdrawal, the backend pays out to the customer's phone first, and posts to their savings account only after the payout succeeds. If the payout is still pending, the posting waits, and a background job finishes it once the provider confirms.

The order matters because the two failure cases aren't equally bad. A savings debit with no payout means the customer lost money and is out of pocket until someone notices. A payout with no posting yet means the organisation is briefly behind, and the system already knows exactly which posting is owed.

## The mobile-money side has its own gaps

The provider's API set limits on how much could be automated:

- **Status lookups only work with the provider's own transaction ID.** If a payout request times out before that ID comes back, the background job has nothing to ask about.
- **Payouts don't send callbacks.** Pay-ins do, but those callbacks aren't signed, so each one is checked against the status API before it's trusted.

A payout with no provider ID stays pending for a person to resolve. A payment is only marked "abandoned" when the backend can prove the provider was never called.

## What I'd do on any payments integration

- **Model silence as its own state.** "Unknown" needs its own value in the database, its own message in the UI, and its own path out.
- **Write before you call.** Record each outgoing call before sending it, so a crash leaves evidence, not a gap.
- **Classify errors by whether the request could have arrived,** not by how they look. A connect timeout and a read timeout look alike and mean opposite things.
- **Test the provider's duplicate check before relying on it.** Send the same reference twice in a sandbox, and read the production logs for what really happens.
- **Automate the knowns and route the unknowns.** Where only a person can find the answer, give them a clear question and make the dangerous button hard to press by accident.
