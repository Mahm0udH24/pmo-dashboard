import type { AppState, Milestone, Project, RaidItem } from './types';
import { daysUntil } from './ui';

export interface ProjectMetrics {
  budget: number;
  actual: number;
  plannedToDate: number;
  variance: number;
  variancePct: number;
  consumedPct: number;
  forecast: number;
  milestoneDone: number;
  milestoneTotal: number;
  openHighRisks: number;
  nextMilestone?: Milestone;
}

export function projectMetrics(project: Project, raid: RaidItem[]): ProjectMetrics {
  const budget = project.budget;
  const actual = project.actual.reduce((a, b) => a + b, 0);

  let lastReported = 0;
  project.actual.forEach((value, index) => {
    if (value > 0) lastReported = index;
  });

  const plannedToDate = project.planned.slice(0, lastReported + 1).reduce((a, b) => a + b, 0);
  const variance = actual - plannedToDate;
  // Forecast at completion on a cost-performance basis: what the budget buys at today's burn rate.
  const forecast = plannedToDate > 0 ? budget * (actual / plannedToDate) : budget;

  const milestoneDone = project.milestones.filter((m) => m.status === 'done').length;
  const nextMilestone = [...project.milestones]
    .filter((m) => m.status !== 'done')
    .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())[0];

  return {
    budget,
    actual,
    plannedToDate,
    variance,
    variancePct: plannedToDate ? (variance / plannedToDate) * 100 : 0,
    consumedPct: budget ? (actual / budget) * 100 : 0,
    forecast,
    milestoneDone,
    milestoneTotal: project.milestones.length,
    openHighRisks: raid.filter((r) => r.projectId === project.id && r.status !== 'closed' && r.probability * r.impact >= 15).length,
    nextMilestone,
  };
}

export function portfolio(state: AppState) {
  const metrics = state.projects.map((project) => ({ project, metrics: projectMetrics(project, state.raid) }));
  const budget = metrics.reduce((sum, m) => sum + m.metrics.budget, 0);
  const actual = metrics.reduce((sum, m) => sum + m.metrics.actual, 0);
  const plannedToDate = metrics.reduce((sum, m) => sum + m.metrics.plannedToDate, 0);
  const forecast = metrics.reduce((sum, m) => sum + m.metrics.forecast, 0);

  const rag = {
    green: state.projects.filter((p) => p.rag === 'green').length,
    amber: state.projects.filter((p) => p.rag === 'amber').length,
    red: state.projects.filter((p) => p.rag === 'red').length,
  };

  const openRaid = state.raid.filter((r) => r.status !== 'closed');
  const highRaid = openRaid.filter((r) => r.probability * r.impact >= 15);

  const milestones = state.projects.flatMap((project) =>
    project.milestones.map((milestone) => ({ milestone, project })),
  );
  const upcoming = milestones
    .filter(({ milestone }) => milestone.status !== 'done' && daysUntil(milestone.due) >= -3)
    .sort((a, b) => new Date(a.milestone.due).getTime() - new Date(b.milestone.due).getTime());

  const overdue = milestones.filter(
    ({ milestone }) => milestone.status !== 'done' && daysUntil(milestone.due) < 0,
  );

  return {
    metrics,
    budget,
    actual,
    plannedToDate,
    forecast,
    variance: actual - plannedToDate,
    consumedPct: budget ? (actual / budget) * 100 : 0,
    rag,
    openRaid,
    highRaid,
    upcoming,
    overdue,
    pendingSignOff: state.deliverables.filter((d) => d.status === 'submitted' || d.status === 'pending'),
  };
}

export const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function sumSeries(projects: Project[], key: 'planned' | 'actual'): number[] {
  return monthLabels.map((_, index) => projects.reduce((sum, project) => sum + project[key][index], 0));
}
