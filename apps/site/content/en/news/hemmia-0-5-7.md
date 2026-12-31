---
title: Hemmia 0.5.7: new ideas on the start screen
metaTitle: Hemmia 0.5.7: new ideas on the start screen
description: Hemmia 0.5.7 adds a "New ideas" button to the start screen, lets your local AI write ideas while it is idle, and loads your model ahead more reliably.
nav: news
order: 314
date: 2026-12-31
---

# Hemmia 0.5.7: new ideas on the start screen

*31 December 2026*

Version 0.5.7 of the hub helps when you don't know what to ask. The most important changes:

- **New ideas:** the start screen shows three ideas for a question. Tap **New ideas** below them to see three others. There are now 60 built-in ideas per language, not 24.
- **Ideas from your own AI:** when a local model is loaded and nobody is using it, it writes more ideas. It gets nothing from your chats or profiles for this, and a message from the family always goes first.
- **Your model is ready more often:** if someone in the family uses a different model, it could keep yours from loading when you opened the app. Now a model makes room when nobody has used or loaded it for 5 minutes.
- **A calmer start screen:** less empty space and no arrows on the ideas.

The ideas and loading ahead share one switch: an admin can turn both off in **Settings → Models**. The built-in ideas stay.

## Update

On a Mac, download the new package from the [download page](/download/) and open it. With Docker, run `git pull` and `./start.sh` in `packaging/docker`. Your data stays. More in [Updating and uninstalling](/guides/updates/).

All changes are in the [release notes on GitHub](https://github.com/andreask99/hemmia/releases/tag/v0.5.7).
