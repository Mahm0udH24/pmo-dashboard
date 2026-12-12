import type { Milestone, Project, RaidItem } from './types';
import { esc, shortDate, severityColor } from './ui';

const RAG_FILL: Record<Project['rag'], string> = {
  green: '#22c55e',
  amber: '#f59e0b',
  red: '#ef4444',
};

/**
 * Cumulative planned vs actual spend (an S-curve), in thousands.
 * Planned is drawn as a soft area, actual as a line that stops at the last reported month.
 */
export function sCurve(planned: number[], actual: number[], labels: string[], height = 240): string {
  const width = 720;
  const pad = { top: 16, right: 16, bottom: 28, left: 52 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const cumulative = (values: number[]) => {
    let run = 0;
    return values.map((v) => (run += v));
  };
  const planCum = cumulative(planned);
  const actCum = cumulative(actual);
  const max = Math.max(...planCum, ...actCum, 1) * 1.08;

  const x = (i: number) => pad.left + (innerW * i) / (labels.length - 1);
  const y = (v: number) => pad.top + innerH - (innerH * v) / max;

  const line = (values: number[], upto = values.length - 1) =>
    values.slice(0, upto + 1).map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');

  const lastActual = Math.max(0, actual.findLastIndex((v) => v > 0));
  const area = `${line(planCum)} L${x(labels.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;

  const ticks = 4;
  const gridLines = Array.from({ length: ticks + 1 }, (_, i) => {
    const value = (max / ticks) * i;
    return `<line x1="${pad.left}" x2="${width - pad.right}" y1="${y(value)}" y2="${y(value)}" stroke="#eef1f6" />
      <text x="${pad.left - 10}" y="${y(value) + 4}" text-anchor="end">${Math.round(value / 1000)}m</text>`;
  }).join('');

  const monthLabels = labels
    .map((label, i) => (i % 2 === 0 ? `<text x="${x(i)}" y="${height - 8}" text-anchor="middle">${esc(label)}</text>` : ''))
    .join('');

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Cumulative planned against actual spend">
    <defs>
      <linearGradient id="planFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bfdbfe" stop-opacity=".85" />
        <stop offset="100%" stop-color="#eff6ff" stop-opacity=".2" />
      </linearGradient>
    </defs>
    ${gridLines}
    <path d="${area}" fill="url(#planFill)" />
    <path d="${line(planCum)}" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 4" />
    <path d="${line(actCum, lastActual)}" fill="none" stroke="#1d4ed8" stroke-width="2.5" stroke-linecap="round" />
    ${actCum
      .slice(0, lastActual + 1)
      .map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="#fff" stroke="#1d4ed8" stroke-width="2" />`)
      .join('')}
    ${monthLabels}
  </svg>`;
}

/** Portfolio timeline: one bar per project with milestone diamonds and a today line. */
export function portfolioTimeline(projects: Project[], today = new Date()): string {
  const width = 760;
  const rowH = 34;
  const pad = { top: 26, right: 18, bottom: 24, left: 132 };
  const height = pad.top + projects.length * rowH + pad.bottom;
  const innerW = width - pad.left - pad.right;

  const starts = projects.map((p) => new Date(p.start).getTime());
  const ends = projects.map((p) => new Date(p.end).getTime());
  const min = Math.min(...starts, today.getTime());
  const max = Math.max(...ends, today.getTime());
  const span = Math.max(1, max - min);
  const x = (t: number) => pad.left + ((t - min) / span) * innerW;

  const months: string[] = [];
  const cursor = new Date(min);
  cursor.setDate(1);
  cursor.setMonth(cursor.getMonth() + 1);
  while (cursor.getTime() < max) {
    months.push(
      `<line x1="${x(cursor.getTime())}" x2="${x(cursor.getTime())}" y1="${pad.top - 8}" y2="${height - pad.bottom}" stroke="#f1f5f9" />
       <text x="${x(cursor.getTime())}" y="${height - 8}" text-anchor="middle">${cursor.toLocaleDateString('en-GB', { month: 'short' })}</text>`,
    );
    cursor.setMonth(cursor.getMonth() + 1);
  }

  const rows = projects
    .map((project, index) => {
      const top = pad.top + index * rowH;
      const x1 = x(new Date(project.start).getTime());
      const x2 = x(new Date(project.end).getTime());
      const diamonds = project.milestones
        .map((m) => {
          const mx = x(new Date(m.due).getTime());
          const color = m.status === 'done' ? '#16a34a' : m.status === 'at_risk' ? '#f59e0b' : m.status === 'in_progress' ? '#1d4ed8' : '#cbd5e1';
          return `<rect x="${mx - 4}" y="${top + rowH / 2 - 8}" width="8" height="8" transform="rotate(45 ${mx} ${top + rowH / 2 - 4})" fill="${color}" />`;
        })
        .join('');
      return `
        <text x="${pad.left - 12}" y="${top + rowH / 2 + 1}" text-anchor="end" font-weight="600" fill="#0f172a">${esc(project.code)}</text>
        <text x="${pad.left - 12}" y="${top + rowH / 2 + 13}" text-anchor="end" fill="#94a3b8" font-size="10">${esc(project.phase)}</text>
        <rect x="${x1}" y="${top + rowH / 2 - 7}" width="${Math.max(6, x2 - x1)}" height="14" rx="7" fill="${RAG_FILL[project.rag]}" opacity=".16" />
        <rect x="${x1}" y="${top + rowH / 2 - 3}" width="${Math.max(6, x2 - x1)}" height="6" rx="3" fill="${RAG_FILL[project.rag]}" opacity=".55" />
        ${diamonds}`;
    })
    .join('');

  const todayX = x(today.getTime());
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Portfolio timeline">
    ${months.join('')}
    ${rows}
    <line x1="${todayX}" x2="${todayX}" y1="${pad.top - 12}" y2="${height - pad.bottom}" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4 3" />
    <text x="${todayX + 4}" y="${pad.top - 14}" fill="#1d4ed8" font-weight="600" font-size="10">TODAY</text>
  </svg>`;
}

