---
title: Use Ollama on your iPhone, for the whole family
metaTitle: Ollama on iPhone, with an account for each person
description: How to use your Ollama models on an iPhone, for several people: install Hemmia next to Ollama, connect phones with a QR code, and reach it away from home.
nav: learn
order: 230
---

# Use Ollama on your iPhone, for the whole family

Ollama runs on your computer, not on the phone. To use its models on an iPhone, you need an app and a server that connects the two. Hemmia is both: a free hub that you install next to Ollama, and an iPhone app that connects to it with a QR code.

## What you need

- A Mac with Apple silicon, or a computer with Docker, that stays on.
- Ollama with at least one model. If it's missing on a Mac, Hemmia's setup installs it for you.
- An iPhone with iOS 15 or later. On Android, Hemmia runs [in the browser](/guides/browser/).

<!-- steps -->
## Install the hub
[Download Hemmia](/download/) for the Mac, or start it [with Docker](/guides/docker/). On a Mac it uses the Ollama that is already there, with the models you have downloaded.

## Choose how phones reach it
Turn on **Hemmia Connect** (one switch) or use **Tailscale** (your own network). Both work at home and away, without opening a port on your router. [The differences](/guides/remote/).

## Connect your iPhone
Install the app, tap **Scan the code** and scan the code on the computer's screen. You're signed in, and your models are in the list.

## Invite the others
**Settings → Family → Create invite link** makes a QR code for each person. Everyone gets their own account and private chats.
<!-- /steps -->

## Why not open Ollama to the network?

You can make Ollama itself reachable in your home network and use an app that talks to it directly. For one person at home, that's fine. But Ollama on your own computer has no accounts and doesn't ask for a password: everyone who reaches it can use it, load models and delete them. So never open its port to the internet.

With Hemmia in between, Ollama stays reachable only on the computer itself. People sign in to Hemmia, each with their own passphrase.

## Several people, one Ollama

Everyone uses the same models, and they are loaded only once. If two people ask at the same moment, the answers come one after the other. For a household that is rarely a problem; a smaller model shortens the wait.

## What doesn't work

- The app can't run the models on the iPhone itself. Without a hub, it works with your own key from Anthropic or OpenAI: see [Hemmia on your phone](/guides/phone/).
- If the computer is asleep or off, the phone can't reach your models.

Next: [which models fit your computer](/learn/models-by-memory/), or [connect your phone](/guides/phone-to-hub/).
