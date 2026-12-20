<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: one step = one Teach session" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <b>English</b> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a>
</p>

Roadmap import is a [LearnHarness](https://github.com/amosblomqvist/learnharness) plugin.
It splits a big roadmap into small steps you can check off. Every new Teach session starts
from the goal of the next step, and the teacher marks the step done after checking that you
reached it.

```mermaid
flowchart LR
  A["roadmap.sh link<br>list · table · PDF<br>book contents · picture"] --> B["Parse<br>(or Parse with AI)"]
  B --> C["Check the steps<br>(+ Review with AI)"]
  C --> D["Queue<br>01 · 02 · 03 …"]
  D -->|Start| E["New Teach session<br>gets the step's goal"]
  E -->|teacher checks you| F["Step ✓<br>next one is ready"]
  F --> D
```

## Features

| Feature | What it does |
|---|---|
| Import from many sources | Takes a roadmap.sh link, pasted lists and headings, tables (Markdown, Excel, CSV), a book's contents page or a PDF. Any other text or a picture goes through AI. |
| Section or subtopic | You decide what counts as a step. roadmap.sh/linux gives 16 sections or 87 subtopics. |
| Review with AI | Reshapes the roadmap so that each step fits one Teach session. Goals become checkable, steps follow their prerequisites, and long or short steps are split or merged to match your session length. No original step is lost, and you accept or reject the proposal. |
| One session per step | When you start a step and open a Teach session, the step's goal, its topics and the steps you have finished are put in front of your first message. In auto mode the next step is picked every time. |
| Teacher tools | The teacher can start the next step. After checking you, it marks the step done with a one-line summary. |
| Weak spots carry over | When the teacher completes a step, it writes down what was still shaky. The next steps begin with a short warm-up on those points, and the teacher removes them once you handle them well. |
| Step materials | Steps imported from roadmap.sh get the topic's description and links to courses, articles and videos. The teacher recommends one or two of them. |
| Progress survives updates | You can import a newer version into the same roadmap. Steps that match keep their status and sessions. |
| Export | Copy the roadmap as Markdown, or download it as .md or .json. The JSON file imports back unchanged. |
| Six languages | The interface, the step prompts and the import parser work in six languages, and each roadmap has its own lesson language. |

## Quick start

1. Install the plugin (see below), enable it and restart LearnHarness.
2. In the sidebar, choose **Open Roadmap**, paste `roadmap.sh/linux` into **Link**, press **Load from link**, then **Save roadmap**.
3. Press **Start** on step 1, open a new **Teach** session and send any message.

The session takes the step's name (`01 · Navigation Basics…`), so a folder of sessions
reads like the roadmap itself.

## Install

From the app: open Settings → Community plugins → Browse. This works once the plugin is
listed in the catalog.

By hand: download `roadmap-import-<version>.zip` from
[Releases](https://github.com/sysvltk/roadmap-import/releases) and extract it into
`<plugins-directory>/roadmap-import/dist/`. Settings → Community plugins shows where the
plugins directory is. Refresh the list, enable **Roadmap import** and restart LearnHarness.

To update by hand, replace only `dist/`. Your roadmaps are kept next to it, in `data/`.

## Import formats

| Source | What becomes a step |
|---|---|
| `roadmap.sh/<name>` | Each topic on the main path. Its subtopics become topics, or steps if you pick the subtopic level. |
| Numbered list, `- ` items, `##` headings | Each top-level item. `Title — goal` splits off the goal, `Goal: …` sets it, and `a; b; c` or `Topics: …` adds topics. |
| Table (Markdown, cells copied from Excel or Sheets, CSV/TSV) | Each row. Headers such as Title, Goal and Topics are recognised in all six languages. |
| Book contents page | Each chapter, with its sections as topics. Front matter and page numbers are dropped. |
| GitHub file link, other web page | The page is loaded as text and parsed as above. |
| PDF, .md, .txt, .csv, .tsv, .json | The file is read on your computer and parsed as above. |
| Anything else, or a picture | **Parse with AI**: a model pulls out the structure. Pictures go to the Vision slot. |

## Projects

When you import from roadmap.sh, you can also add the roadmap's practical projects. Each
one becomes a step and is placed after the topics it builds on. A project step carries the
original requirements from roadmap.sh, and the teacher helps with hints and questions but
does not write the solution for you.

When you say a project is finished, the teacher checks your public GitHub repository
through GitHub's public API. It uses no token. The check looks at four things: the
repository is public, it has a README, the README links to the project page, and the
commits carry no personal email addresses. If a commit uses an address that is not a
GitHub noreply address, the check reports how many commits do, never the address itself.
Set up a noreply address before your first commit to avoid this.

You submit the project to roadmap.sh yourself. The plugin does not log in there and does
not send anything on your behalf.

## Languages

You change the interface language with the switcher at the top of the Roadmap view. The
choice is saved, and until you make one the plugin follows the system language.

Lessons have a language of their own, set per roadmap. The step prompt is written in that
language and includes a line that tells the teacher which language to teach in:
`Lesson language: …`, or a local label followed by `(Lesson language)`. If the roadmap
itself is in a different language, **Review with AI** translates the steps.

## Privacy

Your roadmaps stay on your computer, in the plugin's `data/` folder.

The plugin goes online in these cases only:

- When you press **Load from link**, it requests that one address.
- For a roadmap.sh import with step materials turned on, it loads each step's materials from api.roadmap.sh.
- With projects turned on, it loads roadmap.sh/<slug>/projects during the import and then, in the background, roadmap.sh/projects/<id> to get each project's requirements.
- When the teacher runs the repository check, it calls api.github.com and raw.githubusercontent.com. It reads public data only and sends no token.

AI features run on the models you choose in Settings → Agent → Models. The plugin comes
with no models or API keys of its own.

## Limits

- The plugin API cannot create a session or type into the message box, so you open the
  Teach session yourself. A host API for this is requested in
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Steps are known only to the Teacher agent. The prober and practice agents do not see them.
- Picture import needs a Vision model that accepts images in tool results. If the model
  refuses, you see the error and can paste the text instead.

## Development

The plugin is written in plain JavaScript and has no build step. `dist/main.js` contains
the view, the parsers, merging and export. `dist/backend.cjs` contains storage, the
roadmap.sh converter, URL loading, the AI workers and the teacher tools. Edit the files in
`dist/` directly and restart LearnHarness to load your changes. Tests live in `test/` and
run with `node test/<name>.test.mjs`.

Bug reports and ideas are welcome in [Issues](https://github.com/sysvltk/roadmap-import/issues).

## License

MIT, see [LICENSE](LICENSE).
