import { boot, ok, done } from "./harness.mjs";

const { P } = await boot({ routes: {} });
const { projectStep, placeProjects, placeForUpdate, mergeSteps, isProject } = P;

const topic = (title, topics = [], id) => ({ title, goal: "", topics, ...(id ? { id, status: "todo", sessionIds: [] } : {}) });
const steps = () => [
	topic("Navigation Basics", ["ls", "cd"]),
	topic("Process Management", ["ps", "top", "kill", "processes"]),
	topic("Shell Scripting", ["bash", "scripts"]),
	topic("Networking"),
];
const proj = (id, title, description, tags = [], difficulty = "beginner") => ({ id, title, description, tags, difficulty });
const titles = (a) => a.map((s) => s.title);

// projectStep shape
const stats = proj("server-stats", "Server Performance Stats", "Write a script to analyse basic server performance stats.", ["linux", "bash", "shell scripting"]);
const ps = projectStep(stats);
ok(ps.kind === "project" && ps.title === stats.title && ps.goal === stats.description && ps.topics.join() === stats.tags.join(), "projectStep maps title/description/tags");
ok(ps.project.id === "server-stats" && ps.project.difficulty === "beginner" && ps.project.description === stats.description && ps.project.tags.length === 3, "projectStep project part");
ok(isProject(ps), "projectStep is a project step");

// placement after the best topic
let out = placeProjects(steps(), [ps]);
ok(out.length === 5 && out[3].title === "Server Performance Stats", "server-stats lands right after Shell Scripting (index 3)");
ok(titles(out).join("|") === "Navigation Basics|Process Management|Shell Scripting|Server Performance Stats|Networking", "other steps keep their order");

// zero score → tail; difficulty order
const z1 = projectStep(proj("zz-adv", "Zzyzx Quux", "Frobnicate wibbles.", [], "advanced"));
const z2 = projectStep(proj("zz-beg", "Qwerty Plugh", "Xyzzy thing.", [], "beginner"));
out = placeProjects(steps(), [z1, z2]);
ok(titles(out).slice(4).join("|") === "Qwerty Plugh|Zzyzx Quux", "zero-score: tail ordered beginner before advanced");
ok(out.length === 6 && out[3].title === "Networking", "zero-score projects append after all topics");

// unknown difficulty goes last, then original order
const z3 = projectStep(proj("zz-none", "Aaaaa Bbbbb", "Ccccc.", [], ""));
out = placeProjects(steps(), [z3, z1, z2]);
ok(titles(out).slice(4).join("|") === "Qwerty Plugh|Zzyzx Quux|Aaaaa Bbbbb", "empty difficulty sorts after advanced");
const z4 = projectStep(proj("zz-adv2", "Eeeee Fffff", "Ggggg.", [], "advanced"));
out = placeProjects(steps(), [z4, z1]);
ok(titles(out).slice(4).join("|") === "Eeeee Fffff|Zzyzx Quux", "same difficulty keeps list order");

// several projects under one topic: ordered by difficulty
const b1 = projectStep(proj("a", "Bash Helper", "bash scripts", ["bash"], "advanced"));
const b2 = projectStep(proj("b", "Bash Toolkit", "bash scripts", ["bash"], "beginner"));
out = placeProjects(steps(), [b1, b2]);
ok(titles(out).slice(3, 5).join("|") === "Bash Toolkit|Bash Helper", "same anchor: beginner first");

// tie → later step
const tie = [topic("Alpha Widgets", ["gadget"]), topic("Middle", ["other"]), topic("Beta Widgets", ["gadget"])];
out = placeProjects(tie, [projectStep(proj("t", "Widget Gadget", "", [], "beginner"))]);
ok(out[3] && out[3].title === "Widget Gadget" && out[2].title === "Beta Widgets", "tie → after the later step");

// project steps already in the list are not anchors, input untouched
const withProj = [topic("Alpha Widgets", ["gadget"]), projectStep(proj("old", "Widget Gadget Old", "widget gadget", ["gadget"])), topic("Omega")];
const before = JSON.stringify(withProj);
out = placeProjects(withProj, [projectStep(proj("n", "Widget Gadget New", "widget gadget", ["gadget"]))]);
ok(JSON.stringify(withProj) === before, "placeProjects does not mutate its input");
ok(titles(out).join("|") === "Alpha Widgets|Widget Gadget Old|Widget Gadget New|Omega", "existing project is not an anchor; new goes after Alpha and its projects");
ok(placeProjects(steps(), []).length === 4, "no projects → steps unchanged");

