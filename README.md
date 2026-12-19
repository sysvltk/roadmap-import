# Roadmap import (LearnHarness plugin)

Paste a roadmap and get a queue of steps. Each new Teach session starts from the next
step's goal, and the teacher marks a step done once you have met that goal.

Related feature request: https://github.com/amosblomqvist/learnharness/issues/1588

## Install

- **From the app**: Settings → Community plugins → Browse (once the plugin is listed).
- **By hand**: download `roadmap-import-<version>.zip` from Releases and extract it into
  `<plugins-directory>/roadmap-import/dist/` (the folder Settings → Community plugins shows).
  Refresh, enable **Roadmap import**, restart LearnHarness. Updating: replace only `dist/`;
  your roadmaps live in the sibling `data/` folder.

Requires LearnHarness 0.9.2 or later.

## Languages

- **Interface**: English, Русский, Português (BR), Español, Deutsch, Français. The switcher
  sits at the top of the Roadmap view; the choice is saved. Default: the system language.
- **Lessons**: each roadmap has its own lesson language (the same six). The step prompt is
  written in it, and its language line (`Lesson language: …`, `Язык урока: …`, or a local
  label followed by `(Lesson language)`) tells the teacher which language to teach in.
- **Import** understands Goal/Topics lines, table headers and contents pages in all six
  languages (e.g. `Objetivo:`, `Ziel:`, `Capítulo 1`, `Table des matières`).

## How it works

1. **Sidebar → Open Roadmap.** Bring the roadmap in any of these ways:
   - **Link**: `roadmap.sh/<name>` is read from roadmap.sh's own data (sections, their
     subtopics, the main path order). GitHub file links load the raw file; other pages
     are reduced to text. The request goes out only when you press the button.
   - **Paste or load a file** (.md .txt .pdf .csv .tsv .json) and press **Parse**. It reads:
     numbered lists, `- ` items and headings at any depth; tables (Markdown pipes, cells
     copied from Excel/Sheets, CSV with a header such as Title/Goal/Topics or Тема/Цель/Темы);
     a book's contents page (chapters → steps, sections → topics, front matter and page
     numbers dropped); this plugin's own JSON export.
     - Step line: `Title — goal` (only a dash with spaces around it splits title from goal).
     - `Goal: …` / `Цель: …` sets the goal; `a; b; c` and `Topics: …` / `Темы: …` add topics.
   - **Parse with AI** for anything else (an article, a syllabus, a chat answer). A picture
     of a roadmap (PNG/JPG/WEBP/GIF, under 8 MB) goes straight to it and uses the Vision
     slot. The model extracts the structure only; Review with AI reshapes it later.
   - **Into**: a new roadmap, or an existing one. Updating matches steps by title: matched
     steps keep their status, sessions and summary; steps with progress that the new
     version lacks stay; untouched old steps go. Badges show which is which.
2. **Lesson language** (per roadmap): detected from the roadmap text (Cyrillic → Русский,
   otherwise English), changeable in the preview and on the queue screen (ru, en, pt, es,
   de, fr). The step prompt gets a `Lesson language: …` / `Язык урока: …` line and labels
   in that language (ru/en); the teacher is told that line rules the whole lesson. If the
   roadmap is in another language, **Review with AI** translates the steps.
3. **Check the steps** (rename, edit goals, reorder, remove, add) → **Save**.
   - **What is a step** (shown when the roadmap has two levels): Section (e.g. 16 for
     roadmap.sh/linux, subtopics become topics) or Subtopic (87, the section is kept and
     appears in the prompt as `Section: …`).
   - **Review with AI** (optional): wishes + minutes per session + model slot (Strong/Cheap).
     A background worker adapts the roadmap to "one step = one Teach session": checkable
     goals, split/merge to fit the session length, prerequisite order, at most 3 added
     steps, short titles. It must keep every original step (validated). The proposal shows
     badges (unchanged / sharpened / split / merged / moved / added) and notes; **Accept**
     replaces the draft (still editable), **Reject** keeps yours. One model run, visible in
     Background agents; Strong via Claude Code costs nothing extra.
4. **Start** on a step arms it and opens Home. Open a new **Teach** session and send any
   message. The plugin puts a `[Roadmap step N/M …]` brief (goal, topics, steps already
   done) in front of it and links the session to the step.
   - **Copy prompt** next to Start puts the same brief on the clipboard: paste it into a
     new Teach session, add your own wishes, send. The plugin recognises the pasted
     `[Roadmap step N/M · Name]` header and links the session without adding it twice.
   - Toggle **auto mode**: every new Teach session takes the next step without pressing Start.
   - In a session that is already open: top bar → **Roadmap: take next step**.
   - Or just ask the teacher to "start the next roadmap step": it calls `roadmap_start_step`.
5. **Export** on the queue screen: copy as Markdown, download .md, or download .json. The
   JSON keeps sections and imports back as is.
6. When you have met the goal, the teacher calls `roadmap_complete_step`. The step gets ✓
   and a one-line summary. You can also mark steps Done / Skip / Undo by hand.

## Limits

- The plugin API cannot create a native session (`app.openSession` only opens an existing
  one), so you open the Teach session yourself. That gap is what issue #1588 asks for.
- Context carry-over is the list of completed steps in the brief. The teacher also has its
  own knowledge graph.
- Teacher agent only (not the prober or practice).
- Picture import needs a Vision model that accepts images in tool results; if it fails,
  the error is shown and you can paste the text instead.

## Files

- `dist/manifest.json`, `dist/main.js` (view, parsers, merge, export, interceptor),
  `dist/backend.cjs` (storage, roadmap.sh converter, URL fetch, AI workers, teacher tools),
  `dist/styles.css`.
- Uploaded pictures: `data/uploads/`.
- Data: `data/roadmaps.json` (format 1). Plain JS, no build step. Restart LearnHarness
  after editing `dist/`.

## License

MIT, see [LICENSE](LICENSE).
