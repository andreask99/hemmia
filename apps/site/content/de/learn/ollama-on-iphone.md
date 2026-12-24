---
title: Ollama auf dem iPhone nutzen, für die ganze Familie
metaTitle: Ollama auf dem iPhone, mit einem Konto pro Person
description: So nutzt du deine Ollama-Modelle auf dem iPhone, auch mit mehreren Personen: Hemmia neben Ollama installieren, Telefone per QR-Code verbinden, auch unterwegs.
nav: learn
order: 230
---

# Ollama auf dem iPhone nutzen, für die ganze Familie

Ollama läuft auf deinem Computer, nicht auf dem Telefon. Um seine Modelle auf dem iPhone zu nutzen, brauchst du eine App und einen Server, der beide verbindet. Hemmia ist beides: ein kostenloser Hub, den du neben Ollama installierst, und eine iPhone-App, die sich per QR-Code verbindet.

## Was du brauchst

- Einen Mac mit Apple-Chip oder einen Computer mit Docker, der eingeschaltet bleibt.
- Ollama mit mindestens einem Modell. Fehlt es auf dem Mac, installiert es die Einrichtung von Hemmia für dich.
- Ein iPhone mit iOS 15 oder neuer. Auf Android läuft Hemmia [im Browser](/de/guides/browser/).

<!-- steps -->
## Hub installieren
[Lade Hemmia](/de/download/) für den Mac herunter oder starte es [mit Docker](/de/guides/docker/). Auf dem Mac nutzt es das vorhandene Ollama mit den Modellen, die du schon geladen hast.

## Zugang für die Telefone wählen
Schalte **Hemmia Connect** ein (ein Schalter) oder nutze **Tailscale** (dein eigenes Netz). Beides funktioniert zu Hause und unterwegs, ohne einen Port am Router zu öffnen. [Die Unterschiede](/de/guides/remote/).

## iPhone verbinden
Installiere die App, tippe auf **Code scannen** und scanne den Code auf dem Bildschirm des Computers. Du bist angemeldet, und deine Modelle stehen in der Liste.

## Die anderen einladen
**Einstellungen → Familie → Einladungslink erstellen** macht für jede Person einen QR-Code. Alle bekommen ihr eigenes Konto und private Chats.
<!-- /steps -->

## Warum nicht Ollama selbst im Netz freigeben?

Du kannst Ollama auch direkt im Heimnetz erreichbar machen und eine App nutzen, die ohne Umweg mit ihm spricht. Für eine Person zu Hause ist das in Ordnung. Ollama auf dem eigenen Computer hat aber keine Konten und fragt nach keinem Passwort: Wer es erreicht, kann es benutzen, Modelle laden und löschen. Öffne seinen Port deshalb nie zum Internet.

Mit Hemmia dazwischen bleibt Ollama nur auf dem Computer selbst erreichbar. Die Familie meldet sich bei Hemmia an, jede Person mit ihrer eigenen Passphrase.

## Mehrere Personen, ein Ollama

Alle nutzen dieselben Modelle, und sie werden nur einmal geladen. Fragen zwei Personen im selben Moment, kommen die Antworten nacheinander. In einem Haushalt stört das selten; ein kleineres Modell verkürzt die Wartezeit.

## Was nicht geht

- Die App führt die Modelle nicht auf dem iPhone selbst aus. Ohne Hub arbeitet sie mit deinem eigenen Schlüssel von Anthropic oder OpenAI: siehe [Hemmia auf dem Telefon](/de/guides/phone/).
- Schläft der Computer oder ist er aus, erreicht das Telefon deine Modelle nicht.

Weiter: [welche Modelle auf deinem Computer laufen](/de/learn/models-by-memory/) oder [Telefon verbinden](/de/guides/phone-to-hub/).