/** Single-project milestone track. */
export function milestoneTrack(milestones: Milestone[], start: string, end: string, today = new Date()): string {
  const width = 700;
  const height = 104;
  const pad = { left: 10, right: 10, top: 34 };
  const innerW = width - pad.left - pad.right;
  const from = new Date(start).getTime();
  const to = new Date(end).getTime();
  const span = Math.max(1, to - from);
  const x = (t: number) => pad.left + ((t - from) / span) * innerW;

  const points = milestones
    .map((m, index) => {
      const mx = x(new Date(m.due).getTime());
      const color = m.status === 'done' ? '#16a34a' : m.status === 'at_risk' ? '#f59e0b' : m.status === 'in_progress' ? '#1d4ed8' : '#cbd5e1';
      const labelY = index % 2 === 0 ? height - 8 : height - 22;
      return `<g>
        <line x1="${mx}" x2="${mx}" y1="${pad.top}" y2="${height - 26}" stroke="${color}" stroke-width="1.5" opacity=".45" />
        <circle cx="${mx}" cy="${pad.top}" r="5" fill="${color}" />
        <text x="${mx}" y="${labelY}" text-anchor="middle" font-size="10">${esc(shortDate(m.due))}</text>
      </g>`;
    })
    .join('');

  const todayX = x(today.getTime());
  const inRange = today.getTime() >= from && today.getTime() <= to;

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Milestone dates">
    <line x1="${pad.left}" x2="${width - pad.right}" y1="${pad.top}" y2="${pad.top}" stroke="#e2e8f0" stroke-width="2" />
    ${points}
    ${inRange ? `<line x1="${todayX}" x2="${todayX}" y1="${pad.top - 16}" y2="${height - 22}" stroke="#1d4ed8" stroke-dasharray="4 3" />` : ''}
  </svg>`;
}

export function donut(segments: { label: string; value: number; color: string }[], size = 168): string {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = size / 2 - 12;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const arcs = segments
    .map((segment) => {
      const length = (segment.value / total) * circumference;
      const arc = `<circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="${segment.color}"
        stroke-width="16" stroke-dasharray="${length} ${circumference - length}"
        stroke-dashoffset="${-offset}" transform="rotate(-90 ${size / 2} ${size / 2})" stroke-linecap="butt" />`;
      offset += length;
      return arc;
    })
    .join('');

  return `<svg class="chart" viewBox="0 0 ${size} ${size}" style="max-width:${size}px" role="img" aria-label="Portfolio status split">
    <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="#f1f5f9" stroke-width="16" />
    ${arcs}
    <text x="${size / 2}" y="${size / 2 - 2}" text-anchor="middle" font-size="26" font-weight="700" fill="#0f172a">${total}</text>
    <text x="${size / 2}" y="${size / 2 + 16}" text-anchor="middle" font-size="11" fill="#64748b">projects</text>
  </svg>`;
}

/** 5x5 probability x impact grid with axis labels and the open items counted into each cell. */
export function riskHeatmap(items: RaidItem[]): string {
  const cells: string[] = [];
  for (let impact = 5; impact >= 1; impact--) {
    for (let probability = 1; probability <= 5; probability++) {
      const bucket = items.filter((i) => i.probability === probability && i.impact === impact && i.status !== 'closed');
      const titles = bucket.map((b) => b.title).join(' · ');
      cells.push(
        `<div class="heat-cell" style="background:${severityColor(probability, impact)}" title="${esc(titles)}">
          ${bucket.length || ''}
        </div>`,
      );
    }
  }
  const rows = [5, 4, 3, 2, 1].map((impact) => `<div class="heat-axis">${impact}</div>`).join('');
  const cols = [1, 2, 3, 4, 5].map((probability) => `<div class="heat-axis">${probability}</div>`).join('');
  return `<div class="heat-wrap">
    <div class="heat-y">Impact</div>
    <div class="heat-grid-area">
      <div class="heat-rows">${rows}</div>
      <div class="heat">${cells.join('')}</div>
      <div class="heat-cols">${cols}</div>
      <div class="heat-x">Probability</div>
    </div>
  </div>`;
}

export function miniBars(values: number[], width = 120, height = 28, color = '#1d4ed8'): string {
  const max = Math.max(...values, 1);
  const barW = width / values.length;
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" style="max-width:${width}px" aria-hidden="true">
    ${values
      .map((v, i) => {
        const h = Math.max(1.5, (v / max) * (height - 4));
        return `<rect x="${i * barW + 1}" y="${height - h}" width="${barW - 2}" height="${h}" rx="1.5" fill="${color}" opacity="${v ? 0.85 : 0.15}" />`;
      })
      .join('')}
  </svg>`;
}

/** Two thin bars per month: planned in grey, actual in blue. */
export function dualBar(planned: number, actual: number, width = 46, height = 30): string {
  const max = Math.max(planned, actual, 1);
  const h = (v: number) => Math.max(v > 0 ? 2 : 0, (v / max) * (height - 4));
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" style="max-width:${width}px" aria-hidden="true">
    <rect x="6" y="${height - h(planned)}" width="13" height="${h(planned)}" rx="2" fill="#cbd5e1" />
    <rect x="24" y="${height - h(actual)}" width="13" height="${h(actual)}" rx="2" fill="#1d4ed8" />
  </svg>`;
}
