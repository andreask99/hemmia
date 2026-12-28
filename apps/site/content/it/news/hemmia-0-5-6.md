---
title: Hemmia 0.5.6: prime risposte più rapide e più sicurezza
metaTitle: Hemmia 0.5.6: risposte più rapide e sicurezza
description: Hemmia 0.5.6 carica il tuo modello all’apertura dell’app, lo tiene pronto più a lungo e corregge problemi di sicurezza. Consigliamo di aggiornare.
nav: news
order: 313
date: 2026-12-28
---

# Hemmia 0.5.6: prime risposte più rapide e più sicurezza

*28 dicembre 2026*

La versione 0.5.6 dell’hub risponde prima e corregge problemi di sicurezza. Consigliamo l’aggiornamento a tutte le famiglie. Le modifiche più importanti:

- **Prima risposta più rapida:** Hemmia carica il tuo modello predefinito appena apri l’app. Se scrivi prima che sia pronto, una barra mostra l’avanzamento. Un admin può disattivarlo in **Impostazioni → Modelli**.
- **Pronto più a lungo:** un modello resta in memoria 15 minuti dopo l’ultimo uso, invece di 5.
- **Sicurezza:** abbiamo fatto esaminare tutto il codice e lo abbiamo fatto attaccare nei test. L’esame è stato fatto da agenti IA, non da un’azienda esterna. Non hanno trovato alcun modo di leggere le chat di altre persone. Ciò che hanno trovato è corretto: un file Office manipolato poteva riempire la memoria del computer e una pagina web manipolata poteva bloccare l’hub per un po’.

## Aggiornare

Su un Mac scarica il nuovo pacchetto dalla [pagina di download](/it/download/) e aprilo. Con Docker esegui `git pull` e `./start.sh` in `packaging/docker`. I tuoi dati restano. Altro in [Aggiornare e disinstallare](/it/guides/updates/).

Tutte le modifiche sono nelle [note di versione su GitHub](https://github.com/andreask99/hemmia/releases/tag/v0.5.6) (in inglese).
