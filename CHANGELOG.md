# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1193 Healthy Relationships Support (Apoio de
  Relações Saudáveis), family 11xx Pessoas, Cuidado & Bem-Estar.
- Support-network organizer: people with roles (listen, practical,
  advice, company, emergency), availability 0–5 and days since last
  contact become coverage per role, empty/thin beds (gaps), overdue
  check-ins and a coverage index. Freshness decay makes stale ties
  count less; one person alone caps a role at two thirds.
- CLI: `demo`, `analyze <rede.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` on demo/analyze reports.
- Local API on 127.0.0.1:11930 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual support-garden page (EN
  default, PT, ES) with a saved language preference.
- Honest scope in UI and READMEs: an organizer, not therapy; it does
  not replace a qualified professional or emergency services.
- Deterministic demo (8 fictional people, 2026-12-17) and chart.
