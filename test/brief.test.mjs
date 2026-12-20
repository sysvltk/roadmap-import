// Brief for project steps, label coverage and teacher instructions.
import { boot, ok, done } from "./harness.mjs";

const out = await boot({ routes: {} });
const { h, backend, instr } = out;
const project = (requirements) => ({ id: "server-stats", difficulty: "beginner", tags: ["bash", "linux"], description: "Write a script that shows server stats.", requirements });
const make = (language, requirements) => h.create({ name: "Linux", language, source: "roadmap.sh/linux", steps: [
	{ title: "Topic A", goal: "Learn the shell", topics: ["shell"] },
	{ title: "Server Stats", goal: "Write a script that shows server stats.", topics: ["bash", "linux"], kind: "project", project: project(requirements) },
] });
const briefOf = async (language, requirements) => {
	const { roadmapId } = await make(language, requirements);
	const r = (await h.state()).roadmaps.find((x) => x.id === roadmapId);
	return (await h.brief({ roadmapId, stepId: r.steps[1].id })).text;
};

const ru = await briefOf("ru", "Show CPU usage\nShow memory usage");
const lines = ru.split("\n");
ok(lines[0] === "02 · Server Stats" && /^─{60}$/.test(lines[1]) && lines[2] === "[Roadmap step 2/2 · Linux]", "lines 1-3 unchanged for a project step");
ok(ru.includes("Практический проект: beginner · bash, linux"), "project type line with difficulty and tags");
ok(ru.includes("Write a script that shows server stats."), "description present");
ok(ru.includes("Show CPU usage") && ru.includes("Show memory usage"), "requirements present");
ok(ru.includes("https://roadmap.sh/projects/server-stats"), "project page link present");
ok(ru.includes("users.noreply.github.com"), "privacy line present");
ok(/\n1\. .*\n2\. .*\n3\. .*\n4\. /.test(ru), "four numbered submit lines");
ok(!ru.includes(backend.LABELS ? backend.LABELS.ru.teach : "Проведи урок по этому шагу"), "no topic teach line");
ok(!/Цель:|Темы:|Материалы/.test(ru), "no goal/covers/materials lines");
ok(/Язык урока: /.test(ru) && /Уже пройдено: /.test(ru), "language and done lines kept");

const empty = await briefOf("en", "");
ok(empty.includes("Requirements not loaded yet — open https://roadmap.sh/projects/server-stats"), "empty requirements → noRequirements label with link");
ok(!empty.includes("Requirements (roadmap.sh, original):"), "no requirements header when empty");

const topic = await (async () => {
	const { roadmapId } = await make("en", "x");
	const r = (await h.state()).roadmaps.find((x) => x.id === roadmapId);
	return (await h.brief({ roadmapId, stepId: r.steps[0].id })).text;
})();
ok(topic.includes("Goal: Learn the shell") && topic.includes("Teach this step:"), "topic step brief unchanged");

// every key of LABELS.en exists in all six languages
const L = backend.LABELS;
ok(L && Object.keys(L).length === 6, "LABELS exported with six languages");
if (L) for (const lang of Object.keys(L)) {
	const missing = Object.keys(L.en).filter((k) => typeof L[lang][k] !== "string" || !L[lang][k]);
	ok(!missing.length, `${lang} has every label${missing.length ? " (missing " + missing.join(", ") + ")" : ""}`);
}
for (const lang of ["pt", "es", "de", "fr"]) {
	const b = await briefOf(lang, "Req");
	ok(b.includes("(Lesson language)"), `${lang} keeps the (Lesson language) marker`);
	ok(b.includes("https://roadmap.sh/projects/server-stats") && b.includes("users.noreply.github.com"), `${lang} project brief has link and privacy`);
}

ok(instr.includes("roadmap_check_repo") && instr.includes("practical project"), "teacher instructions mention roadmap_check_repo");
ok(instr.indexOf("roadmap_check_repo") < instr.indexOf("Never mention this plugin"), "project paragraph is before the final line");
done();
