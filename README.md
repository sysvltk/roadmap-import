<p align="center">
  <img src="assets/banner.png" alt="Roadmap import: one step = one Teach session" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <b>English</b> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a>
</p>

A [LearnHarness](https://github.com/amosblomqvist/learnharness) plugin that turns a big
roadmap into a queue of small, checkable steps. Each new Teach session starts from the
next step's goal, and the teacher marks the step done once you have met it.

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

| | |
|---|---|
| **Import from anywhere** | A roadmap.sh link, pasted lists and headings, tables (Markdown, Excel, CSV), a book's contents page, a PDF, or any text or picture through AI |
| **Section or subtopic** | Choose what a step is: roadmap.sh/linux gives 16 sections or 87 subtopics |
| **Review with AI** | Fits the roadmap to one Teach session per step: checkable goals, prerequisite order, split or merge to your session length. Every original step is kept, and you accept or reject the proposal |
| **Session per step** | Start a step and open a Teach session: the step's goal, topics and completed steps go in front of your first message. Auto mode takes the next step every time |
| **Teacher tools** | The teacher can start the next step and marks it done with a one-line summary after checking you |
| **Weak spots carry over** | When the teacher completes a step, it records what was shaky. The next steps open with a short warm-up on those spots, and the teacher clears them once you handle them well |
| **Step materials** | For roadmap.sh imports, each step gets the topic's description and links to courses, articles and videos; the teacher recommends one or two |
| **Progress survives updates** | Re-import a newer version into the same roadmap: matched steps keep their status and sessions |
| **Export** | Copy as Markdown, or download .md and .json (the JSON imports back as is) |
| **Six languages** | Interface, step prompts and the import parser, plus a lesson language per roadmap |

## Quick start

1. Install the plugin (below), enable it and restart LearnHarness.
2. Sidebar → **Open Roadmap** → paste `roadmap.sh/linux` into **Link** → **Load from link** → **Save roadmap**.
3. Press **Start** on step 1, open a new **Teach** session and send any message.

The session is named after the step (`01 · Navigation Basics…`), so a folder of sessions
reads like the roadmap.

## Install

- **From the app**: Settings → Community plugins → Browse, once the plugin is listed.
- **By hand**: download `roadmap-import-<version>.zip` from
  [Releases](https://github.com/sysvltk/roadmap-import/releases) and extract it into
  `<plugins-directory>/roadmap-import/dist/` (Settings → Community plugins shows the folder).
  Refresh, enable **Roadmap import**, restart LearnHarness.
- **Updating by hand**: replace only `dist/`. Your roadmaps live in the sibling `data/` folder.

## Import formats

| Source | What becomes a step |
|---|---|
| `roadmap.sh/<name>` | Each topic on the main path; its subtopics become topics, or steps at subtopic level |
| Numbered list, `- ` items, `##` headings | Each top-level item. `Title — goal` splits the goal off; `Goal: …` sets it; `a; b; c` and `Topics: …` add topics |
| Table (Markdown, cells from Excel or Sheets, CSV/TSV) | Each row. Headers such as Title/Goal/Topics are recognised in all six languages |
| Book contents page | Each chapter; its sections become topics. Front matter and page numbers are dropped |
| GitHub file link, other web page | Loaded as text, then parsed as above |
| PDF, .md, .txt, .csv, .tsv, .json | Read locally, then parsed as above |
| Anything else, or a picture | **Parse with AI**: a model extracts the structure (pictures use the Vision slot) |

## Projects

On a roadmap.sh import you can add the roadmap's practical projects as steps, placed after the topics they follow. Each project step carries the original requirements, and the teacher guides it with hints and questions, never a solution. When you say it is done, the teacher checks your public GitHub repository through the public API, without a token: that it is public, has a README, links to the project page, and has no personal commit emails. The check never prints a non-noreply email, only how many commits have one, so set a GitHub noreply address before your first commit. Submitting to roadmap.sh stays manual: the plugin never logs in or submits for you.

## Languages

- **Interface**: the switcher sits at the top of the Roadmap view and the choice is saved.
  The default is the system language.
- **Lessons**: each roadmap has its own lesson language. The step prompt is written in it,
  and its language line (`Lesson language: …`, or a local label followed by
  `(Lesson language)`) tells the teacher which language to teach in. If the roadmap is in
  another language, **Review with AI** translates the steps.

## Privacy

- Your roadmaps stay on your computer, in the plugin's `data/` folder.
- A web request goes out only when you press **Load from link**, and only to that site. For roadmap.sh imports with step materials on, the plugin then loads each step's materials from api.roadmap.sh. With projects on, it also loads roadmap.sh/<slug>/projects at import and, in the background, roadmap.sh/projects/<id> for each project's requirements. api.github.com and raw.githubusercontent.com are contacted only when the teacher runs the repository check (public data, no token).
- AI features use the models you set in Settings → Agent → Models. The plugin ships no
  models or keys of its own.

## Limits

- The plugin API cannot create a session or fill the message box, so you open the Teach
  session yourself. A host API for that is requested in
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Only the Teacher agent knows about steps (not the prober or practice).
- Picture import needs a Vision model that accepts images in tool results. If it fails,
  the error is shown and you can paste the text instead.

## Development

Plain JavaScript, no build step. `dist/main.js` holds the view, parsers, merge and export;
`dist/backend.cjs` holds storage, the roadmap.sh converter, URL fetch, the AI workers and
the teacher tools. Edit `dist/` in place and restart LearnHarness to load changes.

Bug reports and ideas are welcome in [Issues](https://github.com/sysvltk/roadmap-import/issues).

## License

MIT, see [LICENSE](LICENSE).