// update twice → no duplicates; id match keeps progress, repo, check
const oldProject = { id: "server-stats", difficulty: "beginner", tags: ["linux"], description: "old", requirements: "reqs", repo: "https://github.com/o/r", check: { ok: true, items: [] }, fetchedAt: "2026-12-20T00:00:00Z", error: "", retried: true };
const old = [
	{ id: "s1", title: "Shell Scripting", goal: "", topics: [], status: "todo", sessionIds: [] },
	{ id: "s2", title: "Old Project Title", goal: "old", topics: ["linux"], kind: "project", project: oldProject, status: "done", sessionIds: ["x"], doneAt: "2026-12-19", summary: "sum", weak: ["w"] },
];
const fresh = [topic("Shell Scripting", ["bash"]), projectStep({ ...stats, title: "Renamed Stats" })];
const merged = mergeSteps(old, fresh);
const found = merged.steps.filter((s) => s.kind === "project" && s.project.id === "server-stats");
ok(found.length === 1 && merged.steps.length === 2, "id match: exactly one server-stats step");
const m = found[0];
ok(m.id === "s2" && m.status === "done" && m.sessionIds.join() === "x" && m.doneAt === "2026-12-19" && m.summary === "sum" && m.weak.join() === "w", "progress kept");
ok(m.project.repo === "https://github.com/o/r" && m.project.check && m.project.check.ok === true && m.project.requirements === "reqs" && m.project.fetchedAt && m.project.retried === true, "repo, check, requirements kept");
ok(m.title === "Renamed Stats" && m.project.description === stats.description && m.project.tags.length === 3 && m.project.difficulty === "beginner", "title, description, tags, difficulty taken from the new step");
ok(m._match === "kept-progress", "project match marked kept-progress");
const again = mergeSteps(merged.steps, [topic("Shell Scripting", ["bash"]), projectStep(stats)]);
ok(again.steps.filter((s) => s.kind === "project").length === 1 && again.dropped.length === 0, "second update still one project");
// a topic never title-matches an old project step
const noDice = mergeSteps([{ id: "p", title: "Server Performance Stats", goal: "", topics: [], kind: "project", project: { id: "server-stats", difficulty: "", tags: [], description: "" }, status: "todo", sessionIds: [] }], [topic("Server Performance Stats")]);
ok(noDice.steps.length === 1 && noDice.steps[0]._match === "new" && noDice.dropped.length === 1, "topic does not dice-match an old project");

const T0 = (id, title) => ({ id, title, goal: "", topics: [], status: "todo", sessionIds: [] });
// a todo project with a repo or a check is not dropped when the new list lacks it
const lone = (extra) => ({ id: "lp", title: "Lone Project", goal: "", topics: [], kind: "project", project: { id: "lone", difficulty: "", tags: [], description: "", ...extra }, status: "todo", sessionIds: [] });
for (const [what, extra] of [["repo", { repo: "https://github.com/o/r" }], ["check", { check: { ok: false, items: [] } }]]) {
	const r = mergeSteps([T0("a", "Alpha"), lone(extra)], [topic("Alpha")]);
	ok(r.dropped.length === 0 && r.preserved.length === 1 && r.steps.some((s) => s.id === "lp" && s._match === "preserved"), `todo project with ${what}, absent from new list → preserved`);
}
const bare = mergeSteps([T0("a", "Alpha"), lone({})], [topic("Alpha")]);
ok(bare.dropped.length === 1 && bare.preserved.length === 0, "bare todo project, absent → still dropped");

// existing projects stay put on update
const T = (id, title, extra = {}) => ({ id, title, goal: "", topics: [], status: "todo", sessionIds: [], ...extra });
const target = [T("a", "Alpha"), T("p1", "Proj One", { kind: "project", project: { id: "p-one", difficulty: "beginner", tags: [], description: "" } }), T("b", "Beta")];
const p1 = projectStep(proj("p-one", "Proj One", "", []));
const p2 = projectStep(proj("p-two", "Proj Two", "container orchestration cluster", ["cluster"]));
const upd = placeForUpdate(target, [topic("Alpha"), topic("Beta"), topic("Container Orchestration", ["cluster"])], [p1, p2]);
ok(titles(upd).join("|") === "Alpha|Proj One|Beta|Container Orchestration|Proj Two", "placeForUpdate keeps P1 after Alpha, puts P2 after its topic");
// preceding topic is gone → old index
const upd2 = placeForUpdate(target, [topic("Gamma"), topic("Beta")], [p1]);
ok(titles(upd2).join("|") === "Gamma|Proj One|Beta", "preceding topic gone → old index");
const upd3 = placeForUpdate([target[1], target[2]], [topic("Beta")], [p1]);
ok(titles(upd3).join("|") === "Proj One|Beta", "project that led the target stays first");
// end-to-end through mergeSteps keeps ids
const e2e = mergeSteps(target, upd);
ok(e2e.steps.map((s) => s.id || "new").join() === "a,p1,b,new,new" && e2e.steps[1]._match === "kept", "placeForUpdate + mergeSteps keeps ids");

// export strips local check state, keeps the project description
const exp = JSON.parse(P.toJson({ name: "R", language: "en", steps: [{ ...old[1], topics: [] }] })).steps[0];
ok(exp.kind === "project" && exp.project.repo && exp.project.requirements && !("check" in exp.project) && !("error" in exp.project) && !("retried" in exp.project) && !("fetchedAt" in exp.project), "toJson drops check/error/retried/fetchedAt, keeps repo/requirements");

// projects page failed on an update: the target's projects are unknown, not removed
{
	const withWork = [T("a", "Alpha"), T("p1", "Proj One", { kind: "project", project: { id: "p-one", difficulty: "beginner", tags: [], description: "" } }), T("b", "Beta")];
	const gone = P.mergeUpdate(withWork, [topic("Alpha"), topic("Beta")], [], true);
	ok(gone.steps.map((s) => s.id).join() === "a,p1,b" && gone.dropped.length === 0, "failed projects page keeps the existing project step");
	const off = P.mergeUpdate(withWork, [topic("Alpha"), topic("Beta")], [], false);
	ok(off.steps.map((s) => s.id).join() === "a,b" && off.dropped.length === 1, "learner switched projects off: untouched project is dropped as before");
}

done();
