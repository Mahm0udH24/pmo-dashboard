import type { AppState } from '../types';
import { portfolio } from '../selectors';
import { esc, fmtDate, money, pct, shortDate, relativeDays, raidTypeLabel, daysUntil } from '../ui';

const RAG_WORD = { green: 'on track', amber: 'on watch', red: 'off track' } as const;

export function reportView(state: AppState): string {
  const p = portfolio(state);
  const decisions = p.openRaid
    .filter((item) => daysUntil(item.due) <= 21)
    .sort((a, b) => daysUntil(a.due) - daysUntil(b.due))
    .slice(0, 6);

  return `
  <div class="page-head no-print">
    <div>
      <h1>Weekly status report</h1>
      <p class="lede">The portfolio report as it would go to the steering committee. Everything below is generated from the data on this dashboard.</p>
    </div>
    <div class="row">
      <button class="btn" data-action="download-report">Download as Markdown</button>
      <button class="btn btn-primary" data-action="print">Print / PDF</button>
    </div>
  </div>

  <article class="report">
    <div class="between" style="align-items:flex-start">
      <div>
        <div class="tiny" style="text-transform:uppercase;letter-spacing:.1em;color:#64748b">Northwind PMO</div>
        <h1 style="margin-top:6px">Portfolio status report</h1>
        <p class="tiny muted" style="margin-top:4px">Week ending ${fmtDate(new Date().toISOString())} · reporting year ${state.year}</p>
      </div>
      <div class="tiny muted" style="text-align:right">
        Prepared by Mahmoud Hamdy<br />Programme management office<br />Distribution: steering committee, sponsors
      </div>
    </div>

    <h2>Executive summary</h2>
    <p>
      The portfolio holds ${state.projects.length} projects with an approved budget of ${money(p.budget)} and
      ${money(p.actual)} committed to date, ${pct(p.consumedPct)} of the total. Against plan to date the portfolio is
      ${p.variance >= 0 ? 'over' : 'under'} by ${money(Math.abs(p.variance))}
      (${pct(Math.abs((p.variance / (p.plannedToDate || 1)) * 100))}).
      ${p.rag.green} project${p.rag.green === 1 ? ' is' : 's are'} on track, ${p.rag.amber} on watch and ${p.rag.red} off track.
      ${p.highRaid.length} open RAID item${p.highRaid.length === 1 ? '' : 's'} score 15 or above and
      ${p.overdue.length} milestone${p.overdue.length === 1 ? ' is' : 's are'} past ${p.overdue.length === 1 ? 'its' : 'their'} committed date.
    </p>

    <h2>Portfolio position</h2>
    <table>
      <thead>
        <tr><th>Project</th><th>Status</th><th>Phase</th><th>Budget</th><th>Actual</th><th>Variance</th><th>Next commitment</th></tr>
      </thead>
      <tbody>
        ${p.metrics
          .map(
            ({ project, metrics }) => `
          <tr>
            <td><strong>${esc(project.code)}</strong> ${esc(project.name)}</td>
            <td>${RAG_WORD[project.rag]}</td>
            <td>${esc(project.phase)}</td>
            <td>${money(metrics.budget)}</td>
            <td>${money(metrics.actual)}</td>
            <td>${metrics.variance > 0 ? '+' : ''}${money(metrics.variance)}</td>
            <td>${metrics.nextMilestone ? `${esc(metrics.nextMilestone.name)} — ${shortDate(metrics.nextMilestone.due)}` : 'All commitments met'}</td>
          </tr>`,
          )
          .join('')}
      </tbody>
    </table>

    <h2>Project commentary</h2>
    ${state.projects
      .map((project) => {
        const metrics = p.metrics.find((m) => m.project.id === project.id)?.metrics;
        const topRisk = state.raid
          .filter((r) => r.projectId === project.id && r.status !== 'closed')
          .sort((a, b) => b.probability * b.impact - a.probability * a.impact)[0];
        return `
        <p style="margin-top:14px"><strong>${esc(project.code)} — ${esc(project.name)}</strong>
          <span class="chip ${project.rag}" style="margin-left:8px">${RAG_WORD[project.rag]}</span>
        </p>
        <p>${esc(project.note || 'No commentary recorded for this period.')}</p>
        <ul>
          <li>Budget ${money(metrics?.budget ?? 0)}, actual ${money(metrics?.actual ?? 0)}, forecast at completion ${money(metrics?.forecast ?? 0)}.</li>
          <li>Milestones complete: ${metrics?.milestoneDone ?? 0} of ${metrics?.milestoneTotal ?? 0}.${
            metrics?.nextMilestone ? ` Next: ${esc(metrics.nextMilestone.name)} on ${fmtDate(metrics.nextMilestone.due)}.` : ''
          }</li>
          ${topRisk ? `<li>Top open ${raidTypeLabel[topRisk.type].toLowerCase()}: ${esc(topRisk.title)} (score ${topRisk.probability * topRisk.impact}, owner ${esc(topRisk.owner)}).</li>` : ''}
        </ul>`;
      })
      .join('')}

    <h2>Decisions required</h2>
    ${
      decisions.length
        ? `<ul>${decisions
            .map(
              (item) =>
                `<li><strong>${esc(item.title)}</strong> — ${raidTypeLabel[item.type]} on ${esc(
                  state.projects.find((x) => x.id === item.projectId)?.code ?? '',
                )}, owner ${esc(item.owner)}, needed by ${fmtDate(item.due)} (${relativeDays(item.due)}).</li>`,
            )
            .join('')}</ul>`
        : '<p>No decisions are due in the next three weeks.</p>'
    }

    <h2>Deliverables awaiting sign-off</h2>
    ${
      p.pendingSignOff.length
        ? `<ul>${p.pendingSignOff
            .map(
              (item) =>
                `<li>${esc(item.name)} — ${esc(
                  state.projects.find((x) => x.id === item.projectId)?.code ?? '',
                )}, approver ${esc(item.approver)}, due ${fmtDate(item.due)} (${relativeDays(item.due)}).</li>`,
            )
            .join('')}</ul>`
        : '<p>Nothing is waiting for a signature.</p>'
    }

    <h2>Next report</h2>
    <p>${fmtDate(new Date(Date.now() + 7 * 86_400_000).toISOString())}, same format.</p>
  </article>`;
}

