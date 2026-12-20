import { boot, ok, done } from "./harness.mjs";

const { h, P, ac } = await boot({ routes: {} });
const project = { id: "server-stats", difficulty: "beginner", tags: ["linux", "bash"], description: "d", requirements: "r", repo: "https://github.com/o/r", check: { ok: true, at: "2026-12-20T00:00:00Z", items: [] } };

const { roadmapId } = await h.create({ name: "R", steps: [{ title: "Topic A" }, { title: "Server Stats", kind: "project", project }], language: "en" });
let r = (await h.state()).roadmaps.find((x) => x.id === roadmapId);
ok(r.steps[0].kind === "topic" && !r.steps[0].project, "topic step has kind topic");
ok(r.steps[1].kind === "project" && r.steps[1].project.id === "server-stats", "project step keeps kind and project.id");
ok(r.steps[1].project.check.ok === true && r.steps[1].project.repo === "https://github.com/o/r", "project keeps check and repo");
ok(r.steps[1].project.difficulty === "beginner" && r.steps[1].project.tags.join() === "linux,bash", "difficulty and tags kept");

const bad = await h.create({ name: "B", steps: [{ title: "X", kind: "project", project: { ...project, id: "Bad Id!" } }], language: "en" });
const rb = (await h.state()).roadmaps.find((x) => x.id === bad.roadmapId);
ok(rb.steps[0].kind === "topic" && !rb.steps[0].project, "invalid project id → plain topic");

const caps = await h.create({ name: "C", steps: [{ title: "X", kind: "project", project: { ...project, tags: Array.from({ length: 12 }, (_, i) => "t" + i), requirements: "x".repeat(5000), description: "y".repeat(500), difficulty: "wizard", repo: "http://evil.example/o/r" } }], language: "en" });
const p = (await h.state()).roadmaps.find((x) => x.id === caps.roadmapId).steps[0].project;
ok(p.tags.length === 8, "12 tags → 8");
ok(p.requirements.length === 4000, "requirements 5000 → 4000");
ok(p.description.length === 300, "description 500 → 300");
ok(p.difficulty === "", "unknown difficulty → empty");
ok(!p.repo, "non-github repo dropped");

const chk = await h.create({ name: "K", steps: [{ title: "X", kind: "project", project: { ...project, check: { ok: false, at: "t", items: [{ key: "readme", ok: false, text: "z".repeat(900) }, { key: "k".repeat(200), ok: true, text: "fine" }, "junk", ...Array.from({ length: 40 }, () => ({ key: "a", ok: true, text: "b" }))] } } }], language: "en" });
const c = (await h.state()).roadmaps.find((x) => x.id === chk.roadmapId).steps[0].project.check;
ok(c.ok === false && c.items.length <= 20 && c.items[0].text.length <= 300 && c.items[1].key.length <= 40 && c.items.every((i) => typeof i.ok === "boolean"), "check.items cleaned and capped");

// JSON round trip
const back = P.parseInput(P.toJson(r));
const steps = P.flatten(back.roots);
ok(steps[1].kind === "project" && steps[1].project.id === "server-stats", "JSON round trip keeps kind and project.id");
ok(steps[1].project.check === undefined && !P.toJson(r).includes('"check"'), "JSON export drops project.check");
ok(steps[0].kind === undefined, "topic step stays plain in JSON");
ok(P.isProject(r.steps[1]) && !P.isProject(r.steps[0]) && !P.isProject(null), "isProject");
const re = await h.create({ name: "R2", steps: steps, language: "en" });
ok((await h.state()).roadmaps.find((x) => x.id === re.roadmapId).steps[1].kind === "project", "re-import of exported JSON creates a project step");

ac.abort();
done();
