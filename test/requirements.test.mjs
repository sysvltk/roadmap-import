// Background fetch of project requirements (projectsFetch) and entity-decode guard.
import fs from "node:fs";
import { boot, ok, done } from "./harness.mjs";

const page = fs.readFileSync(new URL("./fixtures/project-page.html", import.meta.url), "utf8");
let bState = { status: 500, body: "boom" };
const hits = [];
const routes = {
	"https://roadmap.sh/projects/proj-a": (u) => { hits.push(u); return { body: page }; },
	"https://roadmap.sh/projects/proj-b": (u) => { hits.push(u); return bState; },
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
await h.update({ roadmapId, steps: steps.map((s, i) => (i === 2 ? { ...s, project: { ...s.project, requirements: "", error: "", fetchedAt: "" } } : s)) });
await h.projectsFetch({ roadmapId });
ok(await waitFor((s) => s[2].project.error), "B errors again");
await h.projectsFetch({ roadmapId, retry: true });
ok(await waitFor((s) => s[2].project.retried), "failed retry is marked retried");
const m = hits.length;
await h.projectsFetch({ roadmapId, retry: true });
await new Promise((r) => setTimeout(r, 400));
ok(hits.length === m, "retried error is not requested again");

// aborted plugin: handler is harmless
out.ac.abort();
ok((await h.projectsFetch({ roadmapId })) === null, "returns null after abort");

// hostile numeric entity must not throw
const parsed = backend.parseProjectPage("<h1>T</h1><p>a &#99999999; b &#x110000; c &#65; d</p>");
ok(parsed.requirements.includes("&#99999999;") && parsed.requirements.includes("&#x110000;") && parsed.requirements.includes("A"), "entity above U+10FFFF is left as-is, others decode");

done();
