---
title: "Sanctum Ledger"
summary: "Lightweight desktop finance and savings tracker built with Tauri v2 and Rust, using the system WebView instead of bundling Chromium."
date: "Jan 1, 2027"
order: 2
draft: false
tags:
  - Tauri v2
  - Rust
  - JavaScript
  - Tailwind CSS
  - Chart.js
image: "/images/sanctum-ledger.webp"
imageAlt: "Sanctum Ledger overview with an eclipse showing budget used, balances, spending charts and a savings goal, on sample data"
repoUrl: "https://github.com/LordDxnte/sanctum-ledger"
---

**Problem:** most budgeting apps want an account, a subscription or a few hundred megabytes of bundled browser. Sanctum Ledger is a small native app that keeps your money records on your own computer.

## Architecture

- **Stack:** Tauri v2, Rust, HTML and JavaScript, Tailwind CSS, Chart.js.
- **System WebView:** the interface runs in the WebView that ships with the operating system, so the Windows installer is only a few megabytes.
- **Rust persistence over IPC:** two Tauri commands load and save the ledger as JSON in the OS app data directory. In a plain browser, the same interface falls back to `localStorage`.
- **Safe saves:** Rust writes to a temporary file, swaps it in and keeps the previous version as a backup. A damaged file is set aside and the backup restored, and unit tests cover each case.
- **Works offline:** styles, fonts, icons and the chart library are all bundled with the app.

## Key features

- **A living eclipse:** the moon covers the sun as the month's budget is spent, reaching a total eclipse when it is exceeded. Animations pause when another window is in front, and can be turned off.
- **Budgets and goals:** monthly limits per category, plus savings goals with progress tracking.
- **Month by month:** step through past months, with a spending breakdown and a six-month chart of income and expenses.
- **Edit and undo:** fix any entry later, and undo a delete, import or reset.
- **PKR and USD:** switch the currency symbol at any time.
- **Backups:** export to JSON or CSV, and restore from JSON.
- **Five Oath themes:** a gothic interface inspired by *Eclipse of the Order*.

Built and packaged for **Windows**. Tauri also supports Linux, and the README covers building it there from source.
