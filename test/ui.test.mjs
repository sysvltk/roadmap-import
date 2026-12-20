// Queue view with project steps, rendered into a minimal fake DOM with a recording fake host UI.
import { boot, ok, done } from "./harness.mjs";

class Node_ {
	constructor() { this.children = []; this.className = ""; this.textContent = ""; this.style = {}; this.dataset = {}; }
	append(...nodes) { for (const n of nodes) this.children.push(n); }
	replaceChildren() { this.children = []; }
	remove() {}
	addEventListener() {}
	text() { return [this.textContent, ...this.children.map((c) => c.text())].filter(Boolean).join(" "); }
}

const out = await boot({});
const { h, P, ac } = out;
globalThis.document = { createElement: () => new Node_(), body: new Node_() };

// Fake host: every mount* records its props and draws "[label]" so that text() shows widgets too.
const widgets = [];
const mk = (kind) => (host, props) => {
	const w = { kind, props, host };
	widgets.push(w);
	const n = new Node_(); n.textContent = `[${props.label || props.text || ""}]`; host.append(n);
	return { update: (p) => Object.assign(w.props, p) };
};
const ui = { openDialog: () => ({ update() {} }), openMenu: () => ({ update() {} }) };
for (const m of ["mountButton", "mountInput", "mountTextarea", "mountSelect", "mountToggle", "mountBadge", "mountSegmentedControl"]) ui[m] = mk(m);
const calls = [], listeners = [];
let view;
P.activate({
	signal: ac.signal,
	call: async (op, input) => { calls.push({ op, input }); return JSON.parse(JSON.stringify((await h[op](input ?? {})) ?? null)); },
	onNotification: (fn) => { listeners.push(fn); return () => {}; }, onResync: () => () => {}, cleanup() {}, refreshActions() {}, ui,
	registerView: (v) => { view = v; }, registerAction() {}, placeAction() {}, registerSubmissionInterceptor() {},
	documents: {}, app: { openHome() {}, openView() {}, openSession() {} },
});
const tick = (ms = 30) => new Promise((r) => setTimeout(r, ms));
await tick();

// DICT: the new keys are the language's own (pt/es/de/fr spread en, so a missing key would fall back silently).
for (const lang of ["ru", "en", "pt", "es", "de", "fr"]) {
	const d = P.DICT[lang];
	ok(["projRepo", "projCheck", "projStatus"].every((k) => Object.hasOwn(d, k) && typeof d[k] === "function"), `${lang}: projRepo, projCheck, projStatus are own keys`);
	if (lang !== "en") ok(["projCheck", "projStatus"].every((k) => d[k] !== P.DICT.en[k] && d[k](1, 2, "t") !== P.DICT.en[k](1, 2, "t")), `${lang}: projCheck and projStatus are translated`);
	ok(d.projRepo("https://github.com/o/r").includes("https://github.com/o/r"), `${lang}: projRepo shows the repo`);
	const red = d.projCheck(2, 3, "T1"), green = d.projCheck(3, 3, "T2");
	ok(red.startsWith("✗") && red.includes("T1") && !/undefined|NaN/.test(red), `${lang}: projCheck red starts with ✗`);
	ok(green.startsWith("✓") && green.includes("T2") && !/undefined|NaN/.test(green), `${lang}: projCheck green starts with ✓`);
	ok(/1/.test(d.projStatus(1, 2)) && /2/.test(d.projStatus(1, 2)), `${lang}: projStatus shows both numbers`);
}

