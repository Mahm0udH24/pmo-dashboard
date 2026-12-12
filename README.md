# Northwind PMO — portfolio delivery dashboard

A project management office dashboard built as a portfolio piece: five projects, one reporting
year, and the views a PMO actually works from — portfolio RAG, budget against actual, milestone
tracking, a RAID log, deliverables and sign-offs, and a weekly status report.

**Live demo:** https://mahm0udh24.github.io/pmo-dashboard/

Everything is seeded demonstration data. Open **Reset demo data** at any time to put it back.

## Screenshots

Captured from the live site.

![Portfolio overview](docs/screenshots/portfolio-overview.png)

![Project detail](docs/screenshots/project-detail.png)

![RAID log](docs/screenshots/raid-log.png)

![Deliverables and sign-offs](docs/screenshots/deliverables.png)

![Weekly status report](docs/screenshots/status-report.png)

## What it does

- **Portfolio overview** — approved budget against actual, variance to plan, RAG split, cumulative
  budget burn, the project table, the next 30 days of commitments, the top risks by score, a
  portfolio timeline and a risk heat map.
- **Projects** — one card per project with budget, actual, forecast, budget consumed and milestone
  progress; a detail page with its own spend curve, milestone track and milestone status control,
  RAID items, deliverables, an editable delivery note and the monthly planned-versus-actual spend.
- **RAID log** — risks, assumptions, issues and dependencies, filterable by type and status, ranked
  by probability × impact, with a 5×5 heat map. Items can be logged and closed.
- **Deliverables** — every deliverable with its approver, due date and sign-off state; submit,
  sign off or return an item.
- **Status report** — the weekly report generated from the data, in the shape a PM would send it:
  executive summary, portfolio position, project commentary, decisions required, deliverables
  awaiting sign-off. Printable to PDF, or downloadable as Markdown.

Adding a project, moving a milestone, logging a risk or signing off a deliverable updates every
number on every view immediately.

## What is real and what is seeded

| Part | Status |
| --- | --- |
| Projects, budgets, spend, milestones, RAID items, deliverables | **Seeded demonstration data** for a fictional PMO ("Northwind") and fictional clients. It is written to be realistic, not to be anyone's real portfolio. |
| All calculations | **Real.** Budget, actual, variance to plan-to-date, budget consumed, forecast at completion, risk scores and RAG counts are computed from the data. |
| Saved state | **Real, but browser-only.** Edits are kept in `localStorage` under `northwind-pmo-v2`. There is no server, no login and no multi-user sync; clearing site data or using another browser starts again from the seed. |
| Charts | Hand-built SVG, no charting library. |

Two calculation choices worth stating, because they change the numbers:

- **Variance** compares actual spend with the plan *to the last reported month*, not with the full
  budget. A project 60% through the year with 55% of its budget spent is under plan, even though it
  is not "finished".
- **Forecast at completion** is cost-performance based: `budget × (actual ÷ planned to date)`. It
  answers "if we keep burning at this rate, what does this project really cost?", which is the number
  a steering committee argues about.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```

Node 20+.

## Structure

```
src/
  main.ts            shell, hash router, event delegation, forms
  store.ts           state, localStorage persistence, actions
  seed.ts            the seeded demonstration dataset
  selectors.ts       derived portfolio and project metrics
  charts.ts          SVG charts: S-curve, timeline, milestone track, donut, heat map
  ui.ts              formatting, chips, modal, toast
  views/             overview, projects, project detail, RAID, deliverables, status report
  style.css          design system
```

No framework: TypeScript, native DOM and a small publish/subscribe store. The production bundle is
about 65 kB of JavaScript, 9 kB of CSS.

## Why this shape

It is deliberately organised the way a delivery office is organised, not the way a CRUD demo is:
RAID before dashboards, sign-off before status, and a report that can be sent rather than a screen
someone has to interpret. The RAG status is set by the delivery manager, as it is in practice; the
numbers around it are calculated.

## Limitations

- Single user, browser storage only. A real deployment needs a backend, authentication and an audit
  trail for status changes.
- The seeded dataset is fixed in `src/seed.ts`; there is no import from Jira, MS Project or Excel yet.
