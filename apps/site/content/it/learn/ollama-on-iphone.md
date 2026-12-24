---
title: Usare Ollama sull’iPhone, per tutta la famiglia
metaTitle: Ollama sull’iPhone, con un account per ogni persona
description: Come usare i tuoi modelli Ollama su un iPhone, in più persone: installa Hemmia accanto a Ollama, collega i telefoni con un codice QR, anche fuori casa.
nav: learn
order: 230
---

# Usare Ollama sull’iPhone, per tutta la famiglia

Ollama gira sul tuo computer, non sul telefono. Per usare i suoi modelli su un iPhone servono un’app e un server che colleghi i due. Hemmia è entrambe le cose: un hub gratuito che installi accanto a Ollama, e un’app per iPhone che si collega con un codice QR.

## Che cosa ti serve

- Un Mac con chip Apple, o un computer con Docker, che resti acceso.
- Ollama con almeno un modello. Se manca su un Mac, la configurazione di Hemmia lo installa per te.
- Un iPhone con iOS 15 o successivo. Su Android, Hemmia funziona [nel browser](/it/guides/browser/).

<!-- steps -->
## Installa l’hub
[Scarica Hemmia](/it/download/) per il Mac, o avvialo [con Docker](/it/guides/docker/). Su un Mac usa l’Ollama già presente, con i modelli che hai scaricato.

## Scegli l’accesso per i telefoni
Attiva **Hemmia Connect** (un interruttore) o usa **Tailscale** (la tua rete). Entrambi funzionano a casa e fuori, senza aprire porte sul router. [Le differenze](/it/guides/remote/).

## Collega il tuo iPhone
Installa l’app, tocca **Scansiona il codice** e scansiona il codice sullo schermo del computer. L’accesso è fatto, e i tuoi modelli sono nell’elenco.

## Invita gli altri
**Impostazioni → Famiglia → Crea link d’invito** crea un codice QR per ogni persona. Ognuno ha il proprio account e chat private.
<!-- /steps -->

## Perché non aprire Ollama alla rete?

Puoi rendere raggiungibile Ollama stesso nella rete di casa e usare un’app che gli parla direttamente. Per una persona sola a casa va bene. Ma Ollama sul tuo computer non ha account e non chiede una password: chiunque lo raggiunga può usarlo, caricare modelli ed eliminarli. Quindi non aprire mai la sua porta verso internet.

Con Hemmia in mezzo, Ollama resta raggiungibile solo sul computer stesso. La famiglia accede a Hemmia, ognuno con la propria passphrase.

## Più persone, un solo Ollama

Tutti usano gli stessi modelli, che vengono caricati una volta sola. Se due persone fanno una domanda nello stesso momento, le risposte arrivano una dopo l’altra. In una casa è raramente un problema; un modello più piccolo accorcia l’attesa.

## Che cosa non funziona

- L’app non fa girare i modelli sull’iPhone stesso. Senza hub funziona con la tua chiave Anthropic o OpenAI: vedi [Hemmia sul telefono](/it/guides/phone/).
- Se il computer è in stop o spento, il telefono non raggiunge i tuoi modelli.

Poi: [quali modelli girano sul tuo computer](/it/learn/models-by-memory/), o [collegare il telefono](/it/guides/phone-to-hub/).
