// rede.ts — core of ARA 1193 Healthy Relationships Support.
// Pure, deterministic, offline. Turns a support network you describe
// (people, the roles they can play, how available they feel 0–5, and
// how many days since you last talked) into coverage per role, gaps,
// overdue check-ins and a coverage index.
//
// Honest scope: this is a support-network organizer. It does not
// assess relationship quality, diagnose anything, or replace therapy,
// a qualified professional, or emergency services. In situations of
// violence, abuse or risk, seek professional help and local services.

export type Papel = "listen" | "practical" | "advice" | "company" | "emergency";
export type EstadoCobertura = "strong" | "ok" | "thin" | "gap";
export type Urgencia = "high" | "medium" | "low";

export const PAPEIS: Papel[] = ["listen", "practical", "advice", "company", "emergency"];

// Role aliases accepted in EN/PT/ES input (accent-insensitive).
const ALIASES: Record<string, Papel> = {
  listen: "listen", ouvir: "listen", escuta: "listen", escuchar: "listen",
  practical: "practical", pratico: "practical", pratica: "practical", practico: "practical",
  advice: "advice", conselho: "advice", consejo: "advice",
  company: "company", companhia: "company", compania: "company",
  emergency: "emergency", emergencia: "emergency",
};

export interface PessoaEntrada {
  name: string;
  roles: Papel[];
  availability: number; // 0..5, how available this person feels
  daysSinceContact: number; // >= 0
}

export interface PessoaAnalisada extends PessoaEntrada {
  freshness: number; // 0..1 decay from days since contact
  effectiveAvailability: number; // availability * freshness, 0..5
  checkInDue: boolean;
}

export interface CoberturaPapel {
  role: Papel;
  people: string[]; // names, best effective availability first
  count: number;
  bestAvailability: number; // raw 0..5, 0 when nobody
  coverage: number; // 0..100
  status: EstadoCobertura;
  singlePointOfFailure: boolean; // exactly one person in this role
}

export interface CheckIn {
  name: string;
  daysSinceContact: number;
  urgency: Urgencia;
  roles: Papel[];
}

export interface Resumo {
  referenceDate: string;
  peopleCount: number;
  rolesCovered: number; // roles with at least one person
  coverageIndex: number; // 0..100, mean of role coverages
  gaps: Papel[]; // status gap or thin
  checkInsDue: number;
  averageAvailability: number;
  averageDaysSinceContact: number;
  strongestRole: Papel;
  weakestRole: Papel;
  recommendations: string[];
}

export interface Analise {
  people: PessoaAnalisada[];
  coverage: CoberturaPapel[];
  checkIns: CheckIn[];
  summary: Resumo;
}

export class ErroRede extends Error {}

export const round2 = (v: number) => Math.round(v * 100) / 100;

// A tie you have not watered in months counts for less, on purpose:
// fresh <=14d full, then gentle steps down. Deterministic, no clock.
export function freshness(days: number): number {
  if (days <= 14) return 1;
  if (days <= 30) return 0.85;
  if (days <= 60) return 0.65;
  if (days <= 90) return 0.45;
  return 0.3;
}

const semAcento = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function normalizarPapel(raw: unknown): Papel {
  if (typeof raw !== "string") throw new ErroRede(`role must be a string, got ${typeof raw}`);
  const papel = ALIASES[semAcento(raw)];
  if (!papel)
    throw new ErroRede(
      `unknown role "${raw}" (use listen/practical/advice/company/emergency, or PT/ES equivalents)`);
  return papel;
}

function numero(v: unknown, campo: string, nome: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroRede(`person ${nome}: field "${campo}" must be a finite number`);
  return v;
}

export function validarPessoa(raw: unknown, indice = 0): PessoaEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw))
    throw new ErroRede(`person at index ${indice} must be an object`);
  const p = raw as Record<string, unknown>;
  const name = typeof p.name === "string" && p.name.trim() ? p.name.trim() : "";
  if (!name) throw new ErroRede(`person at index ${indice}: "name" is required`);
  const rawRoles = p.roles ?? p.role ?? p.papeis ?? p.papel ?? p.rolesEs;
  const lista = Array.isArray(rawRoles) ? rawRoles : rawRoles === undefined ? [] : [rawRoles];
  if (lista.length === 0)
    throw new ErroRede(`person ${name}: at least one role is required (roles: [...])`);
  const roles = [...new Set(lista.map(normalizarPapel))];
  const availability = numero(p.availability ?? p.disponibilidade ?? p.disponibilidad, "availability", name);
  if (availability < 0 || availability > 5)
    throw new ErroRede(`person ${name}: availability must be 0..5`);
  const days = numero(
    p.daysSinceContact ?? p.diasDesdeContato ?? p.diasDesdeContacto, "daysSinceContact", name);
  if (days < 0) throw new ErroRede(`person ${name}: daysSinceContact must be >= 0`);
  return { name, roles, availability, daysSinceContact: days };
}

