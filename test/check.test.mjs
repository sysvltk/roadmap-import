// roadmap_check_repo: GitHub repository checks (public, readme, link, emails), stubbed fetch.
import { boot, ok, done } from "./harness.mjs";

const RAW = "https://raw.githubusercontent.com/o/r/HEAD/";
const world = {};
const reset = () => Object.assign(world, {
	repo: { body: { private: false } },
	contents: { body: [{ name: "README.md", type: "file", download_url: `${RAW}README.md` }, { name: "server-stats.sh", type: "file" }, { name: "src", type: "dir" }] },
	readme: { body: "# Stats\nSee https://roadmap.sh/projects/server-stats\n" },
	commits: { body: [commit("me@users.noreply.github.com", "noreply@github.com"), commit("12345+me@users.noreply.github.com", "me@users.noreply.github.com")] },
	files: { "server-stats.sh": { body: "#!/bin/sh\necho stats\n" } },
});
function commit(author, committer) { return { sha: "a".repeat(40), commit: { author: { name: "n", email: author }, committer: { name: "n", email: committer } } }; }
const hits = [];
const routes = {
	"https://api.github.com/repos/o/r/contents": (u) => { hits.push(u); return world.contents; },
	"https://api.github.com/repos/o/r/commits": (u) => { hits.push(u); return world.commits; },
	"https://api.github.com/repos/o/r": (u) => { hits.push(u); return world.repo; },
	"https://raw.githubusercontent.com/o/r/HEAD/README.md": () => world.readme,
	"https://raw.githubusercontent.com/o/r/HEAD/": (u) => world.files[decodeURIComponent(u.slice(RAW.length))] || { status: 404, body: "nope" },
};
reset();
const out = await boot({ routes });
const { h, backend } = out;

// githubRepoPath variants
const same = (a, b) => a && b && a.owner === b.owner && a.repo === b.repo;
const target = { owner: "o", repo: "r" };
for (const u of ["https://github.com/o/r", "http://www.github.com/o/r.git", "github.com/o/r/", "https://github.com/o/r/tree/main/src"]) ok(same(backend.githubRepoPath(u), target), `githubRepoPath ${u}`);
ok(backend.githubRepoPath("https://gitlab.com/o/r") === null, "githubRepoPath: gitlab → null");
ok(backend.githubRepoPath("https://evil.com/github.com/o/r") === null && backend.githubRepoPath("https://github.com.evil.com/o/r") === null, "githubRepoPath: lookalike hosts → null");
ok(backend.githubRepoPath("https://github.com/o") === null && backend.githubRepoPath("https://github.com/../r") === null && backend.githubRepoPath(42) === null, "githubRepoPath: incomplete / dot names / non-string → null");

// all green
const keys = (r) => r.items.map((i) => i.key).join(",");
let r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
ok(r.ok === true && keys(r) === "public,readme,link,emails" && r.items.every((i) => i.ok), "all green: four items ok");
ok(r.tree.join(",") === "README.md,server-stats.sh,src", "tree lists root entries");
ok(Array.isArray(r.files) && r.files.length === 0, "no files requested → empty");

// private / missing repo → only the public item
const NOT_FOUND = "Repository not found. Make sure it exists and is public.";
world.repo = { body: { private: true } };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
ok(r.ok === false && keys(r) === "public" && r.items[0].text === NOT_FOUND, "private repo: only public item with not-found text");
world.repo = { status: 404, body: { message: "Not Found" } };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
ok(r.ok === false && keys(r) === "public" && r.items[0].text === NOT_FOUND, "404 repo: same text");
reset();

