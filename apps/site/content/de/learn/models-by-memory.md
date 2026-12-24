---
title: Welche KI-Modelle laufen mit 8, 16, 24 oder 32 GB?
metaTitle: Lokale KI-Modelle für 8, 16, 24 und 32 GB RAM
description: Welche lokalen KI-Modelle mit 8, 16, 24 oder 32 GB Arbeitsspeicher laufen: Downloadgröße und Speicherbedarf beliebter Ollama-Modelle, laufend aktualisiert.
nav: learn
order: 210
---

# Welche KI-Modelle laufen mit 8, 16, 24 oder 32 GB?

Mit 8 GB Arbeitsspeicher laufen kleine Modelle bis etwa 4 Milliarden Parameter (4B), mit 16 GB Modelle um 12B und mit 32 GB Modelle von 26B bis 35B. Als Faustregel braucht ein Modell seine Downloadgröße plus 15 Prozent plus 2 GB, und das sollte höchstens etwa 70 Prozent deines Arbeitsspeichers sein.

| Dein Computer | Eine gute erste Wahl | Download |
| --- | --- | --- |
| 8 GB | Qwen 3 4B (`qwen3:4b-instruct`): kurze, einfache Antworten, keine Fotos | 2,5 GB |
| 12 GB | Gemma 4 E2B (`gemma4:e2b`): klein, versteht Fotos | 4,6 GB |
| 16 oder 24 GB | Gemma 4 12B (`gemma4:12b`): gute Antworten, versteht Fotos | 8 GB |
| 32 GB und mehr | Gemma 4 26B (`gemma4:26b`): bei uns der beste Allrounder | 19 GB |

Diese vier empfiehlt Hemmia von sich aus. Sie sind unsere Wahl aus der täglichen Nutzung, kein Ergebnis eines wissenschaftlichen Tests.

## Beliebte Modelle nach Computergröße

Die Listen zeigen Modelle der bei Ollama am häufigsten geladenen Familien, deren geschätzter Bedarf zu diesem Computer passt. Auf einem größeren Computer läuft auch alles, was bei den kleineren steht.

<!-- models table="memory" -->

## Wie schnell sind sie?

Diese Modelle haben wir auf einem einzigen Computer gemessen, einem Mac mini mit 32 GB. Zehn Token sind grob sieben englische Wörter, auf Deutsch meist etwas weniger. Ein größeres Modell ist nicht immer langsamer: Gemma 4 26B und Qwen 4 35B nutzen für jedes Wort nur einen Teil ihrer Parameter und schreiben deshalb schneller als Gemma 4 12B.

<!-- models table="speed" -->

## Wie die Zahlen zustande kommen

- **Download** ist die genaue Größe in der Ollama-Bibliothek.
- **Speicherbedarf** ist eine Schätzung: Downloadgröße × 1,15 + 2 GiB. Das lässt Platz für einen Chat von rund 32.000 Token, also grob 20.000 Wörtern. Bei Qwen 4 35B, das nur einen Teil seiner Daten lädt, beruht die Schätzung auf einer Messung.
- **Computergröße** ist die kleinste, bei der das Modell höchstens etwa 70 Prozent des Arbeitsspeichers belegt, damit das System und andere Programme Platz haben. Einzige Ausnahme ist Qwen 4 35B: Es braucht mehr, und mit 32 GB läuft es, wenn sonst wenig offen ist.
- Die Liste stammt aus dem Katalog, den Hemmia jede Nacht aktualisiert.
- **Geschwindigkeit** ist gemessen, nicht geschätzt: jedes Modell allein, frisch geladen, drei Durchläufe, und der mittlere Wert zählt. **Liest** steht für einen Text von rund 4.000 Token, **schreibt** für eine Antwort von bis zu 400 Token.
- **Speicher (gemessen)** ist der Wert, den Ollama mit Platz für einen Chat von 8.192 Token meldet. Die Schätzung oben rechnet mit einem längeren Chat und liegt deshalb meist höher. Wo Ollama keinen plausiblen Wert lieferte, steht das in der Tabelle.

Bei einem Mac mit Apple-Chip zählt der ganze Arbeitsspeicher, weil Prozessor und Grafik ihn teilen. Bei einem PC mit Grafikkarte ist ein Modell nur schnell, wenn es in den Speicher **der Karte** passt; sonst läuft es auch, aber deutlich langsamer.

## Was die Tabelle nicht zeigt

- **Qualität.** Ein größeres Modell antwortet meist besser, aber nicht immer. Probiere zwei mit deinen eigenen Fragen aus.
- **Mehrere Personen gleichzeitig.** Ein Modell beantwortet eine Frage nach der anderen, außer du gibst ihm mehr Speicher.
- **Lange Dokumente.** Lange Chats und große PDFs brauchen mehr Speicher als geschätzt.
- **Andere Computer.** Die Geschwindigkeiten stammen von einem einzigen Mac mini. Deiner kann schneller oder langsamer sein, und lange Chats bremsen jedes Modell.
- **Neuere Versionen.** Gemessen sind die Versionen, die an dem Tag installiert waren. Ollama hat Qwen 3.8 27B (MLX) inzwischen um einen Teil ergänzt; frisch geladen kann es sich anders verhalten.

## Daten herunterladen

Alle Modelle stehen in einer [CSV-Datei](/data/local-ai-models.csv). Du darfst sie frei verwenden, auch geschäftlich, wenn du die Quelle nennst: „Hemmia, hemmia.app“ ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## Ausprobieren

In Hemmia zeigt **Einstellungen → Modelle**, was zu deinem Computer passt, und markiert das passendste Modell als empfohlen. Siehe [KI-Modelle auswählen](/de/guides/models/) und [Hemmia auf dem Mac einrichten](/de/guides/mac/).
