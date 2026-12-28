---
title: Hemmia 0.5.6: faster first answers and security fixes
metaTitle: Hemmia 0.5.6: faster first answers, security fixes
description: Hemmia 0.5.6 loads your model when you open the app, keeps it ready longer and fixes security problems found in a review. We recommend updating.
nav: news
order: 313
date: 2026-12-28
---

# Hemmia 0.5.6: faster first answers and security fixes

*28 December 2026*

Version 0.5.6 of the hub answers sooner and closes security gaps. We recommend this update to every family. The most important changes:

- **Faster first answer:** Hemmia loads your default model as soon as you open the app. If you write before it is ready, a bar shows the progress. An admin can switch this off in **Settings → Models**.
- **Ready for longer:** a model stays in memory for 15 minutes after its last use, not 5.
- **Security:** we had the whole code reviewed and attacked in tests. The review was done by AI agents, not by an outside company. They found no way to read someone else's chats. We fixed what they did find: a prepared Office file could use up the computer's memory, and a prepared web page could block the hub for a while.

## Update

On a Mac, download the new package from the [download page](/download/) and open it. With Docker, run `git pull` and `./start.sh` in `packaging/docker`. Your data stays. More in [Updating and uninstalling](/guides/updates/).

All changes are in the [release notes on GitHub](https://github.com/andreask99/hemmia/releases/tag/v0.5.6).