// A roadmap with a topic and three projects: red check, green check, and a failed requirements fetch.
const project = (id, extra) => ({ id, difficulty: "beginner", tags: [], description: `About ${id}`, ...extra });
const item = (key, good, text) => ({ key, ok: good, text });
await h.setUiLanguage({ value: "en" });
const { roadmapId } = await h.create({
	name: "Linux", language: "en", source: "roadmap.sh/linux",
	steps: [
		{ title: "Topic one", goal: "Learn it", topics: ["a", "b"] },
		{ title: "Server Stats", goal: "", topics: [], kind: "project", project: project("server-stats", { repo: "https://github.com/o/r", requirements: "do it", check: { ok: false, at: "2026-12-20T10:00:00Z", items: [item("public", true, "public"), item("readme", false, "no readme"), item("link", false, "no link")] } }) },
		{ title: "Log Archive", goal: "", topics: [], kind: "project", project: project("log-archive", { requirements: "do it", repo: "https://github.com/o/r2", check: { ok: true, at: "2026-12-20T11:00:00Z", items: [item("public", true, "public"), item("readme", true, "readme")] } }) },
		{ title: "Nginx", goal: "", topics: [], kind: "project", project: project("nginx", { error: "HTTP 503", retried: false }) },
	],
});
await h.select({ roadmapId });
listeners.forEach((fn) => fn({ topic: "changed" }));
await tick(100);

const root = new Node_();
view.mount(root, ac.signal);
await tick(100);
// Widgets mounted into the current tree (earlier renders leave dead ones in `widgets`).
const live = () => { const all = new Set(); const walk = (n) => { all.add(n); n.children.forEach(walk); }; walk(root); return widgets.filter((w) => all.has(w.host)); };
const retryButtons = () => live().filter((w) => w.kind === "mountButton" && w.props.label === "Retry loading");
const refreshView = async () => { listeners.forEach((fn) => fn({ topic: "changed" })); await tick(100); };
const text = () => root.text();
ok(text().includes("[Project · beginner]"), "project badge is mounted");
ok(live().filter((w) => w.kind === "mountBadge" && w.props.text === "Project · beginner").length === 3, "one badge per project step");
ok(text().includes("About server-stats") && !text().includes("Learn it About server-stats"), "project shows its description");
ok(text().includes("Repository: https://github.com/o/r "), "repo line is shown for the step with a repo");
ok(!/About nginx Repository/.test(text()), "no repo line without a repo");
ok(/✗ Check failed: 1 of 3 passed, 2 to fix/.test(text()), "red check shows ✗ and the failed count");
ok(/✓ Check passed: 2 of 2/.test(text()), "green check shows ✓");
ok(!/About nginx[^○]*Check/.test(text()), "no check line without a check");
ok(text().includes("roadmap.sh project requirements: 2 of 3"), "requirements progress line");
ok(retryButtons().length === 1, "retry button appears when every fetch finished and one failed");
await retryButtons()[0].props.onClick();
ok(calls.some((c) => c.op === "projectsFetch" && c.input.roadmapId === roadmapId && c.input.retry === true), "retry calls projectsFetch with retry:true");
ok(text().includes("Topic one Learn it a · b"), "topic step still renders its goal and topics");
ok(!/Topic one \[Project/.test(text()), "topic step has no project badge");

// A failed project that already used its retry: no button. A project still loading: no button, line pulses.
let st = await h.state();
let steps = st.roadmaps.find((x) => x.id === roadmapId).steps;
await h.update({ roadmapId, steps: steps.map((s) => (s.project && s.project.id === "nginx" ? { ...s, project: { ...s.project, error: "HTTP 503", retried: true } } : s)) });
await refreshView();
ok(text().includes("roadmap.sh project requirements: 2 of 3") && retryButtons().length === 0, "no retry button once the retry was used");
await h.update({ roadmapId, steps: steps.map((s) => (s.project && s.project.id === "nginx" ? { ...s, project: { ...s.project, error: "", requirements: "" } } : s)) });
await refreshView();
ok(retryButtons().length === 0 && text().includes("requirements: 2 of 3"), "no retry button while a project is still loading");

// A project without a description falls back to the goal text; a check with no items prints no line.
await h.update({ roadmapId, steps: steps.map((s) => (s.project && s.project.id === "log-archive" ? { ...s, goal: "Own goal", project: { ...s.project, description: "", check: { ok: false, at: "", items: [] } } } : s)) });
await refreshView();
ok(text().includes("Own goal") && !/Own goal[^○]*Check/.test(text()), "description falls back to goal; empty check prints nothing");

ac.abort();
done();
