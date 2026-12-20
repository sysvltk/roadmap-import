// Shared test harness: activates dist/backend.cjs with a fake ctx, stubs fetch, loads dist/main.js.
import { createRequire } from "node:module";
import os from "node:os";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
let fails = 0;

export const ok = (cond, msg) => { if (!cond) fails++; console.log(cond ? "PASS" : "FAIL", msg); };
export function done() { if (fails) console.log(`\n${fails} FAIL`); process.exit(fails ? 1 : 0); }

// routes: { [urlPrefix]: (url) => ({ status, body, headers? }) }; first matching prefix wins.
// body: string or object (objects are sent as JSON).
function stubFetch(routes) {
	globalThis.fetch = async (input) => {
		const url = typeof input === "string" ? input : input.url || String(input);
		const key = Object.keys(routes || {}).find((p) => url.startsWith(p));
		if (key === undefined) throw new Error(`unrouted ${url}`);
		const r = await routes[key](url);
		const text = typeof r.body === "string" ? r.body : JSON.stringify(r.body ?? null);
		const status = r.status ?? 200;
		return new Response(status === 204 || status === 304 ? null : text, { status, headers: r.headers || {} });
	};
}

export async function boot({ routes } = {}) {
	stubFetch(routes);
	globalThis.document = { createElement: () => ({}) };
	Object.defineProperty(globalThis, "navigator", { value: { language: "ru-RU" }, configurable: true });
	const P = await import(pathToFileURL(path.join(dist, "main.js")).href);
	const backend = createRequire(import.meta.url)(path.join(dist, "backend.cjs"));
	const h = {}; const workers = {}; const ac = new AbortController();
	const out = { h, tools: undefined, instr: "", ac, P, backend, workers, started: [], changes: 0 };
	backend.activate({
		dataDirectory: fs.mkdtempSync(path.join(os.tmpdir(), "rmi-test-")),
		signal: ac.signal,
		handle: (n, f) => { h[n] = f; },
		events: { emit: () => { out.changes++; } },
		registerInstructions: (x) => { out.instr = x.text; },
		registerTools: (x) => { out.tools = x; },
		workers: { register: (def) => { workers[def.id] = def; }, start: (id, opts) => { out.started.push({ id, ...opts }); return { id: `task-${out.started.length}` }; }, wait: () => new Promise(() => {}) },
		inference: { catalog: async () => ({ slots: { strong: { model: { provider: "test", id: "strong" } } } }) },
	});
	return out;
}