// readme link forms
for (const body of ["x http://www.roadmap.sh/projects/server-stats/ y", "ROADMAP.SH/projects/server-stats"]) {
	world.readme = { body };
	r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
	ok(r.items.find((i) => i.key === "link").ok === true, `readme link form: ${body}`);
}
world.readme = { body: "no link here, roadmap.sh/projects/other" };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
const link = r.items.find((i) => i.key === "link");
ok(link.ok === false && link.text === "Add the project page URL to the readme file" && r.ok === false, "readme without the project link fails");
reset();
world.contents = { body: [{ name: "readme.MD", type: "file", download_url: `${RAW}readme.MD` }] };
world.files["readme.MD"] = { body: "roadmap.sh/projects/server-stats" };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
ok(r.items.find((i) => i.key === "readme").ok && r.items.find((i) => i.key === "link").ok, "readme name matched case-insensitively");
reset();

// empty repository
world.contents = { status: 404, body: { message: "This repository is empty." } };
world.commits = { status: 409, body: { message: "Git Repository is empty." } };
let threw = null;
try { r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal); } catch (e) { threw = e; }
ok(!threw && r.ok === false, "empty repo: no throw");
ok(r.items.find((i) => i.key === "readme").ok === false && r.items.find((i) => i.key === "readme").text === "Readme file not found", "empty repo: readme missing");
ok(r.items.find((i) => i.key === "emails").ok === false && r.items.find((i) => i.key === "emails").text === "No commits yet", "empty repo: No commits yet");
ok(r.tree.length === 0, "empty repo: empty tree");
reset();

// oversized bodies are skipped by their content-length
const BIG = { "content-length": String(3 * 1024 * 1024) };
world.readme = { body: "roadmap.sh/projects/server-stats", headers: BIG };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
const bigLink = r.items.find((i) => i.key === "link");
ok(!bigLink.ok && /2 MB/.test(bigLink.text), "readme over 2 MB is not read: link item says so");
reset();
world.files["huge.txt"] = { body: "x", headers: BIG };
r = await backend.checkRepo(target, "server-stats", ["huge.txt", "server-stats.sh"], new AbortController().signal);
ok(/2 MB/.test(r.files[0].error) && !r.files[0].text && r.files[1].text.startsWith("#!/bin/sh"), "file over 2 MB gives an error, the next file is still read");
reset();

// rate limit
world.repo = { status: 403, body: { message: "API rate limit exceeded" }, headers: { "x-ratelimit-remaining": "0" } };
threw = null;
try { await backend.checkRepo(target, "server-stats", [], new AbortController().signal); } catch (e) { threw = e; }
ok(threw && threw.message === "GitHub API rate limit reached (60 requests per hour without a token). Try again in about an hour.", "rate limit: checkRepo throws the rate-limit text");
world.repo = { status: 403, body: { message: "forbidden" } };
threw = null;
try { await backend.checkRepo(target, "server-stats", [], new AbortController().signal); } catch (e) { threw = e; }
ok(threw && !/rate limit/.test(threw.message), "plain 403 is a different error");
reset();

// ---- tool ----
const { roadmapId } = await h.create({ name: "R", language: "en", source: "roadmap.sh/linux", steps: [
	{ title: "Topic", goal: "", topics: [] },
	{ title: "Server stats", goal: "", topics: [], kind: "project", project: { id: "server-stats", difficulty: "beginner", tags: [], description: "d" } },
] });
const getSteps = async () => (await h.state()).roadmaps.find((x) => x.id === roadmapId).steps;
let steps = await getSteps();
await h.link({ roadmapId, stepId: steps[0].id, sessionId: "s-topic" });
await h.link({ roadmapId, stepId: steps[1].id, sessionId: "s-proj" });
const toolFor = (chatId) => out.tools.create({ chatId }).find((t) => t.name === "roadmap_check_repo");
const run = (chatId, input) => toolFor(chatId).execute("c1", input, new AbortController().signal);
const fail = async (chatId, input) => { try { await run(chatId, input); return null; } catch (e) { return e.message; } };

