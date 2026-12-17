import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, freshness, normalizarPapel, ErroRede } from "../src/rede.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo: deterministic coverage, empty emergency bed, overdue check-ins", () => {
  const a = executarDemo();
  assert.equal(a.summary.peopleCount, 8);
  assert.equal(a.summary.rolesCovered, 4);
  const byRole = Object.fromEntries(a.coverage.map((c) => [c.role, c]));
  assert.equal(byRole.listen.coverage, 84);
  assert.equal(byRole.listen.status, "strong");
  assert.equal(byRole.emergency.coverage, 0);
  assert.equal(byRole.emergency.status, "gap");
  assert.equal(byRole.emergency.count, 0);
  assert.deepEqual(a.summary.gaps, ["advice", "emergency"]);
  assert.equal(a.summary.weakestRole, "emergency");
  assert.equal(a.summary.coverageIndex, 55.93);
  // check-ins sorted most overdue first: Tom 95, Priya 65, Ana 40
  assert.deepEqual(a.checkIns.map((c) => c.name), ["Tom", "Priya", "Ana"]);
  assert.equal(a.checkIns[0].urgency, "high");
  assert.equal(a.checkIns[1].urgency, "medium");
  assert.equal(a.checkIns[2].urgency, "low");
  assert.ok(a.summary.recommendations.includes("fill_gap"));
  assert.ok(a.summary.recommendations.includes("strengthen_thin"));
  assert.ok(a.summary.recommendations.includes("check_ins_due"));
  // same input, same output, byte for byte
  assert.equal(JSON.stringify(executarDemo()), JSON.stringify(a));
});

test("one person alone caps at two thirds and flags single point of failure", () => {
  const a = analisar([{ name: "Solo", roles: ["emergency"], availability: 5, daysSinceContact: 1 }]);
  const em = a.coverage.find((c) => c.role === "emergency")!;
  assert.equal(em.coverage, 66.67);
  assert.equal(em.status, "ok");
  assert.equal(em.singlePointOfFailure, true);
  assert.ok(a.summary.recommendations.includes("add_backup"));
  assert.equal(a.summary.rolesCovered, 1);
});

test("freshness decay: stale ties count less", () => {
  assert.equal(freshness(0), 1);
  assert.equal(freshness(14), 1);
  assert.equal(freshness(30), 0.85);
  assert.equal(freshness(60), 0.65);
  assert.equal(freshness(90), 0.45);
  assert.equal(freshness(365), 0.3);
  const fresh = analisar([{ name: "A", roles: ["listen"], availability: 5, daysSinceContact: 2 }]);
  const stale = analisar([{ name: "A", roles: ["listen"], availability: 5, daysSinceContact: 200 }]);
  assert.ok(
    fresh.coverage[0].coverage > stale.coverage[0].coverage * 3,
    "a fresh tie covers much more than a stale one");
  assert.equal(stale.people[0].checkInDue, true);
  assert.equal(fresh.people[0].checkInDue, false);
});

test("thin bed lands in gaps; full garden recommends keep_tending", () => {
  const thin = analisar([
    { name: "A", roles: ["advice"], availability: 2, daysSinceContact: 100 },
  ]);
  assert.equal(thin.coverage.find((c) => c.role === "advice")!.status, "thin");
  assert.ok(thin.summary.gaps.includes("advice"));
  const full = analisar([
    { name: "A", roles: ["listen", "practical", "advice", "company", "emergency"], availability: 5, daysSinceContact: 1 },
    { name: "B", roles: ["listen", "practical", "advice", "company", "emergency"], availability: 5, daysSinceContact: 2 },
  ]);
  assert.equal(full.summary.coverageIndex, 100);
  assert.deepEqual(full.summary.gaps, []);
  assert.deepEqual(full.summary.recommendations, ["keep_tending"]);
});

test("PT/ES role aliases and wrapper keys are accepted", () => {
  assert.equal(normalizarPapel("ouvir"), "listen");
  assert.equal(normalizarPapel("prático"), "practical");
  assert.equal(normalizarPapel("compañía"), "company");
  assert.equal(normalizarPapel("emergência"), "emergency");
  const a = analisar({ pessoas: [
    { name: "Lia", papeis: ["ouvir", "conselho"], disponibilidade: 4, diasDesdeContato: 5 },
  ] });
  assert.deepEqual(a.people[0].roles, ["listen", "advice"]);
  const b = analisar({ personas: [
    { name: "Ana", roles: ["escuchar"], disponibilidad: 3, diasDesdeContacto: 9 },
  ] });
  assert.deepEqual(b.people[0].roles, ["listen"]);
});

test("validation rejects bad networks with ErroRede", () => {
  assert.throws(() => analisar([]), ErroRede);
  assert.throws(() => analisar({}), ErroRede);
  assert.throws(() => analisar([{ name: "A", roles: ["listen"], availability: 6, daysSinceContact: 1 }]), ErroRede);
  assert.throws(() => analisar([{ name: "A", roles: ["listen"], availability: 3, daysSinceContact: -1 }]), ErroRede);
  assert.throws(() => analisar([{ name: "A", roles: [], availability: 3, daysSinceContact: 1 }]), ErroRede);
  assert.throws(() => analisar([{ name: "A", roles: ["wizard"], availability: 3, daysSinceContact: 1 }]), ErroRede);
  assert.throws(() => analisar([{ roles: ["listen"], availability: 3, daysSinceContact: 1 }]), ErroRede);
  assert.throws(() => analisar([
    { name: "A", roles: ["listen"], availability: 3, daysSinceContact: 1 },
    { name: "a", roles: ["advice"], availability: 3, daysSinceContact: 1 },
  ]), ErroRede);
});

test("demo report speaks en/pt/es and carries the honest disclaimer", () => {
  const en = relatorioDemo(executarDemo(), undefined, "en");
  const pt = relatorioDemo(executarDemo(), undefined, "pt");
  const es = relatorioDemo(executarDemo(), undefined, "es");
  assert.ok(en.includes("not therapy") && en.includes("emergency services"));
  assert.ok(pt.includes("não é terapia") && pt.includes("serviços de emergência"));
  assert.ok(es.includes("no es terapia") && es.includes("servicios de emergencia"));
  assert.ok(en.includes("emergency") && pt.includes("Canteiros") && es.includes("Bancales"));
});

test("grafico is deterministic SVG with the five beds", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  for (const role of ["listen", "practical", "advice", "company", "emergency"])
    assert.ok(svg.includes(role), role);
  assert.ok(svg.includes("empty bed"));
});
