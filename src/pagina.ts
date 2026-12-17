// pagina.ts — trilingual garden page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Layout: five garden beds, one per support role, sage-green glass.

export const DICIONARIOS = {
  en: {
    title: "Healthy Relationships Support",
    subtitle: "Tend your support garden: who listens, who helps, who you call — and which beds are empty.",
    garden: "Support garden · local only",
    indexLabel: "Coverage index",
    peopleCount: "People in the garden",
    rolesCovered: "Roles covered",
    gapsLabel: "Beds to tend",
    checkInsLabel: "Check-ins due",
    bedsTitle: "Garden beds, one per role",
    bedHint: "Coverage blends availability (0–5) with how recently you talked. One person alone reaches at most two thirds — beds want a backup.",
    emptyBed: "Empty bed — nobody in this role yet.",
    person: "person", peopleWord: "people", coverage: "coverage",
    status_strong: "Thriving", status_ok: "Growing", status_thin: "Thin", status_gap: "Empty",
    role_listen: "Listen", role_practical: "Practical help", role_advice: "Advice",
    role_company: "Company", role_emergency: "Emergency",
    hint_listen: "Someone who hears you out",
    hint_practical: "Hands-on help when life piles up",
    hint_advice: "A clear head for decisions",
    hint_company: "Presence, plans, ordinary days",
    hint_emergency: "Who you call at 3 a.m.",
    singleBackup: "only one person",
    availabilityWord: "availability",
    daysAgo: "days since contact",
    checkInTitle: "Watering round — overdue check-ins",
    noCheckIns: "No overdue check-ins. Every tie was watered recently.",
    urgency_high: "long overdue", urgency_medium: "overdue", urgency_low: "getting dry",
    addTitle: "Plant someone new",
    addHint: "Add a person to a bed; the garden recomputes instantly. Nothing leaves this machine.",
    fName: "Name", fRole: "Role", fAvailability: "Availability (0–5)", fDays: "Days since contact",
    addButton: "Add to the garden", remove: "Remove", reloadDemo: "Reload demo garden",
    nextSteps: "Next steps in the garden",
    rec_fill_gap: "An empty bed: think of who could fill that role, or ask someone you trust who they would call.",
    rec_strengthen_thin: "A thin bed could use one more person, so support does not rest on a single tie.",
    rec_add_backup: "A role rests on one person only: a backup keeps the bed alive when they are away.",
    rec_check_ins_due: "Some ties are overdue for a check-in — a short message is enough to water them.",
    rec_keep_tending: "Every bed is covered. Keep tending the ties with small, regular contact.",
    strongest: "Strongest bed", weakest: "Weakest bed",
    disclaimer: "Honest limits: this is a support-network organizer, not therapy. It does not replace a qualified professional or emergency services, and it cannot judge whether a relationship is healthy. In situations of violence, abuse or risk, seek professional help and local support or emergency services.",
    footer: "ARA 1193 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    loading: "Loading the demo garden…",
    error: "Could not update the garden. Check the values (unique name, availability 0–5) and try again.",
  },
  pt: {
    title: "Apoio de Relações Saudáveis",
    subtitle: "Cuide do seu jardim de apoio: quem ouve, quem ajuda, quem você chama — e quais canteiros estão vazios.",
    garden: "Jardim de apoio · só local",
    indexLabel: "Índice de cobertura",
    peopleCount: "Pessoas no jardim",
    rolesCovered: "Papéis cobertos",
    gapsLabel: "Canteiros para cuidar",
    checkInsLabel: "Check-ins vencidos",
    bedsTitle: "Canteiros, um por papel",
    bedHint: "A cobertura mistura disponibilidade (0–5) com há quanto tempo vocês se falaram. Uma pessoa sozinha chega a no máximo dois terços — canteiro quer reserva.",
    emptyBed: "Canteiro vazio — ninguém neste papel ainda.",
    person: "pessoa", peopleWord: "pessoas", coverage: "cobertura",
    status_strong: "Florescendo", status_ok: "Crescendo", status_thin: "Ralo", status_gap: "Vazio",
    role_listen: "Ouvir", role_practical: "Ajuda prática", role_advice: "Conselho",
    role_company: "Companhia", role_emergency: "Emergência",
    hint_listen: "Alguém que escuta você",
    hint_practical: "Ajuda concreta quando a vida acumula",
    hint_advice: "Uma cabeça clara para decidir",
    hint_company: "Presença, planos, dias comuns",
    hint_emergency: "Quem você chama às 3 da manhã",
    singleBackup: "uma só pessoa",
    availabilityWord: "disponibilidade",
    daysAgo: "dias desde o contato",
    checkInTitle: "Rodada de rega — check-ins vencidos",
    noCheckIns: "Nenhum check-in vencido. Todos os laços foram regados há pouco.",
    urgency_high: "muito vencido", urgency_medium: "vencido", urgency_low: "começando a secar",
    addTitle: "Plantar alguém novo",
    addHint: "Adicione uma pessoa a um canteiro; o jardim recalcula na hora. Nada sai desta máquina.",
    fName: "Nome", fRole: "Papel", fAvailability: "Disponibilidade (0–5)", fDays: "Dias desde o contato",
    addButton: "Adicionar ao jardim", remove: "Remover", reloadDemo: "Recarregar jardim da demo",
    nextSteps: "Próximos passos no jardim",
    rec_fill_gap: "Um canteiro vazio: pense em quem poderia ocupar esse papel, ou pergunte a alguém de confiança quem ela chamaria.",
    rec_strengthen_thin: "Um canteiro ralo poderia ganhar mais uma pessoa, para o apoio não depender de um só laço.",
    rec_add_backup: "Um papel depende de uma só pessoa: uma reserva mantém o canteiro vivo quando ela estiver longe.",
    rec_check_ins_due: "Alguns laços estão vencidos para um check-in — uma mensagem curta já rega.",
    rec_keep_tending: "Todos os canteiros cobertos. Siga cuidando dos laços com contato pequeno e regular.",
    strongest: "Canteiro mais forte", weakest: "Canteiro mais fraco",
    disclaimer: "Limites honestos: isto é um organizador de rede de apoio, não é terapia. Não substitui profissional qualificado nem serviços de emergência, e não julga se uma relação é saudável. Em situações de violência, abuso ou risco, procure ajuda profissional e serviços locais de apoio ou emergência.",
    footer: "ARA 1193 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    loading: "Carregando o jardim da demo…",
    error: "Não foi possível atualizar o jardim. Confira os valores (nome único, disponibilidade 0–5) e tente de novo.",
  },
  es: {
    title: "Apoyo de Relaciones Saludables",
    subtitle: "Cuida tu jardín de apoyo: quién escucha, quién ayuda, a quién llamas — y qué bancales están vacíos.",
    garden: "Jardín de apoyo · solo local",
    indexLabel: "Índice de cobertura",
    peopleCount: "Personas en el jardín",
    rolesCovered: "Roles cubiertos",
    gapsLabel: "Bancales por cuidar",
    checkInsLabel: "Contactos vencidos",
    bedsTitle: "Bancales, uno por rol",
    bedHint: "La cobertura mezcla disponibilidad (0–5) con cuánto hace que hablaron. Una persona sola llega como máximo a dos tercios — el bancal quiere respaldo.",
    emptyBed: "Bancal vacío — nadie en este rol todavía.",
    person: "persona", peopleWord: "personas", coverage: "cobertura",
    status_strong: "Floreciendo", status_ok: "Creciendo", status_thin: "Ralo", status_gap: "Vacío",
    role_listen: "Escuchar", role_practical: "Ayuda práctica", role_advice: "Consejo",
    role_company: "Compañía", role_emergency: "Emergencia",
    hint_listen: "Alguien que te escucha",
    hint_practical: "Ayuda concreta cuando la vida se acumula",
    hint_advice: "Una cabeza clara para decidir",
    hint_company: "Presencia, planes, días comunes",
    hint_emergency: "A quién llamas a las 3 de la mañana",
    singleBackup: "una sola persona",
    availabilityWord: "disponibilidad",
    daysAgo: "días desde el contacto",
    checkInTitle: "Ronda de riego — contactos vencidos",
    noCheckIns: "Ningún contacto vencido. Todos los lazos se regaron hace poco.",
    urgency_high: "muy vencido", urgency_medium: "vencido", urgency_low: "empezando a secarse",
    addTitle: "Plantar a alguien nuevo",
    addHint: "Añade una persona a un bancal; el jardín recalcula al instante. Nada sale de esta máquina.",
    fName: "Nombre", fRole: "Rol", fAvailability: "Disponibilidad (0–5)", fDays: "Días desde el contacto",
    addButton: "Añadir al jardín", remove: "Quitar", reloadDemo: "Recargar jardín de la demo",
    nextSteps: "Próximos pasos en el jardín",
    rec_fill_gap: "Un bancal vacío: piensa quién podría ocupar ese rol, o pregunta a alguien de confianza a quién llamaría.",
    rec_strengthen_thin: "Un bancal ralo podría ganar una persona más, para que el apoyo no dependa de un solo lazo.",
    rec_add_backup: "Un rol depende de una sola persona: un respaldo mantiene vivo el bancal cuando ella no está.",
    rec_check_ins_due: "Algunos lazos están vencidos para retomar contacto — un mensaje corto ya riega.",
    rec_keep_tending: "Todos los bancales cubiertos. Sigue cuidando los lazos con contacto pequeño y regular.",
    strongest: "Bancal más fuerte", weakest: "Bancal más débil",
    disclaimer: "Límites honestos: esto es un organizador de red de apoyo, no es terapia. No sustituye a un profesional cualificado ni a los servicios de emergencia, y no juzga si una relación es saludable. En situaciones de violencia, abuso o riesgo, busca ayuda profesional y servicios locales de apoyo o emergencia.",
    footer: "ARA 1193 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    loading: "Cargando el jardín de la demo…",
    error: "No se pudo actualizar el jardín. Revisa los valores (nombre único, disponibilidad 0–5) e inténtalo de nuevo.",
  },
} as const;

