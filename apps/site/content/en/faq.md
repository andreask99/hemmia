---
title: Questions and answers
metaTitle: Private family AI: questions and answers · Hemmia
description: Short answers about running a private AI at home: cost, privacy, models, memory, Windows, NAS, Android, children and the internet.
nav: faq
order: 90
---

# Questions and answers

## Is Hemmia free?

Yes. The apps and the hub are free, and there is no account with us. The one optional paid extra is Hemmia Connect, which lets your phones reach the hub with one switch (free during the beta). Tailscale does the same for free if you set it up yourself. If you use cloud models, you pay the provider (Anthropic, OpenAI or OpenRouter) directly for what you use. Local models on your hub cost only electricity.

## What does it cost to use cloud models?

It depends on how much you write and which model you choose. A typical day of chatting costs a few cents. Providers let you set a monthly spending limit, and we recommend doing that.

## Do you see my chats?

No. Your chats are stored on your hub or your phone, encrypted. We don't run a server that keeps them, and our relay can't read the traffic it passes on. See [Privacy, explained](/privacy/).

## Which AI models can I use?

On a hub: local models through Ollama or LM Studio, and cloud models from Anthropic, OpenAI and OpenRouter with a key. On the phone alone: Anthropic and OpenAI with your own key. You can pick a different model for each chat.

## How good are local models?

Good for everyday questions, writing and summaries, and they keep everything at home. The best cloud models are still faster and more capable for hard tasks. Hemmia recommends local models that fit your computer's memory.

## What computer do I need for a hub?

A Mac with Apple silicon (16 GB of memory or more is best for local models), or any computer that runs Docker, such as a PC or a NAS. If you only use cloud models, a small computer is enough. It needs to stay on.

## Can I run Hemmia on Windows?

Yes, with Docker Desktop. One command starts Hemmia together with Ollama for local models: see [Set up with Docker](/guides/docker/). There is no separate Windows installer.

## Does Hemmia run on a NAS?

Yes, if the NAS supports Docker. Many NAS devices are too slow for good local models, so use cloud models with your own key, or connect Hemmia to Ollama or LM Studio on a faster computer in your home network.

## Does Hemmia work on Android?

Yes, in the browser: open your hub’s address in Chrome and add it to the home screen, and it opens like an app, with notifications. See [Hemmia in your phone’s browser](/guides/browser/). An Android app is planned; today the app in the store is for iPhone.

## How much memory do local models need?

8 GB of memory runs a small model. 16 GB or more gives noticeably better answers, and creating pictures on a Mac needs 24 GB. Hemmia shows which models fit your computer and marks one as recommended.

## Does Hemmia need the internet?

Local models answer on your hub, without sending your chats anywhere. The internet is needed to download Hemmia and the models, for web search and cloud models, and to reach the hub from your phone with Hemmia Connect.

## How many people can use one hub?

There is no fixed limit on accounts. It is made for a household: when several people ask the local model at the same moment, the answers come one after the other.

## Why is there a relay?

So your phone can reach your hub, at home and away, without opening your router or setting anything up. The relay only passes encrypted traffic on. If you prefer, use Tailscale instead.

## Can my children use it?

Yes, on a hub a parent runs. Each person has their own account and their own private chats, and an admin can create teen accounts that see only the models the admin allows, search the web with strict safe search or not at all, and can't create pictures. The app itself is for ages 13 and up; younger children use it with a parent.

## What happens if I lose my passphrase?

Use your recovery code, which you saved when you created your account. Without passphrase and recovery code, nobody can open your chats, not even the person who runs the hub.

## Is Hemmia open source?

Yes. The code is [on GitHub](https://github.com/andreask99/hemmia) under the AGPL licence, so that anyone can check what it does and how it protects your data.
