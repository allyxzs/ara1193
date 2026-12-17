// demo.ts — deterministic offline demo: 8 fictional people, fixed date.
// The demo garden has an empty emergency bed on purpose, so the gap
// detection and the check-in list have something honest to show.
import { analisar } from "./rede.ts";
import type { Analise, PessoaEntrada } from "./rede.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const PESSOAS_DEMO: PessoaEntrada[] = [
  { name: "Maya", roles: ["listen", "company"], availability: 5, daysSinceContact: 3 },
  { name: "Leo", roles: ["practical"], availability: 4, daysSinceContact: 10 },
  { name: "Ana", roles: ["advice", "listen"], availability: 4, daysSinceContact: 40 },
  { name: "Sam", roles: ["company"], availability: 3, daysSinceContact: 6 },
  { name: "Priya", roles: ["practical"], availability: 5, daysSinceContact: 65 },
  { name: "Tom", roles: ["advice"], availability: 2, daysSinceContact: 95 },
  { name: "June", roles: ["listen"], availability: 3, daysSinceContact: 18 },
  { name: "Ravi", roles: ["company", "practical"], availability: 3, daysSinceContact: 28 },
];

export function executarDemo(): Analise {
  return analisar(PESSOAS_DEMO, DATA_REFERENCIA);
}

export type Idioma = "en" | "pt" | "es";

const TEXTOS: Record<Idioma, Record<string, string>> = {
  en: {
    title: "Healthy Relationships Support", demo: "demo (fictional people)",
    people: "People", rolesCovered: "roles covered", index: "Coverage index",
    beds: "Garden beds (coverage per role):", coverage: "coverage",
    gaps: "Gaps to tend", none: "none", checkIns: "Check-ins due",
    days: "days since contact", strongest: "Strongest bed", weakest: "Weakest bed",
    next: "Next steps",
    rec_fill_gap: "an empty bed: think of who could fill that role",
    rec_strengthen_thin: "a thin bed could use one more person",
    rec_add_backup: "a role rests on a single person: add a backup",
    rec_check_ins_due: "some ties are overdue for a check-in",
    rec_keep_tending: "every bed is covered: keep tending the ties",
    note: [
      "Note: a support-network organizer, not therapy. It does not",
      "replace a qualified professional or emergency services. In",
      "violence, abuse or risk, seek professional help and local services.",
    ].join("\n"),
  },
  pt: {
    title: "Apoio de Relações Saudáveis", demo: "demo (pessoas fictícias)",
    people: "Pessoas", rolesCovered: "papéis cobertos", index: "Índice de cobertura",
    beds: "Canteiros (cobertura por papel):", coverage: "cobertura",
    gaps: "Lacunas para cuidar", none: "nenhuma", checkIns: "Check-ins vencidos",
    days: "dias desde o contato", strongest: "Canteiro mais forte", weakest: "Canteiro mais fraco",
    next: "Próximos passos",
    rec_fill_gap: "um canteiro vazio: pense em quem poderia ocupar esse papel",
    rec_strengthen_thin: "um canteiro ralo poderia ganhar mais uma pessoa",
    rec_add_backup: "um papel depende de uma só pessoa: adicione uma reserva",
    rec_check_ins_due: "alguns laços estão vencidos para um check-in",
    rec_keep_tending: "todos os canteiros cobertos: siga cuidando dos laços",
    note: [
      "Nota: um organizador de rede de apoio, não é terapia. Não substitui",
      "profissional qualificado nem serviços de emergência. Em violência,",
      "abuso ou risco, procure ajuda profissional e serviços locais.",
    ].join("\n"),
  },
  es: {
    title: "Apoyo de Relaciones Saludables", demo: "demo (personas ficticias)",
    people: "Personas", rolesCovered: "roles cubiertos", index: "Índice de cobertura",
    beds: "Bancales (cobertura por rol):", coverage: "cobertura",
    gaps: "Huecos por cuidar", none: "ninguno", checkIns: "Contactos vencidos",
    days: "días desde el contacto", strongest: "Bancal más fuerte", weakest: "Bancal más débil",
    next: "Próximos pasos",
    rec_fill_gap: "un bancal vacío: piensa quién podría ocupar ese rol",
    rec_strengthen_thin: "un bancal ralo podría ganar una persona más",
    rec_add_backup: "un rol depende de una sola persona: añade un respaldo",
    rec_check_ins_due: "algunos lazos están vencidos para retomar contacto",
    rec_keep_tending: "todos los bancales cubiertos: sigue cuidando los lazos",
    note: [
      "Nota: un organizador de red de apoyo, no es terapia. No sustituye",
      "a un profesional cualificado ni a los servicios de emergencia. En",
      "violencia, abuso o riesgo, busca ayuda profesional y servicios locales.",
    ].join("\n"),
  },
};

export function relatorioDemo(
  a: Analise = executarDemo(), titulo?: string, lang: Idioma = "en",
): string {
  const t = TEXTOS[lang];
  const s = a.summary;
  const lines = [
    `ARA 1193 ${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.people}: ${s.peopleCount} · ${t.rolesCovered}: ${s.rolesCovered}/5 · ${t.index}: ${s.coverageIndex}/100`,
    "",
    t.beds,
    ...a.coverage.map((c) =>
      `  ${c.role.padEnd(10)} ${t.coverage} ${String(c.coverage).padStart(6)}  ${c.status.padEnd(7)} ${c.people.join(", ") || "—"}`),
    "",
    `${t.gaps}: ${s.gaps.join(", ") || t.none}`,
    `${t.checkIns}: ${s.checkInsDue}`,
    ...a.checkIns.map((c) => `  [${c.urgency}] ${c.name} — ${c.daysSinceContact} ${t.days} (${c.roles.join(", ")})`),
    "",
    `${t.strongest}: ${s.strongestRole} · ${t.weakest}: ${s.weakestRole}`,
    `${t.next}: ${s.recommendations.map((r) => t[`rec_${r}`] ?? r).join("; ")}`,
    t.note,
  ];
  return lines.join("\n") + "\n";
}
