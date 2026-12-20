"use strict";
// Roadmap import — backend.
// Owns one JSON file under ctx.dataDirectory. The plugin API cannot create native
// sessions, so a step is linked to a session when the learner sends its first
// message (frontend interceptor) or when the teacher calls roadmap_start_step.

const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const FORMAT = 1;
const STATUSES = ["todo", "active", "done", "skipped"];
const DIFFICULTIES = ["beginner", "intermediate", "advanced"];
const MAX_STEPS = 200;

// Lesson language. The brief's labels are localized for ru/en; other languages get
// English labels plus an explicit "Lesson language" line the teacher follows.
const LANGS = {
	ru: { en: "Russian", self: "русский" },
	en: { en: "English", self: "English" },
	pt: { en: "Portuguese (Brazil)", self: "português" },
	es: { en: "Spanish", self: "español" },
	de: { en: "German", self: "Deutsch" },
	fr: { en: "French", self: "français" },
};
const LABELS = {
	ru: { weak: "Сначала повтори (слабые места прошлых шагов)", materials: "Материалы (roadmap.sh)", lang: "Язык урока", section: "Раздел", goal: "Цель", covers: "Темы", done: "Уже пройдено", none: "ничего (это первый шаг)", teach: "Проведи урок по этому шагу: цель шага — цель сессии; пройденные шаги заново с нуля не объясняй.", projectType: "Практический проект", requirements: "Требования (roadmap.sh, оригинал)", noRequirements: "Требования ещё не загружены — открой", submit: "Как сдать", privacy: "Приватность: перед первым коммитом в этом репозитории задай noreply-адрес GitHub: git config user.email <id>+<login>@users.noreply.github.com (GitHub → Settings → Emails). Иначе личная почта попадёт в историю коммитов публично.", teachProject: "Веди этот проект: не читай лекцию и никогда не пиши решение; разбей требования на подзадачи, отвечай подсказками и вопросами; когда ученик скажет, что готово, попроси ссылку на репозиторий и вызови roadmap_check_repo.", submit1: "Публичный репозиторий на GitHub", submit2: "Код, выполняющий требования проекта", submit3: "README.md с инструкцией по запуску и ссылкой", submit4: "Преподаватель запускает проверку репозитория" },
	en: { weak: "Revisit first (weak spots from earlier steps)", materials: "Materials (roadmap.sh)", lang: "Lesson language", section: "Section", goal: "Goal", covers: "Covers", done: "Already completed", none: "nothing yet (this is the first step)", teach: "Teach this step: use the goal as the session goal and do not re-teach completed steps from scratch.", projectType: "Practical project", requirements: "Requirements (roadmap.sh, original)", noRequirements: "Requirements not loaded yet — open", submit: "How to hand in", privacy: "Privacy: before the first commit in this repository, set a GitHub noreply address: git config user.email <id>+<login>@users.noreply.github.com (GitHub → Settings → Emails). Otherwise your personal email becomes public in the commit history.", teachProject: "Guide this project: do not lecture and never write the solution; break the requirements into subtasks, answer with hints and questions; when the learner says it is ready, ask for the repository link and run roadmap_check_repo.", submit1: "A public GitHub repository", submit2: "Code that meets the project requirements", submit3: "A README.md with run instructions and the link", submit4: "The teacher runs the repository check" },
	// The language line keeps "(Lesson language)" so the teacher instructions recognise it in any language.
	pt: { weak: "Revise primeiro (pontos fracos de passos anteriores)", materials: "Materiais (roadmap.sh)", lang: "Idioma da aula (Lesson language)", section: "Seção", goal: "Objetivo", covers: "Temas", done: "Já concluído", none: "nada ainda (este é o primeiro passo)", teach: "Dê a aula deste passo: o objetivo do passo é o objetivo da sessão; não reensine do zero os passos já concluídos.", projectType: "Projeto prático", requirements: "Requisitos (roadmap.sh, original)", noRequirements: "Requisitos ainda não carregados — abra", submit: "Como entregar", privacy: "Privacidade: antes do primeiro commit neste repositório, defina um endereço noreply do GitHub: git config user.email <id>+<login>@users.noreply.github.com (GitHub → Settings → Emails). Caso contrário, seu e-mail pessoal ficará público no histórico de commits.", teachProject: "Conduza este projeto: não dê aula expositiva e nunca escreva a solução; divida os requisitos em subtarefas, responda com dicas e perguntas; quando o aluno disser que está pronto, peça o link do repositório e execute roadmap_check_repo.", submit1: "Um repositório público no GitHub", submit2: "Código que atende aos requisitos do projeto", submit3: "Um README.md com instruções de execução e o link", submit4: "O professor executa a verificação do repositório" },
	es: { weak: "Repasa primero (puntos débiles de pasos anteriores)", materials: "Materiales (roadmap.sh)", lang: "Idioma de la clase (Lesson language)", section: "Sección", goal: "Objetivo", covers: "Temas", done: "Ya completado", none: "nada aún (este es el primer paso)", teach: "Imparte la clase de este paso: el objetivo del paso es el objetivo de la sesión; no vuelvas a enseñar desde cero los pasos ya completados.", projectType: "Proyecto práctico", requirements: "Requisitos (roadmap.sh, original)", noRequirements: "Requisitos aún no cargados — abre", submit: "Cómo entregar", privacy: "Privacidad: antes del primer commit en este repositorio, configura una dirección noreply de GitHub: git config user.email <id>+<login>@users.noreply.github.com (GitHub → Settings → Emails). Si no, tu correo personal quedará público en el historial de commits.", teachProject: "Guía este proyecto: no des una clase magistral y nunca escribas la solución; divide los requisitos en subtareas, responde con pistas y preguntas; cuando el alumno diga que está listo, pide el enlace del repositorio y ejecuta roadmap_check_repo.", submit1: "Un repositorio público en GitHub", submit2: "Código que cumpla los requisitos del proyecto", submit3: "Un README.md con instrucciones de ejecución y el enlace", submit4: "El profesor ejecuta la comprobación del repositorio" },
	de: { weak: "Zuerst wiederholen (Schwachstellen aus früheren Schritten)", materials: "Materialien (roadmap.sh)", lang: "Unterrichtssprache (Lesson language)", section: "Abschnitt", goal: "Ziel", covers: "Themen", done: "Bereits erledigt", none: "noch nichts (das ist der erste Schritt)", teach: "Unterrichte diesen Schritt: das Ziel des Schritts ist das Ziel der Sitzung; erledigte Schritte nicht noch einmal von null erklären.", projectType: "Praxisprojekt", requirements: "Anforderungen (roadmap.sh, Original)", noRequirements: "Anforderungen noch nicht geladen — öffne", submit: "So gibst du ab", privacy: "Datenschutz: Lege vor dem ersten Commit in diesem Repository eine GitHub-noreply-Adresse fest: git config user.email <id>+<login>@users.noreply.github.com (GitHub → Settings → Emails). Sonst wird deine private E-Mail-Adresse im Commit-Verlauf öffentlich.", teachProject: "Begleite dieses Projekt: nicht dozieren und niemals die Lösung schreiben; die Anforderungen in Teilaufgaben zerlegen, mit Hinweisen und Fragen antworten; wenn der Lernende sagt, es sei fertig, nach dem Repository-Link fragen und roadmap_check_repo ausführen.", submit1: "Ein öffentliches GitHub-Repository", submit2: "Code, der die Projektanforderungen erfüllt", submit3: "Eine README.md mit Startanleitung und dem Link", submit4: "Die Lehrkraft führt die Repository-Prüfung aus" },
	fr: { weak: "À revoir d'abord (points faibles des étapes précédentes)", materials: "Ressources (roadmap.sh)", lang: "Langue du cours (Lesson language)", section: "Section", goal: "Objectif", covers: "Thèmes", done: "Déjà terminé", none: "rien pour l'instant (c'est la première étape)", teach: "Fais le cours de cette étape : l'objectif de l'étape est l'objectif de la session ; ne réexplique pas depuis zéro les étapes déjà terminées.", projectType: "Projet pratique", requirements: "Exigences (roadmap.sh, original)", noRequirements: "Exigences pas encore chargées — ouvre", submit: "Comment rendre", privacy: "Confidentialité : avant le premier commit dans ce dépôt, définis une adresse noreply GitHub : git config user.email <id>+<login>@users.noreply.github.com (GitHub → Settings → Emails). Sinon ton e-mail personnel devient public dans l'historique des commits.", teachProject: "Accompagne ce projet : ne fais pas de cours magistral et n'écris jamais la solution ; découpe les exigences en sous-tâches, réponds par des indices et des questions ; quand l'apprenant dit que c'est prêt, demande le lien du dépôt et lance roadmap_check_repo.", submit1: "Un dépôt GitHub public", submit2: "Du code qui répond aux exigences du projet", submit3: "Un README.md avec les instructions d'exécution et le lien", submit4: "L'enseignant lance la vérification du dépôt" },
};
// Detect the roadmap's own language: Cyrillic letters → ru, otherwise en.
function detectLanguage(steps) {
	const text = steps.map((s) => `${s.title} ${s.goal || ""} ${(s.topics || []).join(" ")}`).join(" ");
	const cyr = (text.match(/[а-яё]/gi) || []).length;
	const lat = (text.match(/[a-z]/gi) || []).length;
	return cyr > lat * 0.3 ? "ru" : "en";
}
const langOf = (roadmap) => (LANGS[roadmap.language] ? roadmap.language : detectLanguage(roadmap.steps));

