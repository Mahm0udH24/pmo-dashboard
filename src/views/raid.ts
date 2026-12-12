import type { AppState, RaidItem, RaidStatus, RaidType } from '../types';
import { riskHeatmap } from '../charts';
import { esc, fmtDate, raidStatusChip, raidTypeLabel, severity, shortDate } from '../ui';

const TYPES: RaidType[] = ['risk', 'assumption', 'issue', 'dependency'];
const STATUSES: RaidStatus[] = ['open', 'mitigating', 'closed'];

export function raidView(state: AppState, filters: { type?: string; status?: string; project?: string }): string {
  const items = state.raid.filter(
    (item) =>
      (!filters.type || item.type === filters.type) &&
      (!filters.status || item.status === filters.status) &&
      (!filters.project || item.projectId === filters.project),
  );

  const counts = {
    risk: state.raid.filter((r) => r.type === 'risk' && r.status !== 'closed').length,
    issue: state.raid.filter((r) => r.type === 'issue' && r.status !== 'closed').length,
    assumption: state.raid.filter((r) => r.type === 'assumption' && r.status !== 'closed').length,
    dependency: state.raid.filter((r) => r.type === 'dependency' && r.status !== 'closed').length,
  };

  const chipLink = (label: string, value: string, key: 'type' | 'status' | 'project', active: boolean) => {
    const params = new URLSearchParams({ ...(filters as Record<string, string>), [key]: value });
    if (!value) params.delete(key);
    const href = `#/raid${params.toString() ? `?${params.toString()}` : ''}`;
    return `<a class="chip ${active ? 'blue' : 'plain'}" href="${href}" style="text-decoration:none">${label}</a>`;
  };

  const sorted = [...items].sort((a, b) => b.probability * b.impact - a.probability * a.impact);

  return `
  <div class="page-head">
    <div>
      <h1>RAID log</h1>
      <p class="lede">Risks, assumptions, issues and dependencies across the portfolio, ranked by probability × impact.</p>
    </div>
    <button class="btn btn-primary" data-action="add-risk">+ Log item</button>
  </div>

  <div class="grid g-4" style="margin-bottom:16px">
    ${TYPES.map(
      (type) => `
      <div class="card kpi">
        <div class="label">Open ${raidTypeLabel[type].toLowerCase()}s</div>
        <div class="value">${counts[type]}</div>
        <div class="foot">${state.raid.filter((r) => r.type === type).length} logged in total</div>
      </div>`,
    ).join('')}
  </div>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head"><div><div class="card-title">Heat map</div><div class="card-sub">Open items by probability and impact</div></div></div>
    <div class="card-body" style="display:grid;grid-template-columns:260px 1fr;gap:24px;align-items:center">
      ${riskHeatmap(state.raid)}
      <div class="tiny muted">Hover a cell to read the titles. Anything in the red band needs a decision or an owner action this week.</div>
    </div>
  </section>

  <section class="card">
    <div class="card-head" style="flex-wrap:wrap;gap:10px">
      <div><div class="card-title">${sorted.length} item${sorted.length === 1 ? '' : 's'}</div><div class="card-sub">Filtered view</div></div>
      <div class="tag-list">
        ${chipLink('All types', '', 'type', !filters.type)}
        ${TYPES.map((type) => chipLink(raidTypeLabel[type], type, 'type', filters.type === type)).join('')}
        <span style="width:8px"></span>
        ${chipLink('Any status', '', 'status', !filters.status)}
        ${STATUSES.map((status) => chipLink(status[0].toUpperCase() + status.slice(1), status, 'status', filters.status === status)).join('')}
      </div>
    </div>
    <div style="overflow:auto">
      <table class="table">
        <thead>
          <tr><th>Item</th><th>Project</th><th>Type</th><th>Owner</th><th class="right">Score</th><th>Status</th><th style="min-width:78px">Due</th><th></th></tr>
        </thead>
        <tbody>
          ${sorted
            .map((item: RaidItem) => {
              const project = state.projects.find((p) => p.id === item.projectId);
              const tone = severity(item.probability, item.impact);
              return `
            <tr>
              <td>
                <div class="strong" style="font-size:13px">${esc(item.title)}</div>
                <div class="tiny muted">${esc(item.detail)}</div>
              </td>
              <td class="tiny">${esc(project?.code ?? '—')}</td>
              <td class="tiny">${raidTypeLabel[item.type]}</td>
              <td class="tiny">${esc(item.owner)}</td>
              <td class="right">
                <span class="chip ${tone === 'high' ? 'red' : tone === 'medium' ? 'amber' : 'green'}">${item.probability * item.impact}</span>
              </td>
              <td>${raidStatusChip(item.status)}</td>
              <td class="tiny">${shortDate(item.due)}</td>
              <td class="right">
                ${
                  item.status === 'closed'
                    ? `<button class="btn btn-sm" data-action="raid-status" data-id="${item.id}" data-status="open">Reopen</button>`
                    : `<button class="btn btn-sm" data-action="raid-status" data-id="${item.id}" data-status="closed">Close</button>`
                }
              </td>
            </tr>`;
            })
            .join('') || '<tr><td colspan="8"><div class="empty">No items match these filters.</div></td></tr>'}
        </tbody>
      </table>
    </div>
  </section>`;
}

export function raidFormOptions(state: AppState, projectId?: string): string {
  return state.projects
    .map(
      (project) =>
        `<option value="${project.id}" ${project.id === projectId ? 'selected' : ''}>${esc(project.code)} — ${esc(project.name)}</option>`,
    )
    .join('');
}

export const raidMeta = { TYPES, STATUSES, today: () => fmtDate(new Date().toISOString()) };
