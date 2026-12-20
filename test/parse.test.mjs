import fs from "node:fs";
import { boot, ok, done } from "./harness.mjs";

const fx = (n) => fs.readFileSync(new URL(`./fixtures/${n}`, import.meta.url), "utf8");
const list = fx("projects-list.html"), page = fx("project-page.html"), road = fx("roadmap.json");

const { backend } = await boot({ routes: {} });
const cards = backend.parseProjectList(list);
ok(cards.length === 3, "parseProjectList: 3 unique cards");
ok(JSON.stringify(cards[0]) === JSON.stringify({ id: "server-stats", title: "Server Performance Stats", description: "A shell script that reports how a Linux machine is doing.", difficulty: "beginner", tags: ["cli"] }), "first card parsed");
ok(cards[1].description.includes("logs & frees"), "entity decoded in description");
ok(cards[2].difficulty === "advanced" && cards[2].tags.join() === "devops" && cards[2].title === "Blue/Green Deployment", "advanced card, tags lower-cased");
ok(backend.parseProjectList("<html>nothing</html>").length === 0, "no cards → []");

const pg = backend.parseProjectPage(page);
ok(pg.title === "Server Performance Stats", "page title");
ok(JSON.stringify(pg.tags) === JSON.stringify(["linux", "bash", "shell scripting"]), "page tags without difficulty");
ok(!pg.requirements.includes("A shell script that reports"), "requirements do not start at the header description");
ok(pg.requirements.includes("The goal of this project"), "requirements start with the goal paragraph");
ok(pg.requirements.includes("Top 5 processes by memory usage") && pg.requirements.includes("Stretch goal") && pg.requirements.includes("Once you have completed"), "requirements keep items, stretch goal, closing paragraph");
ok(!pg.requirements.includes("Join the Community") && !pg.requirements.includes("Footer text") && !pg.requirements.includes("Start Working") && !pg.requirements.includes("Roadmaps"), "requirements exclude nav, stepper, community, footer");
ok(pg.requirements.includes("server's performance 'live'") && !/&#/.test(pg.requirements), "numeric entities decoded in requirements");
const bare = backend.parseProjectPage(page.replace(/<h2>Requirements<\/h2>/, ""));
ok(bare.tags.join() === "linux,bash,shell scripting" && bare.requirements.startsWith("The goal of this project") && !/Project Detail|Community Solutions|Start Working|Submit Solution/.test(bare.requirements), "no Requirements heading: tags kept, tabs/stepper not in requirements");
ok(backend.parseProjectPage("<h1>T</h1>" + "<p>xxxxxxxxxx</p>".repeat(2000)).requirements.length === 4000, "requirements capped at 4000");

const rm = (projects) => ({ "https://roadmap.sh/linux.json": () => ({ body: road }), "https://roadmap.sh/linux/projects": projects });
const run = async (routes, slug = "linux") => { const b = await boot({ routes }); return b.h.fetchUrl({ url: `https://roadmap.sh/${slug}` }); };

let r = await run(rm(() => ({ body: list })));
ok(r.kind === "tree" && r.roots.length === 2 && r.projects.length === 3 && r.projectsError === "", "fetchUrl returns roots + 3 projects");

const xr = (projects) => ({ "https://roadmap.sh/x.json": () => ({ body: road }), "https://roadmap.sh/x/projects": projects });
r = await run(xr(() => ({ status: 404, body: "nope" })), "x");
ok(r.roots.length === 2 && r.projects.length === 0 && r.projectsError === "", "no projects → empty list, no error (404)");
r = await run(xr(() => ({ body: "<html><body>no cards</body></html>" })), "x");
ok(r.projects.length === 0 && r.projectsError === "", "no projects → empty list, no error (no cards)");
r = await run(xr(() => ({ status: 500, body: "boom" })), "x");
ok(r.roots.length === 2 && r.projects.length === 0 && /500/.test(r.projectsError) && r.projectsError.length <= 200, "500 → roots kept, projectsError mentions 500");
r = await run(xr(() => { throw new Error("socket hang up " + "z".repeat(400)); }), "x");
ok(r.roots.length === 2 && r.projects.length === 0 && /socket hang up/.test(r.projectsError) && r.projectsError.length <= 200, "network exception → projectsError ≤ 200, roots kept");

{
	const b = await boot({ routes: { "https://roadmap.sh/x.json": () => ({ body: road }), "https://roadmap.sh/x/projects": () => { b.ac.abort(); throw new Error("aborted by user"); } } });
	let err = "";
	try { await b.h.fetchUrl({ url: "https://roadmap.sh/x" }); } catch (e) { err = String(e.message); }
	ok(/aborted/.test(err), "abort during projects request is rethrown, not projectsError");
}

done();
