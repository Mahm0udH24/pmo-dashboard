import type { AppState, Deliverable, Milestone, Project, RaidItem } from './types';
import { seed } from './seed';

const KEY = 'northwind-pmo-v2';
type Listener = () => void;

const listeners = new Set<Listener>();
let state: AppState = load();

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed && parsed.version === 2 && Array.isArray(parsed.projects)) return parsed;
    }
  } catch {
    /* corrupt storage falls back to the seed */
  }
  return seed();
}

function persist(): void {
  state = { ...state, updatedAt: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked: the session keeps working in memory */
  }
}

export function getState(): AppState {
  return state;
}

export function subscribe(fn: Listener): void {
  listeners.add(fn);
}

function commit(next: AppState): void {
  state = next;
  persist();
  listeners.forEach((fn) => fn());
}

export function resetDemo(): void {
  commit(seed());
}

export function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export function addProject(input: {
  code: string; name: string; client: string; sponsor: string; manager: string;
  phase: string; rag: Project['rag']; start: string; end: string; budget: number;
}): Project {
  const months = state.year;
  void months;
  const monthly = distribute(input.budget, input.start, input.end);
  const project: Project = {
    id: uid('prj'),
    code: input.code,
    name: input.name,
    client: input.client,
    sponsor: input.sponsor,
    manager: input.manager,
    phase: input.phase,
    rag: input.rag,
    start: input.start,
    end: input.end,
    budget: Math.round(input.budget),
    planned: monthly,
    actual: new Array(12).fill(0),
    milestones: [],
    note: '',
  };
  commit({ ...state, projects: [...state.projects, project] });
  return project;
}

/** Spreads a budget across the months a project is open in the reporting year. */
function distribute(budget: number, start: string, end: string): number[] {
  const year = state.year;
  const out = new Array(12).fill(0);
  const s = new Date(start);
  const e = new Date(end);
  const firstMonth = s.getFullYear() < year ? 0 : s.getMonth();
  const lastMonth = e.getFullYear() > year ? 11 : e.getMonth();
  const months = Math.max(1, lastMonth - firstMonth + 1);
  const per = Math.round(budget / months);
  for (let m = firstMonth; m <= lastMonth; m++) out[m] = per;
  return out;
}

export function logSpend(projectId: string, monthIndex: number, amount: number): void {
  commit({
    ...state,
    projects: state.projects.map((p) =>
      p.id === projectId
        ? { ...p, actual: p.actual.map((v, i) => (i === monthIndex ? Math.max(0, Math.round(amount)) : v)) }
        : p,
    ),
  });
}

export function setProjectRag(projectId: string, rag: Project['rag']): void {
  commit({
    ...state,
    projects: state.projects.map((p) => (p.id === projectId ? { ...p, rag } : p)),
  });
}

export function setProjectNote(projectId: string, note: string): void {
  commit({
    ...state,
    projects: state.projects.map((p) => (p.id === projectId ? { ...p, note } : p)),
  });
}

export function setMilestoneStatus(projectId: string, milestoneId: string, status: Milestone['status']): void {
  commit({
    ...state,
    projects: state.projects.map((p) =>
      p.id === projectId
        ? { ...p, milestones: p.milestones.map((m) => (m.id === milestoneId ? { ...m, status } : m)) }
        : p,
    ),
  });
}

export function addMilestone(projectId: string, milestone: Omit<Milestone, 'id'>): void {
  commit({
    ...state,
    projects: state.projects.map((p) =>
      p.id === projectId ? { ...p, milestones: [...p.milestones, { ...milestone, id: uid('ms') }] } : p,
    ),
  });
}

export function addRaid(item: Omit<RaidItem, 'id'>): void {
  commit({ ...state, raid: [{ ...item, id: uid('raid') }, ...state.raid] });
}

export function setRaidStatus(id: string, status: RaidItem['status']): void {
  commit({ ...state, raid: state.raid.map((r) => (r.id === id ? { ...r, status } : r)) });
}

export function setDeliverableStatus(id: string, status: Deliverable['status'], approver?: string): void {
  commit({
    ...state,
    deliverables: state.deliverables.map((d) =>
      d.id === id
        ? { ...d, status, signedAt: status === 'signed_off' ? new Date().toISOString() : undefined, approver: approver ?? d.approver }
        : d,
    ),
  });
}
