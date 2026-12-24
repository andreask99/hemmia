---
title: Quali modelli di IA girano con 8, 16, 24 o 32 GB?
metaTitle: Modelli di IA locali per 8, 16, 24 e 32 GB di memoria
description: Quali modelli di IA locali girano con 8, 16, 24 o 32 GB di memoria: dimensioni e memoria necessaria dei modelli Ollama più popolari, elenco sempre aggiornato.
nav: learn
order: 210
---

# Quali modelli di IA girano con 8, 16, 24 o 32 GB?

Con 8 GB di memoria girano modelli piccoli fino a circa 4 miliardi di parametri (4B), con 16 GB modelli di circa 12B e con 32 GB modelli da 26B a 35B. Di regola un modello ha bisogno della dimensione del download più il 15% più 2 GB, e il totale non dovrebbe superare circa il 70% della memoria del computer.

| Il tuo computer | Una buona prima scelta | Download |
| --- | --- | --- |
| 8 GB | Qwen 3 4B (`qwen3:4b-instruct`): risposte brevi e semplici, niente foto | 2,5 GB |
| 12 GB | Gemma 4 E2B (`gemma4:e2b`): piccolo, capisce le foto | 4,6 GB |
| 16 o 24 GB | Gemma 4 12B (`gemma4:12b`): buone risposte, capisce le foto | 8 GB |
| 32 GB e oltre | Gemma 4 26B (`gemma4:26b`): il miglior tuttofare nel nostro uso | 19 GB |

Sono i quattro modelli che Hemmia consiglia di base. È la nostra scelta dopo l’uso quotidiano, non il risultato di un test scientifico.

## Modelli popolari per dimensione del computer

Gli elenchi mostrano modelli delle famiglie più scaricate su Ollama il cui fabbisogno stimato è adatto a quel computer. Un computer più grande fa girare anche tutto ciò che è elencato per quelli più piccoli.

<!-- models table="memory" -->

<!-- models table="speed" -->

## Da dove vengono i numeri

- **Download** è la dimensione esatta nella libreria di Ollama.
- **Memoria necessaria** è una stima: dimensione del download × 1,15 + 2 GiB. Lascia spazio a una chat di circa 32.000 token, più o meno 20.000 parole. Per Qwen 4 35B, che carica solo una parte dei suoi dati, la stima parte da una misura.
- **Dimensione del computer** è la più piccola in cui il modello non occupa più di circa il 70% della memoria, così resta spazio per il sistema e gli altri programmi. L’unica eccezione è Qwen 4 35B: ne occupa di più, e con 32 GB funziona se è aperto poco altro.
- L’elenco viene dal catalogo che Hemmia aggiorna ogni notte.

Su un Mac con chip Apple conta tutta la memoria, perché processore e grafica la condividono. Su un PC con scheda grafica un modello è veloce solo se entra nella memoria **della scheda**; altrimenti gira lo stesso, ma molto più lentamente.

## Che cosa non mostra la tabella

- **La qualità.** Un modello più grande di solito risponde meglio, ma non sempre. Provane due con le tue domande.
- **Più persone insieme.** Un modello risponde a una domanda dopo l’altra, a meno che tu non gli dia più memoria.
- **I documenti lunghi.** Chat lunghe e PDF grandi richiedono più memoria della stima.

## Scaricare i dati

Tutti i modelli sono in un [file CSV](/data/local-ai-models.csv). Puoi usarlo liberamente, anche per scopi commerciali, citando la fonte: «Hemmia, hemmia.app» ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## Provarne uno

In Hemmia, **Impostazioni → Modelli** mostra che cosa è adatto al tuo computer e segna il modello più adatto come consigliato. Vedi [Scegliere i modelli di IA](/it/guides/models/) e [Configurare Hemmia su un Mac](/it/guides/mac/).
