# Changelog

## 0.7.0 (2026-12-20)

- roadmap.sh projects as a step kind: importing a roadmap.sh roadmap can add its practical projects (a toggle in the preview). They are placed after the topics they follow, with the original requirements loaded in the background; failed loads can be retried from the queue.
- A project step is guided with hints and questions, never a solution. The new teacher tool `roadmap_check_repo` checks the learner's public GitHub repository (public, README, link to the project page, commit emails) through the public API, without a token, and can read a few key files for review.
- A project step is closed only after a green check. A commit email that is not a GitHub noreply address is reported as a count only; the address is never shown or stored.
- The queue shows a project badge with its difficulty, the description, the repository, the last check result and the requirements loading status. Updating a roadmap, Review with AI and the JSON export keep project steps; submitting to roadmap.sh stays manual.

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