const emptyState = () => ({ version: FORMAT, roadmaps: [], activeRoadmapId: null, armed: null, autoNext: false, uiLanguage: null });
const id = () => crypto.randomUUID();
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// ---- roadmap.sh: nodes/edges JSON → tree --------------------------------------------
// Topics are the sections; topic→topic edges give their order (y position breaks
// ties). Subtopics hang off a topic by edge; unlinked ones join the cluster of the
// nearest linked subtopic or, failing that, the nearest topic.
function roadmapShToTree(json) {
	const nodes = Array.isArray(json.nodes) ? json.nodes : [];
	const label = (n) => String((n.data && n.data.label) || "").replace(/\s+/g, " ").trim();
	const center = (n) => ({ x: (n.position?.x || 0) + (n.width || n.measured?.width || 0) / 2, y: (n.position?.y || 0) + (n.height || n.measured?.height || 0) / 2 });
	const topics = nodes.filter((n) => n.type === "topic" && label(n));
	const subs = nodes.filter((n) => n.type === "subtopic" && label(n));
	const byId = new Map(nodes.map((n) => [n.id, n]));
	const edges = (Array.isArray(json.edges) ? json.edges : []).filter((e) => byId.has(e.source) && byId.has(e.target));
	// Order topics: Kahn's algorithm over topic→topic edges, smallest y first.
	const indeg = new Map(topics.map((t) => [t.id, 0]));
	const next = new Map(topics.map((t) => [t.id, []]));
	for (const e of edges) {
		if (indeg.has(e.source) && indeg.has(e.target) && e.source !== e.target) { next.get(e.source).push(e.target); indeg.set(e.target, indeg.get(e.target) + 1); }
	}
	const y = (id) => center(byId.get(id)).y;
	const ready = topics.filter((t) => indeg.get(t.id) === 0).map((t) => t.id);
	const order = [];
	while (ready.length) {
		ready.sort((a, b) => y(a) - y(b));
		const id = ready.shift();
		order.push(id);
		for (const t of next.get(id)) { indeg.set(t, indeg.get(t) - 1); if (indeg.get(t) === 0) ready.push(t); }
	}
	for (const t of topics) if (!order.includes(t.id)) order.push(t.id); // cycles: keep them, by y
	// Assign subtopics.
	const owner = new Map();
	for (const e of edges) {
		const a = byId.get(e.source), b = byId.get(e.target);
		if (a.type === "topic" && b.type === "subtopic") owner.set(b.id, a.id);
		else if (a.type === "subtopic" && b.type === "topic") owner.set(a.id, b.id);
	}
	const dist = (a, b) => { const p = center(a), q = center(b); return Math.hypot(p.x - q.x, p.y - q.y); };
	// Section frames: subtopics drawn inside a frame belong to the topic the frame is
	// linked to (or, unlinked, to the topic nearest the frame).
	const frames = nodes.filter((n) => n.type === "section");
	const inside = (n, f) => { const c = center(n), x = f.position?.x || 0, yy = f.position?.y || 0, w = f.width || f.measured?.width || f.style?.width || 0, h = f.height || f.measured?.height || f.style?.height || 0; return c.x >= x && c.x <= x + w && c.y >= yy && c.y <= yy + h; };
	for (const f of frames) {
		const members = subs.filter((n) => !owner.has(n.id) && inside(n, f));
		if (!members.length) continue;
		let pick = null;
		for (const e of edges) {
			if (e.source === f.id && byId.get(e.target).type === "topic") pick = e.target;
			if (e.target === f.id && byId.get(e.source).type === "topic") pick = e.source;
		}
		if (!pick) {
			let d = Infinity;
			for (const t of topics) { const dd = dist(f, t); if (dd < d) { d = dd; pick = t.id; } }
		}
		for (const m of members) owner.set(m.id, pick);
	}
	// Unlinked subtopics: group touching boxes into blocks (roadmap.sh packs a section's
	// subtopics edge to edge), then give each block to the topic most of its linked
	// members point at, or else to the nearest topic.
	const box = (n) => { const x = n.position?.x || 0, yy = n.position?.y || 0; return { x1: x, y1: yy, x2: x + (n.width || n.measured?.width || 60), y2: yy + (n.height || n.measured?.height || 49) }; };
	const near = (a, b) => { const p = box(a), q = box(b); const gx = Math.max(p.x1, q.x1) - Math.min(p.x2, q.x2); const gy = Math.max(p.y1, q.y1) - Math.min(p.y2, q.y2); return gx <= 12 && gy <= 12; };
	const parent = new Map(subs.map((n) => [n.id, n.id]));
	const find = (id) => (parent.get(id) === id ? id : (parent.set(id, find(parent.get(id))), parent.get(id)));
	for (let i = 0; i < subs.length; i++) for (let j = i + 1; j < subs.length; j++) if (near(subs[i], subs[j])) parent.set(find(subs[i].id), find(subs[j].id));
	const blocks = new Map();
	for (const n of subs) { const k = find(n.id); if (!blocks.has(k)) blocks.set(k, []); blocks.get(k).push(n); }
	for (const members of blocks.values()) {
		const votes = new Map();
		for (const m of members) if (owner.has(m.id)) votes.set(owner.get(m.id), (votes.get(owner.get(m.id)) || 0) + 1);
		let pick = [...votes.entries()].sort((x, z) => z[1] - x[1])[0]?.[0];
		if (!pick) {
			const cx = members.reduce((t, m) => t + center(m).x, 0) / members.length;
			const cy = members.reduce((t, m) => t + center(m).y, 0) / members.length;
			let d = Infinity;
			for (const t of topics) { const c = center(t); const dd = Math.hypot(c.x - cx, c.y - cy); if (dd < d) { d = dd; pick = t.id; } }
		}
		// A member much closer to another topic belongs there: blocks of two sections
		// sometimes touch.
		const pickNode = byId.get(pick);
		for (const m of members) {
			if (owner.has(m.id) || !pick) continue;
			let own = pick, best = pickNode ? dist(m, pickNode) : Infinity;
			for (const t of topics) { const d = dist(m, t); if (d < best * 0.6) { best = d; own = t.id; } }
			owner.set(m.id, own);
		}
	}
	const roots = order.map((id) => ({ title: label(byId.get(id)), goal: "", topics: [], children: [], ref: id }));
	const rootOf = new Map(order.map((id, i) => [id, roots[i]]));
	const sorted = [...subs].sort((a, b) => center(a).y - center(b).y || center(a).x - center(b).x);
	for (const s of sorted) { const r = rootOf.get(owner.get(s.id)); if (r) r.children.push({ title: label(s), goal: "", topics: [], children: [], ref: s.id }); }
	const t = json.title;
	return { name: String((t && typeof t === "object" ? t.card || t.page : t) || "").trim(), roots };
}
exports.roadmapShToTree = roadmapShToTree;

