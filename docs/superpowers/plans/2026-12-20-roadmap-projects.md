# roadmap.sh Projects in the Queue — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Import a roadmap.sh roadmap's Projects as their own steps, placed after the best-matching topic, with a teacher tool that checks the learner's GitHub repository the way roadmap.sh does (plus a commit-email privacy check) and gates step completion on it.

**Architecture:** Backend (`dist/backend.cjs`) gains HTML parsers for the projects list and project pages, a background requirements fetch modelled on `fetchMaterials`, a project brief, the `roadmap_check_repo` tool and a completion gate. Frontend (`dist/main.js`) gains a pure `placeProjects` function used by the import preview, project-aware merge/export, and queue rendering. No build step; plain JS.

**Tech Stack:** Node 20+ (global `fetch`, `AbortSignal.any`), plain ES modules (frontend) and CommonJS (backend), LearnHarness plugin API (`ctx.handle`, `ctx.registerTools`, `ctx.workers`).

**Spec:** `docs/superpowers/specs/2026-12-20-roadmap-projects-design.md`

## Global Constraints

- Version: `manifest.json` → `0.7.0`.
- The plugin never runs `git`, `gh` or any external command; it never submits to roadmap.sh and never logs in anywhere.
- GitHub is read only through the public API without a token.
- A projects-page fetch or parse failure must never fail the roadmap import.
- A non-noreply commit email is reported as a fact and a count only — the address itself never appears in tool output, state or logs.
- Allowed commit emails: ending with `@users.noreply.github.com`, or exactly `noreply@github.com`.
- Project id: `/^[a-z0-9-]{1,80}$/`. Difficulty: `beginner` | `intermediate` | `advanced` | `""`. Tags ≤ 8. Description ≤ 300 chars. Requirements ≤ 4000 chars. `files` ≤ 5 per call, ≤ 20 000 chars each. Root listing ≤ 50 names.
- Network user-agent stays `LearnHarness-roadmap-import`; timeouts 15 s per request, combined with `ctx.signal`.
- Every new brief label exists in all six languages (ru/en/pt/es/de/fr); non-ru/en language lines keep the `(Lesson language)` marker convention.
- Tests live in `test/` (committed), use hand-written minimal fixtures (no copied roadmap.sh content), stub `globalThis.fetch`, never hit the network. Run each with `node test/<file>.mjs`; a run prints `PASS`/`FAIL` lines and exits 1 on any FAIL.
- Commits: local only, imperative subject + reasoning body, ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No push, no tag, no release without the user's go.

## Review Focus

1. **A roadmap with no projects** (cloud-computing: page exists, zero cards; or the page 404s) — import succeeds silently with zero projects; a 404 or empty page is not shown as an error. → Task 2 test `no projects → empty list, no error`.
2. **Repository URL variants** — `github.com/o/r.git`, trailing `/`, `/tree/main/...`, `http://`, `www.` all resolve to `o/r`; a non-GitHub URL gives a clear error, not a crash. → Task 6 test `githubRepoPath variants`.
3. **README links the project in another form** (`http://`, `www.`, trailing slash, different case) — still passes. → Task 6 test `readme link forms`.
4. **Empty repository** (contents → 404 "This repository is empty", commits → 409) — checks report README missing and "no commits yet", no throw. → Task 6 test `empty repo`.
5. **Updating an existing roadmap twice** — projects are matched by `project.id`, never duplicated, and keep `repo`/`check`/status. → Task 3 test `update twice → no duplicates`.

---

### Task 1: Test harness and the project step shape

**Files:**
- Create: `test/harness.mjs`, `test/model.test.mjs`
- Modify: `dist/backend.cjs` (`cleanSteps`, new `cleanProject`), `dist/main.js` (`toJson`, `stepRefs` neighbourhood)

**Interfaces:**
- Produces (harness): `export async function boot({ routes }) -> { h, tools, instr, ac, P, backend }` — activates the backend with a temp `dataDirectory`, stubs `globalThis.fetch` with `routes: { [urlPrefix]: (url) => ({ status, body, headers? }) }` (first matching prefix wins, unmatched → throws `unrouted <url>`), imports `dist/main.js` with the `document`/`navigator` stubs from the old harness; `export function ok(cond, msg)`; `export function done()` exits 1 if any FAIL.
- Produces (backend): `cleanProject(p) -> project | null` (internal); `cleanSteps` keeps `kind: "project"` only when `cleanProject` returns non-null, else `kind` is `"topic"`.
- Produces (frontend): `toJson` writes `kind` and `project` (without `check`) for project steps; `export const isProject = (s) => s && s.kind === "project" && s.project && typeof s.project.id === "string"`.

