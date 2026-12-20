<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: ein Schritt = eine Teach-Sitzung" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a> · <b>Deutsch</b> · <a href="README.fr.md">Français</a>
</p>

Roadmap import ist ein Plugin für [LearnHarness](https://github.com/amosblomqvist/learnharness).
Es zerlegt eine große Roadmap in kleine Schritte, die sich überprüfen lassen. Jede neue
Teach-Sitzung beginnt mit dem Ziel des nächsten Schritts, und der Lehrer hakt den Schritt
ab, wenn er geprüft hat, dass du das Ziel erreicht hast.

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

| Funktion | Was sie macht |
|---|---|
| Import aus vielen Quellen | Nimmt einen roadmap.sh-Link, eingefügte Listen und Überschriften, Tabellen (Markdown, Excel, CSV), das Inhaltsverzeichnis eines Buchs oder ein PDF. Jeder andere Text und jedes Bild geht über die KI. |
| Abschnitt oder Unterthema | Du legst fest, was als Schritt zählt. roadmap.sh/linux ergibt 16 Abschnitte oder 87 Unterthemen. |
| Mit KI prüfen | Baut die Roadmap so um, dass jeder Schritt in eine Teach-Sitzung passt. Die Ziele werden überprüfbar, die Schritte folgen ihren Voraussetzungen, und zu lange oder zu kurze Schritte werden passend zu deiner Sitzungslänge geteilt oder zusammengelegt. Kein ursprünglicher Schritt geht verloren, und du übernimmst oder verwirfst den Vorschlag. |
| Eine Sitzung pro Schritt | Wenn du einen Schritt startest und eine Teach-Sitzung öffnest, stehen das Ziel des Schritts, seine Themen und die schon erledigten Schritte vor deiner ersten Nachricht. Im Automatikmodus nimmt jede neue Sitzung den nächsten Schritt. |
| Werkzeuge für den Lehrer | Der Lehrer kann den nächsten Schritt starten. Nach der Prüfung hakt er den Schritt mit einer einzeiligen Zusammenfassung ab. |
| Schwachstellen wandern mit | Beim Abschließen eines Schritts notiert der Lehrer, was noch wackelig war. Die nächsten Schritte beginnen mit einem kurzen Aufwärmen zu diesen Punkten, und der Lehrer streicht sie, sobald du sie sicher beherrschst. |
| Materialien zum Schritt | Schritte aus roadmap.sh bekommen die Themenbeschreibung und Links zu Kursen, Artikeln und Videos. Der Lehrer empfiehlt ein oder zwei davon. |
| Fortschritt übersteht Updates | Du kannst eine neuere Version in dieselbe Roadmap importieren. Passende Schritte behalten ihren Status und ihre Sitzungen. |
| Export | Kopiere die Roadmap als Markdown oder lade sie als .md oder .json herunter. Die JSON-Datei lässt sich unverändert wieder importieren. |
| Sechs Sprachen | Oberfläche, Schritt-Prompts und Import-Parser funktionieren in sechs Sprachen, und jede Roadmap hat ihre eigene Unterrichtssprache. |

## Schnellstart

1. Installiere das Plugin (siehe unten), aktiviere es und starte LearnHarness neu.
2. Wähle in der Seitenleiste **Roadmap öffnen**, füge `roadmap.sh/linux` in **Link** ein, drücke **Über Link laden** und dann **Roadmap speichern**.
3. Drücke **Starten** bei Schritt 1, öffne eine neue **Teach**-Sitzung und sende eine beliebige Nachricht.

Die Sitzung bekommt den Namen des Schritts (`01 · Navigation Basics…`), sodass sich ein
Ordner mit Sitzungen wie die Roadmap selbst liest.

## Installation

In der App: öffne Settings → Community plugins → Browse. Das geht, sobald das Plugin im
Katalog steht.

Von Hand: lade `roadmap-import-<Version>.zip` unter
[Releases](https://github.com/sysvltk/roadmap-import/releases) herunter und entpacke es nach
`<Plugin-Ordner>/roadmap-import/dist/`. Wo der Plugin-Ordner liegt, zeigt Settings →
Community plugins. Drücke Refresh, aktiviere **Roadmap import** und starte LearnHarness neu.

Zum Aktualisieren von Hand ersetzt du nur `dist/`. Deine Roadmaps liegen daneben in `data/`.

## Importformate

| Quelle | Was wird zum Schritt |
|---|---|
| `roadmap.sh/<Name>` | Jedes Thema des Hauptpfads. Seine Unterthemen werden zu Themen, oder zu Schritten, wenn du die Unterthemen-Ebene wählst. |
| Nummerierte Liste, `- `-Punkte, `##`-Überschriften | Jeder Punkt der obersten Ebene. `Titel — Ziel` trennt das Ziel ab, `Ziel: …` setzt es, und `a; b; c` oder `Themen: …` fügen Themen hinzu. |
| Tabelle (Markdown, aus Excel oder Sheets kopierte Zellen, CSV/TSV) | Jede Zeile. Kopfzeilen wie Schritt, Lernziel und Themen werden in allen sechs Sprachen erkannt. |
| Inhaltsverzeichnis eines Buchs | Jedes Kapitel, mit seinen Abschnitten als Themen. Vorwort, Register und Seitenzahlen fallen weg. |
| Link auf eine GitHub-Datei, andere Webseite | Die Seite wird als Text geladen und wie oben eingelesen. |
| PDF, .md, .txt, .csv, .tsv, .json | Die Datei wird auf deinem Rechner gelesen und wie oben eingelesen. |
| Alles andere oder ein Bild | **Mit KI einlesen**: ein Modell erkennt die Struktur. Bilder gehen an den Vision-Slot. |

## Projekte

Beim Import von roadmap.sh kannst du auch die Praxisprojekte der Roadmap hinzufügen. Jedes
Projekt wird zu einem Schritt und steht hinter den Themen, auf denen es aufbaut. Der
Projektschritt enthält die originalen Anforderungen von roadmap.sh, und der Lehrer hilft mit
Hinweisen und Fragen, schreibt die Lösung aber nicht für dich.

Wenn du sagst, dass ein Projekt fertig ist, prüft der Lehrer dein öffentliches
GitHub-Repository über die öffentliche GitHub-API, ohne Token. Geprüft werden vier Dinge:
Das Repository ist öffentlich, es hat eine README, die README verlinkt auf die Projektseite,
und die Commits enthalten keine privaten E-Mail-Adressen. Nutzt ein Commit eine Adresse, die
keine GitHub-noreply-Adresse ist, meldet die Prüfung nur, wie viele Commits das betrifft, die
Adresse selbst zeigt sie nie. Richte vor dem ersten Commit eine noreply-Adresse ein, dann
passiert das gar nicht erst.

Die Abgabe bei roadmap.sh machst du selbst. Das Plugin meldet sich dort nicht an und sendet
nichts in deinem Namen.

## Sprachen

Die Sprache der Oberfläche wechselst du mit der Auswahl oben in der Roadmap-Ansicht. Die
Wahl wird gespeichert, und solange du keine triffst, nimmt das Plugin die Systemsprache.

Der Unterricht hat eine eigene Sprache, die pro Roadmap festgelegt wird. Der Schritt-Prompt
ist in dieser Sprache geschrieben und enthält eine Zeile, die dem Lehrer sagt, in welcher
Sprache er unterrichten soll: `Unterrichtssprache (Lesson language): …`. Ist die Roadmap
selbst in einer anderen Sprache, übersetzt **Mit KI prüfen** die Schritte.

## Datenschutz

Deine Roadmaps bleiben auf deinem Rechner, im Ordner `data/` des Plugins.

Ins Internet geht das Plugin nur in diesen Fällen:

- Wenn du **Über Link laden** drückst, ruft es genau diese eine Adresse ab.
- Bei roadmap.sh-Importen mit aktivierten Materialien lädt es die Materialien jedes Schritts von api.roadmap.sh.
- Mit aktivierten Projekten lädt es beim Import roadmap.sh/<slug>/projects und danach im Hintergrund roadmap.sh/projects/<id>, um die Anforderungen jedes Projekts zu holen.
- Wenn der Lehrer die Repository-Prüfung startet, fragt es api.github.com und raw.githubusercontent.com an. Es liest nur öffentliche Daten und sendet kein Token.

KI-Funktionen laufen auf den Modellen, die du in Settings → Agent → Models auswählst. Das
Plugin bringt keine eigenen Modelle oder API-Schlüssel mit.

## Einschränkungen

- Die Plugin-API kann weder eine Sitzung anlegen noch in das Nachrichtenfeld schreiben,
  daher öffnest du die Teach-Sitzung selbst. Eine API dafür ist in
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588) angefragt.
- Nur der Lehrer-Agent kennt die Schritte. Die Agenten für Wissensprüfung und Übung sehen sie nicht.
- Der Bildimport braucht ein Vision-Modell, das Bilder in Werkzeugergebnissen annimmt. Lehnt
  das Modell ab, siehst du den Fehler und kannst den Text stattdessen einfügen.

## Entwicklung

Das Plugin ist in reinem JavaScript geschrieben und hat keinen Build-Schritt. `dist/main.js`
enthält die Ansicht, die Parser, das Zusammenführen und den Export. `dist/backend.cjs`
enthält die Speicherung, den roadmap.sh-Konverter, das Laden per Link, die KI-Worker und
die Lehrer-Werkzeuge. Bearbeite die Dateien in `dist/` direkt und starte LearnHarness neu,
damit die Änderungen geladen werden. Die Tests liegen in `test/` und laufen mit
`node test/<Name>.test.mjs`.

Fehlerberichte und Ideen sind in den [Issues](https://github.com/sysvltk/roadmap-import/issues) willkommen.

## Lizenz

MIT, siehe [LICENSE](LICENSE).
