---
title: What does AI cost a family?
metaTitle: What does AI cost a family of four? With an example
description: What AI costs a family of four per month: subscriptions, cloud models with your own key, or local models at home, worked out with sources and electricity.
nav: learn
order: 260
---

# What does AI cost a family?

For a family of four, paid subscriptions cost about $80 a month. The same family pays about $0.50 to $10 a month with their own key for cloud models, or about €1 in electricity with local models on a computer that stays on. The computer itself is the largest cost if you don't have one yet.

## The example

Four people ask 10 questions a day each. That makes 1,200 questions in 30 days. On average, each question sends 1,500 tokens (the question and the chat so far) and gets an answer of 500 tokens, about 350 words.

| Way | Calculation | Per month |
| --- | --- | --- |
| Four subscriptions | 4 × $20 (Anthropic's standard plan for one person, paid monthly) | **$80** |
| Own key, small cloud model | 1.8 million tokens in × $0.10 + 0.6 million out × $0.50 (Claude Haiku 5.5) | **$0.48** |
| Own key, large cloud model | 1.8 million tokens in × $2 + 0.6 million out × $10 (Claude Sonnet 5.6) | **$9.60** |
| Local models on a Mac mini | 3.5 kWh × €0.28 | **€1.00** |

Prices as of 24 December 2026, without sales tax for the plans and models. Providers also have free plans with limits, and plans paid yearly are cheaper.

## Where the electricity figure comes from

Apple states 4 watts at idle and at most 70 watts for the Mac mini with M6. We assume that it runs all month and works at full power for 30 seconds per question:

- Idle: 4 W × 720 hours = 2.9 kWh
- Answering: 66 W more × 10 hours = 0.7 kWh

At the EU average of €0.283 per kWh that is about €1 a month, and in Germany (€0.362) about €1.30. Other computers differ: a PC with a graphics card usually needs more.

## What the example leaves out

- **The computer.** Local models want 16 GB of memory or more. If you have such a computer, it costs nothing extra. If you buy one for this, set its price against the subscriptions you save.
- **What you get.** The strongest cloud models answer hard questions better than a model at home. Subscriptions also include extras that a key alone doesn't give you.
- **How you use it.** Long documents, photos and long chats use many more tokens. Set a monthly limit at the provider; Hemmia can also stop at a [limit per person](/guides/models/).

## What Hemmia costs

Hemmia is free, for local models and with your own key; you pay the provider directly, and we add nothing. The one optional extra is Hemmia Connect for reaching the hub from your phone: free during the beta, then €29 a year per hub. Tailscale does the same if you set it up yourself.

## Work it out for your family

Multiply: people × questions per day × 30. For each 1,000 questions of the size above, count about $0.40 with the small model and $8 with the large one.

## Sources

- [Anthropic: plans](https://claude.com/pricing) and [prices for models](https://platform.claude.com/docs/en/about-claude/pricing), read on 24 December 2026
- [Apple: Mac mini power consumption](https://support.apple.com/en-us/103253), 21 September 2026
- [Euronews with Eurostat figures](https://www.euronews.com/2026/11/12/eu-household-electricity-and-gas-prices-fell-in-the-first-half-of-2026-who-pays-the-most): household electricity prices including taxes, first half of 2026

Next: [how a family can use AI privately](/learn/private-ai-for-families/), [get an API key with a limit](/guides/api-keys/), or [see which models fit your computer](/learn/models-by-memory/).