- [ ] **Step 1: Write the failing test** `test/model.test.mjs`
  - `create` with steps `[{title:"Topic A"}, {title:"Server Stats", kind:"project", project:{id:"server-stats", difficulty:"beginner", tags:["linux","bash"], description:"d", requirements:"r", repo:"https://github.com/o/r", check:{ok:true, at:"2026-12-20T00:00:00Z", items:[]}}}]` → `state()` step 2 has `kind === "project"`, `project.id === "server-stats"`, `project.check.ok === true`; step 1 has `kind === "topic"`.
  - A project with id `"Bad Id!"` → stored step has `kind === "topic"` and no `project`.
  - Tags list of 12 → stored 8; requirements of 5000 chars → 4000.
  - `P.parseInput(P.toJson(roadmap))` round trip → the project step keeps `kind` and `project.id`, and `project.check` is absent.

- [ ] **Step 2: Run** `node test/model.test.mjs` — Expected: FAIL lines (kind not stored).

- [ ] **Step 3: Implement** `cleanProject` + `cleanSteps` change in `dist/backend.cjs`; `isProject` and the `toJson` change in `dist/main.js`; make `parseJson`/`flatten` carry `kind`/`project` through (a JSON step with `kind:"project"` becomes a root node that `asStep` maps back with those fields).

- [ ] **Step 4: Run** `node test/model.test.mjs` — Expected: all PASS.

- [ ] **Step 5: Commit** `test/harness.mjs test/model.test.mjs dist/backend.cjs dist/main.js` — "Add the project step kind".

---

### Task 2: Parse roadmap.sh project pages; import returns projects

**Files:**
- Create: `test/fixtures/projects-list.html`, `test/fixtures/project-page.html`, `test/fixtures/roadmap.json`, `test/parse.test.mjs`
- Modify: `dist/backend.cjs` (new exported parsers; `fetchUrl` roadmap.sh branch)

