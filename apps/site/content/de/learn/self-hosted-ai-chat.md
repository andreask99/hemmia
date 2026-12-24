---
title: Eigener KI-Chat für mehrere Personen
metaTitle: Selbst gehosteter KI-Chat mit verschlüsselten Konten
description: Was ein selbst gehosteter KI-Chat für mehrere Personen können sollte, und was Verschlüsselung pro Person schützt und was nicht: Admins, Backups, Diebstahl.
nav: learn
order: 240
---

# Eigener KI-Chat für mehrere Personen

Ein selbst gehosteter KI-Chat läuft auf deinem eigenen Computer, und alle melden sich mit ihrem eigenen Konto an. Prüfe zuerst, wer die Chats lesen kann: Bei vielen selbst gehosteten Programmen kann die Datenbank öffnen, wer den Server betreibt. Hemmia verschlüsselt die Chats jeder Person mit einem Schlüssel aus ihrer eigenen Passphrase, sodass auch der Admin sie dort nicht lesen kann.

## Was Verschlüsselung pro Person schützt

| Situation | Sind die gespeicherten Chats geschützt? |
| --- | --- |
| Ein anderes Familienmitglied meldet sich mit seinem Konto an | Ja |
| Der Admin schaut in die Einstellungen oder die Datenbank | Ja, der Inhalt ist verschlüsselt |
| Der Computer oder seine Festplatte wird gestohlen | Ja, ohne die Passphrase ist der Inhalt nicht lesbar |
| Jemand bekommt eine Kopie des Backups | Ja, wie bei der Festplatte |
| Jemand kontrolliert den Computer vollständig, **während** du chattest | Nein. Der Hub muss eine Nachricht entschlüsseln, um sie zu beantworten |
| Du wählst ein Cloud-Modell | Der Anbieter erhält diesen Chat, denn er schreibt die Antwort |
| Deine Passphrase ist schwach oder anderen bekannt | Nein |

Manches ist für den Admin nicht geheim: welche Konten und Geräte es gibt und wann sie zuletzt benutzt wurden. Die Einkaufsliste der Familie teilen alle, deshalb ist sie mit einem Familienschlüssel auf dem Hub verschlüsselt und nicht mit einer persönlichen Passphrase. [Alle Einzelheiten](/de/privacy/).

**Der Preis dafür:** Wer seine Passphrase vergisst und den Wiederherstellungscode verliert, dem kann niemand die Chats zurückholen.

## Worauf du bei jedem eigenen KI-Chat achten solltest

- **Konten:** Hat jede Person ihr eigenes, oder teilen sich alle eins?
- **Mitlesen:** Kann der Admin die Chats der anderen öffnen?
- **Zugang von außen:** Musst du einen Port am Router öffnen? Besser nicht.
- **Telefone:** Gibt es eine App oder eine Webseite, die auf dem Telefon gut funktioniert?
- **Backups:** Gibt es einen erprobten Weg, sie zurückzuspielen?
- **Updates:** Wer installiert sie, und wie erfährst du davon?
- **Quellcode:** Können andere prüfen, wie es funktioniert?

## So macht es Hemmia

- Ein Konto pro Person, eingeladen per QR-Code; Teenager-Konten mit Grenzen.
- Lokale Modelle über Ollama oder LM Studio, Cloud-Modelle mit deinem eigenen Schlüssel.
- Telefone verbinden sich über [Hemmia Connect oder Tailscale](/de/guides/remote/), ohne offenen Port.
- Eine iPhone-App, und für alles andere [jeder Browser](/de/guides/browser/).
- [Backups mit einer Anleitung zum Zurückspielen](/de/guides/backup/) und ein Hinweis, wenn es eine neue Version gibt.
- [Quellcode](https://github.com/andreask99/hemmia) unter der AGPL-Lizenz.

## Wo die Grenzen liegen

Hemmia ist für einen Haushalt gemacht. Es hat keine Firmenanmeldung, keine Gruppen oder Rollen außer Admin, Mitglied und Teenager-Konto und keinen Marktplatz für Erweiterungen. Wenn du das brauchst, passen andere selbst gehostete Projekte besser: siehe [Passt Hemmia zu dir?](/de/learn/is-hemmia-for-you/)

Weiter: einrichten [mit Docker](/de/guides/docker/) oder [auf dem Mac](/de/guides/mac/).