// Crude HTML → Markdown-ish text: headings and list items keep their structure.
function htmlToText(html) {
	return html
		.replace(/<(script|style|noscript|svg|nav|footer|header)[\s\S]*?<\/\1>/gi, "")
		.replace(/<h([1-6])[^>]*>/gi, (_, n) => `\n${"#".repeat(Number(n))} `)
		.replace(/<li[^>]*>/gi, "\n- ")
		.replace(/<(br|\/p|\/div|\/h[1-6]|\/li|\/tr|p|div|tr)[^>]*>/gi, "\n")
		.replace(/<[^>]+>/g, "")
		.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'")
		.replace(/[ \t]+/g, " ")
		.replace(/^ ?(?:-|#+) ?$/gm, "") // empty list items and headings (icons, links without text)
		.replace(/\n\s*\n+/g, "\n").trim();
}
exports.htmlToText = htmlToText;

// ---- roadmap.sh: project pages --------------------------------------------------------
// Numeric entities beyond U+10FFFF would make fromCodePoint throw: leave them as written.
const entityChar = (code, raw) => (code <= 0x10FFFF ? String.fromCodePoint(code) : raw);
const numericEntities = (t) => t
	.replace(/&#x([0-9a-f]+);/gi, (m, n) => entityChar(parseInt(n, 16), m))
	.replace(/&#(\d+);/g, (m, n) => entityChar(Number(n), m));
const decodeEntities = (t) => numericEntities(t)
	.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&amp;/g, "&");
const cleanText = (t) => decodeEntities(t.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const stripBlocks = (html) => html.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, "");
// Badge spans ("… tracking-wide">text</span>): the difficulty word is not a tag.
function badges(html) {
	const all = [...html.matchAll(/tracking-wide[^"]*">([^<]*)<\/span>/g)].map((m) => cleanText(m[1]).toLowerCase()).filter(Boolean);
	const difficulty = all.find((b) => DIFFICULTIES.includes(b)) || "";
	const tags = [];
	let skipped = false;
	for (const b of all) {
		if (!skipped && b === difficulty) { skipped = true; continue; }
		if (!tags.includes(b)) tags.push(b);
	}
	return { difficulty, tags };
}
const spanWith = (html, cls) => cleanText(html.match(new RegExp(`<span[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>([\\s\\S]*?)</span>`))?.[1] || "");

function parseProjectList(html) {
	const out = [], seen = new Set();
	for (const m of stripBlocks(String(html)).matchAll(/<a\b[^>]*href="\/projects\/([a-z0-9-]+)\/?"[^>]*>([\s\S]*?)<\/a>/g)) {
		if (seen.has(m[1])) continue;
		seen.add(m[1]);
		const { difficulty, tags } = badges(m[2]);
		out.push({ id: m[1], title: spanWith(m[2], "font-medium"), description: spanWith(m[2], "text-sm"), difficulty, tags });
	}
	return out;
}
exports.parseProjectList = parseProjectList;

// The article runs from the first paragraph after the tabs/stepper through the closing
// paragraph; it ends where the "Join the Community" section (or the footer) begins.
function parseProjectPage(html) {
	html = stripBlocks(String(html));
	const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
	const afterTitle = h1 ? h1.index + h1[0].length : 0;
	// The article ends where "Join the Community" (or the footer) begins.
	let end = html.length;
	for (const marker of ["Join the Community", "<footer"]) {
		const i = html.indexOf(marker, afterTitle);
		if (i >= 0) end = Math.min(end, marker.startsWith("<") ? i : Math.max(html.lastIndexOf("<", i), afterTitle));
	}
	// It starts at the first paragraph after the tabs/stepper. With a "Requirements"
	// heading that is the last paragraph-opener before it; without one, after the tabs.
	const req = html.slice(afterTitle, end).search(/<h2[^>]*>\s*Requirements\b/i);
	const bound = req >= 0 ? afterTitle + req : end;
	const marks = ["Start Working", "Community Solutions", "Project Detail"].map((t) => html.lastIndexOf(t, bound)).filter((i) => i >= afterTitle);
	const from = marks.length ? Math.max(...marks) : afterTitle;
	const p = html.slice(from, bound).search(/<p[\s>]/);
	const start = p >= 0 ? from + p : bound;
	// Badges sit in the header, between the title (and its one-line description) and the tabs.
	const tabAt = ["Project Detail", "Community Solutions", "Start Working"].map((t) => html.indexOf(t, afterTitle)).filter((i) => i >= 0 && i < end);
	const badgeZone = html.slice(afterTitle, tabAt.length ? Math.min(...tabAt) : start);
	const text = numericEntities(htmlToText(html.slice(start, end)));
	return { title: h1 ? cleanText(h1[1]) : "", tags: badges(badgeZone).tags, requirements: text.slice(0, 4000) };
}
exports.parseProjectPage = parseProjectPage;
exports.LABELS = LABELS;

// ---- GitHub repository check (public API, no token) -------------------------------
// "o/r" from any common GitHub link form; null for other hosts or incomplete links.
function githubRepoPath(url) {
	if (typeof url !== "string") return null;
	const m = url.trim().match(/^(?:https?:\/\/)?(?:www\.)?github\.com\/([\w.-]{1,100})\/([\w.-]{1,100}?)(?:\.git)?(?:[/?#].*)?$/i);
	if (!m || /^\.+$/.test(m[1]) || /^\.+$/.test(m[2])) return null;
	return { owner: m[1], repo: m[2] };
}
exports.githubRepoPath = githubRepoPath;

const RATE_LIMIT = "GitHub API rate limit reached (60 requests per hour without a token). Try again in about an hour.";
const REPO_NOT_FOUND = "Repository not found. Make sure it exists and is public.";
const ALLOWED_EMAIL = /(@users\.noreply\.github\.com|^noreply@github\.com)$/i;

async function githubGet(url, signal) {
	const headers = { "user-agent": "LearnHarness-roadmap-import" };
	if (url.startsWith("https://api.github.com/")) headers.accept = "application/vnd.github+json";
	const res = await fetch(url, { headers, signal: AbortSignal.any([...(signal ? [signal] : []), AbortSignal.timeout(15000)]) });
	if (res.status === 403 && res.headers.get("x-ratelimit-remaining") === "0") throw new Error(RATE_LIMIT);
	return res;
}
// Skip a body the server says is over 2 MB before reading it.
const MAX_BODY = 2 * 1024 * 1024;
const tooBig = (res) => Number(res.headers.get("content-length") || 0) > MAX_BODY;
async function githubJson(url, signal, okStatuses) {
	const res = await githubGet(url, signal);
	if (okStatuses.includes(res.status)) return { status: res.status, data: null };
	if (!res.ok) throw new Error(`GitHub request failed: HTTP ${res.status}`);
	try { return { status: res.status, data: await res.json() }; } catch { throw new Error("GitHub sent an unreadable answer"); }
}

// Same checks as roadmap.sh: public repo, readme, link to the project page, no personal commit emails.
// Commit emails are only counted: the address itself never leaves this function.
async function checkRepo({ owner, repo }, projectId, files, signal) {
	const api = `https://api.github.com/repos/${owner}/${repo}`;
	const items = [];
	const result = { ok: false, items, tree: [], files: [] };
	const pub = await githubJson(api, signal, [404]);
	if (pub.status === 404 || (pub.data && pub.data.private === true)) {
		items.push({ key: "public", ok: false, text: REPO_NOT_FOUND });
		return result;
	}
	items.push({ key: "public", ok: true, text: "The repository is public" });

	const root = await githubJson(`${api}/contents`, signal, [404]);
	const entries = Array.isArray(root.data) ? root.data.filter((e) => e && typeof e.name === "string") : [];
	result.tree = entries.map((e) => str(e.name, 200)).slice(0, 50);
	const readme = entries.find((e) => e.name.toLowerCase() === "readme.md");
	items.push({ key: "readme", ok: Boolean(readme), text: readme ? "Readme file found" : "Readme file not found" });
	let linked = false, bigReadme = false;
	if (readme && typeof readme.download_url === "string" && readme.download_url.startsWith("https://raw.githubusercontent.com/")) {
		const res = await githubGet(readme.download_url, signal);
		if (tooBig(res)) bigReadme = true;
		else if (res.ok) linked = new RegExp(`roadmap\\.sh/projects/${String(projectId).replace(/[^a-z0-9-]/gi, "\\$&")}(?![a-z0-9-])`, "i").test(await res.text());
	}
	items.push({ key: "link", ok: linked, text: linked ? "The readme links to the project page" : bigReadme ? "The readme is larger than 2 MB and was not read" : "Add the project page URL to the readme file" });

	const log = await githubJson(`${api}/commits?per_page=100`, signal, [409, 404]);
	if (!Array.isArray(log.data)) {
		items.push({ key: "emails", ok: false, text: "No commits yet" });
	} else {
		const bad = log.data.filter((c) => [c && c.commit && c.commit.author, c && c.commit && c.commit.committer].some((p) => p && typeof p.email === "string" && p.email && !ALLOWED_EMAIL.test(p.email.trim()))).length;
		items.push(bad
			? { key: "emails", ok: false, text: `${bad} commit(s) use an email that is not a GitHub noreply address. It is public in the history: rewrite the commit authors and force-push, or recreate the repository.` }
			: { key: "emails", ok: true, text: "Commits use GitHub noreply addresses" });
	}
	result.ok = items.every((i) => i.ok);

	for (const p of (Array.isArray(files) ? files : []).slice(0, 5)) {
		const path = typeof p === "string" ? p.trim() : "";
		if (!path || path.includes("..") || path.startsWith("/") || path.includes("\\")) { result.files.push({ path: str(path, 200), error: "Invalid path" }); continue; }
		const res = await githubGet(`https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${path.split("/").map(encodeURIComponent).join("/")}`, signal);
		result.files.push(tooBig(res) ? { path, error: "File is larger than 2 MB" } : res.ok ? { path, text: (await res.text()).slice(0, 20000) } : { path, error: res.status === 404 ? "File not found" : `HTTP ${res.status}` });
	}
	return result;
}
exports.checkRepo = checkRepo;

exports.activate = (ctx) => {
	const file = path.join(ctx.dataDirectory, "roadmaps.json");
	let cache = null;
	let queue = Promise.resolve();

	async function load() {
		if (cache) return cache;
		try {
			const parsed = JSON.parse(await fs.readFile(file, "utf8"));
			if (typeof parsed.version !== "number" || parsed.version > FORMAT) {
				// A newer plugin wrote this file: refuse to rewrite what we do not understand.
				throw new Error(`roadmaps.json has format ${parsed.version}; this plugin understands ${FORMAT}. Update the plugin.`);
			}
			cache = { ...emptyState(), ...parsed };
		} catch (error) {
			if (error.code !== "ENOENT") throw error;
			cache = emptyState();
		}
		return cache;
	}

	async function save(state) {
		await fs.mkdir(ctx.dataDirectory, { recursive: true });
		const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
		await fs.writeFile(tmp, JSON.stringify(state, null, 2), "utf8");
		await fs.rename(tmp, file); // atomic replace: a crash never leaves half a file
		cache = state;
	}

	// Serialize every mutation so two quick clicks cannot interleave read-modify-write.
	function mutate(fn) {
		const run = queue.then(async () => {
			if (ctx.signal.aborted) throw new Error("Plugin is shutting down");
			const state = structuredClone(await load());
			const result = await fn(state);
			await save(state);
			ctx.events.emit("changed", { at: Date.now() });
			return result === undefined ? state : result;
		});
		queue = run.catch(() => {});
		return run;
	}

	const findRoadmap = (state, roadmapId) => {
		const roadmap = state.roadmaps.find((r) => r.id === roadmapId);
		if (!roadmap) throw new Error("Roadmap not found");
		return roadmap;
	};
	const findStep = (roadmap, stepId) => {
		const step = roadmap.steps.find((s) => s.id === stepId);
		if (!step) throw new Error("Step not found");
		return step;
	};
	const findBySession = (state, sessionId) => {
		for (const roadmap of state.roadmaps) {
			const index = roadmap.steps.findIndex((s) => s.sessionIds.includes(sessionId));
			if (index >= 0) return { roadmap, step: roadmap.steps[index], index };
		}
		return null;
	};
	const nextStep = (roadmap) => roadmap.steps.find((s) => s.status === "todo" || s.status === "active") || null;

	function cleanList(v, max, len) {
		return Array.isArray(v) ? [...new Set(v.map((t) => str(t, len)).filter(Boolean))].slice(0, max) : [];
	}
	function cleanMaterials(m) {
		if (!m || typeof m !== "object") return null;
		const resources = Array.isArray(m.resources) ? m.resources
			.filter((r) => r && /^https?:\/\//.test(r.url || ""))
			.map((r) => ({ type: str(r.type, 20) || "link", title: str(r.title, 160) || r.url, url: str(r.url, 600) }))
			.slice(0, 8) : [];
		return { description: str(m.description, 700), resources, error: str(m.error, 200), fetchedAt: str(m.fetchedAt, 40), ...(m.retried ? { retried: true } : {}) };
	}
	// A roadmap.sh project attached to a step; null when it has no valid id.
	function cleanProject(p) {
		if (!p || typeof p !== "object" || typeof p.id !== "string" || !/^[a-z0-9-]{1,80}$/.test(p.id)) return null;
		const repo = typeof p.repo === "string" ? p.repo.trim().match(/^https:\/\/github\.com\/([\w.-]{1,100})\/([\w.-]{1,100})$/) : null;
		const c = p.check && typeof p.check === "object" ? p.check : null;
		return {
			id: p.id,
			difficulty: DIFFICULTIES.includes(p.difficulty) ? p.difficulty : "",
			tags: cleanList(p.tags, 8, 60),
			description: str(p.description, 300),
			requirements: str(p.requirements, 4000),
			fetchedAt: str(p.fetchedAt, 40),
			error: str(p.error, 200),
			...(p.retried ? { retried: true } : {}),
			...(repo ? { repo: `https://github.com/${repo[1]}/${repo[2]}` } : {}),
			...(c ? { check: { ok: c.ok === true, at: str(c.at, 40), items: Array.isArray(c.items) ? c.items.filter((i) => i && typeof i === "object").map((i) => ({ key: str(i.key, 40), ok: i.ok === true, text: str(i.text, 300) })).slice(0, 20) : [] } } : {}),
		};
	}
	function cleanSteps(input) {
		if (!Array.isArray(input) || input.length === 0) throw new Error("A roadmap needs at least one step");
		if (input.length > MAX_STEPS) throw new Error(`At most ${MAX_STEPS} steps`);
		return input.map((s) => {
			const title = str(s && s.title, 200);
			if (!title) throw new Error("Every step needs a title");
			const project = s.kind === "project" ? cleanProject(s.project) : null;
			return {
				id: typeof s.id === "string" && s.id ? s.id : id(),
				title,
				kind: project ? "project" : "topic",
				...(project ? { project } : {}),
				goal: str(s.goal, 2000),
				topics: Array.isArray(s.topics) ? s.topics.map((t) => str(t, 200)).filter(Boolean).slice(0, 50) : [],
				status: STATUSES.includes(s.status) ? s.status : "todo",
				sessionIds: Array.isArray(s.sessionIds) ? s.sessionIds.filter((x) => typeof x === "string") : [],
				doneAt: typeof s.doneAt === "string" ? s.doneAt : null,
				summary: str(s.summary, 500),
				section: str(s.section, 200),
				refs: [...new Set([...(Array.isArray(s.refs) ? s.refs : []), s.ref])].filter((x) => typeof x === "string" && /^[\w-]{1,40}$/.test(x)).slice(0, 6),
				weak: cleanList(s.weak, 6, 160),
				materials: cleanMaterials(s.materials),
			};
		});
	}

	// The brief is what the teacher sees as the start of the learner's first message.
	function brief(roadmap, step) {
		const index = roadmap.steps.indexOf(step);
		const done = roadmap.steps.filter((s) => s.status === "done");
		// LearnHarness titles a session from its first message: whitespace collapsed,
		// cut at the last space within 72 characters. Line 1 is the session title
		// ("03 · Cloud models"); the space-free rule on line 2 makes the cut land right
		// after it, so the sidebar shows "03 · Cloud models…" and numbered sessions
		// sort cleanly in a folder.
		const width = String(roadmap.steps.length).length < 2 ? 2 : String(roadmap.steps.length).length;
		const lines = [
			`${String(index + 1).padStart(width, "0")} · ${step.title}`,
			"─".repeat(60),
			`[Roadmap step ${index + 1}/${roadmap.steps.length} · ${roadmap.name}]`,
		];
		const lang = langOf(roadmap);
		const L = LABELS[lang] || LABELS.en;
		lines.push(`${L.lang}: ${LANGS[lang].self}`);
		if (step.section) lines.push(`${L.section}: ${step.section}`);
		const project = step.kind === "project" ? step.project : null;
		if (!project) {
			if (step.goal) lines.push(`${L.goal}: ${step.goal}`);
			if (step.topics.length) lines.push(`${L.covers}: ${step.topics.join("; ")}`);
		}
		lines.push(`${L.done}: ${done.length ? done.map((s) => s.title).join("; ") : L.none}`);
		// Weak spots the teacher recorded on earlier steps, newest first, at most 6.
		const weak = roadmap.steps.slice(0, index).reverse().flatMap((s) => (s.weak || []).map((w) => `${w} (${s.title})`)).slice(0, 6);
		if (weak.length) lines.push(`${L.weak}:`, ...weak.map((w) => `- ${w}`));
		if (project) {
			const page = `https://roadmap.sh/projects/${project.id}`;
			lines.push(`${L.projectType}: ${[project.difficulty, project.tags.join(", ")].filter(Boolean).join(" · ")}`);
			if (project.description) lines.push(project.description);
			if (project.requirements) lines.push(`${L.requirements}:`, project.requirements);
			else lines.push(`${L.noRequirements} ${page}`);
			lines.push(`${L.submit}:`, `1. ${L.submit1}`, `2. ${L.submit2}`, `3. ${L.submit3}: ${page}`, `4. ${L.submit4}`, L.privacy, L.teachProject);
			return lines.join("\n");
		}
		const m = step.materials;
		if (m && (m.description || m.resources.length)) {
			lines.push(`${L.materials}:`);
			if (m.description) lines.push(m.description);
			for (const r of m.resources.slice(0, 5)) lines.push(`- [${r.type}] ${r.title}: ${r.url}`);
		}
		lines.push(L.teach);
		return lines.join("\n");
	}

	function link(state, roadmap, step, sessionId) {
		// A session belongs to one step: switching steps mid-session moves the link.
		for (const r of state.roadmaps) for (const s of r.steps) {
			if (s === step || !s.sessionIds.includes(sessionId)) continue;
			s.sessionIds = s.sessionIds.filter((x) => x !== sessionId);
			if (s.status === "active" && !s.sessionIds.length) s.status = "todo";
		}
		if (!step.sessionIds.includes(sessionId)) step.sessionIds.push(sessionId);
		if (step.status === "todo") step.status = "active";
		state.activeRoadmapId = roadmap.id;
		if (state.armed && state.armed.stepId === step.id) state.armed = null;
	}

	// ---- operations for the frontend ------------------------------------------------
	ctx.handle("state", async () => load());

	ctx.handle("create", (input) => mutate((state) => {
		const name = str(input && input.name, 200) || "Roadmap";
		const steps = cleanSteps(input.steps);
		const roadmap = { id: id(), name, source: str(input.source, 500), createdAt: new Date().toISOString(), language: LANGS[input.language] ? input.language : detectLanguage(steps), steps };
		state.roadmaps.push(roadmap);
		state.activeRoadmapId = roadmap.id;
		return { state, roadmapId: roadmap.id };
	}));

	ctx.handle("update", (input) => mutate((state) => {
		const roadmap = findRoadmap(state, input && input.roadmapId);
		if (input.name !== undefined) roadmap.name = str(input.name, 200) || roadmap.name;
		if (input.language !== undefined && LANGS[input.language]) roadmap.language = input.language;
		if (input.steps !== undefined) roadmap.steps = cleanSteps(input.steps);
		if (typeof input.source === "string") roadmap.source = str(input.source, 500);
	}));

	ctx.handle("clearWeak", (input) => mutate((state) => {
		const roadmap = findRoadmap(state, input && input.roadmapId);
		const step = roadmap.steps.find((s) => s.id === input.stepId);
		if (step) step.weak = [];
	}));

	ctx.handle("delete", (input) => mutate((state) => {
		findRoadmap(state, input && input.roadmapId);
		state.roadmaps = state.roadmaps.filter((r) => r.id !== input.roadmapId);
		if (state.activeRoadmapId === input.roadmapId) state.activeRoadmapId = state.roadmaps[0]?.id ?? null;
		if (state.armed && state.armed.roadmapId === input.roadmapId) state.armed = null;
	}));

	ctx.handle("select", (input) => mutate((state) => {
		state.activeRoadmapId = findRoadmap(state, input && input.roadmapId).id;
	}));

	ctx.handle("setStatus", (input) => mutate((state) => {
		const step = findStep(findRoadmap(state, input && input.roadmapId), input.stepId);
		if (!STATUSES.includes(input.status)) throw new Error("Unknown status");
		step.status = input.status;
		step.doneAt = input.status === "done" ? new Date().toISOString() : null;
	}));

	// Arm a step: the next opening message of a teaching session (or of one named
	// session) gets this step's brief in front of it.
	ctx.handle("arm", (input) => mutate((state) => {
		const roadmap = findRoadmap(state, input && input.roadmapId);
		const step = input.stepId ? findStep(roadmap, input.stepId) : nextStep(roadmap);
		if (!step) throw new Error("Every step of this roadmap is finished");
		state.armed = { roadmapId: roadmap.id, stepId: step.id, sessionId: typeof input.sessionId === "string" ? input.sessionId : null, armedAt: new Date().toISOString() };
		state.activeRoadmapId = roadmap.id;
	}));

	ctx.handle("disarm", () => mutate((state) => { state.armed = null; }));

	ctx.handle("setUiLanguage", (input) => mutate((state) => { const v = input && input.value; state.uiLanguage = LANGS[v] ? v : null; }));
	ctx.handle("setAutoNext", (input) => mutate((state) => { state.autoNext = Boolean(input && input.value); }));

	// The brief for the "Copy prompt" button.
	ctx.handle("brief", async (input) => {
		const state = await load();
		const roadmap = findRoadmap(state, input && input.roadmapId);
		return { text: brief(roadmap, findStep(roadmap, input.stepId)) };
	});

	// A brief the learner pasted: "[Roadmap step N/M · Name]" names the roadmap and step.
	function matchPasted(state, text) {
		const m = typeof text === "string" && text.match(/\[Roadmap step (\d+)\/(\d+) · ([^\]\n]+)\]/);
		if (!m) return null;
		const [n, total, name] = [Number(m[1]), Number(m[2]), m[3].trim()];
		const candidates = state.roadmaps.filter((r) => r.name === name && r.steps.length === total);
		const roadmap = candidates.find((r) => r.id === state.activeRoadmapId) || candidates[0];
		const step = roadmap && roadmap.steps[n - 1];
		return step ? { roadmapId: roadmap.id, stepId: step.id, text: null } : null;
	}

	// Called by the interceptor before sending: returns the brief to prepend
	// (text null = the learner pasted it already, only link), or null.
	ctx.handle("prepare", async (input) => {
		const state = await load();
		const sessionId = str(input && input.sessionId, 200);
		const opening = Boolean(input && input.opening);
		if (!sessionId) return null;
		if (findBySession(state, sessionId)) return null; // already linked: never inject twice
		const pasted = matchPasted(state, input && input.text);
		if (pasted) return pasted;
		const armed = state.armed;
		if (armed && (armed.sessionId ? armed.sessionId === sessionId : opening)) {
			const roadmap = state.roadmaps.find((r) => r.id === armed.roadmapId);
			const step = roadmap && roadmap.steps.find((s) => s.id === armed.stepId);
			if (step) return { roadmapId: roadmap.id, stepId: step.id, text: brief(roadmap, step) };
		}
		if (state.autoNext && opening && state.activeRoadmapId) {
			const roadmap = state.roadmaps.find((r) => r.id === state.activeRoadmapId);
			const step = roadmap && nextStep(roadmap);
			if (step) return { roadmapId: roadmap.id, stepId: step.id, text: brief(roadmap, step) };
		}
		return null;
	});

	// Called once the host acknowledged the message.
	ctx.handle("link", (input) => mutate((state) => {
		const roadmap = findRoadmap(state, input && input.roadmapId);
		link(state, roadmap, findStep(roadmap, input.stepId), str(input.sessionId, 200));
	}));

	// ---- AI review: adapt a parsed roadmap to "one step = one Teach session" ---------
	const REVIEW_STEP = {
		type: "object",
		properties: {
			title: { type: "string", minLength: 1, maxLength: 60 },
			goal: { type: "string", minLength: 1, maxLength: 400 },
			topics: { type: "array", maxItems: 10, items: { type: "string", minLength: 1, maxLength: 120 } },
			change: { type: "string", enum: ["kept", "edited", "split", "merged", "moved", "added"] },
			from: { type: "array", maxItems: 20, items: { type: "integer", minimum: 1 } },
		},
		required: ["title", "goal", "topics", "change", "from"],
		additionalProperties: false,
	};
	ctx.workers.register({
		id: "review-roadmap",
		instructions: [
			"You review a learning roadmap for LearnHarness, an AI tutor in which every roadmap step becomes ONE Teach session: the tutor probes what the learner already knows, plans, teaches and checks understanding against the step goal. Adapt the roadmap to that format.",
			"Rules:",
			"1. One step = one tutoring session of the length given in the prompt. Split a step that is too big for that (more than about 6-8 topics, or several distinct ideas); merge steps that are trivially small.",
			"2. Every goal is ONE sentence naming a checkable ability the learner has at the end (Explain..., Choose ... for ..., Read and interpret..., Sketch..., Predict...). Never 'learn about X' or 'get familiar with X'.",
			"3. Order by prerequisites: no step may rely on a later one. Move steps only when that is needed; otherwise keep the original order.",
			"4. If an essential prerequisite is missing, add a step (change \"added\", from []) and explain why in notes. Add at most 3.",
			"5. Never drop original content: every original step number must appear in `from` of at least one result step. Topics may move between steps.",
			"6. Titles: short (at most 40 characters), specific, without numbering (numbers are added automatically).",
			"7. Topics: at most 8 per step, short noun phrases, keep technical terms (commands, protocol names) as they are.",
			"8. Follow the learner's wishes. Write titles, goals, topics and notes in the output language named in the prompt, translating the roadmap if it is written in another language; keep commands, code and established technical terms as they are.",
			"9. change: kept = unchanged; edited = title/goal/topics improved; split = one of several steps made from one original; merged = made from several originals; moved = reordered (possibly also edited); added = new.",
			"10. notes: 3-8 short points on the most important changes and why, in the output language.",
			"11. Steps marked \"project\": true are practical projects. Never split, merge or edit them; you may only move one (change \"moved\", or \"kept\") so that it comes right after the step that teaches the skills it needs. Each must appear as its own result step with from = [its number]. Translating a project's title and goal into the output language (rule 8) is allowed and still counts as \"kept\" or \"moved\".",
			"Finish by calling submit_result with {steps, notes}; plain text is not a result.",
		].join("\n"),
		resultSchema: {
			type: "object",
			properties: {
				steps: { type: "array", minItems: 1, maxItems: MAX_STEPS, items: REVIEW_STEP },
				notes: { type: "array", maxItems: 12, items: { type: "string", minLength: 1, maxLength: 400 } },
			},
			required: ["steps", "notes"],
			additionalProperties: false,
		},
		validateResult(result, context) {
			// The model must not silently lose part of the learner's roadmap.
			const count = context.input && context.input.count;
			const covered = new Set(result.steps.flatMap((s) => s.from));
			const missing = [];
			for (let n = 1; n <= count; n++) if (!covered.has(n)) missing.push(n);
			if (missing.length) throw new Error(`Original steps ${missing.join(", ")} appear in no step's "from". Keep their content (rule 5) and resubmit.`);
			const outOfRange = [...covered].filter((n) => n > count);
			if (outOfRange.length) throw new Error(`"from" refers to steps ${outOfRange.join(", ")}, but the roadmap has only ${count}. Use 1-based original numbers.`);
			// Projects are whole: one result step each, from just [n], only kept or moved.
			for (const n of (context.input && context.input.projects) || []) {
				const using = result.steps.filter((s) => s.from.includes(n));
				if (using.length !== 1 || using[0].from.length !== 1 || !["kept", "moved"].includes(using[0].change)) throw new Error(`Project step ${n} must stay a single step with from [${n}] and change kept or moved (rule 11). Translating its title and goal is allowed.`);
			}
			const numbered = result.steps.filter((s) => /^\s*\d+\s*[.)·:-]/.test(s.title)).map((s) => s.title);
			if (numbered.length) throw new Error(`Remove numbering from titles (rule 6): ${numbered.slice(0, 3).join("; ")}`);
		},
	});

	// ---- import by URL (explicit click only; this is a network request) --------------
	ctx.handle("fetchUrl", async (input) => {
		let url;
		try { url = new URL(str(input && input.url, 2000)); } catch { throw new Error("Not a valid link"); }
		if (!/^https?:$/.test(url.protocol)) throw new Error("Only http(s) links");
		const host = url.hostname.replace(/^www\./, "");
		const get = async (target, accept) => {
			const res = await fetch(target, { headers: { accept, "user-agent": "LearnHarness-roadmap-import" }, signal: AbortSignal.any([ctx.signal, AbortSignal.timeout(20000)]) });
			if (!res.ok) throw new Error(`${target}: HTTP ${res.status}`);
			const len = Number(res.headers.get("content-length") || 0);
			if (len > 5 * 1024 * 1024) throw new Error("The page is larger than 5 MB");
			const text = await res.text();
			if (text.length > 5 * 1024 * 1024) throw new Error("The page is larger than 5 MB");
			return { text, type: res.headers.get("content-type") || "" };
		};
		if (host === "roadmap.sh") {
			const slug = url.pathname.split("/").filter(Boolean)[0];
			if (!slug) throw new Error("Open a roadmap on roadmap.sh and copy its link, e.g. roadmap.sh/linux");
			const { text } = await get(`https://roadmap.sh/${encodeURIComponent(slug)}.json`, "application/json");
			let json;
			try { json = JSON.parse(text); } catch { throw new Error("roadmap.sh did not return roadmap data for this link"); }
			const tree = roadmapShToTree(json);
			if (!tree.roots.length) throw new Error("No topics found in this roadmap.sh page");
			// Projects are optional: a missing or broken page must never fail the import.
			let projects = [], projectsError = "";
			try { projects = parseProjectList((await get(`https://roadmap.sh/${encodeURIComponent(slug)}/projects`, "text/html")).text); }
			catch (e) { if (ctx.signal.aborted) throw e; if (!/HTTP 404$/.test(String(e && e.message))) projectsError = String((e && e.message) || e).slice(0, 200); }
			return { kind: "tree", source: `roadmap.sh/${slug}`, ...tree, projects, projectsError };
		}
		// GitHub file pages → raw file.
		let target = url.href;
		const gh = host === "github.com" && url.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
		if (gh) target = `https://raw.githubusercontent.com/${gh[1]}/${gh[2]}/${gh[3]}`;
		const { text, type } = await get(target, "text/markdown, text/plain, text/html;q=0.8, application/json;q=0.7");
		const isHtml = /html/i.test(type) || /^\s*<(!doctype|html)/i.test(text);
		const title = isHtml ? (text.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] || "").trim() : "";
		return { kind: "text", source: url.href, name: title, text: isHtml ? htmlToText(text) : text };
	});

	// ---- step materials from roadmap.sh ---------------------------------------------
	// Each roadmap.sh topic has a description and links (courses, articles, videos).
	// Fetched in the background after a roadmap.sh import is saved, one request at a
	// time, and stored with the step so the brief never waits for the network.
	const fetching = new Set();
	function shortText(md) {
		const text = String(md || "").replace(/^#.*$/m, "").replace(/[*_`]/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
		if (text.length <= 600) return text;
		const cut = text.slice(0, 600);
		const end = cut.lastIndexOf(". ");
		return (end > 200 ? cut.slice(0, end + 1) : cut) + "…";
	}
	async function fetchMaterials(roadmapId, retry) {
		if (fetching.has(roadmapId)) return;
		fetching.add(roadmapId);
		try {
			for (;;) {
				const state = await load();
				const roadmap = state.roadmaps.find((r) => r.id === roadmapId);
				const slug = roadmap && (roadmap.source.match(/^roadmap\.sh\/([\w-]+)$/) || [])[1];
				if (!slug) return;
				const step = roadmap.steps.find((s) => s.refs.length && (!s.materials || (retry && s.materials.error && !s.materials.retried)));
				if (!step || ctx.signal.aborted) return;
				let materials;
				try {
					// A step made from several roadmap.sh topics (an AI merge) gets all their
					// links, de-duplicated, and the first topic's description.
					const parts = [];
					for (const ref of step.refs) {
						const res = await fetch(`https://api.roadmap.sh/v1-official-roadmap-topic/${slug}/${ref}`, { headers: { accept: "application/json", "user-agent": "LearnHarness-roadmap-import" }, signal: AbortSignal.any([ctx.signal, AbortSignal.timeout(15000)]) });
						if (!res.ok) throw new Error(`HTTP ${res.status}`);
						parts.push(await res.json());
					}
					const seen = new Set();
					const resources = parts.flatMap((d) => (Array.isArray(d.resources) ? d.resources : [])).filter((r) => r && r.url && !seen.has(r.url) && seen.add(r.url));
					materials = cleanMaterials({ description: shortText(parts.map((d) => d.description).find(Boolean)), resources, fetchedAt: new Date().toISOString() });
				} catch (error) {
					if (ctx.signal.aborted) return;
					materials = { description: "", resources: [], error: String(error && error.message || error).slice(0, 200), fetchedAt: new Date().toISOString(), retried: Boolean(retry) };
				}
				await mutate((st) => {
					const r = st.roadmaps.find((x) => x.id === roadmapId);
					const target = r && r.steps.find((x) => x.id === step.id);
					if (target) target.materials = materials;
				});
				await new Promise((resolve) => setTimeout(resolve, 250));
			}
		} finally {
			fetching.delete(roadmapId);
		}
	}
	ctx.handle("materialsFetch", (input) => {
		const roadmapId = str(input && input.roadmapId, 100);
		fetchMaterials(roadmapId, Boolean(input && input.retry)).catch(() => {});
		return null;
	});

	// ---- project requirements from roadmap.sh ----------------------------------------
	// Same shape as the materials fetch: one project page at a time, in the background,
	// stored with the step. A failed page is tried again only on an explicit retry, once.
	const fetchingProjects = new Set();
	async function fetchProjects(roadmapId, retry) {
		if (fetchingProjects.has(roadmapId)) return;
		fetchingProjects.add(roadmapId);
		const tried = new Set(); // one attempt per step in a run: a fresh step that just failed keeps its one retry
		try {
			for (;;) {
				const state = await load();
				const roadmap = state.roadmaps.find((r) => r.id === roadmapId);
				if (!roadmap) return;
				const step = roadmap.steps.find((s) => s.kind === "project" && s.project && !tried.has(s.id) && ((!s.project.requirements && !s.project.error) || (retry && s.project.error && !s.project.retried)));
				if (!step || ctx.signal.aborted) return;
				tried.add(step.id);
				let fetched;
				try {
					const res = await fetch(`https://roadmap.sh/projects/${step.project.id}`, { headers: { accept: "text/html", "user-agent": "LearnHarness-roadmap-import" }, signal: AbortSignal.any([ctx.signal, AbortSignal.timeout(15000)]) });
					if (!res.ok) throw new Error(`HTTP ${res.status}`);
					if (tooBig(res)) throw new Error("The page is larger than 2 MB");
					fetched = { requirements: parseProjectPage(await res.text()).requirements, error: "", retried: false };
					if (!fetched.requirements) throw new Error("No requirements found on the page");
				} catch (error) {
					if (ctx.signal.aborted) return;
					fetched = { requirements: "", error: String(error && error.message || error).slice(0, 200) || "Fetch failed", retried: Boolean(retry && step.project.error) };
				}
				await mutate((st) => {
					const r = st.roadmaps.find((x) => x.id === roadmapId);
					const target = r && r.steps.find((x) => x.id === step.id);
					if (!target || !target.project) return;
					const { retried, ...rest } = target.project;
					target.project = { ...rest, requirements: fetched.requirements, error: fetched.error, fetchedAt: new Date().toISOString(), ...(fetched.retried ? { retried: true } : {}) };
				});
				await new Promise((resolve) => setTimeout(resolve, 250));
			}
		} finally {
			fetchingProjects.delete(roadmapId);
		}
	}
	ctx.handle("projectsFetch", (input) => {
		const roadmapId = str(input && input.roadmapId, 100);
		fetchProjects(roadmapId, Boolean(input && input.retry)).catch(() => {});
		return null;
	});

	// ---- "Parse with AI": any text or a picture → steps ------------------------------
	const EXTRACT_ITEM = {
		type: "object",
		properties: {
			title: { type: "string", minLength: 1, maxLength: 120 },
			goal: { type: "string", maxLength: 400 },
			topics: { type: "array", maxItems: 40, items: { type: "string", minLength: 1, maxLength: 120 } },
		},
		required: ["title", "goal", "topics"],
		additionalProperties: false,
	};
	ctx.workers.register({
		id: "extract-roadmap",
		instructions: [
			"Extract a learning roadmap from the learner's material: text (an article, syllabus, course page, chat answer, notes) or a picture of a roadmap/diagram/whiteboard (call view_image to see it).",
			"Return the roadmap's own structure, faithfully: sections in the material's order, each with its subtopics. Do not invent topics that are not in the material and do not reorder for pedagogy (a later review step does that).",
			"sections[].title: short section name; sections[].goal: one sentence only if the material states or clearly implies what the learner should be able to do, otherwise an empty string; sections[].topics: short names of the section's subtopics; sections[].subsections: use only when the material has a clear third level (section → subsection → items), otherwise an empty array.",
			"Keep the material's language and its technical terms. name: the roadmap's name if stated, else a short descriptive name.",
			"If the material contains no learning path at all, return an empty sections array.",
			"Finish by calling submit_result with {name, sections}; plain text is not a result.",
		].join("\n"),
		resultSchema: {
			type: "object",
			properties: {
				name: { type: "string", maxLength: 200 },
				sections: { type: "array", maxItems: MAX_STEPS, items: { ...EXTRACT_ITEM, properties: { ...EXTRACT_ITEM.properties, subsections: { type: "array", maxItems: 40, items: EXTRACT_ITEM } }, required: [...EXTRACT_ITEM.required, "subsections"] } },
			},
			required: ["name", "sections"],
			additionalProperties: false,
		},
		tools: (context) => (context.input && context.input.image ? [{
			name: "view_image",
			label: "View the roadmap picture",
			description: "Show the picture of the roadmap the learner uploaded.",
			parameters: { type: "object", properties: {}, additionalProperties: false },
			execute: async () => {
				const file = path.join(ctx.dataDirectory, "uploads", path.basename(context.input.image));
				const data = (await fs.readFile(file)).toString("base64");
				return { content: [{ type: "image", data, mimeType: context.input.mime || "image/png" }], details: {} };
			},
		}] : []),
	});

	ctx.handle("saveImage", async (input) => {
		const mime = str(input && input.mime, 100);
		const ext = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" }[mime];
		if (!ext) throw new Error("Use a PNG, JPG, WEBP or GIF picture");
		const data = Buffer.from(str(input.base64, 12 * 1024 * 1024), "base64");
		if (!data.length || data.length > 8 * 1024 * 1024) throw new Error("The picture must be under 8 MB");
		const dir = path.join(ctx.dataDirectory, "uploads");
		await fs.mkdir(dir, { recursive: true });
		const name = `${id()}.${ext}`;
		await fs.writeFile(path.join(dir, name), data);
		return { image: name, mime };
	});

	ctx.handle("extractStart", async (input) => {
		const image = input && typeof input.image === "string" ? path.basename(input.image) : null;
		const text = str(input && input.text, 120000);
		if (!image && !text) throw new Error("Nothing to parse");
		const catalog = await ctx.inference.catalog();
		// Pictures need a model that sees images: the Vision slot first.
		const order = image ? ["vision", input.slot === "cheap" ? "cheap" : "strong"] : [input.slot === "cheap" ? "cheap" : "strong", "strong", "cheap"];
		const slotName = order.find((k) => catalog.slots && catalog.slots[k]);
		if (!slotName) throw new Error("No model slot is configured (Settings → Agent → Models).");
		const slot = catalog.slots[slotName];
		const task = ctx.workers.start("extract-roadmap", {
			requestId: id(),
			input: image ? { image, mime: str(input.mime, 100) } : { chars: text.length },
			prompt: image
				? "The learner uploaded a picture of a roadmap. Call view_image, then extract the roadmap from it."
				: `Extract the roadmap from this material:\n\n<<<MATERIAL\n${text}\nMATERIAL>>>`,
			model: { ...slot.model, ...(slot.thinkingLevel ? { thinkingLevel: slot.thinkingLevel } : {}) },
			purpose: "user",
			maxTurns: 5,
			timeoutMs: 10 * 60 * 1000,
		});
		track(task.id);
		return { taskId: task.id, slot: slotName };
	});

	const reviews = new Map(); // taskId → outcome, live until restart
	// Track any worker task: store its outcome and tell the frontend.
	function track(taskId) {
		ctx.workers.wait(taskId, ctx.signal).then((outcome) => {
			reviews.set(taskId, outcome);
			ctx.events.emit("review", { taskId });
		}).catch(() => {});
	}
	ctx.handle("reviewModels", async () => {
		const catalog = await ctx.inference.catalog();
		return ["strong", "cheap"].filter((k) => catalog.slots && catalog.slots[k]).map((k) => ({ slot: k, model: `${catalog.slots[k].model.provider}/${catalog.slots[k].model.id}` }));
	});
	ctx.handle("reviewStart", async (input) => {
		const steps = cleanSteps(input && input.steps);
		const slotName = input.slot === "cheap" ? "cheap" : "strong";
		const minutes = Math.min(90, Math.max(10, Number(input.minutes) || 25));
		const catalog = await ctx.inference.catalog();
		const slot = catalog.slots && catalog.slots[slotName];
		if (!slot) throw new Error(`The ${slotName} model slot is not configured (Settings → Agent → Models).`);
		const roadmap = steps.map((s, i) => ({ n: i + 1, title: s.title, goal: s.goal || null, topics: s.topics, ...(s.kind === "project" ? { project: true } : {}) }));
		const projects = steps.flatMap((s, i) => (s.kind === "project" ? [i + 1] : []));
		const prompt = [
			`Roadmap name: ${str(input.name, 200) || "(none)"}`,
			`Session length: about ${minutes} minutes of tutoring per step.`,
			`Output language (the language of the lessons): ${(LANGS[input.language] || LANGS[detectLanguage(steps)]).en}`,
			`Learner's wishes: ${str(input.wishes, 1000) || "(none)"}`,
			"Original steps (JSON, n is the 1-based original number):",
			JSON.stringify(roadmap, null, 1),
		].join("\n");
		const task = ctx.workers.start("review-roadmap", {
			requestId: id(),
			input: { count: steps.length, projects },
			prompt,
			model: { ...slot.model, ...(slot.thinkingLevel ? { thinkingLevel: slot.thinkingLevel } : {}) },
			purpose: "user", // started by the learner's click
			maxTurns: 4,
			timeoutMs: 10 * 60 * 1000,
		});
		track(task.id);
		return { taskId: task.id };
	});
	ctx.handle("reviewGet", (input) => {
		const taskId = str(input && input.taskId, 200);
		if (reviews.has(taskId)) return reviews.get(taskId);
		try { return { id: taskId, status: ctx.workers.get(taskId).status }; } catch { return { id: taskId, status: "interrupted", error: { message: "Task not found (the app restarted?)" } }; }
	});
	ctx.handle("reviewCancel", (input) => { try { ctx.workers.cancel(str(input && input.taskId, 200)); } catch {} return null; });

	// ---- teacher integration --------------------------------------------------------
	ctx.registerInstructions({
		agents: ["teacher"],
		text: [
			"The Roadmap import plugin is enabled. The learner may follow a multi-step roadmap.",
			"If a learner message starts with a block beginning \"[Roadmap step\", that block was added by the plugin: treat its Goal as the goal of this session, build your plan around it, and do not re-teach the steps listed as already completed from scratch.",
			"The block's language line (\"Lesson language\", \"Язык урока\", or a label in another language followed by \"(Lesson language)\") sets the language of the whole lesson (explanations, questions, checks), even if the roadmap text itself is in another language.",
			"If the learner asks to start the next roadmap step (or a numbered one) in a session that has no such block, call roadmap_start_step.",
			"If the block lists weak spots to revisit, open the lesson with a short warm-up on them (a few minutes, one quick check each), then move to the step's goal.",
			"If the block lists materials, use them as trusted sources, at two moments: (1) right after your diagnostic, together with the lesson plan, recommend one or two that fit the learner's level (hands-on courses first), each as a markdown link with one sentence on why; (2) when you complete the step, give one link for consolidation before the next step. Share the rest only if the learner asks; never paste the whole list.",
			"When the learner has demonstrably met the goal of the linked roadmap step (after your own check, not merely on request), call roadmap_complete_step with a one-sentence summary, the weak_spots you noticed in this session (what was shaky or needed several tries; empty if none), and resolved_weak_spots: earlier weak spots from the block that the learner now handles well, copied exactly as listed (without the step name in brackets). Then tell the learner which step comes next.",
			"If the block says it is a practical project: do not teach it as a lecture and never write the solution. Help split the requirements into subtasks and answer with hints and questions. When the learner says it is done, ask for the repository link and call roadmap_check_repo. For each failed item explain how to fix it. When all items pass, read the key files with roadmap_check_repo's files parameter and review them against the requirements. Only then call roadmap_complete_step, and give the learner the project page link (Submit Solution button) and its community solutions page.",
			"Never mention this plugin unless the learner asks about the roadmap.",
		].join(" "),
	});

	ctx.registerTools({
		agents: ["teacher"],
		create: (context) => [
			{
				name: "roadmap_start_step",
				label: "Roadmap: start step",
				description: "Link this session to a roadmap step and get its brief (goal, topics, completed steps). Use only when the learner asks to start a roadmap step here.",
				parameters: {
					type: "object",
					properties: { step: { type: "integer", minimum: 1, description: "1-based step number; omit for the next unfinished step" } },
					additionalProperties: false,
				},
				execute: async (_callId, input, signal) => {
					if (signal.aborted || ctx.signal.aborted) throw new Error("Cancelled");
					const result = await mutate((state) => {
						const roadmap = state.roadmaps.find((r) => r.id === state.activeRoadmapId);
						if (!roadmap) throw new Error("The learner has no active roadmap. Ask them to import one in the Roadmap view.");
						const step = input && input.step ? roadmap.steps[input.step - 1] : nextStep(roadmap);
						if (!step) throw new Error(input && input.step ? `There is no step ${input.step}` : "Every step is finished");
						link(state, roadmap, step, context.chatId);
						return { text: brief(roadmap, step), title: step.title };
					});
					return { content: [{ type: "text", text: result.text }], details: { title: result.title } };
				},
			},
			{
				name: "roadmap_complete_step",
				label: "Roadmap: step completed",
				description: "Mark the roadmap step linked to this session as done once the learner has demonstrably met its goal.",
				parameters: {
					type: "object",
					properties: {
						summary: { type: "string", maxLength: 500, description: "One sentence on what the learner can now do" },
						weak_spots: { type: "array", maxItems: 4, items: { type: "string", maxLength: 160 }, description: "What was shaky in this session, short phrases; empty if nothing" },
						resolved_weak_spots: { type: "array", maxItems: 12, items: { type: "string", maxLength: 160 }, description: "Earlier weak spots from the brief that the learner now handles well, copied exactly" },
					},
					required: ["summary"],
					additionalProperties: false,
				},
				execute: async (_callId, input, signal) => {
					if (signal.aborted || ctx.signal.aborted) throw new Error("Cancelled");
					const result = await mutate((state) => {
						const found = findBySession(state, context.chatId);
						if (!found) throw new Error("This session is not linked to a roadmap step.");
						const project = found.step.kind === "project" ? found.step.project : null;
						if (project && !(project.check && project.check.ok === true)) throw new Error("Run roadmap_check_repo first: the project's repository has not passed the check.");
						found.step.status = "done";
						found.step.doneAt = new Date().toISOString();
						found.step.summary = str(input && input.summary, 500);
						found.step.weak = cleanList(input && input.weak_spots, 4, 160);
						// Resolved weak spots leave every earlier step (matched without case and spacing).
						const key = (t) => String(t).toLowerCase().replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+/g, " ").trim();
						const resolved = new Set(cleanList(input && input.resolved_weak_spots, 12, 200).map(key));
						let cleared = 0;
						for (const s of found.roadmap.steps) {
							if (s === found.step || !s.weak || !s.weak.length) continue;
							const before = s.weak.length;
							s.weak = s.weak.filter((w) => !resolved.has(key(w)));
							cleared += before - s.weak.length;
						}
						const next = nextStep(found.roadmap);
						return { title: found.step.title, next: next ? next.title : null, weak: found.step.weak.length, cleared, projectId: project ? project.id : null };
					});
					const text = `Marked "${result.title}" as done.` + (result.weak ? ` Saved ${result.weak} weak spot(s) for the next steps.` : "") + (result.cleared ? ` Cleared ${result.cleared} resolved weak spot(s).` : "") + (result.next ? ` Next step: "${result.next}" (a new teaching session).` : " That was the last step of the roadmap.") + (result.projectId ? ` Hand it in on roadmap.sh: https://roadmap.sh/projects/${result.projectId} (Submit Solution). Community solutions: https://roadmap.sh/projects/${result.projectId}/solutions` : "");
					return { content: [{ type: "text", text }], details: result };
				},
			},
			{
				name: "roadmap_check_repo",
				label: "Roadmap: check project repository",
				description: "Check the learner's GitHub repository for the project step linked to this session (public, readme, link to the project page, commit emails) and optionally read some of its files. Use when the learner says the project is done.",
				parameters: {
					type: "object",
					properties: {
						repo_url: { type: "string", maxLength: 300, description: "GitHub repository link; omit to reuse the one checked before" },
						files: { type: "array", maxItems: 5, items: { type: "string", maxLength: 200 }, description: "Repository paths to read (at most 5)" },
					},
					additionalProperties: false,
				},
				execute: async (_callId, input, signal) => {
					if (signal.aborted || ctx.signal.aborted) throw new Error("Cancelled");
					const found = findBySession(await load(), context.chatId);
					if (!found) throw new Error("This session is not linked to a roadmap step.");
					const { step } = found;
					if (step.kind !== "project" || !step.project) throw new Error("This step is not a project.");
					const given = str(input && input.repo_url, 300);
					if (!given && !step.project.repo) throw new Error("Ask the learner for the repository link.");
					const target = githubRepoPath(given || step.project.repo);
					if (!target) throw new Error("This is not a GitHub repository link. Ask for a link like https://github.com/<owner>/<repo>.");
					const projectId = step.project.id;
					const result = await checkRepo(target, projectId, input && input.files, AbortSignal.any([ctx.signal, signal]));
					const repo = `https://github.com/${target.owner}/${target.repo}`;
					const check = { ok: result.ok, at: new Date().toISOString(), items: result.items };
					await mutate((state) => {
						const again = findBySession(state, context.chatId);
						if (!again || again.step.kind !== "project" || !again.step.project || again.step.project.id !== projectId) return;
						again.step.project.repo = repo;
						again.step.project.check = { ok: check.ok, at: check.at, items: check.items.map((i) => ({ key: str(i.key, 40), ok: i.ok, text: str(i.text, 300) })).slice(0, 20) };
					});
					const lines = result.items.map((i) => `${i.ok ? "✓" : "✗"} ${i.text}`);
					if (result.tree.length) lines.push(`Files: ${result.tree.join(", ")}`);
					for (const f of result.files) {
						if (f.error) { lines.push(`File ${f.path}: ${f.error}`); continue; }
						const fence = "`".repeat(Math.max(3, ...(f.text.match(/`+/g) || []).map((x) => x.length + 1)));
						lines.push(`File ${f.path}:\n${fence}\n${f.text}\n${fence}`);
					}
					return { content: [{ type: "text", text: lines.join("\n") }], details: { repo, ok: result.ok, items: result.items, tree: result.tree, files: result.files.map((f) => ({ path: f.path, ...(f.error ? { error: f.error } : { chars: f.text.length }) })) } };
				},
			},
		],
	});
};
