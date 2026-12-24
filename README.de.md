<p align="center"><img src="apps/site/public/press/hemmia-ghost.svg" width="96" alt="Hemmia, der Hausgeist"></p>

# Hemmia: privater KI-Chat für Familien, selbst gehostet

Hemmia ist ein kostenloser, quelloffener und privater KI-Chat für Familien. Er läuft zu Hause auf
einem Mac oder mit Docker, nutzt lokale KI-Modelle über Ollama oder LM Studio und gibt jeder Person
ein eigenes, verschlüsseltes Konto. Eine iPhone-App gehört dazu.

**[Website](https://hemmia.app/de/)** ·
**[Demo ansehen](https://hemmia.app/demo/?lang=de)** ·
**[iPhone-App](https://apps.apple.com/app/id6832075318)** ·
**[Mac-Paket](https://hemmia.app/de/download/)** ·
**[Fragen und Antworten](https://hemmia.app/de/faq/)** ·
[English](README.md)

<p align="center"><img src="apps/site/public/img/hub-chat.de.webp" width="820" alt="Hemmia im Browser: eine Frage nach Ideen fürs Abendessen und die Antwort, links frühere Chats"></p>

## Starten

**Mit Docker** (Linux, Windows mit Docker Desktop oder ein NAS). Du brauchst Docker mit Compose, git
und 8 GB Arbeitsspeicher für ein kleines lokales Modell, besser 16 GB:

```sh
git clone https://github.com/andreask99/hemmia.git
cd hemmia/packaging/docker
./start.sh
```

Das startet Hemmia, Ollama und eine Websuche und öffnet die Einrichtung im Browser. Beim ersten Mal
wird das Image gebaut; das dauert ein paar Minuten. Mehr in der
[Docker-Anleitung](https://hemmia.app/de/guides/docker/).

**Auf einem Mac** mit Apple-Chip: [Paket herunterladen](https://hemmia.app/de/download/) und der
[Mac-Anleitung](https://hemmia.app/de/guides/mac/) folgen.

**Nur auf dem iPhone**: die [App](https://apps.apple.com/app/id6832075318) installieren und den
eigenen Schlüssel von Anthropic oder OpenAI eintragen. Ein Computer zu Hause ist nicht nötig.

## Was es kann

- **Ein Konto pro Person.** Die Chats sind mit einem Schlüssel verschlüsselt, der aus der eigenen
  Passphrase entsteht. Andere in der Familie und das Admin-Konto können sie nicht öffnen.
- **Lokale Modelle** über Ollama, LM Studio, llama.cpp oder vLLM. Hemmia schlägt Modelle vor, die in
  den Arbeitsspeicher passen.
- **Cloud-Modelle, wenn du willst**: Anthropic, OpenAI und OpenRouter, mit dem eigenen Schlüssel.
- **Konten für Jugendliche**, die nur freigegebene Modelle sehen, mit strenger Safe Search oder gar
  nicht im Web suchen und keine Bilder erstellen können.
- **Telefone zu Hause und unterwegs**, ohne Ports zu öffnen: mit Hemmia Connect, einem Relay, das den
  Verkehr nicht lesen kann, oder mit deinem eigenen Tailscale-Netz.
- **Für den Alltag**: Fotos und PDFs, Websuche, Bilder (auf einem Mac), ein Wochenplaner und eine
  gemeinsame Einkaufsliste.
- **Deutsch, Englisch, Französisch und Italienisch.** Kein Konto bei uns, keine Werbung, kein Tracking.

## Grenzen

- Lokale Modelle sind langsamer und weniger stark als die besten Cloud-Modelle.
- Der Computer muss eingeschaltet bleiben. Fragen mehrere Personen ein lokales Modell gleichzeitig,
  kommen die Antworten nacheinander.
- Während du Hemmia nutzt, muss der Hub deine Nachrichten zum Antworten entschlüsseln. Wer diesen
  Computer in dem Moment vollständig kontrolliert, könnte sie theoretisch lesen. Mehr im
  [Sicherheitskonzept](docs/public/SECURITY.md) (Englisch).
- Eine Android-App gibt es noch nicht; Android-Telefone nutzen Hemmia im Browser.
- Hemmia ist in der Beta und wird von einer Person entwickelt.

## Fragen und Lizenz

Fragen gern in den [Discussions](https://github.com/andreask99/hemmia/discussions), auch auf Deutsch.
Sicherheitsprobleme bitte vertraulich melden, siehe [SECURITY.md](SECURITY.md). Lizenz: GNU Affero
General Public License v3.0, siehe [LICENSE](LICENSE).
