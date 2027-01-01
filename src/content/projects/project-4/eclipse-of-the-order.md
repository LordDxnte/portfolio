---
title: "Eclipse of the Order"
summary: "Completed 2D dark-gothic action game in Python with posture-based combat, a persistent world and Windows and macOS builds."
date: "Jan 2027"
order: 3
draft: false
tags:
  - Python
  - Pygame-CE
  - Metroidvania
  - Systems Architecture
image: "/images/crimson-nave.webp"
imageAlt: "Crimson Nave area in Eclipse of the Order"
demoUrl: "https://eclipse-of-the-order.vercel.app/"
demoLabel: "Game website"
---

> *Five were sent before you. The grave next to yours is empty.*

![Crimson Nave — Eclipse of the Order](/images/crimson-nave.webp)

*Eclipse of the Order* is a dark 2D soulslike metroidvania — a hard, hand-to-hand action RPG set in a connected gothic world. You play as a Reaper dug out of the earth to break five oaths, climb the Spire, and end the queen who chained the sun. Completed for **Windows** and **macOS** and preparing for **Steam** release, the game was independently reviewed as an *"incredible game"* with strong sales potential.

## World, Combat & Content

- **Connected Gothic World:** **59 rooms across 10 areas**, built for deliberate exploration, routing, and atmospheric progression.
- **21 Bosses:** **13 main bosses and 8 mini-bosses** built around Sekiro-style posture combat: dodge, parry, break their guard, and execute.
- **Classes, Weapons & Magic:** **6 playable classes**, **20 weapons** with their own unique executions, and **20 spells across 5 schools of magic**.
- **Deep Progression & Replayability:** **Skill trees**, **boss powers**, **New Game+**, and an **endless mode**.
- **Choice-Driven Endings:** **5 distinct endings** shaped by the choices you make across your run.
- **Full Input Support:** Supports **keyboard, mouse, and controller** play.

## Technical Architecture

- **Persistent World State:** opened doors, shortcuts, defeated bosses and story choices carry across the whole connected map and its saves.
- **Custom Python Engine:** Engineered in **Python** and **pygame-ce** with roughly **64,000 lines of custom engine code**.
- **Decoupled Game Loop:** **Fixed 60-step game logic** paired with smooth rendering at higher frame rates for consistent physics and crisp combat timing.
- **Automated Full-Game Testing:** Built **automated end-to-end tests** that play the entire game from start to ending.
- **Asset & Refactoring Pipelines:** Integrated custom RGBA sprite packs, loopable OST/SFX audio, and structured multi-agent refactoring workflows.

## Role & Development

- **Creator & Director:** Set the creative vision, combat feel, difficulty curve, story direction, and art choices, and led hands-on playtesting from start to finish. Code as well as parts of the art, music, and writing were created with AI tools.
