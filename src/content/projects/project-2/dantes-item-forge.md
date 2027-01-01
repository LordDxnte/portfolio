---
title: "Dante's Item Forge"
summary: "Small desktop app that asks an LLM on Groq for the best weapons, armor and items in a given game."
date: "Apr 28, 2026"
order: 5
draft: false
tags:
  - Python
  - Groq API
  - PyWebView
repoUrl: "https://github.com/LordDxnte/dantes-item-forge"
---

**Problem:** finding a good build means digging through wikis and tier lists.

- **Desktop interface:** a dark-mode window built with PyWebView, so no browser tab is needed.
- **Local proxy:** requests go through a small Python `http.server` bound to `localhost`, which keeps the API key out of the interface code.
- **Fast answers:** a Llama model on Groq suggests items for the game you enter.
- **Packaging:** can be built into a single executable with PyInstaller on Windows and Linux.
