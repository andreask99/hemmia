---
title: Una chat IA self-hosted per più persone
metaTitle: Chat IA self-hosted con account cifrati per persona
description: Che cosa serve a una chat IA self-hosted per più persone, e che cosa protegge o non protegge la cifratura per persona: admin, backup, furto del computer.
nav: learn
order: 240
---

# Una chat IA self-hosted per più persone

Una chat IA self-hosted gira sul tuo computer, e ognuno accede con il proprio account. La prima cosa da controllare è chi può leggere le chat: in molti programmi self-hosted chi gestisce il server può aprire il database. Hemmia cifra le chat di ognuno con una chiave ricavata dalla sua passphrase, quindi l’admin non può leggerle lì.

## Che cosa protegge la cifratura per persona

| Situazione | Le chat salvate sono protette? |
| --- | --- |
| Un altro familiare accede con il proprio account | Sì |
| L’admin guarda le impostazioni o il database | Sì, il contenuto è cifrato |
| Il computer o il suo disco viene rubato | Sì, senza la passphrase il contenuto non è leggibile |
| Qualcuno ottiene una copia del backup | Sì, come per il disco |
| Qualcuno ha il pieno controllo del computer **mentre** scrivi | No. L’hub deve decifrare un messaggio per rispondere |
| Scegli un modello cloud | Il fornitore riceve quella chat, perché è lui a scrivere la risposta |
| La tua passphrase è debole o nota ad altri | No |

Alcune cose non sono segrete per l’admin: quali account e dispositivi esistono, e quando sono stati usati l’ultima volta. La lista della spesa di famiglia è condivisa da tutti, quindi è cifrata con una chiave di famiglia sull’hub e non con una passphrase personale. [Tutti i dettagli](/it/privacy/).

**Il prezzo da pagare:** se qualcuno dimentica la passphrase e perde il codice di recupero, nessuno può riavere le sue chat.

## Che cosa controllare in ogni chat IA self-hosted

- **Account:** ognuno ha il proprio, o ne condividete uno?
- **Lettura da parte di altri:** l’admin può aprire le chat degli altri?
- **Accesso da fuori:** devi aprire una porta sul router? Meglio di no.
- **Telefoni:** c’è un’app, o una pagina web che funziona bene sul telefono?
- **Backup:** c’è un modo collaudato per ripristinarli?
- **Aggiornamenti:** chi li installa, e come lo vieni a sapere?
- **Codice sorgente:** altri possono controllare come funziona?

## Come fa Hemmia

- Un account a persona, su invito con codice QR; account ragazzi con limiti.
- Modelli locali tramite Ollama o LM Studio, modelli cloud con la tua chiave.
- I telefoni si collegano con [Hemmia Connect o Tailscale](/it/guides/remote/), senza porte aperte.
- Un’app per iPhone, e [qualsiasi browser](/it/guides/browser/) per il resto.
- [Backup con una guida al ripristino](/it/guides/backup/), e un avviso quando c’è una nuova versione.
- [Codice sorgente](https://github.com/andreask99/hemmia) con licenza AGPL.

## Dove ha dei limiti

Hemmia è fatto per una casa. Non ha un accesso aziendale, né gruppi o ruoli oltre ad admin, membro e account ragazzi, né un catalogo di estensioni. Se ti servono, altri progetti self-hosted sono più adatti: vedi [Hemmia fa per te?](/it/learn/is-hemmia-for-you/)

Poi: configuralo [con Docker](/it/guides/docker/) o [su un Mac](/it/guides/mac/).
