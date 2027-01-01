---
title: "triage-api"
summary: "Async FastAPI backend that takes in emails, tickets and webhooks, then uses an LLM to set priority, summarize and draft replies."
date: "Jan 1, 2027"
order: 1
draft: false
tags:
  - Python
  - FastAPI
  - Pydantic v2
  - SQLAlchemy 2.0
  - PostgreSQL
  - Groq API
  - Docker
image: "/images/triage-api.webp"
imageAlt: "triage-api dashboard with messages grouped by priority and one open with its AI summary"
demoUrl: "https://lorddxnte.github.io/triage-api/"
demoLabel: "Dashboard demo"
repoUrl: "https://github.com/LordDxnte/triage-api"
---

**Problem:** support emails, leads and webhooks all land in one pile, and the urgent ones get read last. triage-api works out what each message is, how urgent it is and how to answer it.

## Architecture

The API stores an event and responds straight away. Triage then runs in a background task, and the result is saved back to the event.

- **Stack:** Python, FastAPI, Pydantic v2, async SQLAlchemy 2.0, Alembic, SQLite or PostgreSQL, Groq API, Telegram Bot API, pytest, Docker.
- **Two databases, one codebase:** SQLite for quick local runs and PostgreSQL as the server database, with Alembic migrations for both.

## Key features

- **Idempotent ingestion:** each event has a key that is unique per source. A database constraint blocks duplicates, even when two requests arrive at the same moment.
- **Validated LLM output:** Groq replies in JSON mode, and every reply must pass a Pydantic schema. Temporary errors are retried with backoff, and lasting ones are stored on the event.
- **Crash recovery:** workers claim events atomically, and a recovery loop picks up any event whose triage was interrupted.
- **Rate-limit handling:** when the LLM's daily limit is hit, triage pauses and events stay queued instead of failing.
- **Learns from corrections:** moving a message to another group guides how later messages are sorted.
- **Alerts and inbox:** high and urgent events can trigger Telegram alerts, and a read-only watcher can triage a Gmail inbox.

## Testing

112 automated tests run in GitHub Actions against both SQLite and PostgreSQL. The same pipeline builds the Docker image and smoke-tests it.

The demo shows the dashboard on sample data in your browser. The backend itself runs locally or in Docker.
