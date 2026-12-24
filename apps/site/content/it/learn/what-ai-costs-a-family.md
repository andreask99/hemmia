---
title: Quanto costa l’IA a una famiglia?
metaTitle: Quanto costa l’IA a una famiglia di quattro persone?
description: Quanto costa l’IA al mese a una famiglia di quattro persone: abbonamenti, modelli cloud con la tua chiave o modelli locali a casa, con calcolo, fonti ed elettricità.
nav: learn
order: 260
---

# Quanto costa l’IA a una famiglia?

A una famiglia di quattro persone gli abbonamenti a pagamento costano circa 80 $ al mese. La stessa famiglia paga circa da 0,50 a 10 $ al mese con la propria chiave per i modelli cloud, o circa 1 € di elettricità con modelli locali su un computer che resta acceso. Il costo più grande è il computer stesso, se non ne hai ancora uno.

## L’esempio

Quattro persone fanno 10 domande al giorno ciascuna. Sono 1.200 domande in 30 giorni. In media ogni domanda invia 1.500 token (la domanda e la chat fino a quel punto) e riceve una risposta di 500 token, poco più di 300 parole.

| Soluzione | Calcolo | Al mese |
| --- | --- | --- |
| Quattro abbonamenti | 4 × 20 $ (abbonamento standard di Anthropic per una persona, pagato al mese) | **80 $** |
| La tua chiave, modello cloud piccolo | 1,8 milioni di token inviati × 0,10 $ + 0,6 milioni ricevuti × 0,50 $ (Claude Haiku 5.5) | **0,48 $** |
| La tua chiave, modello cloud grande | 1,8 milioni di token inviati × 2 $ + 0,6 milioni ricevuti × 10 $ (Claude Sonnet 5.6) | **9,60 $** |
| Modelli locali su un Mac mini | 3,5 kWh × 0,28 € | **1,00 €** |

Prezzi del 24 dicembre 2026, senza imposte per abbonamenti e modelli. I fornitori hanno anche piani gratuiti con limiti, e gli abbonamenti annuali costano meno.

## Da dove viene il dato dell’elettricità

Per il Mac mini con M6 Apple indica 4 watt a riposo e al massimo 70 watt. Supponiamo che resti acceso tutto il mese e lavori a piena potenza per 30 secondi a domanda:

- A riposo: 4 W × 720 ore = 2,9 kWh
- Per rispondere: 66 W in più × 10 ore = 0,7 kWh

Con la media UE di 0,283 € al kWh fa circa 1 € al mese; in Italia (0,314 €) circa 1,10 €. Altri computer sono diversi: un PC con scheda grafica di solito consuma di più.

## Che cosa non conta l’esempio

- **Il computer.** I modelli locali vogliono 16 GB di memoria o più. Se hai già un computer così, non costa nulla in più. Se ne compri uno per questo, confronta il prezzo con gli abbonamenti risparmiati.
- **Che cosa ottieni.** I modelli cloud più potenti rispondono alle domande difficili meglio di un modello a casa. Gli abbonamenti includono anche extra che una chiave da sola non dà.
- **Come lo usi.** Documenti lunghi, foto e chat lunghe usano molti più token. Imposta un limite mensile presso il fornitore; anche Hemmia può fermarsi a un [limite per persona](/it/guides/models/).

## Quanto costa Hemmia

Hemmia è gratuito, con modelli locali e con la tua chiave; paghi direttamente il fornitore, e noi non aggiungiamo nulla. L’unico extra facoltativo è Hemmia Connect, per raggiungere l’hub dal telefono: gratis durante la beta, poi 29 € all’anno per hub. Tailscale fa lo stesso se lo configuri tu.

## Calcola per la tua famiglia

Moltiplica: persone × domande al giorno × 30. Per ogni 1.000 domande di queste dimensioni conta circa 0,40 $ con il modello piccolo e 8 $ con quello grande.

## Fonti

- [Anthropic: abbonamenti](https://claude.com/pricing) e [prezzi dei modelli](https://platform.claude.com/docs/en/about-claude/pricing), consultati il 24 dicembre 2026
- [Apple: consumo del Mac mini](https://support.apple.com/en-us/103253), 21 settembre 2026
- [Euronews con dati Eurostat](https://www.euronews.com/2026/11/12/eu-household-electricity-and-gas-prices-fell-in-the-first-half-of-2026-who-pays-the-most): prezzi dell’elettricità per le famiglie, imposte incluse, primo semestre 2026

Poi: [come una famiglia usa l’IA in privato](/it/learn/private-ai-for-families/), [ottenere una chiave API con un limite](/it/guides/api-keys/), o [quali modelli girano sul tuo computer](/it/learn/models-by-memory/).