ok(out.tools.agents.includes("teacher") && !!toolFor("s-proj"), "tool is registered for the teacher");
ok((await fail("nobody", { repo_url: "https://github.com/o/r" })) === "This session is not linked to a roadmap step.", "unlinked session");
ok((await fail("s-topic", { repo_url: "https://github.com/o/r" })) === "This step is not a project.", "topic step");
ok((await fail("s-proj", {})) === "Ask the learner for the repository link.", "no link and no stored repo");
ok(/GitHub/.test((await fail("s-proj", { repo_url: "https://gitlab.com/o/r" })) || ""), "non-GitHub link is a clear error");
ok((await getSteps())[1].project.repo === undefined, "nothing stored after the errors");

// emails privacy: one commit with a public address
world.commits = { body: [commit("me@users.noreply.github.com", "noreply@github.com"), commit("me@gmail.com", "noreply@github.com"), commit("12+me@users.noreply.github.com", "Me@Users.Noreply.GitHub.com")] };
const res = await run("s-proj", { repo_url: "http://www.github.com/o/r.git" });
const text = res.content[0].text;
const emails = (await getSteps())[1].project.check.items.find((i) => i.key === "emails");
ok(emails.ok === false && emails.text.startsWith("1 commit(s)"), "emails: one offending commit counted");
ok(/✗ 1 commit\(s\)/.test(text) && /✓ The repository is public/.test(text), "output has ✓/✗ lines");
const everything = text + JSON.stringify(res.details) + JSON.stringify(await h.state()) + JSON.stringify(res);
ok(!/gmail/i.test(everything), "no 'gmail' anywhere in output, details or stored state");
steps = await getSteps();
ok(steps[1].project.repo === "https://github.com/o/r", "repo stored normalised");
ok(steps[1].project.check.ok === false && steps[1].project.check.items.length === 4 && !!steps[1].project.check.at, "check stored with ok/at/items");
ok(/^Files: README\.md, server-stats\.sh, src$/m.test(text), "output lists root tree");

// second call reuses stored repo; requested files
reset();
let before = hits.length;
const res2 = await run("s-proj", { files: ["server-stats.sh", "../x", "/etc/passwd", "missing.txt"] });
const t2 = res2.content[0].text;
ok(hits.length > before, "second call without repo_url re-checked the stored repo");
ok(t2.includes("```") && t2.includes("echo stats"), "requested file content in a fenced block");
ok(/\.\.\/x/.test(t2) && /\/etc\/passwd/.test(t2), "rejected paths are named in the output");
ok((await getSteps())[1].project.check.ok === true, "check updated to green");
r = await backend.checkRepo(target, "server-stats", ["../x", "server-stats.sh", "/abs", "a/../b", "missing.txt", "1", "2", "3"], new AbortController().signal);
ok(r.files.length === 5, "files capped at 5");
ok(r.files[0].error && r.files[1].text === "#!/bin/sh\necho stats\n" && r.files[2].error && r.files[3].error && r.files[4].error, "files: bad paths and 404 have error, good has text");
world.files["big.txt"] = { body: "x".repeat(30000) };
r = await backend.checkRepo(target, "server-stats", ["big.txt"], new AbortController().signal);
ok(r.files[0].text.length === 20000, "file text cut to 20 000 chars");
world.contents = { body: Array.from({ length: 80 }, (_, i) => ({ name: `f${i}`, type: "file" })) };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
ok(r.tree.length === 50, "tree capped at 50");
reset();

// stored check fits the caps
const stored = (await getSteps())[1].project.check;
ok(stored.items.length <= 20 && stored.items.every((i) => i.key.length <= 40 && i.text.length <= 300), "stored items fit caps");

// rate limit through the tool
world.repo = { status: 403, body: {}, headers: { "x-ratelimit-remaining": "0" } };
ok(/rate limit reached/.test((await fail("s-proj", {})) || ""), "tool rejects with rate-limit text");