export type IdiomaPagina = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1193 · Healthy Relationships Support</title>
<style>
  :root{--bg:#0b130e;--panel:rgba(168,195,160,.08);--line:rgba(168,195,160,.22);
    --sage:#a8c3a0;--neon:#b7e4a8;--deep:#7fae8b;--amber:#d9c27a;--text:#eef6ea;--muted:#a7bfa9}
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--text);
    background:radial-gradient(900px 480px at 85% -10%,rgba(183,228,168,.16),transparent 60%),
      radial-gradient(700px 420px at -10% 30%,rgba(127,174,139,.14),transparent 60%),var(--bg);
    min-height:100vh}
  .wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
  .arch{border:1px solid var(--line);border-radius:120px 120px 22px 22px;padding:26px 30px 20px;
    background:linear-gradient(180deg,rgba(183,228,168,.12),rgba(168,195,160,.04));backdrop-filter:blur(8px);
    flex:1 1 420px;min-width:0}
  .pill{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:3px 12px;
    font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--neon)}
  h1{margin:10px 0 6px;font-size:clamp(26px,4.4vw,42px);line-height:1.08}
  .sub{color:var(--muted);max-width:62ch;margin:0}
  .langs{display:flex;gap:6px;flex-wrap:wrap}
  .langs button{background:var(--panel);color:var(--muted);border:1px solid var(--line);
    border-radius:999px;padding:7px 16px;cursor:pointer;font-weight:600}
  .langs button.on{background:var(--sage);color:#10200f;border-color:var(--sage)}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:18px 0}
  .stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px;backdrop-filter:blur(8px)}
  .stat .n{font-size:40px;font-weight:800;color:var(--neon);line-height:1}
  .stat .l{color:var(--muted);font-size:13px;margin-top:6px}
  .stat.hero{background:linear-gradient(140deg,rgba(183,228,168,.22),rgba(127,174,139,.08))}
  .stat.hero .n{font-size:56px}
  h2{font-size:20px;margin:26px 0 6px}
  .hint{color:var(--muted);font-size:14px;max-width:78ch;margin:0 0 14px}
  .beds{display:grid;grid-template-columns:repeat(auto-fit,minmax(196px,1fr));gap:14px}
  .bed{position:relative;border:1px solid var(--line);border-radius:22px;padding:16px 16px 26px;
    background:linear-gradient(180deg,rgba(168,195,160,.10),rgba(168,195,160,.03));overflow:hidden;min-width:0}
  .bed::after{content:"";position:absolute;left:0;right:0;bottom:0;height:14px;
    background:repeating-linear-gradient(90deg,#3a2c1e 0 26px,#463625 26px 52px);opacity:.85}
  .bed.gap{border-style:dashed;border-color:rgba(217,194,122,.55)}
  .bed h3{margin:0;font-size:17px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .bed .role-hint{color:var(--muted);font-size:12.5px;margin:4px 0 10px}
  .tag{font-size:11px;border-radius:999px;padding:2px 9px;border:1px solid var(--line);color:var(--neon)}
  .tag.thin,.tag.gap{color:var(--amber);border-color:rgba(217,194,122,.5)}
  .cov{display:flex;align-items:baseline;gap:8px}
  .cov .v{font-size:34px;font-weight:800}
  .cov .u{color:var(--muted);font-size:12px}
  .meter{height:9px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;margin:8px 0 12px}
  .meter i{display:block;height:100%;border-radius:99px;
    background:linear-gradient(90deg,var(--deep),var(--neon))}
  .bed.gap .meter i{background:var(--amber)}
  .sprout{display:flex;align-items:center;gap:9px;background:rgba(11,19,14,.45);
    border:1px solid rgba(168,195,160,.16);border-radius:14px;padding:8px 10px;margin:7px 0}
  .sprout .leaf{flex:0 0 auto;width:22px;height:22px;border-radius:0 60% 0 60%;
    background:linear-gradient(135deg,var(--neon),var(--deep));transform:rotate(-8deg)}
  .sprout.dry .leaf{background:linear-gradient(135deg,var(--amber),#a98f4e)}
  .sprout .who{min-width:0;flex:1}
  .sprout .who b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sprout .who span{color:var(--muted);font-size:12px}
  .sprout button{background:none;border:1px solid var(--line);color:var(--muted);
    border-radius:999px;padding:3px 10px;cursor:pointer;font-size:12px}
  .empty{color:var(--amber);font-size:13.5px;border:1px dashed rgba(217,194,122,.45);
    border-radius:14px;padding:12px}
  .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px;margin-top:8px}
  .card{background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:18px;backdrop-filter:blur(8px);min-width:0}
  .card h2{margin-top:0}
  .due{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(168,195,160,.12)}
  .due:last-child{border-bottom:none}
  .due b{flex:1 1 auto;min-width:0}
  .due span{color:var(--muted);font-size:13px}
  .rec{margin:8px 0;padding-left:20px;position:relative;color:var(--text)}
  .rec::before{content:"";position:absolute;left:2px;top:7px;width:9px;height:9px;
    border-radius:0 60% 0 60%;background:var(--neon)}
  label{display:block;font-size:13px;color:var(--muted);margin:12px 0 5px}
  input,select{width:100%;background:rgba(11,19,14,.6);border:1px solid var(--line);color:var(--text);
    border-radius:12px;padding:10px 12px;font-size:15px}
  .row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
  .btn{background:var(--sage);color:#10200f;border:none;border-radius:999px;padding:11px 22px;
    font-weight:700;cursor:pointer}
  .btn.ghost{background:transparent;color:var(--neon);border:1px solid var(--line)}
  .disclaimer{margin-top:26px;border:1px solid rgba(217,194,122,.5);border-radius:18px;
    padding:16px 18px;background:rgba(217,194,122,.07);font-size:14.5px;line-height:1.55}
  footer{color:var(--muted);font-size:13px;margin-top:18px}
  .err{color:#f2b8a0;min-height:20px;font-size:14px;margin-top:10px}
  @media (max-width:560px){.row{grid-template-columns:1fr}.arch{border-radius:70px 70px 20px 20px;padding:20px}}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="arch">
      <span class="pill" data-i18n="garden"></span>
      <h1 data-i18n="title"></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <section class="stats">
    <div class="stat hero"><div class="n" id="st-index">–</div><div class="l" data-i18n="indexLabel"></div></div>
    <div class="stat"><div class="n" id="st-people">–</div><div class="l" data-i18n="peopleCount"></div></div>
    <div class="stat"><div class="n" id="st-roles">–</div><div class="l" data-i18n="rolesCovered"></div></div>
    <div class="stat"><div class="n" id="st-gaps">–</div><div class="l" data-i18n="gapsLabel"></div></div>
    <div class="stat"><div class="n" id="st-due">–</div><div class="l" data-i18n="checkInsLabel"></div></div>
  </section>

  <h2 data-i18n="bedsTitle"></h2>
  <p class="hint" data-i18n="bedHint"></p>
  <section class="beds" id="beds"><p class="hint" data-i18n="loading"></p></section>

  <div class="cols">
    <section class="card">
      <h2 data-i18n="checkInTitle"></h2>
      <div id="due"></div>
      <h2 style="margin-top:22px" data-i18n="nextSteps"></h2>
      <div id="recs"></div>
      <p class="hint" id="strongweak" style="margin-top:14px"></p>
    </section>
    <section class="card">
      <h2 data-i18n="addTitle"></h2>
      <p class="hint" data-i18n="addHint"></p>
      <label data-i18n="fName" for="in-name"></label>
      <input id="in-name" type="text" maxlength="60" autocomplete="off">
      <label data-i18n="fRole" for="in-role"></label>
      <select id="in-role"></select>
      <div class="row">
        <div><label data-i18n="fAvailability" for="in-avail"></label>
        <input id="in-avail" type="number" min="0" max="5" step="0.5" value="4"></div>
        <div><label data-i18n="fDays" for="in-days"></label>
        <input id="in-days" type="number" min="0" max="3650" step="1" value="7"></div>
      </div>
      <div class="actions">
        <button class="btn" type="button" id="btn-add" data-i18n="addButton"></button>
        <button class="btn ghost" type="button" id="btn-demo" data-i18n="reloadDemo"></button>
      </div>
      <p class="err" id="err" role="alert"></p>
    </section>
  </div>

  <div class="disclaimer" data-i18n="disclaimer"></div>
  <footer data-i18n="footer"></footer>
</div>

<script id="i18n-data" type="application/json">${i18n}</script>
<script>
"use strict";
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var ROLES = ["listen","practical","advice","company","emergency"];
var lang = localStorage.getItem("ara1193-lang") || "en";
if (!I18N[lang]) lang = "en";
var people = [];
var analysis = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function dots(v){ var s=""; for (var i=1;i<=5;i++) s += i<=Math.round(v) ? "●" : "○"; return s; }

function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1193 · " + t("title");
  var nodes = document.querySelectorAll("[data-i18n]");
  for (var i=0;i<nodes.length;i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
  var btns = document.querySelectorAll("[data-lang]");
  for (var j=0;j<btns.length;j++)
    btns[j].className = btns[j].getAttribute("data-lang") === lang ? "on" : "";
  var sel = document.getElementById("in-role");
  var keep = sel.value;
  sel.innerHTML = ROLES.map(function(r){
    return '<option value="'+r+'">'+esc(t("role_"+r))+"</option>"; }).join("");
  if (keep) sel.value = keep;
  render();
}

function render(){
  if (!analysis) return;
  var s = analysis.summary;
  document.getElementById("st-index").textContent = s.coverageIndex;
  document.getElementById("st-people").textContent = s.peopleCount;
  document.getElementById("st-roles").textContent = s.rolesCovered + "/5";
  document.getElementById("st-gaps").textContent = s.gaps.length;
  document.getElementById("st-due").textContent = s.checkInsDue;
  var byName = {};
  analysis.people.forEach(function(p){ byName[p.name] = p; });
  document.getElementById("beds").innerHTML = analysis.coverage.map(function(c){
    var sprouts = c.people.map(function(name){
      var p = byName[name];
      return '<div class="sprout'+(p.checkInDue?" dry":"")+'"><div class="leaf"></div>'
        + '<div class="who"><b>'+esc(name)+'</b><span>'+dots(p.availability)+" "
        + esc(t("availabilityWord"))+" "+p.availability+" · "+p.daysSinceContact+" "
        + esc(t("daysAgo"))+"</span></div>"
        + '<button type="button" data-remove="'+esc(name)+'">'+esc(t("remove"))+"</button></div>";
    }).join("");
    var body = c.count === 0 ? '<div class="empty">'+esc(t("emptyBed"))+"</div>" : sprouts;
    var single = c.singlePointOfFailure
      ? ' <span class="tag thin">'+esc(t("singleBackup"))+"</span>" : "";
    return '<article class="bed '+c.status+'"><h3>'+esc(t("role_"+c.role))
      + ' <span class="tag '+c.status+'">'+esc(t("status_"+c.status))+"</span>"+single+"</h3>"
      + '<p class="role-hint">'+esc(t("hint_"+c.role))+" · "+c.count+" "
      + esc(c.count===1?t("person"):t("peopleWord"))+"</p>"
      + '<div class="cov"><span class="v">'+c.coverage+'</span><span class="u">/ 100 '
      + esc(t("coverage"))+'</span></div><div class="meter"><i style="width:'
      + Math.max(c.coverage,2)+'%"></i></div>'+body+"</article>";
  }).join("");
  var due = document.getElementById("due");
  due.innerHTML = analysis.checkIns.length === 0
    ? '<p class="hint">'+esc(t("noCheckIns"))+"</p>"
    : analysis.checkIns.map(function(c){
        return '<div class="due"><b>'+esc(c.name)+'</b><span>'+c.daysSinceContact+" "
          + esc(t("daysAgo"))+'</span><span class="tag thin">'+esc(t("urgency_"+c.urgency))
          + "</span></div>"; }).join("");
  document.getElementById("recs").innerHTML = s.recommendations.map(function(r){
    return '<p class="rec">'+esc(t("rec_"+r))+"</p>"; }).join("");
  document.getElementById("strongweak").textContent =
    t("strongest")+": "+t("role_"+s.strongestRole)+" · "+t("weakest")+": "+t("role_"+s.weakestRole);
  var rm = document.querySelectorAll("[data-remove]");
  for (var i=0;i<rm.length;i++) rm[i].addEventListener("click", function(){
    var name = this.getAttribute("data-remove");
    update(people.filter(function(p){ return p.name !== name; }));
  });
}

function setError(msg){ document.getElementById("err").textContent = msg || ""; }
function update(next){
  if (next.length === 0){ setError(t("error")); return; }
  fetch("/api/analyze", { method:"POST", headers:{"content-type":"application/json"},
    body: JSON.stringify({ people: next }) })
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function(a){ people = next; analysis = a; setError(""); render(); })
    .catch(function(){ setError(t("error")); });
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(a){
    analysis = a;
    people = a.people.map(function(p){
      return { name:p.name, roles:p.roles, availability:p.availability,
               daysSinceContact:p.daysSinceContact }; });
    setError(""); render();
  }).catch(function(){ setError(t("error")); });
}
document.getElementById("btn-add").addEventListener("click", function(){
  var name = document.getElementById("in-name").value.trim();
  var role = document.getElementById("in-role").value;
  var avail = Number(document.getElementById("in-avail").value);
  var days = Number(document.getElementById("in-days").value);
  var existing = null;
  people.forEach(function(p){ if (p.name.toLowerCase() === name.toLowerCase()) existing = p; });
  var next;
  if (existing) {
    next = people.map(function(p){
      if (p !== existing) return p;
      var roles = p.roles.indexOf(role) >= 0 ? p.roles : p.roles.concat([role]);
      return { name:p.name, roles:roles, availability:avail, daysSinceContact:days };
    });
  } else {
    next = people.concat([{ name:name, roles:[role], availability:avail, daysSinceContact:days }]);
  }
  update(next);
  document.getElementById("in-name").value = "";
});
document.getElementById("btn-demo").addEventListener("click", loadDemo);
var langBtns = document.querySelectorAll("[data-lang]");
for (var i=0;i<langBtns.length;i++) langBtns[i].addEventListener("click", function(){
  lang = this.getAttribute("data-lang");
  localStorage.setItem("ara1193-lang", lang);
  applyLang();
});
applyLang();
loadDemo();
</script>
</body>
</html>
`;
}
