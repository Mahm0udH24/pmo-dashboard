import type { AppState } from '../types';
import { monthLabels, portfolio, sumSeries } from '../selectors';
import { sCurve, donut, riskHeatmap, portfolioTimeline } from '../charts';
import { esc, money, moneyShort, pct, ragChip, shortDate, relativeDays, raidTypeLabel, severity } from '../ui';

export function overviewView(state: AppState): string {
  const p = portfolio(state);
  const planned = sumSeries(state.projects, 'planned');
  const actual = sumSeries(state.projects, 'actual');
  const topRisks = [...p.openRaid]
    .sort((a, b) => b.probability * b.impact - a.probability * a.impact)
    .slice(0, 5);
  const varianceTone = p.variance > 0 ? (Math.abs(p.variance) / (p.plannedToDate || 1) > 0.05 ? 'red' : 'amber') : 'green';

  return `
  <div class="page-head">
    <div>
      <h1>Portfolio overview</h1>
      <p class="lede">Five active projects across two clients. Budget, schedule and risk position for the reporting year ${state.year}.</p>
    </div>
    <div class="row">
      <button class="btn" data-action="add-project">+ New project</button>
      <a class="btn btn-primary" href="#/report">Weekly status report</a>
    </div>
  </div>

  <div class="grid g-4" style="margin-bottom:16px">
    <div class="card kpi">
      <div class="label">Approved budget</div>
      <div class="value">${money(p.budget)}</div>
      <div class="foot">${state.projects.length} projects · ${new Set(state.projects.map((x) => x.client)).size} clients</div>
    </div>
    <div class="card kpi">
      <div class="label">Actual to date</div>
      <div class="value">${money(p.actual)}</div>
      <div class="foot">${pct(p.consumedPct)} of approved budget consumed</div>
    </div>
    <div class="card kpi">
      <div class="label">Variance to plan</div>
      <div class="value">${p.variance > 0 ? '+' : ''}${moneyShort(p.variance)}</div>
      <div class="foot"><span class="chip ${varianceTone}">${p.variance > 0 ? 'Over plan' : 'Under plan'}</span> against ${moneyShort(p.plannedToDate)} planned</div>
    </div>
    <div class="card kpi">
      <div class="label">Open RAID items</div>
      <div class="value">${p.openRaid.length} <small>· ${p.highRaid.length} high</small></div>
      <div class="foot">${p.overdue.length} milestone${p.overdue.length === 1 ? '' : 's'} past due</div>
    </div>
  </div>

  <div class="grid" style="grid-template-columns: 2fr 1fr; margin-bottom:16px">
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Budget burn</div>
          <div class="card-sub">Cumulative planned against actual, all projects, ${state.year}</div>
        </div>
        <span class="chip ${varianceTone}">${p.variance > 0 ? '+' : ''}${moneyShort(p.variance)} to plan</span>
      </div>
      <div class="card-body">
        ${sCurve(planned, actual, monthLabels)}
        <div class="legend">
          <span><i style="background:#60a5fa"></i>Planned</span>
          <span><i style="background:#1d4ed8"></i>Actual</span>
          <span class="muted">Figures in EGP, cumulative</span>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Delivery status</div>
          <div class="card-sub">RAG position this week</div>
        </div>
      </div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center;gap:14px">
        ${donut([
          { label: 'On track', value: p.rag.green, color: '#22c55e' },
          { label: 'Watch', value: p.rag.amber, color: '#f59e0b' },
          { label: 'Off track', value: p.rag.red, color: '#ef4444' },
        ])}
        <div class="stack" style="width:100%">
          <div class="between tiny"><span class="chip green"><span class="dot"></span>On track</span><span class="strong">${p.rag.green}</span></div>
          <div class="between tiny"><span class="chip amber"><span class="dot"></span>Watch</span><span class="strong">${p.rag.amber}</span></div>
          <div class="between tiny"><span class="chip red"><span class="dot"></span>Off track</span><span class="strong">${p.rag.red}</span></div>
        </div>
      </div>
    </section>
  </div>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div>
        <div class="card-title">Projects</div>
        <div class="card-sub">Budget, consumption and the next commitment for each project</div>
      </div>
      <a class="btn btn-sm" href="#/projects">All projects</a>
    </div>
    <div style="overflow:auto">
      <table class="table">
        <thead>
          <tr>
            <th>Project</th><th>Client</th><th>Status</th><th>Phase</th>
            <th class="right">Budget</th><th class="right">Actual</th><th style="width:150px">Consumed</th>
            <th>Next milestone</th><th></th>
          </tr>
        </thead>
        <tbody>
          ${p.metrics
            .map(
              ({ project, metrics }) => `
            <tr>
              <td>
                <a href="#/project/${project.id}" class="strong">${esc(project.name)}</a>
                <div class="tiny muted mono">${esc(project.code)}</div>
              </td>
              <td>${esc(project.client)}</td>
              <td>${ragChip(project.rag)}</td>
              <td>${esc(project.phase)}</td>
              <td class="right num">${money(metrics.budget)}</td>
              <td class="right num">${money(metrics.actual)}</td>
              <td>
                <div class="bar ${metrics.consumedPct > 100 ? 'bad' : metrics.consumedPct > 92 ? 'warn' : ''}">
                  <span style="width:${Math.min(100, metrics.consumedPct).toFixed(0)}%"></span>
                </div>
                <div class="tiny muted" style="margin-top:4px">${pct(metrics.consumedPct)} of budget</div>
              </td>
              <td>
                ${metrics.nextMilestone
                  ? `<div>${esc(metrics.nextMilestone.name.length > 34 ? metrics.nextMilestone.name.slice(0, 34) + '…' : metrics.nextMilestone.name)}</div>
                     <div class="tiny muted">${shortDate(metrics.nextMilestone.due)} · ${relativeDays(metrics.nextMilestone.due)}</div>`
                  : '<span class="muted tiny">All milestones complete</span>'}
              </td>
              <td class="right"><a class="btn btn-sm" href="#/project/${project.id}">Open</a></td>
            </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </section>

  <div class="grid g-2">
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Next 30 days</div>
          <div class="card-sub">Milestones and decisions coming up</div>
        </div>
        <a class="btn btn-sm" href="#/projects">Timeline</a>
      </div>
      <div class="card-body stack">
        ${p.upcoming
          .slice(0, 6)
          .map(
            ({ milestone, project }) => `
          <div class="between" style="gap:12px">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${esc(milestone.name)}</div>
              <div class="tiny muted">${esc(project.code)} · ${esc(project.name)}</div>
            </div>
            <div style="text-align:right;white-space:nowrap">
              <div class="tiny strong">${shortDate(milestone.due)}</div>
              <div class="tiny muted">${relativeDays(milestone.due)}</div>
            </div>
          </div>`,
          )
          .join('') || '<div class="empty">Nothing scheduled in the next 30 days.</div>'}
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Top risks and issues</div>
          <div class="card-sub">Ranked by probability × impact</div>
        </div>
        <a class="btn btn-sm" href="#/raid">RAID log</a>
      </div>
      <div class="card-body stack">
        ${topRisks
          .map((risk) => {
            const project = state.projects.find((x) => x.id === risk.projectId);
            const tone = severity(risk.probability, risk.impact);
            return `
          <div class="between" style="gap:12px;align-items:flex-start">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${esc(risk.title)}</div>
              <div class="tiny muted">${raidTypeLabel[risk.type]} · ${esc(project?.code ?? '')} · ${esc(risk.owner)}</div>
            </div>
            <span class="chip ${tone === 'high' ? 'red' : tone === 'medium' ? 'amber' : 'green'}">${risk.probability * risk.impact}</span>
          </div>`;
          })
          .join('')}
      </div>
    </section>
  </div>

  <section class="card" style="margin-top:16px">
    <div class="card-head">
      <div>
        <div class="card-title">Portfolio timeline</div>
        <div class="card-sub">Delivery windows with milestone markers</div>
      </div>
    </div>
    <div class="card-body">${portfolioTimeline(state.projects)}</div>
  </section>

  <section class="card" style="margin-top:16px">
    <div class="card-head">
      <div>
        <div class="card-title">Risk heat map</div>
        <div class="card-sub">Open items by probability and impact</div>
      </div>
      <a class="btn btn-sm" href="#/raid">Open RAID log</a>
    </div>
    <div class="card-body" style="display:grid;grid-template-columns:340px 1fr;gap:28px;align-items:center">
      ${riskHeatmap(state.raid)}
      <div class="tiny muted">
        Probability runs left to right (1–5), impact runs bottom to top (1–5). Each cell shows how many open
        items sit in it; hover for the titles. Red cells are the ones the steering committee sees first.
      </div>
    </div>
  </section>`;
}
