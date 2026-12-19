# Changelog

## 0.6.0 (2026-12-19)

- Weak spots carry over: `roadmap_complete_step` takes `weak_spots` and `resolved_weak_spots`. Later step prompts open with "Revisit first", newest first; the queue shows them, with a Clear button.
- Step materials: roadmap.sh imports keep each topic's node id; after saving, the plugin loads the topic description and links (courses, articles, videos) from api.roadmap.sh in the background and puts them in the step prompt. A toggle in the preview turns it off; failed loads can be retried.
- Review with AI keeps the roadmap.sh topics: each new step inherits the topics of the original steps it comes from (split, merged or translated), so materials still load.
- The teacher recommends one or two materials right after the diagnostic, with the lesson plan, and one link for consolidation when the step is done.
- Updating a roadmap keeps materials and weak spots; the JSON export keeps the source and node ids.

## 0.5.1 (2026-12-19)

- No code changes. README in six languages (English, Русский, Português, Español, Deutsch, Français), banner, changelog and issue templates, so the plugin catalog shows the new README.

## 0.5.0 (2026-12-19)

First public release.

- Import from a roadmap.sh link, pasted lists and headings, tables (Markdown, Excel, CSV/TSV), a book's contents page, PDF, .md, .txt and .json.
- Parse with AI: any text, or a picture of a roadmap (Vision slot).
- Choose what a step is: section or subtopic.
- Review with AI: one step = one Teach session, checkable goals, prerequisite order; every original step is kept.
- Queue of steps: Start, Copy prompt, auto mode, top-bar action in an open session; teacher tools to start and complete steps.
- Update an existing roadmap without losing progress.
- Export as Markdown or JSON.
- Interface, step prompts and import keywords in English, Russian, Portuguese, Spanish, German and French; a lesson language per roadmap.
