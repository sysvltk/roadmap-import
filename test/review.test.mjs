import { boot, ok, done } from "./harness.mjs";

const { P, workers } = await boot({ routes: {} });
const { acceptReview, isProject } = P;
const review = workers["review-roadmap"];

// ---- backend: rule 11 -----------------------------------------------------------
ok(review && review.instructions.includes("11. Steps marked \"project\": true are practical projects."), "prompt carries rule 11");
ok(review.instructions.indexOf("11. ") > review.instructions.indexOf("10. notes") && review.instructions.indexOf("11. ") < review.instructions.indexOf("Finish by calling"), "rule 11 sits between rule 10 and the finish line");

const rs = (title, change, from) => ({ title, goal: "Do it.", topics: [], change, from });
const input = { count: 3, projects: [3] };
const check = (steps) => { try { review.validateResult({ steps, notes: [] }, { input }); return null; } catch (e) { return String(e.message); } };
const RULE = "Project step 3 must stay a single step with from [3] and change kept or moved (rule 11). Translating its title and goal is allowed.";

ok(check([rs("A", "kept", [1]), rs("B", "kept", [2]), rs("Proj", "kept", [3])]) === null, "project kept alone passes");
ok(check([rs("Proj", "moved", [3]), rs("A", "kept", [1]), rs("B", "kept", [2])]) === null, "project moved alone passes");
ok(check([rs("A", "kept", [1]), rs("B+Proj", "merged", [2, 3])]) === RULE, "project merged with another step throws rule 11");
ok(check([rs("A", "kept", [1]), rs("B", "kept", [2]), rs("P1", "split", [3]), rs("P2", "split", [3])]) === RULE, "project split into two steps throws rule 11");
ok(check([rs("A", "kept", [1]), rs("B", "kept", [2]), rs("Proj", "edited", [3])]) === RULE, "project edited throws rule 11");
ok(check([rs("A", "kept", [1]), rs("B", "kept", [2]), rs("Proj", "added", [3])]) === RULE, "project with change added throws rule 11");
ok(/Original steps 3/.test(check([rs("A", "kept", [1]), rs("B", "kept", [2])]) || ""), "a dropped project is still reported as missing");
const translated = [rs("Проект: статистика", "moved", [3]), rs("A", "kept", [1]), rs("B", "kept", [2])];
ok(check(translated) === null, "project with a translated title, moved, from [3] passes");
ok(review.instructions.includes("Translating a project's title and goal into the output language (rule 8) is allowed"), "rule 11 allows translating a project");
// without projects in the input nothing changes
try { review.validateResult({ steps: [rs("AB", "merged", [1, 2])], notes: [] }, { input: { count: 2 } }); ok(true, "merging topics still passes without projects"); } catch (e) { ok(false, "merging topics still passes without projects: " + e.message); }

// ---- backend: the prompt and worker input mark projects -------------------------
{
	const t = await boot({ routes: {} });
	const steps = [
		{ title: "Basics", goal: "Explain it.", topics: ["a"] },
		{ title: "Server Stats", goal: "Build it.", topics: [], kind: "project", project: { id: "server-stats", difficulty: "beginner", description: "d", tags: [] } },
	];
	await t.h.reviewStart({ name: "Linux", steps, wishes: "", minutes: 25, slot: "strong", language: "en" });
	const run = t.started.find((x) => x.id === "review-roadmap");
	ok(run && run.input.count === 2 && JSON.stringify(run.input.projects) === "[2]", "worker input carries projects: [2]");
	const json = JSON.parse(run.prompt.slice(run.prompt.indexOf("[\n")));
	ok(json[1].project === true && json[1].n === 2 && !("project" in json[0]), "prompt marks only the project step");
	await t.h.reviewStart({ name: "Linux", steps: [steps[0]], slot: "strong", language: "en" });
	const plain = t.started[1];
	ok(Array.isArray(plain.input.projects) && plain.input.projects.length === 0 && !plain.prompt.includes('"project"'), "no projects → empty list, prompt unchanged");
}

// ---- frontend: acceptReview -----------------------------------------------------
const topic = (id, title) => ({ id, title, goal: "g", topics: ["t"], status: "done", sessionIds: ["s1"], doneAt: "2026-01-01", summary: "sum", weak: ["w"], refs: [`r-${id}`] });
const project = { id: "p1", title: "Proj", goal: "build", topics: [], kind: "project", project: { id: "server-stats", difficulty: "beginner", description: "d", tags: [], repo: "o/r" }, status: "doing", sessionIds: ["s9"], doneAt: null, summary: "", weak: [], materials: [{ title: "m" }] };
const original = [topic("a", "A"), topic("b", "B"), project];
const out = acceptReview(original, [
	{ title: "Proj", goal: "build", topics: [], change: "moved", from: [3] },
	{ title: "A2", goal: "g2", topics: ["t"], change: "edited", from: [1] },
	{ title: "B", goal: "g", topics: ["t"], change: "kept", from: [2] },
	{ title: "New", goal: "n", topics: [], change: "added", from: [] },
]);
ok(out.length === 4, "acceptReview keeps the step count");
ok(isProject(out[0]) && out[0].kind === "project" && out[0].project.id === "server-stats", "project keeps kind and project.id");
ok(out[0].project.repo === "o/r", "project keeps its repo");
ok(out[0].id === "p1" && out[0].status === "doing" && out[0].sessionIds[0] === "s9", "project keeps id and progress");
ok(out[0].materials && out[0].materials.length === 1, "project keeps materials");
ok(out[1].id === "a" && out[1].status === "done" && out[1].summary === "sum" && out[1].title === "A2" && !("kind" in out[1]) && !("project" in out[1]), "edited topic keeps progress, gains no kind/project");
ok(out[1].refs.join() === "r-a", "refs copied from the original");
ok(out[3].id === undefined && out[3].refs === undefined, "added step is plain");
const tr = acceptReview(original, [{ title: "Проект: статистика", goal: "Постройте.", topics: [], change: "moved", from: [3] }]);
ok(tr[0].title === "Проект: статистика" && tr[0].kind === "project" && tr[0].project.id === "server-stats" && tr[0].id === "p1", "accepted translated project takes the new title, keeps kind/project/id");
// a merge never carries identity
const merged = acceptReview(original, [{ title: "AB", goal: "g", topics: [], change: "merged", from: [1, 2] }]);
ok(merged[0].id === undefined && merged[0].refs.join() === "r-a,r-b", "merged step: no id, refs from both");
// fresh-import steps have no id: kept and moved projects still keep kind and project
{
	const fresh = [{ title: "A", goal: "g", topics: ["t"] }, { title: "Proj", goal: "build", topics: [], kind: "project", project: { id: "server-stats", difficulty: "beginner", description: "d", tags: [] } }];
	const r = acceptReview(fresh, [
		{ title: "Proj", goal: "build", topics: [], change: "moved", from: [2] },
		{ title: "A", goal: "g", topics: ["t"], change: "kept", from: [1] },
	]);
	ok(isProject(r[0]) && r[0].project.id === "server-stats" && r[0].id === undefined, "id-less moved project keeps kind and project");
	ok(!isProject(r[1]) && !("kind" in r[1]), "id-less topic stays a plain topic");
	const r2 = acceptReview(fresh, [{ title: "Проект", goal: "g", topics: [], change: "kept", from: [2] }]);
	ok(isProject(r2[0]) && r2[0].title === "Проект", "id-less kept project keeps kind and project");
}
done();
