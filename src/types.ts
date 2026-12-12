export type Rag = 'green' | 'amber' | 'red';
export type MilestoneStatus = 'done' | 'in_progress' | 'at_risk' | 'planned';
export type RaidType = 'risk' | 'assumption' | 'issue' | 'dependency';
export type RaidStatus = 'open' | 'mitigating' | 'closed';
export type DeliverableStatus = 'pending' | 'submitted' | 'signed_off' | 'rejected';

export interface Milestone {
  id: string;
  name: string;
  due: string;            // ISO date
  status: MilestoneStatus;
  owner: string;
}

export interface RaidItem {
  id: string;
  projectId: string;
  type: RaidType;
  title: string;
  detail: string;
  owner: string;
  probability: number;    // 1-5
  impact: number;         // 1-5
  status: RaidStatus;
  raised: string;         // ISO date
  due: string;            // ISO date, mitigation or decision date
}

export interface Deliverable {
  id: string;
  projectId: string;
  name: string;
  due: string;
  status: DeliverableStatus;
  approver: string;
  signedAt?: string;
}

export interface Project {
  id: string;
  code: string;
  name: string;
  client: string;
  sponsor: string;
  manager: string;
  phase: string;
  rag: Rag;
  start: string;
  end: string;
  budget: number;         // approved budget, thousands of EGP
  planned: number[];      // 12 monthly figures for 2026, thousands of EGP
  actual: number[];       // 12 monthly figures for 2026, thousands of EGP
  milestones: Milestone[];
  note: string;
}

export interface AppState {
  version: number;
  currency: string;
  year: number;
  projects: Project[];
  raid: RaidItem[];
  deliverables: Deliverable[];
  updatedAt: string;
}
