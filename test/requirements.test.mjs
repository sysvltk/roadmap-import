// Background fetch of project requirements (projectsFetch) and entity-decode guard.
import fs from "node:fs";
import { boot, ok, done } from "./harness.mjs";

const page = fs.readFileSync(new URL("./fixtures/project-page.html", import.meta.url), "utf8");
let bState = { status: 500, body: "boom" };
const hits = [];
const routes = {
	"https://roadmap.sh/projects/proj-a": (u) => { hits.push(u); return { body: page }; },
	"https://roadmap.sh/projects/proj-b": (u) => { hits.push(u); return bState; },
	"https://roadmap.sh/projects/xl-page": (u) => { hits.push(u); return { body: page, headers: { "content-length": String(3 * 1024 * 1024) } }; },
	"https://roadmap.sh/projects/proj-c": (u) => { hits.push(u); return { status: 503, body: "no" }; },
};
const out = await boot({ routes });
const { h, backend } = out;
const project = (id) => ({ id, difficulty: "beginner", tags: [], description: "d" });
const step = (title, kind, p) => ({ title, goal: "", topics: [], ...(kind ? { kind, project: p } : {}) });

const { roadmapId } = await h.create({ name: "R", language: "en", source: "roadmap.sh/linux", steps: [step("Topic"), step("A", "project", project("proj-a")), step("B", "project", project("proj-b"))] });
const get = async () => (await h.state()).roadmaps.find((r) => r.id === roadmapId).steps;
const waitFor = async (cond) => { for (let i = 0; i < 100; i++) { if (cond(await get())) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };

const before = out.changes;
await h.projectsFetch({ roadmapId });
ok(await waitFor((s) => s[1].project.requirements && s[2].project.error), "fetch settles: A has requirements, B has error");
let steps = await get();
ok(/Top 5 processes/.test(steps[1].project.requirements) && steps[1].project.fetchedAt && !steps[1].project.error, "A: requirements stored with fetchedAt");
ok(/500/.test(steps[2].project.error) && !steps[2].project.requirements && !steps[2].project.retried, "B: error mentions 500, not retried");
ok(out.changes >= before + 2, "a change is emitted per step");
ok(steps[0].kind === "topic" && !steps[0].project, "topic step untouched");

// no retry flag → errored step is left alone; A is not fetched again
const n = hits.length;
await h.projectsFetch({ roadmapId });
await new Promise((r) => setTimeout(r, 400));
ok(hits.length === n, "without retry nothing is requested again");

// retry with the route now healthy
bState = { body: page };
await h.projectsFetch({ roadmapId, retry: true });
ok(await waitFor((s) => s[2].project.requirements), "retry: B gets requirements");
steps = await get();
ok(!steps[2].project.error, "retry success clears the error");

// retry that fails again is marked retried and not attempted a third time
bState = { status: 503, body: "no" };
await new Promise((r) => setTimeout(r, 500)); // the previous run's loop has ended
await h.update({ roadmapId, steps: steps.map((s, i) => (i === 2 ? { ...s, project: { ...s.project, requirements: "", error: "", fetchedAt: "" } } : s)) });
await h.projectsFetch({ roadmapId });
ok(await waitFor((s) => s[2].project.error), "B errors again");
await new Promise((r) => setTimeout(r, 500));
await h.projectsFetch({ roadmapId, retry: true });
ok(await waitFor((s) => s[2].project.retried), "failed retry is marked retried");
await new Promise((r) => setTimeout(r, 500));
const m = hits.length;
await h.projectsFetch({ roadmapId, retry: true });
await new Promise((r) => setTimeout(r, 400));
ok(hits.length === m, "retried error is not requested again");

// a step that was fresh when the retry run started keeps its own retry
{
	const made = await h.create({ name: "R2", language: "en", source: "roadmap.sh/linux", steps: [step("B", "project", project("proj-b")), step("C", "project", project("proj-c"))] });
	const list = async () => (await h.state()).roadmaps.find((r) => r.id === made.roadmapId).steps;
	const settle = async (cond) => { for (let i = 0; i < 100; i++) { if (cond(await list())) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };
	await h.projectsFetch({ roadmapId: made.roadmapId });
	ok(await settle((x) => x[0].project.error && x[1].project.error), "both steps fail the first fetch");
	await new Promise((r) => setTimeout(r, 500)); // let the first run's loop end
	const cur = await list();
	await h.update({ roadmapId: made.roadmapId, steps: cur.map((x, i) => (i === 1 ? { ...x, project: { ...x.project, error: "", fetchedAt: "" } } : x)) });
	await h.projectsFetch({ roadmapId: made.roadmapId, retry: true });
	ok(await settle((x) => x[0].project.retried && x[1].project.error), "retry run: B and fresh C both fail again");
	const after = await list();
	ok(after[0].project.retried === true, "B had an error before the retry: marked retried");
	ok(!after[1].project.retried, "C was fresh during the retry run: keeps its one retry");
	await new Promise((r) => setTimeout(r, 500));
	const c = hits.filter((u) => u.endsWith("proj-c")).length;
	await h.projectsFetch({ roadmapId: made.roadmapId, retry: true });
	await new Promise((r) => setTimeout(r, 500));
	ok(hits.filter((u) => u.endsWith("proj-c")).length === c + 1, "C is retried once more by the next retry run");
}

// a project page over 2 MB (by content-length) is an error, not read
{
	const made = await h.create({ name: "R3", language: "en", source: "roadmap.sh/linux", steps: [step("Big", "project", project("xl-page"))] });
	await h.projectsFetch({ roadmapId: made.roadmapId });
	let got = null;
	for (let i = 0; i < 100 && !got; i++) { await new Promise((r) => setTimeout(r, 50)); got = (await h.state()).roadmaps.find((r) => r.id === made.roadmapId).steps[0].project; if (!got.error) got = null; }
	ok(got && /2 MB/.test(got.error) && !got.requirements, "oversized project page is marked as an error");
	await new Promise((r) => setTimeout(r, 300));
}

// aborted plugin: handler is harmless
out.ac.abort();
ok((await h.projectsFetch({ roadmapId })) === null, "returns null after abort");

// hostile numeric entity must not throw
const parsed = backend.parseProjectPage("<h1>T</h1><p>a &#99999999; b &#x110000; c &#65; d</p>");
ok(parsed.requirements.includes("&#99999999;") && parsed.requirements.includes("&#x110000;") && parsed.requirements.includes("A"), "entity above U+10FFFF is left as-is, others decode");

done();
