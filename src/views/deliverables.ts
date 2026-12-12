import type { AppState } from '../types';
import { deliverableChip, esc, fmtDate, relativeDays } from '../ui';

export function deliverablesView(state: AppState): string {
  const groups = state.projects.map((project) => ({
    project,
    items: state.deliverables.filter((d) => d.projectId === project.id),
  }));

  const awaiting = state.deliverables.filter((d) => d.status === 'submitted');
  const signed = state.deliverables.filter((d) => d.status === 'signed_off');

  return `
  <div class="page-head">
    <div>
      <h1>Deliverables and sign-offs</h1>
      <p class="lede">What has been delivered, what the client has accepted, and what is still waiting for a signature.</p>
    </div>
  </div>

  <div class="grid g-3" style="margin-bottom:16px">
    <div class="card kpi"><div class="label">Awaiting sign-off</div><div class="value">${awaiting.length}</div><div class="foot">Submitted and sitting with the client</div></div>
    <div class="card kpi"><div class="label">Signed off</div><div class="value">${signed.length}</div><div class="foot">Accepted deliverables this year</div></div>
    <div class="card kpi"><div class="label">Outstanding</div><div class="value">${state.deliverables.filter((d) => d.status === 'pending' || d.status === 'rejected').length}</div><div class="foot">Not yet submitted, or returned for rework</div></div>
  </div>

  ${groups
    .map(
      ({ project, items }) => `
    <section class="card" style="margin-bottom:16px">
      <div class="card-head">
        <div>
          <div class="card-title">${esc(project.name)}</div>
          <div class="card-sub">${esc(project.code)} · ${esc(project.client)}</div>
        </div>
        <a class="btn btn-sm" href="#/project/${project.id}">Open project</a>
      </div>
      <div style="overflow:auto">
        <table class="table">
          <thead><tr><th>Deliverable</th><th>Approver</th><th>Due</th><th>Status</th><th>Signed</th><th class="right">Action</th></tr></thead>
          <tbody>
            ${
              items
                .map(
                  (item) => `
              <tr>
                <td class="strong" style="font-size:13px">${esc(item.name)}</td>
                <td class="tiny">${esc(item.approver)}</td>
                <td class="tiny">${fmtDate(item.due)} <span class="muted">· ${relativeDays(item.due)}</span></td>
                <td>${deliverableChip(item.status)}</td>
                <td class="tiny">${item.signedAt ? fmtDate(item.signedAt) : '—'}</td>
                <td class="right">
                  <div class="row" style="justify-content:flex-end;gap:6px">
                    ${
                      item.status === 'pending' || item.status === 'rejected'
                        ? `<button class="btn btn-sm" data-action="deliverable-status" data-id="${item.id}" data-status="submitted">Submit</button>`
                        : ''
                    }
                    ${
                      item.status === 'submitted'
                        ? `<button class="btn btn-sm btn-primary" data-action="deliverable-status" data-id="${item.id}" data-status="signed_off">Sign off</button>
                           <button class="btn btn-sm btn-danger" data-action="deliverable-status" data-id="${item.id}" data-status="rejected">Return</button>`
                        : ''
                    }
                    ${item.status === 'signed_off' ? '<span class="tiny muted">Accepted</span>' : ''}
                  </div>
                </td>
              </tr>`,
                )
                .join('') || '<tr><td colspan="6"><div class="empty">No deliverables for this project yet.</div></td></tr>'
            }
          </tbody>
        </table>
      </div>
    </section>`,
    )
    .join('')}`;
}