**Interfaces:**
- Produces: `exports.parseProjectList(html) -> Array<{ id, title, description, difficulty, tags }>` — one entry per unique `href="/projects/<id>"` card; difficulty and tags from the card's `tracking-wide">…</span>` badges (first badge matching a difficulty word is the difficulty, the rest are tags, lower-cased); title from the card's `font-medium` span, description from the following `text-sm` span; HTML entities decoded.
- Produces: `exports.parseProjectPage(html) -> { title, tags, requirements }` — title from `<h1>`; tags from badges; requirements = `htmlToText` of the article body from the first heading/paragraph after the tabs through the closing paragraph, trimmed to 4000 chars (exact boundary markers are the builder's call; the fixture pins what must be in and out).
- Produces: `fetchUrl` for roadmap.sh returns `{ kind:"tree", source, name, roots, projects: [...], projectsError: "" }`. It fetches `https://roadmap.sh/<slug>/projects` after the roadmap JSON; HTTP 404 or zero cards → `projects: []`, `projectsError: ""`; any other failure → `projects: []`, `projectsError: <message ≤ 200>`.

- [ ] **Step 1: Write fixtures.** Hand-written, structurally like the live pages (checked 2026-12-20): the list fixture has three cards (`server-stats` beginner + `cli`; `log-archive-tool` beginner + `cli`; `blue-green-deployment` advanced + `devops`), one duplicated `href` for `server-stats`, and an `&amp;` in one description. The page fixture has `<h1>Server Performance Stats</h1>`, badges `beginner`, `linux`, `bash`, `shell scripting`, a "Requirements" heading, five bullet items, a "Stretch goal" paragraph, the site's nav and a "Join the Community" footer.

- [ ] **Step 2: Write the failing test** `test/parse.test.mjs`
  - `parseProjectList(list)` → length 3; `[0]` deep-equals `{ id:"server-stats", title:"Server Performance Stats", description:<fixture text>, difficulty:"beginner", tags:["cli"] }`; the `&amp;` description contains `&`.
  - `parseProjectPage(page)` → `title === "Server Performance Stats"`, `tags` deep-equals `["linux","bash","shell scripting"]`, `requirements` contains `Top 5 processes by memory usage` and `Stretch goal`, does not contain `Join the Community`.
  - `fetchUrl({url:"https://roadmap.sh/linux"})` with routes for `/linux.json` and `/linux/projects` → `projects.length === 3`, `projectsError === ""`.
  - `no projects → empty list, no error`: `/x/projects` returns 404 → `projects` `[]`, `projectsError === ""`; returns a page with no cards → same.
  - `/x/projects` returns 500 → import still returns `roots`, `projectsError` matches `/500/`.

- [ ] **Step 3: Run** `node test/parse.test.mjs` — Expected: FAIL (`parseProjectList is not a function`).

- [ ] **Step 4: Implement** the two parsers and the `fetchUrl` change in `dist/backend.cjs`.

- [ ] **Step 5: Run** `node test/parse.test.mjs` and `node test/model.test.mjs` — Expected: all PASS.

- [ ] **Step 6: Commit** — "Read the projects of a roadmap.sh roadmap".

---

### Task 3: Placement, preview and merge

**Files:**
- Create: `test/place.test.mjs`
- Modify: `dist/main.js` (`placeProjects`, `projectStep`, `mergeSteps`, `toPreview`/`applyLevel`/`renderPreview`, `DICT` labels in 6 languages)

**Interfaces:**
- Consumes: `fetchUrl` result `projects`, `projectsError` (Task 2); `isProject` (Task 1).
- Produces: `export function projectStep(p) -> { title: p.title, goal: p.description, topics: p.tags, kind:"project", project:{ id, difficulty, tags, description } }`.
- Produces: `export function placeProjects(steps, projects) -> steps` — removes nothing, returns a new array with every project step inserted.

Placement algorithm (spec §Размещение): word sets are lower-cased `\p{L}\p{N}` runs of length ≥ 3, minus a stop-word list (`the and for with your from into using basic simple write create build script tool project`), each word cut to its first 5 characters. Project words = title + description + tags. Step words = title + topics. Score = size of the intersection. Insert after the topic step with the highest score; ties → the later step. Score 0 → append at the end. Several projects after the same position, and the appended tail, are ordered `beginner` < `intermediate` < `advanced` < `""`, then by original list order. Project steps already in `steps` are not scored as anchors.

- [ ] **Step 1: Write the failing test** `test/place.test.mjs`
  - Steps `["Navigation Basics" (topics: ["ls","cd"]), "Process Management" (topics: ["ps","top","kill","processes"]), "Shell Scripting" (topics: ["bash","scripts"]), "Networking"]`; project `server-stats` (title "Server Performance Stats", description "Write a script to analyse basic server performance stats.", tags ["linux","bash","shell scripting"]) → inserted right after "Shell Scripting" (index 3).
  - A project whose words match nothing → last; two zero-score projects advanced then beginner → beginner first in the tail.
  - Tie between step 1 and step 3 → after step 3.
  - `update twice → no duplicates`: `mergeSteps(old, new)` where `old` holds `server-stats` with `status:"done"`, `project.repo`, `project.check`, and `new` holds a fresh `server-stats` project step plus a renamed title → result has exactly one `server-stats` step, carrying `status:"done"`, `repo` and `check` (projects match by `project.id`, never by title dice).
  - Existing projects stay put (spec: «уже имеющиеся … не двигаются»): `export function placeForUpdate(targetSteps, newTopicSteps, projects) -> steps` — projects whose id already exists in `targetSteps` are re-inserted after the topic that preceded them in the target (matched by title dice ≥ 0.75, as `mergeSteps` does), or at their old index if that topic is gone; only projects new to the target go through `placeProjects`. Test: target `[A, P1, B]`, update with topics `[A, B, C]` and projects `[P1, P2→matches C]` → `[A, P1, B, C, P2]`.
- [ ] **Step 2: Run** `node test/place.test.mjs` — Expected: FAIL.
- [ ] **Step 3: Implement** `projectStep`, `placeProjects`, `placeForUpdate`, the `mergeSteps` id-match branch for project steps (before the title-dice loop); `applyLevel` uses `placeForUpdate` when `draft.target` is set.
- [ ] **Step 4: Wire the preview:** `toPreview` stores `draft.projects = parsed.projects || []`, `draft.projectsError`, `draft.withProjects = draft.projects.length > 0`; `applyLevel` runs `placeProjects(flatten(...), draft.withProjects ? draft.projects.map(projectStep) : [])` before the merge; the preview shows a toggle «Добавить проекты roadmap.sh (N)» (only when N > 0) that re-runs `applyLevel`, a muted line `T.projectsError(msg)` when set, and a badge `T.projectBadge(difficulty)` ("Проект · beginner") on project steps whose goal/topics inputs are replaced by the read-only description. New `DICT` keys (all 6 languages): `projToggle(n)`, `projectsError(msg)`, `projectBadge(d)`.
- [ ] **Step 5: Run** `node test/place.test.mjs`, `node test/model.test.mjs` — Expected: all PASS.
- [ ] **Step 6: Commit** — "Place roadmap.sh projects after their topic".

---

### Task 4: Background requirements fetch

**Files:**
- Create: `test/requirements.test.mjs`
- Modify: `dist/backend.cjs` (new `fetchProjects`, handler `projectsFetch`), `dist/main.js` (save button calls it)

**Interfaces:**
- Consumes: `parseProjectPage` (Task 2).
- Produces: `ctx.handle("projectsFetch", { roadmapId, retry? })` — same loop shape as `fetchMaterials`: one request at a time to `https://roadmap.sh/projects/<id>`, writes `project.requirements`, `project.fetchedAt`, or `project.error` (+ `retried`), emits a change per step, stops on `ctx.signal`. A step is due when `kind === "project"` and (`!requirements && !error`) or (`retry && error && !retried`).
- The preview's save calls `projectsFetch` after `materialsFetch` whenever the saved steps contain a project.

- [ ] **Step 1: Write the failing test:** two project steps, routes give the page fixture for one and 500 for the other → after the fetch settles, step A `requirements` contains `Top 5 processes`, step B has `error` matching `/500/`; `projectsFetch({retry:true})` with the route now 200 → step B gets requirements.
- [ ] **Step 2: Run** — Expected: FAIL (`no handler projectsFetch`).
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** all `test/*.test.mjs` — Expected: all PASS.
- [ ] **Step 5: Commit** — "Fetch project requirements in the background".

---

### Task 5: Project brief and teacher instructions

**Files:**
- Create: `test/brief.test.mjs`
- Modify: `dist/backend.cjs` (`LABELS` × 6, `brief`, `registerInstructions` text)

**Interfaces:**
- Produces: `brief(roadmap, step)` for a project step keeps lines 1–3, the language line, done list and weak spots, then (instead of goal/covers/materials/teach) emits:
  - `${L.projectType}: ${difficulty} · ${tags.join(", ")}`
  - the description
  - `${L.requirements}:` + requirements, or `${L.noRequirements} https://roadmap.sh/projects/<id>` when empty
  - `${L.submit}:` followed by four numbered lines (public repo; code per requirements; `README.md` with run instructions and the link `https://roadmap.sh/projects/<id>`; then the teacher runs the repository check)
  - `${L.privacy}` — before the first commit in this repository run `git config user.email <id>+<login>@users.noreply.github.com` (GitHub → Settings → Emails)
  - `${L.teachProject}` — do not lecture and do not write the solution; hints and questions; check the repository before completing.
- English `LABELS.en` values are fixed copy: `projectType: "Practical project"`, `requirements: "Requirements (roadmap.sh, original)"`, `noRequirements: "Requirements not loaded yet — open"`, `submit: "How to hand in"`, `privacy: "Privacy: before the first commit in this repository, set a GitHub noreply address: git config user.email <id>+<login>@users.noreply.github.com (GitHub → Settings → Emails). Otherwise your personal email becomes public in the commit history."`, `teachProject: "Guide this project: do not lecture and never write the solution; break the requirements into subtasks, answer with hints and questions; when the learner says it is ready, ask for the repository link and run roadmap_check_repo."`. Other five languages: builder translates.
- Instructions text gains one paragraph (English, fixed): "If the block says it is a practical project: do not teach it as a lecture and never write the solution. Help split the requirements into subtasks and answer with hints and questions. When the learner says it is done, ask for the repository link and call roadmap_check_repo. For each failed item explain how to fix it. When all items pass, read the key files with roadmap_check_repo's files parameter and review them against the requirements. Only then call roadmap_complete_step, and give the learner the project page link (Submit Solution button) and its community solutions page."

- [ ] **Step 1: Write the failing test:** ru roadmap, project step with requirements → brief contains `Практический проект`, the requirements text, `https://roadmap.sh/projects/server-stats` and `users.noreply.github.com`, and does not contain the topic `teach` line; with empty requirements → contains the noRequirements label; every key of `LABELS.en` exists in all six `LABELS` entries; `instr` contains `roadmap_check_repo`.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** all tests — Expected: PASS.
- [ ] **Step 5: Commit** — "Brief and teacher rules for project steps".

---

### Task 6: `roadmap_check_repo`

**Files:**
- Create: `test/check.test.mjs`
- Modify: `dist/backend.cjs` (exported `githubRepoPath`, exported `checkRepo`, tool registration)

**Interfaces:**
- Produces: `exports.githubRepoPath(url) -> { owner, repo } | null`.
- Produces: `exports.checkRepo({ owner, repo }, projectId, files, signal) -> { ok, items: [{ key, ok, text }], tree: string[], files: [{ path, text } | { path, error }] }`, `key` ∈ `public`, `readme`, `link`, `emails`. Checks in order; a failed `public` stops the rest (`readme`/`link`/`emails` omitted).
  - `public`: `GET https://api.github.com/repos/o/r` → 404 → `Repository not found. Make sure it exists and is public.`; `private: true` → same text.
  - `readme`: `GET …/contents` → a root entry whose name lower-cases to `readme.md`; 404 (empty repo) → `Readme file not found`.
  - `link`: README `download_url` content, lower-cased, contains `roadmap.sh/projects/<id>` → ok, else `Add the project page URL to the readme file`.
  - `emails`: `GET …/commits?per_page=100`; 409 → ok false, text `No commits yet`; else count commits where author or committer email is not allowed → text `N commit(s) use an email that is not a GitHub noreply address. It is public in the history: rewrite the commit authors and force-push, or recreate the repository.` (no address in the text).
  - `tree`: root entry names, ≤ 50. `files`: ≤ 5 paths, reject any containing `..` or starting with `/`, fetched from `https://raw.githubusercontent.com/o/r/HEAD/<path>`, cut to 20 000 chars.
  - HTTP 403 with header `x-ratelimit-remaining: 0` anywhere → throws `GitHub API rate limit reached (60 requests per hour without a token). Try again in about an hour.`
- Tool `roadmap_check_repo` (teacher): params `repo_url` (string, optional), `files` (array ≤ 5 strings, optional). Finds the step by session (`findBySession`); not linked → `This session is not linked to a roadmap step.`; a topic step → `This step is not a project.`; no `repo_url` and no stored `project.repo` → `Ask the learner for the repository link.`. Stores `project.repo = "https://github.com/<o>/<r>"` and `project.check = { ok, at, items }`. Output text: one line per item `✓`/`✗` + text, then `Files: ` + tree, then each requested file in a fenced block.

- [ ] **Step 1: Write the failing test** with stubbed GitHub routes:
  - `githubRepoPath variants`: `https://github.com/o/r`, `http://www.github.com/o/r.git`, `github.com/o/r/`, `https://github.com/o/r/tree/main/src` → `{owner:"o",repo:"r"}`; `https://gitlab.com/o/r` → `null`.
  - All green: public, `README.md` with `https://roadmap.sh/projects/server-stats`, commits all noreply → `ok:true`, four items ok.
  - Private → only `public` item, its text is the not-found text.
  - `readme link forms`: README with `http://www.roadmap.sh/projects/server-stats/` and with `ROADMAP.SH/projects/server-stats` → `link` ok.
  - Emails: 3 commits, one author `me@gmail.com` → `emails` not ok, text starts `1 commit(s)`, and the whole tool output does not contain `gmail`.
  - `empty repo`: contents 404, commits 409 → `readme` not ok, `emails` text `No commits yet`, no throw.
  - Rate limit: repo route 403 with `x-ratelimit-remaining: 0` → tool rejects with the rate-limit text.
  - `files: ["../x"]` → that file entry has `error`; `files: ["server-stats.sh"]` → text present.
  - Tool on a topic step → `This step is not a project.`; second call without `repo_url` reuses the stored repo.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** all tests — Expected: PASS.
- [ ] **Step 5: Commit** — "Check a project's repository like roadmap.sh does".

---

### Task 7: Completion gate

**Files:**
- Modify: `dist/backend.cjs` (`roadmap_complete_step`), `test/check.test.mjs`

**Interfaces:**
- `roadmap_complete_step` on a project step with `project.check?.ok !== true` → throws `Run roadmap_check_repo first: the project's repository has not passed the check.`; on success its text appends ` Hand it in on roadmap.sh: https://roadmap.sh/projects/<id> (Submit Solution). Community solutions: https://roadmap.sh/projects/<id>/solutions`.

- [ ] **Step 1: Add failing tests** to `test/check.test.mjs`: complete before any check → rejects with that text; after a red check → rejects; after a green check → step `done`, text contains both links.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** all tests — Expected: PASS.
- [ ] **Step 5: Commit** — "Close a project step only after a green check".

---

### Task 8: AI review keeps projects whole

**Files:**
- Create: `test/review.test.mjs`
- Modify: `dist/backend.cjs` (review prompt, `REVIEW_STEP` unchanged, `validateResult`), `dist/main.js` (accept handler)

**Interfaces:**
- The prompt's step JSON marks projects: `{ n, title, goal, topics, project: true }`; worker input becomes `{ count, projects: [n, ...] }`.
- New rule 11 (English, fixed): "11. Steps marked \"project\": true are practical projects. Never split, merge or edit them; you may only move one (change \"moved\", or \"kept\") so that it comes right after the step that teaches the skills it needs. Each must appear as its own result step with from = [its number]."
- `validateResult` additionally throws `Project step N must stay a single step with from [N] and change kept or moved (rule 11).` when a project number appears in a `from` with other numbers, in more than one step, or with another change.
- Accept handler: a result step whose single `from` is a project copies `kind`, `project` and progress fields from the original.

- [ ] **Step 1: Write the failing test:** call the registered worker's `validateResult` (capture it in the harness's `workers.register`) with input `{count:3, projects:[3]}` and results: project merged with 2 → throws rule-11 text; project moved alone → passes. Frontend: simulate accept via an exported pure helper `export function acceptReview(original, resultSteps) -> steps` (extract the existing accept mapping into it) → the project step keeps `kind`, `project.id`, `status`.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** (the accept button calls `acceptReview`).
- [ ] **Step 4: Run** all tests — Expected: PASS.
- [ ] **Step 5: Commit** — "AI review moves projects but never reshapes them".

