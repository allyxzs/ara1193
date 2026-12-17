import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1193", porta: 11930 });
});

test("GET /api/demo returns the fictional garden with the empty bed", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.peopleCount, 8);
  assert.deepEqual(d.summary.gaps, ["advice", "emergency"]);
  assert.equal(d.checkIns.length, 3);
});

test("POST /api/analyze analyzes a user network", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ people: [
      { name: "Nia", roles: ["emergency", "listen"], availability: 5, daysSinceContact: 2 },
      { name: "Omar", roles: ["emergency"], availability: 4, daysSinceContact: 50 },
    ] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  const em = d.coverage.find((c: { role: string }) => c.role === "emergency");
  assert.equal(em.count, 2);
  assert.equal(em.status, "strong");
  assert.equal(d.checkIns[0].name, "Omar");
});

test("POST /api/analyze rejects invalid JSON and invalid networks", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ people: [{ name: "Z", roles: ["listen"], availability: 9, daysSinceContact: 1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual garden page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1193"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
