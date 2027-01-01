---
title: "AI Email Agent"
summary: "Python script that reads unread Gmail, summarizes and categorizes it with an LLM, and posts a daily brief to Discord."
date: "Apr 28, 2026"
order: 4
draft: false
tags:
  - Python
  - Groq API
  - IMAP
  - Discord Webhooks
repoUrl: "https://github.com/LordDxnte/AI-Email-Agent"
---

**Problem:** checking an inbox all day to find the few emails that matter.

- **Read:** connects to Gmail over IMAP and collects the sender and subject of up to 10 unread emails.
- **Summarize:** sends them to Llama 3.1 on Groq, through LiteLLM, to be summarized and categorized.
- **Deliver:** posts the result to a Discord channel through a webhook as a daily brief.

It was my first take on email triage. [triage-api](/projects/triage-api) takes the idea further, with a database, validated output and automated tests.