---

### Task 9: Queue view, docs, version

**Files:**
- Modify: `dist/main.js` (`renderQueue`, `DICT`), `dist/styles.css`, `manifest.json`, `CHANGELOG.md`, `README.md`, `README.ru.md`, `README.pt.md`, `README.es.md`, `README.de.md`, `README.fr.md`
- Create: `test/ui.test.mjs`

**Interfaces:**
- Queue: a project step shows the badge `T.projectBadge(difficulty)`, its description instead of goal, and when `project.repo` is set a line `T.projRepo(repo)`; when `project.check` is set a line `T.projCheck(okCount, total, time)` (✓ all / ✗ failed count). Projects-requirements progress line `T.projStatus(done, n)` mirrors `matStatus`, with the same retry button calling `projectsFetch({retry:true})`. New `DICT` keys in 6 languages: `projRepo`, `projCheck`, `projStatus`.
- `manifest.json` version `0.7.0`; CHANGELOG `## 0.7.0` entry; each README gets a short "Projects" paragraph in its language (what is imported, the GitHub check, the noreply rule, that submission stays manual).

- [ ] **Step 1: Write the failing test** `test/ui.test.mjs` using the fake-DOM approach of the old `ui2.mjs` harness (a minimal `document` with `createElement`/`append`/`textContent` and a `ctx.ui` whose `mount*` record their props): render the queue for a roadmap with one project step carrying `repo` and a red `check` → rendered text contains the badge, the repo link and the ✗ line; every new `DICT` key exists in all six languages.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** queue rendering + styles; bump version; write CHANGELOG and README sections.
- [ ] **Step 4: Run** every `test/*.test.mjs` — Expected: all PASS.
- [ ] **Step 5: Manual check in the app** (the user): restart LearnHarness, import `roadmap.sh/linux`, confirm projects appear after their topics, start `server-stats`, ask the teacher to check a real public repo.
- [ ] **Step 6: Commit** — "0.7.0: roadmap.sh projects". No tag, no push until the user confirms the manual check.
