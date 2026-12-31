---
title: Hemmia 0.5.7: neue Ideen auf dem Startbildschirm
metaTitle: Hemmia 0.5.7: neue Ideen zum Start
description: Hemmia 0.5.7 bringt den Knopf „Neue Ideen“, lässt deine lokale KI in ruhigen Momenten Ideen schreiben und lädt dein Modell zuverlässiger im Voraus.
nav: news
order: 314
date: 2026-12-31
---

# Hemmia 0.5.7: neue Ideen auf dem Startbildschirm

*31. Dezember 2026*

Version 0.5.7 des Hubs hilft, wenn dir gerade keine Frage einfällt. Die wichtigsten Änderungen:

- **Neue Ideen:** Der Startbildschirm zeigt drei Ideen für eine Frage. Tippe darunter auf **Neue Ideen**, um drei andere zu sehen. Es gibt jetzt 60 eingebaute Ideen pro Sprache statt 24.
- **Ideen von deiner eigenen KI:** Ist ein lokales Modell geladen und niemand nutzt es, schreibt es weitere Ideen. Dafür bekommt es nichts aus euren Chats oder Profilen, und eine Nachricht aus der Familie geht immer vor.
- **Dein Modell ist öfter bereit:** Nutzt jemand in der Familie ein anderes Modell, konnte es verhindern, dass deines beim Öffnen der App geladen wird. Jetzt macht ein Modell Platz, wenn es 5 Minuten lang niemand genutzt oder geladen hat.
- **Ruhigerer Startbildschirm:** weniger leerer Platz und keine Pfeile mehr an den Ideen.

Für die Ideen der KI und das Laden im Voraus gibt es einen gemeinsamen Schalter: Admins können beides unter **Einstellungen → Modelle** ausschalten. Die eingebauten Ideen bleiben.

## Aktualisieren

Auf dem Mac lädst du das neue Paket von der [Download-Seite](/de/download/) und öffnest es. Mit Docker führst du in `packaging/docker` `git pull` und `./start.sh` aus. Deine Daten bleiben. Mehr dazu: [Aktualisieren und deinstallieren](/de/guides/updates/).

Alle Änderungen stehen in den [Versionshinweisen auf GitHub](https://github.com/andreask99/hemmia/releases/tag/v0.5.7) (Englisch).
