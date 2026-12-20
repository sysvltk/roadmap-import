<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: ein Schritt = eine Teach-Sitzung" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a> · <b>Deutsch</b> · <a href="README.fr.md">Français</a>
</p>

Ein Plugin für [LearnHarness](https://github.com/amosblomqvist/learnharness), das eine große
Roadmap in eine Warteschlange kleiner Schritte mit überprüfbaren Zielen verwandelt. Jede
neue Teach-Sitzung beginnt mit dem Ziel des nächsten Schritts, und der Lehrer hakt den
Schritt ab, sobald du es erreicht hast.

```mermaid
flowchart LR
  A["roadmap.sh-Link<br>Liste · Tabelle · PDF<br>Inhaltsverzeichnis · Bild"] --> B["Einlesen<br>(oder Mit KI einlesen)"]
  B --> C["Schritte prüfen<br>(+ Mit KI prüfen)"]
  C --> D["Warteschlange<br>01 · 02 · 03 …"]
  D -->|Starten| E["Neue Teach-Sitzung<br>erhält das Ziel des Schritts"]
  E -->|der Lehrer prüft dich| F["Schritt ✓<br>der nächste ist bereit"]
  F --> D
```

## Funktionen

| | |
|---|---|
| **Import von überall** | Ein roadmap.sh-Link, eingefügte Listen und Überschriften, Tabellen (Markdown, Excel, CSV), das Inhaltsverzeichnis eines Buchs, ein PDF oder beliebiger Text und Bilder per KI |
| **Abschnitt oder Unterthema** | Du wählst, was ein Schritt ist: roadmap.sh/linux ergibt 16 Abschnitte oder 87 Unterthemen |
| **Mit KI prüfen** | Passt die Roadmap an eine Teach-Sitzung pro Schritt an: überprüfbare Ziele, Reihenfolge nach Voraussetzungen, Teilen oder Zusammenlegen passend zur Sitzungslänge. Kein ursprünglicher Schritt geht verloren, und du übernimmst oder verwirfst den Vorschlag |
| **Eine Sitzung pro Schritt** | Drücke Starten und öffne eine Teach-Sitzung: Ziel, Themen und erledigte Schritte stehen vor deiner ersten Nachricht. Im Automatikmodus nimmt jede neue Sitzung den nächsten Schritt |
| **Werkzeuge für den Lehrer** | Der Lehrer kann den nächsten Schritt starten und hakt ihn nach der Prüfung mit einer einzeiligen Zusammenfassung ab |
| **Schwachstellen wandern mit** | Beim Abschließen eines Schritts notiert der Lehrer, was noch wackelig war. Die nächsten Schritte beginnen mit einem kurzen Aufwärmen dazu, und der Lehrer entfernt die Punkte, sobald du sie sicher beherrschst |
| **Materialien zum Schritt** | Bei roadmap.sh-Importen erhält jeder Schritt die Themenbeschreibung und Links zu Kursen, Artikeln und Videos; der Lehrer empfiehlt ein oder zwei davon |
| **Fortschritt übersteht Updates** | Importiere eine neuere Version in dieselbe Roadmap: passende Schritte behalten Status und Sitzungen |
| **Export** | Als Markdown kopieren oder als .md und .json herunterladen (das JSON lässt sich wieder importieren) |
| **Sechs Sprachen** | Oberfläche, Schritt-Prompts und Import-Parser, dazu eine Unterrichtssprache pro Roadmap |

## Schnellstart

1. Installiere das Plugin (siehe unten), aktiviere es und starte LearnHarness neu.
2. Seitenleiste → **Roadmap öffnen** → `roadmap.sh/linux` in **Link** einfügen → **Über Link laden** → **Roadmap speichern**.
3. Drücke **Starten** bei Schritt 1, öffne eine neue **Teach**-Sitzung und sende eine beliebige Nachricht.

Die Sitzung wird nach dem Schritt benannt (`01 · Navigation Basics…`), sodass sich die
Sitzungsliste wie die Roadmap selbst liest.

## Installation

- **In der App**: Settings → Community plugins → Browse, sobald das Plugin im Katalog ist.
- **Von Hand**: lade `roadmap-import-<Version>.zip` unter
  [Releases](https://github.com/sysvltk/roadmap-import/releases) herunter und entpacke es nach
  `<Plugin-Ordner>/roadmap-import/dist/` (Settings → Community plugins zeigt den Ordner).
  Refresh drücken, **Roadmap import** aktivieren, LearnHarness neu starten.
- **Von Hand aktualisieren**: ersetze nur `dist/`. Deine Roadmaps liegen daneben im Ordner `data/`.

## Importformate

| Quelle | Was wird zum Schritt |
|---|---|
| `roadmap.sh/<Name>` | Jedes Thema des Hauptpfads; seine Unterthemen werden zu Themen, oder zu Schritten auf Unterthemen-Ebene |
| Nummerierte Liste, `- `-Punkte, `##`-Überschriften | Jeder Punkt der obersten Ebene. `Titel — Ziel` trennt das Ziel ab; `Ziel: …` setzt es; `a; b; c` und `Themen: …` fügen Themen hinzu |
| Tabelle (Markdown, Zellen aus Excel oder Sheets, CSV/TSV) | Jede Zeile. Kopfzeilen wie Schritt/Lernziel/Themen werden in allen sechs Sprachen erkannt |
| Inhaltsverzeichnis eines Buchs | Jedes Kapitel; seine Abschnitte werden zu Themen. Vorwort, Register und Seitenzahlen entfallen |
| Link auf eine GitHub-Datei, andere Webseite | Wird als Text geladen und wie oben eingelesen |
| PDF, .md, .txt, .csv, .tsv, .json | Werden auf deinem Rechner gelesen und wie oben eingelesen |
| Alles andere oder ein Bild | **Mit KI einlesen**: ein Modell erkennt die Struktur (Bilder nutzen den Vision-Slot) |

## Projekte

Beim Import von roadmap.sh kannst du die Praxisprojekte der Roadmap als Schritte hinzufügen; sie stehen nach den Themen, zu denen sie gehören. Jeder Projektschritt enthält die originalen Anforderungen, und die Lehrkraft begleitet ihn mit Hinweisen und Fragen, nie mit einer Lösung. Sagst du, dass du fertig bist, prüft die Lehrkraft dein öffentliches GitHub-Repository über die öffentliche API, ohne Token: ob es öffentlich ist, eine README hat, auf die Projektseite verlinkt und keine privaten E-Mail-Adressen in den Commits enthält. Die Prüfung gibt nie eine Nicht-noreply-Adresse aus, nur die Anzahl der Commits damit; lege deshalb vor dem ersten Commit eine GitHub-noreply-Adresse fest. Die Abgabe bei roadmap.sh bleibt manuell: Das Plugin meldet sich nie an und sendet nichts für dich.

## Sprachen

- **Oberfläche**: die Auswahl sitzt oben in der Roadmap-Ansicht und wird gespeichert.
  Standard ist die Systemsprache.
- **Unterricht**: jede Roadmap hat ihre eigene Unterrichtssprache. Der Schritt-Prompt ist in
  ihr geschrieben, und die Sprachzeile (`Unterrichtssprache (Lesson language): …`) sagt dem
  Lehrer, in welcher Sprache er unterrichten soll. Ist die Roadmap in einer anderen Sprache,
  übersetzt **Mit KI prüfen** die Schritte.

## Datenschutz

- Deine Roadmaps bleiben auf deinem Rechner, im Ordner `data/` des Plugins.
- Eine Anfrage ins Internet geht nur raus, wenn du **Über Link laden** drückst, und nur an diese Website. Bei roadmap.sh-Importen mit aktivierten Materialien lädt das Plugin danach die Materialien jedes Schritts von api.roadmap.sh. Bei aktivierten Projekten lädt es außerdem roadmap.sh/<slug>/projects beim Import und im Hintergrund roadmap.sh/projects/<id> für die Anforderungen jedes Projekts. api.github.com und raw.githubusercontent.com werden nur angefragt, wenn die Lehrkraft die Repository-Prüfung ausführt (öffentliche Daten, kein Token).
- KI-Funktionen nutzen die Modelle aus Settings → Agent → Models. Das Plugin bringt keine
  eigenen Modelle oder Schlüssel mit.

## Einschränkungen

- Die Plugin-API kann weder eine Sitzung anlegen noch das Nachrichtenfeld füllen, daher
  öffnest du die Teach-Sitzung selbst. Eine API dafür ist in
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588) angefragt.
- Nur der Lehrer-Agent kennt die Schritte (nicht die Wissensprüfung und nicht die Übung).
- Der Bildimport braucht ein Vision-Modell, das Bilder in Werkzeugergebnissen annimmt.
  Schlägt er fehl, wird der Fehler angezeigt und du kannst den Text einfügen.

## Entwicklung

Reines JavaScript ohne Build-Schritt. `dist/main.js` enthält die Ansicht, die Parser, das
Zusammenführen und den Export; `dist/backend.cjs` enthält die Speicherung, den
roadmap.sh-Konverter, das Laden per Link, die KI-Worker und die Lehrer-Werkzeuge. Bearbeite
`dist/` direkt und starte LearnHarness neu.

Fehlerberichte und Ideen sind in den [Issues](https://github.com/sysvltk/roadmap-import/issues) willkommen.

## Lizenz

MIT, siehe [LICENSE](LICENSE).
