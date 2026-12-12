import type { AppState } from '../types';
import { monthLabels, portfolio, projectMetrics } from '../selectors';
import { sCurve, milestoneTrack, dualBar } from '../charts';
import {
  deliverableChip, esc, fmtDate, money, pct, ragChip, relativeDays, raidStatusChip,
  raidTypeLabel, shortDate, severity,
} from '../ui';

export function projectsView(state: AppState): string {
  const p = portfolio(state);

  return `
  <div class="page-head">
    <div>
      <h1>Projects</h1>
      <p class="lede">Every project in the portfolio with its budget position, milestone progress and current status.</p>
    </div>
    <button class="btn btn-primary" data-action="add-project">+ New project</button>
  </div>

  <div class="grid g-2">
    ${p.metrics
      .map(({ project, metrics }) => {
        const progress = metrics.milestoneTotal ? (metrics.milestoneDone / metrics.milestoneTotal) * 100 : 0;
        return `
      <section class="card">
        <div class="card-head">
          <div>
            <div class="tiny mono muted">${esc(project.code)}</div>
            <a href="#/project/${project.id}"><div class="card-title" style="font-size:15px">${esc(project.name)}</div></a>
            <div class="card-sub">${esc(project.client)} · ${esc(project.phase)}</div>
          </div>
          ${ragChip(project.rag)}
        </div>
        <div class="card-body">
          <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:12px">
            <div>
              <div class="tiny muted">Budget</div>
              <div class="strong num">${money(metrics.budget)}</div>
            </div>
            <div>
              <div class="tiny muted">Actual</div>
              <div class="strong num">${money(metrics.actual)}</div>
            </div>
            <div>
              <div class="tiny muted">Forecast</div>
              <div class="strong num">${money(metrics.forecast)}</div>
            </div>
          </div>

          <div class="sep"></div>

          <div class="between tiny" style="margin-bottom:6px">
            <span class="muted">Budget consumed</span>
            <span class="strong">${pct(metrics.consumedPct)}</span>
          </div>
          <div class="bar ${metrics.consumedPct > 100 ? 'bad' : metrics.consumedPct > 92 ? 'warn' : ''}">
            <span style="width:${Math.min(100, metrics.consumedPct).toFixed(0)}%"></span>
          </div>

          <div class="between tiny" style="margin:12px 0 6px">
            <span class="muted">Milestones</span>
            <span class="strong">${metrics.milestoneDone}/${metrics.milestoneTotal}</span>
          </div>
          <div class="bar"><span style="width:${progress.toFixed(0)}%;background:#16a34a"></span></div>

          <div class="between" style="margin-top:14px">
            <div class="tiny muted">
              ${metrics.nextMilestone ? `Next: ${esc(metrics.nextMilestone.name)} · ${shortDate(metrics.nextMilestone.due)}` : 'All milestones complete'}
            </div>
            <a class="btn btn-sm" href="#/project/${project.id}">Open</a>
          </div>
        </div>
      </section>`;
      })
      .join('')}
  </div>`;
}

