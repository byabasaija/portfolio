---
title: "Keeping the AI out of the chat server: ChatAPI's bot webhook"
date: 2026-04-13
summary: "How ChatAPI splits an AI chat between the messaging server and your app, so retrieval, customer data and human handoff stay under your control."
---

[ChatAPI](https://github.com/byabasaija/chatapi) is a self-hosted messaging server for apps where an AI model takes part in the conversation. It has to answer one question for every AI chat: which parts belong to the chat server, and which belong to your app?

My answer is that the chat server owns delivery and the app owns knowledge. This note shows how that split works, using a chat widget I ran on my old portfolio as the example.

## The split

ChatAPI does what every chat needs and nothing app-specific:

- WebSocket connections, message storage, history, presence and offline queues.
- Calling the model and streaming its reply to everyone in the room.

Your app does what only it can know:

- Who the user is: it signs the JWTs that ChatAPI verifies.
- What the bot should know right now: retrieval, customer records, rules.
- Whether the bot should answer at all.

The two meet at a single webhook.

## The webhook

When someone posts in a room with a bot in it, ChatAPI POSTs a `bot.context` event to your app before calling the model. The event carries the new message and the room's last 20 messages:

```json
{
  "type": "bot.context",
  "bot_id": "...",
  "room_id": "...",
  "message": { "content": "What does Pascal work on?", "sender_id": "visitor-42" },
  "history": [{ "role": "user", "content": "What does Pascal work on?" }]
}
```

Your app replies with one of two things:

```json
{ "system_prompt": "You answer questions about ... CONTEXT: ..." }
```

```json
{ "skip": true }
```

With a system prompt, ChatAPI calls the model and streams the reply token by token as `message.stream.start`, `message.stream.delta` and `message.stream.end` events. With `skip`, nothing happens: no model call and no events.

## Why the prompt comes from your app

The obvious alternative is to give the chat server your documents and let it do retrieval. I chose not to, for three reasons.

- **Your data stays where it already lives.** Retrieval might mean a vector search, a SQL query against the customer's orders, or both. The chat server doesn't need a copy of any of it.
- **Retrieval can change without touching the chat server.** For the portfolio widget I used BM25 keyword search over 23 chunks of my own writing. At that size, embeddings add a network call and a dependency without improving results. A bigger app could switch to embeddings, and ChatAPI wouldn't notice.
- **The prompt is rebuilt for every message.** It can reflect anything the app knows at that moment, such as the user's plan, an open ticket or a feature flag.

## Human handoff with `skip`

The widget had a "Talk to Pascal" button. Clicking it marked the room as escalated in my app's data. From then on, my webhook returned `{"skip": true}` for that room. The bot went quiet, I opened a dashboard, and I replied in the same room over the same WebSocket. The visitor never switched channels or lost the conversation.

The escalation state lives in the app, not in ChatAPI, so the app can apply any rule it likes: business hours, VIP customers, or "the user typed 'human'".

## Failing safely

Two failure rules matter more than the happy path.

- **If the webhook fails or times out (10 seconds), the bot stays silent.** If the app can't say what the bot should know, a confident answer from a bare model would be worse than no answer.
- **The reply is stored only once streaming completes.** If the model call fails halfway, ChatAPI broadcasts `message.stream.error`, and the room's history never holds half a message.

## Where the time goes

The widget's latency from a visitor's message to the first streamed token:

| Step | Time |
|---|---|
| Message reaches ChatAPI | ~50 ms |
| Webhook and BM25 search | ~10 ms |
| Model's first token (OpenRouter) | 400–800 ms |
| **Total** | **~500–900 ms** |

Retrieval was a rounding error. The model's time to first token dominated, so the split costs almost nothing.

I've since removed the widget to keep my site static. ChatAPI and its docs are at [docs.chatapi.cloud](https://docs.chatapi.cloud/).
