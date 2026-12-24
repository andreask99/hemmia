---
title: Which AI models run on 8, 16, 24 or 32 GB?
metaTitle: Local AI models for 8, 16, 24 and 32 GB of memory
description: Which local AI models fit 8, 16, 24 or 32 GB of memory: download size and memory needed for popular Ollama models, updated from a nightly catalogue.
nav: learn
order: 210
---

# Which AI models run on 8, 16, 24 or 32 GB?

With 8 GB of memory you can run small models of up to about 4 billion parameters (4B), with 16 GB models of about 12B, and with 32 GB models of 26B to 35B. As a rule, a model needs its download size plus 15 percent plus 2 GB, and that should be no more than about 70 percent of your computer's memory.

| Your computer | A good first choice | Download |
| --- | --- | --- |
| 8 GB | Qwen 3 4B (`qwen3:4b-instruct`): short, simple answers, no photos | 2.5 GB |
| 12 GB | Gemma 4 E2B (`gemma4:e2b`): small, understands photos | 4.6 GB |
| 16 or 24 GB | Gemma 4 12B (`gemma4:12b`): good answers, understands photos | 8 GB |
| 32 GB and more | Gemma 4 26B (`gemma4:26b`): the best all-rounder in our use | 19 GB |

These four are what Hemmia recommends by default. They are our choice after using them every day, not the result of a scientific test.

## Popular models by computer size

The lists show the models of the most downloaded families at Ollama whose estimated need fits that computer. A larger computer also runs everything listed for smaller ones.

<!-- models table="memory" -->

## How fast are they?

We measured these models on one computer, a Mac mini with 32 GB. Ten tokens are roughly seven English words. A larger model isn't always slower: Gemma 4 26B and Qwen 4 35B use only part of their parameters for each word, so they write faster than Gemma 4 12B.

<!-- models table="speed" -->

## How the numbers come about

- **Download** is the exact size in Ollama's library.
- **Memory needed** is an estimate: download size × 1.15 + 2 GiB. That leaves room for a chat of about 32,000 tokens, or roughly 20,000 words. For Qwen 4 35B, which loads only part of its data, the estimate starts from a measurement.
- **Computer size** is the smallest one where the model takes no more than about 70 percent of the memory, so the system and other programs still have room. Qwen 4 35B is the one exception: it takes more, and on 32 GB it works if little else is running.
- The list comes from the catalogue Hemmia updates every night.
- **Speed** is measured, not estimated: each model alone, loaded fresh, three runs, and the middle value counts. **Reads** is a text of about 4,000 tokens, **writes** is an answer of up to 400 tokens.
- **Memory (measured)** is what Ollama reports with room for a chat of 8,192 tokens. The estimate above allows for a longer chat, so it is usually higher. Where Ollama gave no plausible value, the table says so.

On a Mac with Apple silicon, the whole memory counts, because the processor and graphics share it. On a PC with a graphics card, a model is only fast if it fits into the **card's** memory; otherwise it runs, but clearly slower.

## What the table doesn't show

- **Quality.** A larger model usually answers better, but not always. Try two of them with your own questions.
- **Several people at once.** One model answers one question after the other, unless you give it more memory.
- **Long documents.** Long chats and big PDFs need more memory than the estimate.
- **Other computers.** The speeds are from one Mac mini. Yours can be faster or slower, and long chats slow every model down.
- **Newer versions.** We measured the versions installed on that day. Ollama has since added a part to Qwen 3.8 27B (MLX), so a fresh download can behave differently.

## Download the data

All models are in one [CSV file](/data/local-ai-models.csv). You may use it freely, also commercially, if you name the source: "Hemmia, hemmia.app" ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## Try one

In Hemmia, **Settings → Models** shows only the models that fit your computer and marks the best fit as recommended. See [Choosing AI models](/guides/models/) and [Set up Hemmia on a Mac](/guides/mac/).
