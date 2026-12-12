import type { Deliverable, MilestoneStatus, Rag, RaidStatus, RaidType } from './types';

export const esc = (value: unknown): string =>
  String(value ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string),
  );

/** Figures are held in thousands of the reporting currency. */
export function money(k: number): string {
  const value = Math.abs(k);
  if (value >= 1000) return `EGP ${(k / 1000).toFixed(value >= 10000 ? 1 : 2)}m`;
  return `EGP ${Math.round(k)}k`;
}

export function moneyShort(k: number): string {
  const value = Math.abs(k);
  if (value >= 1000) return `${(k / 1000).toFixed(1)}m`;
  return `${Math.round(k)}k`;
}

export const pct = (n: number): string => `${Math.round(n)}%`;

export function fmtDate(iso: string): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function shortDate(iso: string): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

export function daysUntil(iso: string, from = new Date()): number {
  const a = new Date(iso).setHours(0, 0, 0, 0);
  const b = new Date(from).setHours(0, 0, 0, 0);
  return Math.round((a - b) / 86_400_000);
}

export function relativeDays(iso: string): string {
  const d = daysUntil(iso);
  if (d === 0) return 'today';
  if (d === 1) return 'tomorrow';
  if (d > 1) return `in ${d} days`;
  return `${Math.abs(d)} days ago`;
}

export const ragChip = (rag: Rag): string => {
  const label = rag === 'green' ? 'On track' : rag === 'amber' ? 'Watch' : 'Off track';
  return `<span class="chip ${rag}"><span class="dot"></span>${label}</span>`;
};

const milestoneLabels: Record<MilestoneStatus, [string, string]> = {
  done: ['Done', 'green'],
  in_progress: ['In progress', 'blue'],
  at_risk: ['At risk', 'amber'],
  planned: ['Planned', 'plain'],
};

export const milestoneChip = (status: MilestoneStatus): string => {
  const [label, tone] = milestoneLabels[status];
  return `<span class="chip ${tone}">${label}</span>`;
};

const deliverableLabels: Record<Deliverable['status'], [string, string]> = {
  pending: ['Awaiting submission', 'plain'],
  submitted: ['In review', 'blue'],
  signed_off: ['Signed off', 'green'],
  rejected: ['Returned', 'red'],
};

export const deliverableChip = (status: Deliverable['status']): string => {
  const [label, tone] = deliverableLabels[status];
  return `<span class="chip ${tone}">${label}</span>`;
};

const raidStatusLabels: Record<RaidStatus, [string, string]> = {
  open: ['Open', 'red'],
  mitigating: ['Mitigating', 'amber'],
  closed: ['Closed', 'green'],
};

export const raidStatusChip = (status: RaidStatus): string => {
  const [label, tone] = raidStatusLabels[status];
  return `<span class="chip ${tone}">${label}</span>`;
};

export const raidTypeLabel: Record<RaidType, string> = {
  risk: 'Risk',
  assumption: 'Assumption',
  issue: 'Issue',
  dependency: 'Dependency',
};

export function severity(probability: number, impact: number): 'low' | 'medium' | 'high' {
  const score = probability * impact;
  if (score >= 15) return 'high';
  if (score >= 8) return 'medium';
  return 'low';
}

export function severityColor(probability: number, impact: number): string {
  const s = severity(probability, impact);
  return s === 'high' ? '#fecaca' : s === 'medium' ? '#fde68a' : '#dcfce7';
}

let toastTimer: number | undefined;
export function toast(message: string): void {
  document.querySelector('.toast')?.remove();
  const node = document.createElement('div');
  node.className = 'toast';
  node.textContent = message;
  document.body.appendChild(node);
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => node.remove(), 2600);
}

interface ModalOptions {
  title: string;
  body: string;
  submitLabel?: string;
  onSubmit: (data: FormData, close: () => void) => void;
}

export function openModal({ title, body, submitLabel = 'Save', onSubmit }: ModalOptions): void {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head">
        <h2>${esc(title)}</h2>
        <button class="btn btn-ghost btn-sm" data-close aria-label="Close">✕</button>
      </div>
      <form>
        <div class="modal-body">${body}</div>
        <div class="modal-foot">
          <button type="button" class="btn" data-close>Cancel</button>
          <button type="submit" class="btn btn-primary">${esc(submitLabel)}</button>
        </div>
      </form>
    </div>`;

  const close = () => backdrop.remove();
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
  });
  backdrop.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
  backdrop.querySelector('form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    onSubmit(new FormData(event.target as HTMLFormElement), close);
  });
  document.body.appendChild(backdrop);
  (backdrop.querySelector('input, select, textarea') as HTMLElement | null)?.focus();
}
