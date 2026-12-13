---
title: ChatAPI
summary: A self-hosted messaging server for apps where an AI model takes part in the conversation.
lang: Go
order: 2
repo: https://github.com/byabasaija/chatapi
docs: https://docs.chatapi.cloud/
archived: true
---

ChatAPI handles the plumbing of chat: real-time delivery, history, presence and typing indicators. When someone messages a room with a bot in it, ChatAPI asks your backend for the prompt, calls the model and streams the reply back token by token.

## Why

Adding AI to a chat product usually means stitching together a chat vendor, an LLM SDK and your own glue code. ChatAPI is one binary that does all three, and your backend keeps control of context, data and escalation.

## How it works

- Users connect over WebSocket. Your backend signs the JWTs and ChatAPI verifies them.
- Before each model call, ChatAPI sends your backend the new message and recent history. Your backend returns the system prompt, so retrieval and customer data stay on your side.
- Return `{"skip": true}` instead, and the bot stays quiet while a human takes over the same conversation.
- Replies stream as start, delta and end events. A reply is stored only once streaming completes, so history never holds half a message.
- Offline users get their messages queued, plus a webhook for push notifications.
- SQLite is built in. Swap to PostgreSQL or Redis by implementing one interface.

Design write-up: [Keeping the AI out of the chat server](/notes/chatapi-bot-webhook/).
