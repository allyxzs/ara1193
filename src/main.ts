// main.ts — CLI of ARA 1193 Healthy Relationships Support.
//
//   bin/ara1193 demo [--json] [--lang en|pt|es]
//   bin/ara1193 analyze exemplo/rede.json [--json] [--lang en|pt|es]
//   bin/ara1193 grafico [file.svg]
//   bin/ara1193 serve [--porta 11930]
//   bin/ara1193 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroRede } from "./rede.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import type { Idioma } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1193 · Healthy Relationships Support ${VERSAO}
A support garden for your relationships — local and private.

Describe your support network (people, the roles they can play —
listen, practical, advice, company, emergency — how available each
person feels from 0 to 5, and days since you last talked) and get
coverage per role, empty or thin beds, overdue check-ins and a
coverage index (0–100).

Honest scope: a support-network organizer, not therapy. It does not
replace a qualified professional or emergency services. In violence,
abuse or risk, seek professional help and local services.

Usage:
  ./bin/ara1193 demo                          offline demo (fictional people)
  ./bin/ara1193 demo --json                   the same demo as JSON
  ./bin/ara1193 demo --lang pt                demo report in Portuguese (en|pt|es)
  ./bin/ara1193 analyze exemplo/rede.json     analyze a network from a JSON file
  ./bin/ara1193 analyze file.json --json      full analysis as JSON
  ./bin/ara1193 grafico                       print assets/grafico.svg
  ./bin/ara1193 grafico out.svg               write the chart to out.svg
  ./bin/ara1193 serve                         garden at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1193 --version                     version
  ./bin/ara1193 help                          this help

Input JSON: an array of people, or {"people":[...]} (PT/ES keys
pessoas/personas also work). Each person: name, roles (subset of
listen/practical/advice/company/emergency; PT/ES role names accepted),
availability (0–5), daysSinceContact (>= 0).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): Idioma {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroRede("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1193 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, undefined, idioma(rest)).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar" || cmd === "analizar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroRede("usage: ara1193 analyze <rede.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroRede(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      const lang = idioma(rest);
      const titulo = lang === "pt" ? `análise de ${file}` : lang === "es" ? `análisis de ${file}` : `analysis of ${file}`;
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorioDemo(analise, titulo, lang).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroRede("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
