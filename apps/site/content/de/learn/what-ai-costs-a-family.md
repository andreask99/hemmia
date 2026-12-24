---
title: Was kostet KI für eine Familie?
metaTitle: Was kostet KI für eine vierköpfige Familie im Monat?
description: Was KI eine vierköpfige Familie im Monat kostet: Abos, Cloud-Modelle mit eigenem Schlüssel oder lokale Modelle zu Hause, vorgerechnet mit Quellen und Strom.
nav: learn
order: 260
---

# Was kostet KI für eine Familie?

Bezahlte Abos kosten eine vierköpfige Familie rund 80 Dollar im Monat. Mit eigenem Schlüssel für Cloud-Modelle zahlt dieselbe Familie etwa 0,50 bis 10 Dollar im Monat, mit lokalen Modellen auf einem Computer, der eingeschaltet bleibt, rund 1 Euro Strom. Der größte Posten ist der Computer selbst, falls ihr noch keinen habt.

## Das Beispiel

Vier Personen stellen je 10 Fragen am Tag. Das sind 1.200 Fragen in 30 Tagen. Im Schnitt schickt jede Frage 1.500 Token (die Frage und der bisherige Chat) und bekommt eine Antwort von 500 Token, das sind gut 300 Wörter.

| Weg | Rechnung | Pro Monat |
| --- | --- | --- |
| Vier Abos | 4 × 20 $ (Standard-Abo von Anthropic für eine Person, monatlich bezahlt) | **80 $** |
| Eigener Schlüssel, kleines Cloud-Modell | 1,8 Millionen Token hinein × 0,10 $ + 0,6 Millionen heraus × 0,50 $ (Claude Haiku 5.5) | **0,48 $** |
| Eigener Schlüssel, großes Cloud-Modell | 1,8 Millionen Token hinein × 2 $ + 0,6 Millionen heraus × 10 $ (Claude Sonnet 5.6) | **9,60 $** |
| Lokale Modelle auf einem Mac mini | 3,5 kWh × 0,28 € | **1,00 €** |

Preise vom 24. Dezember 2026, bei Abo und Modellen ohne Steuern. Die Anbieter haben auch kostenlose Tarife mit Grenzen, und jährlich bezahlte Abos sind günstiger.

## Woher der Strompreis kommt

Apple gibt für den Mac mini mit M6 4 Watt im Leerlauf und höchstens 70 Watt an. Wir nehmen an, dass er den ganzen Monat läuft und pro Frage 30 Sekunden unter Volllast arbeitet:

- Leerlauf: 4 W × 720 Stunden = 2,9 kWh
- Antworten: 66 W mehr × 10 Stunden = 0,7 kWh

Beim EU-Durchschnitt von 0,283 € pro kWh macht das rund 1 € im Monat, in Deutschland (0,362 €) rund 1,30 €. Andere Computer weichen ab: Ein PC mit Grafikkarte braucht meist mehr.

## Was das Beispiel weglässt

- **Den Computer.** Lokale Modelle wollen 16 GB Arbeitsspeicher oder mehr. Hast du so einen Computer, kostet er nichts extra. Kaufst du einen dafür, rechne den Preis gegen die gesparten Abos.
- **Die Leistung.** Die stärksten Cloud-Modelle beantworten schwierige Fragen besser als ein Modell zu Hause. Abos enthalten außerdem Extras, die ein Schlüssel allein nicht bietet.
- **Deine Nutzung.** Lange Dokumente, Fotos und lange Chats verbrauchen viel mehr Token. Setze beim Anbieter ein Monatslimit; Hemmia kann zusätzlich bei einem [Limit pro Person](/de/guides/models/) stoppen.

## Was Hemmia kostet

Hemmia ist kostenlos, mit lokalen Modellen und mit eigenem Schlüssel; den Anbieter bezahlst du direkt, und wir schlagen nichts auf. Das einzige Extra ist Hemmia Connect, damit dein Telefon den Hub erreicht: in der Beta kostenlos, danach 29 € im Jahr pro Hub. Tailscale leistet dasselbe, wenn du es selbst einrichtest.

## Für eure Familie ausrechnen

Rechne: Personen × Fragen pro Tag × 30. Für je 1.000 Fragen dieser Größe kommen mit dem kleinen Modell rund 0,40 $ zusammen, mit dem großen rund 8 $.

## Quellen

- [Anthropic: Abos](https://claude.com/pricing) und [Preise der Modelle](https://platform.claude.com/docs/en/about-claude/pricing), abgerufen am 24. Dezember 2026
- [Apple: Stromverbrauch des Mac mini](https://support.apple.com/en-us/103253), 21. September 2026
- [Euronews mit Zahlen von Eurostat](https://www.euronews.com/2026/11/12/eu-household-electricity-and-gas-prices-fell-in-the-first-half-of-2026-who-pays-the-most): Strompreise für Haushalte mit Steuern, erstes Halbjahr 2026

Weiter: [wie eine Familie KI privat nutzt](/de/learn/private-ai-for-families/), [einen API-Schlüssel mit Limit holen](/de/guides/api-keys/) oder [welche Modelle auf deinem Computer laufen](/de/learn/models-by-memory/).