export function reportMarkdown(state: AppState): string {
  const p = portfolio(state);
  const lines: string[] = [];
  lines.push(`# Portfolio status report — week ending ${fmtDate(new Date().toISOString())}`);
  lines.push('');
  lines.push('## Executive summary');
  lines.push('');
  lines.push(
    `Approved budget ${money(p.budget)}, committed ${money(p.actual)} (${pct(p.consumedPct)}). ` +
      `Variance to plan ${p.variance >= 0 ? '+' : ''}${money(p.variance)}. ` +
      `${p.rag.green} on track, ${p.rag.amber} on watch, ${p.rag.red} off track. ` +
      `${p.highRaid.length} open RAID items at score 15 or above.`,
  );
  lines.push('');
  lines.push('## Portfolio position');
  lines.push('');
  lines.push('| Project | Status | Phase | Budget | Actual | Variance | Next commitment |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const { project, metrics } of p.metrics) {
    lines.push(
      `| ${project.code} ${project.name} | ${RAG_WORD[project.rag]} | ${project.phase} | ${money(metrics.budget)} | ${money(metrics.actual)} | ${metrics.variance > 0 ? '+' : ''}${money(metrics.variance)} | ${
        metrics.nextMilestone ? `${metrics.nextMilestone.name} — ${shortDate(metrics.nextMilestone.due)}` : 'All met'
      } |`,
    );
  }
  lines.push('');
  lines.push('## Project commentary');
  for (const project of state.projects) {
    const metrics = p.metrics.find((m) => m.project.id === project.id)?.metrics;
    lines.push('');
    lines.push(`### ${project.code} — ${project.name} (${RAG_WORD[project.rag]})`);
    lines.push('');
    lines.push(project.note || 'No commentary recorded for this period.');
    lines.push('');
    lines.push(`- Budget ${money(metrics?.budget ?? 0)}, actual ${money(metrics?.actual ?? 0)}, forecast ${money(metrics?.forecast ?? 0)}.`);
    lines.push(`- Milestones complete: ${metrics?.milestoneDone ?? 0} of ${metrics?.milestoneTotal ?? 0}.`);
  }
  lines.push('');
  lines.push('## Decisions required');
  const decisions = p.openRaid.filter((item) => daysUntil(item.due) <= 21);
  lines.push('');
  lines.push(
    decisions.length
      ? decisions.map((d) => `- ${d.title} — owner ${d.owner}, needed by ${fmtDate(d.due)}.`).join('\n')
      : 'No decisions are due in the next three weeks.',
  );
  lines.push('');
  return lines.join('\n');
}