export function projectView(state: AppState, projectId: string): string {
  const project = state.projects.find((x) => x.id === projectId);
  if (!project) return `<div class="page"><div class="empty">Project not found. <a href="#/projects">Back to projects</a></div></div>`;

  const metrics = projectMetrics(project, state.raid);
  const raid = state.raid.filter((r) => r.projectId === project.id);
  const deliverables = state.deliverables.filter((d) => d.projectId === project.id);
  const openRaid = raid.filter((r) => r.status !== 'closed');

  return `
  <div class="page-head">
    <div>
      <div class="row" style="gap:10px;margin-bottom:6px">
        <span class="tiny mono muted">${esc(project.code)}</span>
        ${ragChip(project.rag)}
        <span class="chip plain">${esc(project.phase)}</span>
      </div>
      <h1>${esc(project.name)}</h1>
      <p class="lede">${esc(project.client)} · Sponsor ${esc(project.sponsor)} · Delivery manager ${esc(project.manager)} · ${fmtDate(project.start)} to ${fmtDate(project.end)}</p>
    </div>
    <div class="row">
      <select class="select" data-action="set-rag" data-project="${project.id}" aria-label="Set project status" style="width:150px">
        <option value="green" ${project.rag === 'green' ? 'selected' : ''}>On track</option>
        <option value="amber" ${project.rag === 'amber' ? 'selected' : ''}>Watch</option>
        <option value="red" ${project.rag === 'red' ? 'selected' : ''}>Off track</option>
      </select>
      <button class="btn" data-action="log-spend" data-project="${project.id}">Log spend</button>
    </div>
  </div>

  <div class="grid g-4" style="margin-bottom:16px">
    <div class="card kpi"><div class="label">Budget</div><div class="value">${money(metrics.budget)}</div><div class="foot">Approved baseline</div></div>
    <div class="card kpi"><div class="label">Actual</div><div class="value">${money(metrics.actual)}</div><div class="foot">${pct(metrics.consumedPct)} consumed</div></div>
    <div class="card kpi"><div class="label">Variance</div><div class="value">${metrics.variance > 0 ? '+' : ''}${money(metrics.variance)}</div><div class="foot">${metrics.variance > 0 ? 'Over' : 'Under'} plan to date</div></div>
    <div class="card kpi"><div class="label">Milestones</div><div class="value">${metrics.milestoneDone}<small>/${metrics.milestoneTotal}</small></div><div class="foot">${openRaid.length} open RAID items</div></div>
  </div>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div><div class="card-title">Spend curve</div><div class="card-sub">Cumulative planned against actual for ${state.year}</div></div>
    </div>
    <div class="card-body">${sCurve(project.planned, project.actual, monthLabels)}</div>
  </section>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div><div class="card-title">Milestones</div><div class="card-sub">Delivery commitments and their status</div></div>
      <button class="btn btn-sm" data-action="add-milestone" data-project="${project.id}">+ Add milestone</button>
    </div>
    <div class="card-body">
      ${milestoneTrack(project.milestones, project.start, project.end)}
      <div style="margin-top:10px">
        ${project.milestones
          .map(
            (milestone) => `
          <div class="milestone-row">
            <div>
              <div class="strong" style="font-size:13px">${esc(milestone.name)}</div>
              <div class="tiny muted">${fmtDate(milestone.due)} · ${relativeDays(milestone.due)} · ${esc(milestone.owner)}</div>
            </div>
            <div style="text-align:right">
              <select class="select" data-action="milestone-status" data-project="${project.id}" data-milestone="${milestone.id}" aria-label="Update milestone status" style="font-size:12px;padding:5px 8px">
                <option value="planned" ${milestone.status === 'planned' ? 'selected' : ''}>Planned</option>
                <option value="in_progress" ${milestone.status === 'in_progress' ? 'selected' : ''}>In progress</option>
                <option value="at_risk" ${milestone.status === 'at_risk' ? 'selected' : ''}>At risk</option>
                <option value="done" ${milestone.status === 'done' ? 'selected' : ''}>Done</option>
              </select>
            </div>
          </div>`,
          )
          .join('') || '<div class="empty">No milestones yet. Add the first commitment.</div>'}
      </div>
    </div>
  </section>

  <div class="grid g-2" style="margin-bottom:16px">
    <section class="card">
      <div class="card-head"><div><div class="card-title">RAID</div><div class="card-sub">Risks, assumptions, issues and dependencies</div></div>
        <button class="btn btn-sm" data-action="add-risk" data-project="${project.id}">+ Log item</button></div>
      <div class="card-body stack">
        ${raid
          .slice(0, 6)
          .map(
            (item) => `
          <div class="between" style="gap:12px;align-items:flex-start">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${esc(item.title)}</div>
              <div class="tiny muted">${raidTypeLabel[item.type]} · ${esc(item.owner)} · due ${shortDate(item.due)}</div>
            </div>
            <div class="row" style="gap:6px">
              <span class="chip ${severity(item.probability, item.impact) === 'high' ? 'red' : severity(item.probability, item.impact) === 'medium' ? 'amber' : 'green'}">${item.probability * item.impact}</span>
              ${raidStatusChip(item.status)}
            </div>
          </div>`,
          )
          .join('') || '<div class="empty">No RAID items recorded.</div>'}
      </div>
    </section>

    <section class="card">
      <div class="card-head"><div><div class="card-title">Deliverables and sign-off</div><div class="card-sub">What the client has accepted</div></div></div>
      <div class="card-body stack">
        ${deliverables
          .map(
            (item) => `
          <div class="between" style="gap:12px">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${esc(item.name)}</div>
              <div class="tiny muted">Due ${fmtDate(item.due)} · approver ${esc(item.approver)}</div>
            </div>
            ${deliverableChip(item.status)}
          </div>`,
          )
          .join('') || '<div class="empty">No deliverables recorded.</div>'}
      </div>
    </section>
  </div>

  <section class="card">
    <div class="card-head">
      <div><div class="card-title">Delivery note</div><div class="card-sub">The paragraph that goes into the status report</div></div>
      <button class="btn btn-sm btn-primary" data-action="save-note" data-project="${project.id}">Save note</button>
    </div>
    <div class="card-body">
      <textarea class="textarea" id="project-note" data-project="${project.id}" rows="4" style="min-height:96px">${esc(project.note)}</textarea>
      <div class="tiny muted" style="margin-top:8px">Shown verbatim in the weekly status report for this project.</div>
    </div>
  </section>

  <section class="card" style="margin-top:16px">
    <div class="card-head"><div><div class="card-title">Monthly spend</div><div class="card-sub">Planned against actual, thousands of EGP</div></div></div>
    <div class="card-body" style="display:grid;grid-template-columns:repeat(12,1fr);gap:8px">
      ${monthLabels
        .map(
          (label, index) => `
        <div>
          <div class="tiny muted" style="margin-bottom:4px">${label}</div>
          <div class="tiny strong num">${project.actual[index] ? Math.round(project.actual[index]) + 'k' : '—'}</div>
          <div class="tiny muted num">${project.planned[index] ? Math.round(project.planned[index]) + 'k' : '—'}</div>
          ${dualBar(project.planned[index], project.actual[index])}
        </div>`,
        )
        .join('')}
    </div>
  </section>`;
}
