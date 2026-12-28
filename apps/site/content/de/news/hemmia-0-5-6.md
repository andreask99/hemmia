---
title: Hemmia 0.5.6: schnellere erste Antworten und mehr Sicherheit
metaTitle: Hemmia 0.5.6: schnellere Antworten, mehr Sicherheit
description: Hemmia 0.5.6 lädt dein Modell beim Öffnen der App, hält es länger bereit und behebt Sicherheitslücken aus einer Prüfung. Wir empfehlen das Update.
nav: news
order: 313
date: 2026-12-28
---

# Hemmia 0.5.6: schnellere erste Antworten und mehr Sicherheit

*28. Dezember 2026*

Version 0.5.6 des Hubs antwortet früher und schließt Sicherheitslücken. Wir empfehlen das Update allen Familien. Die wichtigsten Änderungen:

- **Schnellere erste Antwort:** Hemmia lädt dein Standardmodell, sobald du die App öffnest. Schreibst du, bevor es bereit ist, zeigt ein Balken den Fortschritt. Admins können das unter **Einstellungen → Modelle** ausschalten.
- **Länger bereit:** Ein Modell bleibt nach der letzten Nutzung 15 Minuten im Speicher statt 5.
- **Sicherheit:** Wir haben den ganzen Code prüfen und in Tests angreifen lassen. Geprüft haben KI-Agenten, keine externe Firma. Sie fanden keinen Weg, fremde Chats zu lesen. Was sie fanden, ist behoben: Eine präparierte Office-Datei konnte den Speicher des Computers füllen, und eine präparierte Webseite konnte den Hub eine Weile blockieren.

## Aktualisieren

Auf dem Mac lädst du das neue Paket von der [Download-Seite](/de/download/) und öffnest es. Mit Docker führst du in `packaging/docker` `git pull` und `./start.sh` aus. Deine Daten bleiben. Mehr dazu: [Aktualisieren und deinstallieren](/de/guides/updates/).

Alle Änderungen stehen in den [Versionshinweisen auf GitHub](https://github.com/andreask99/hemmia/releases/tag/v0.5.6) (Englisch).
