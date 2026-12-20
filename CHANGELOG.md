# Changelog

## 0.7.0 (2026-12-20)

- roadmap.sh projects can now be steps. When you import a roadmap.sh roadmap, a toggle in the preview adds its practical projects. Each project goes after the topics it builds on, and its original requirements load in the background. If a load fails, you can retry it from the queue.
- The teacher guides a project step with hints and questions and does not hand out the solution. A new teacher tool, `roadmap_check_repo`, checks the learner's public GitHub repository through the public API without a token. It looks at whether the repository is public, has a README, links to the project page and has clean commit emails. It can also read a few key files for review.
- A project step can only be closed after a green check. If a commit email is not a GitHub noreply address, the check reports how many commits use one. The address itself is never shown or stored.
- In the queue, a project step shows a badge with its difficulty, the description, the repository, the result of the last check and whether the requirements have loaded. Project steps survive a roadmap update, Review with AI and the JSON export. Submitting to roadmap.sh is still up to you.

## 0.6.0 (2026-12-19)

- Weak spots carry over. `roadmap_complete_step` takes `weak_spots` and `resolved_weak_spots`. Later step prompts start with a "Revisit first" block, newest spots first, and the queue lists them with a Clear button.
- Step materials. roadmap.sh imports keep each topic's node id. After you save, the plugin loads the topic description and links (courses, articles, videos) from api.roadmap.sh in the background and adds them to the step prompt. A toggle in the preview turns this off, and failed loads can be retried.
- Review with AI keeps the roadmap.sh topics. A new step inherits the topics of the original steps it came from, whether they were split, merged or translated, so materials still load.
- The teacher recommends one or two materials right after the diagnostic, together with the lesson plan, and one more link to consolidate when the step is done.
- Updating a roadmap keeps its materials and weak spots. The JSON export keeps the source and the node ids.

## 0.5.1 (2026-12-19)

- No code changes. This release adds the README in six languages (English, Русский, Português, Español, Deutsch, Français), a banner, this changelog and issue templates, so that the plugin catalog shows the new README.

## 0.5.0 (2026-12-19)

First public release.

- Import from a roadmap.sh link, pasted lists and headings, tables (Markdown, Excel, CSV/TSV), a book's contents page, PDF, .md, .txt and .json.
- Parse with AI: any text, or a picture of a roadmap through the Vision slot.
- Choose whether a step is a section or a subtopic.
- Review with AI reshapes the roadmap so that one step fits one Teach session, with checkable goals in prerequisite order. Every original step is kept.
- Queue of steps with Start, Copy prompt, auto mode and an action in the top bar of an open session. The teacher gets tools to start and complete steps.
- An existing roadmap can be updated without losing progress.
- Export as Markdown or JSON.
- The interface, step prompts and import keywords work in English, Russian, Portuguese, Spanish, German and French, and each roadmap has its own lesson language.