reset();
// link check: the project id must end at a boundary (no prefix match on longer ids)
world.readme = { body: "see roadmap.sh/projects/server-stats-extended" };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
ok(r.items.find((i) => i.key === "link").ok === false, "link: longer project id does not pass");
world.readme = { body: "see roadmap.sh/projects/server-stats2" };
r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
ok(r.items.find((i) => i.key === "link").ok === false, "link: id followed by a digit does not pass");
for (const body of ["https://roadmap.sh/projects/server-stats", "[x](https://roadmap.sh/projects/server-stats).", "HTTP://WWW.ROADMAP.SH/PROJECTS/Server-Stats/", "roadmap.sh/projects/server-stats\nmore"]) {
	world.readme = { body };
	r = await backend.checkRepo(target, "server-stats", [], new AbortController().signal);
	ok(r.items.find((i) => i.key === "link").ok === true, `link: boundary form passes: ${JSON.stringify(body)}`);
}
reset();

// fence: a file with backticks cannot close the fence early
world.files["tick.md"] = { body: "before\n```\ninjected\n```\nafter\n" };
world.files["tick5.md"] = { body: "x ````` y\n" };
const resF = await run("s-proj", { files: ["tick.md", "tick5.md", "server-stats.sh"] });
const tf = resF.content[0].text;
ok(tf.includes("File tick.md:\n````\nbefore\n```\ninjected\n```\nafter\n\n````"), "fence: longer than the longest run in the file (4 for a 3-run)");
ok(tf.includes("File tick5.md:\n``````\nx ````` y\n\n``````"), "fence: 6 for a 5-run");
ok(tf.includes("File server-stats.sh:\n```\n#!/bin/sh"), "fence: plain file keeps 3 backticks");
reset();

// ---- completion gate ----
const gate = await h.create({ name: "G", language: "en", source: "roadmap.sh/linux", steps: [
	{ title: "Topic", goal: "", topics: [] },
	{ title: "Server stats", goal: "", topics: [], kind: "project", project: { id: "server-stats", difficulty: "beginner", tags: [], description: "d" } },
] });
const gSteps = async () => (await h.state()).roadmaps.find((x) => x.id === gate.roadmapId).steps;
let gs = await gSteps();
await h.link({ roadmapId: gate.roadmapId, stepId: gs[0].id, sessionId: "g-topic" });
await h.link({ roadmapId: gate.roadmapId, stepId: gs[1].id, sessionId: "g-proj" });
const complete = (chatId) => out.tools.create({ chatId }).find((t) => t.name === "roadmap_complete_step").execute("c2", { summary: "Built it" }, new AbortController().signal);
const failC = async (chatId) => { try { await complete(chatId); return null; } catch (e) { return e.message; } };
const GATE = "Run roadmap_check_repo first: the project's repository has not passed the check.";
const runG = (input) => out.tools.create({ chatId: "g-proj" }).find((t) => t.name === "roadmap_check_repo").execute("c3", input, new AbortController().signal);

ok((await failC("g-proj")) === GATE, "gate: complete before any check is rejected");
ok((await gSteps())[1].status !== "done", "gate: step stays open after the rejection");
world.commits = { body: [commit("me@gmail.com", "noreply@github.com")] };
await runG({ repo_url: "https://github.com/o/r" });
ok((await gSteps())[1].project.check.ok === false, "gate: red check stored");
ok((await failC("g-proj")) === GATE, "gate: complete after a red check is rejected");
ok((await gSteps())[1].status !== "done", "gate: step still open after a red check");
reset();
await runG({});
ok((await gSteps())[1].project.check.ok === true, "gate: green check stored");
const resC = await complete("g-proj");
const tc = resC.content[0].text;
ok((await gSteps())[1].status === "done", "gate: green check → step done");
ok(tc.includes("Hand it in on roadmap.sh: https://roadmap.sh/projects/server-stats (Submit Solution). Community solutions: https://roadmap.sh/projects/server-stats/solutions"), "gate: text carries both links");
const resT = await complete("g-topic");
ok((await gSteps())[0].status === "done" && !/roadmap\.sh\/projects/.test(resT.content[0].text), "gate: topic step completes without links or check");
done();