function extrairPessoas(input: unknown): PessoaEntrada[] {
  let lista: unknown;
  if (Array.isArray(input)) lista = input;
  else if (input !== null && typeof input === "object") {
    const o = input as Record<string, unknown>;
    lista = o.people ?? o.pessoas ?? o.personas ?? o.network ?? o.rede;
  }
  if (!Array.isArray(lista))
    throw new ErroRede('input must be an array of people or {"people":[...]}');
  if (lista.length === 0) throw new ErroRede("the network needs at least one person");
  if (lista.length > 500) throw new ErroRede("at most 500 people per analysis");
  const pessoas = lista.map(validarPessoa);
  const nomes = new Set<string>();
  for (const p of pessoas) {
    const chave = semAcento(p.name);
    if (nomes.has(chave)) throw new ErroRede(`duplicate person name "${p.name}"`);
    nomes.add(chave);
  }
  return pessoas;
}

// Coverage of one role: the two most effectively-available people carry
// it (best counts fully, the backup at half), scaled to 0..100. One
// person alone can reach at most 66.7 — a garden bed wants a backup.
function coberturaDoPapel(role: Papel, pessoas: PessoaAnalisada[]): CoberturaPapel {
  const doPapel = pessoas
    .filter((p) => p.roles.includes(role))
    .sort((a, b) => b.effectiveAvailability - a.effectiveAvailability || a.name.localeCompare(b.name));
  const [primeiro, segundo] = doPapel;
  const bruto = ((primeiro?.effectiveAvailability ?? 0) + 0.5 * (segundo?.effectiveAvailability ?? 0)) / 7.5;
  const coverage = round2(Math.min(100, bruto * 100));
  const status: EstadoCobertura =
    doPapel.length === 0 || coverage === 0 ? "gap"
    : coverage >= 70 ? "strong"
    : coverage >= 45 ? "ok"
    : "thin";
  return {
    role,
    people: doPapel.map((p) => p.name),
    count: doPapel.length,
    bestAvailability: primeiro ? primeiro.availability : 0,
    coverage,
    status,
    singlePointOfFailure: doPapel.length === 1,
  };
}

export function analisar(input: unknown, referenceDate = "2026-12-17"): Analise {
  const entradas = extrairPessoas(input);
  const people: PessoaAnalisada[] = entradas.map((p) => {
    const f = freshness(p.daysSinceContact);
    return {
      ...p,
      freshness: f,
      effectiveAvailability: round2(p.availability * f),
      checkInDue: p.daysSinceContact > 30,
    };
  });
  const coverage = PAPEIS.map((role) => coberturaDoPapel(role, people));
  const checkIns: CheckIn[] = people
    .filter((p) => p.checkInDue)
    .sort((a, b) => b.daysSinceContact - a.daysSinceContact || a.name.localeCompare(b.name))
    .map((p) => ({
      name: p.name,
      daysSinceContact: p.daysSinceContact,
      urgency: (p.daysSinceContact > 90 ? "high" : p.daysSinceContact > 60 ? "medium" : "low") as Urgencia,
      roles: p.roles,
    }));
  const gaps = coverage.filter((c) => c.status === "gap" || c.status === "thin").map((c) => c.role);
  const ordenada = [...coverage].sort((a, b) => b.coverage - a.coverage);
  const recommendations: string[] = [];
  if (coverage.some((c) => c.status === "gap")) recommendations.push("fill_gap");
  if (coverage.some((c) => c.status === "thin")) recommendations.push("strengthen_thin");
  if (coverage.some((c) => c.singlePointOfFailure)) recommendations.push("add_backup");
  if (checkIns.length > 0) recommendations.push("check_ins_due");
  if (recommendations.length === 0) recommendations.push("keep_tending");

  const summary: Resumo = {
    referenceDate,
    peopleCount: people.length,
    rolesCovered: coverage.filter((c) => c.count > 0).length,
    coverageIndex: round2(coverage.reduce((s, c) => s + c.coverage, 0) / coverage.length),
    gaps,
    checkInsDue: checkIns.length,
    averageAvailability: round2(people.reduce((s, p) => s + p.availability, 0) / people.length),
    averageDaysSinceContact: round2(people.reduce((s, p) => s + p.daysSinceContact, 0) / people.length),
    strongestRole: ordenada[0].role,
    weakestRole: ordenada[ordenada.length - 1].role,
    recommendations,
  };
  return { people, coverage, checkIns, summary };
}
