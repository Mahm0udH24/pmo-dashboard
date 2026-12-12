import './style.css';
import { getState, subscribe, addProject, addRaid, addMilestone, logSpend, setMilestoneStatus, setProjectRag, setProjectNote, setRaidStatus, setDeliverableStatus, resetDemo } from './store';
import { overviewView } from './views/overview';
import { projectsView, projectView } from './views/projects';
import { raidView, raidFormOptions } from './views/raid';
import { deliverablesView } from './views/deliverables';
import { reportView, reportMarkdown } from './views/report';
import { openModal, toast } from './ui';
import { monthLabels } from './selectors';

const app = document.querySelector<HTMLDivElement>('#app')!;

const NAV = [
  { href: '#/overview', label: 'Portfolio', icon: '▦' },
  { href: '#/projects', label: 'Projects', icon: '◧' },
  { href: '#/raid', label: 'RAID log', icon: '⚠' },
  { href: '#/deliverables', label: 'Deliverables', icon: '✓' },
  { href: '#/report', label: 'Status report', icon: '✎' },
];

app.innerHTML = `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">N</div>
        <div>
          <div class="brand-name">Northwind PMO</div>
          <div class="brand-sub">Delivery office</div>
        </div>
      </div>
      <nav class="nav">
        <div class="nav-label">Workspace</div>
        ${NAV.map((item) => `<a href="${item.href}" data-nav="${item.href}"><span class="ico">${item.icon}</span>${item.label}</a>`).join('')}
      </nav>
      <div class="sidebar-foot">
        Seeded demonstration data.<br />Changes are saved in this browser only.
      </div>
    </aside>
    <div class="main">
      <header class="topbar">
        <span class="crumb" id="crumb">Portfolio</span>
        <span class="chip blue">Demo data</span>
        <div class="spacer"></div>
        <span class="tiny muted" id="updated"></span>
        <button class="btn btn-sm" data-action="reset-demo">Reset demo data</button>
      </header>
      <div id="view"></div>
    </div>
  </div>`;

function route(): { name: string; param?: string; query: URLSearchParams } {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, search] = raw.split('?');
  const segments = path.split('/').filter(Boolean);
  return { name: segments[0] || 'overview', param: segments[1], query: new URLSearchParams(search ?? '') };
}

function render(): void {
  const { name, param, query } = route();
  const view = document.querySelector<HTMLDivElement>('#view')!;
  const state = getState();

  if (name === 'projects') view.innerHTML = projectsView(state);
  else if (name === 'project') view.innerHTML = projectView(state, param ?? '');
  else if (name === 'raid')
    view.innerHTML = raidView(state, {
      type: query.get('type') ?? undefined,
      status: query.get('status') ?? undefined,
      project: query.get('project') ?? undefined,
    });
  else if (name === 'deliverables') view.innerHTML = deliverablesView(state);
  else if (name === 'report') view.innerHTML = reportView(state);
  else view.innerHTML = overviewView(state);

  const activeHref = name === 'project' ? '#/projects' : `#/${name}`;
  document.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === activeHref);
  });

  const labels: Record<string, string> = {
    overview: 'Portfolio',
    projects: 'Projects',
    project: 'Project detail',
    raid: 'RAID log',
    deliverables: 'Deliverables',
    report: 'Status report',
  };
  document.querySelector('#crumb')!.textContent = labels[name] ?? 'Portfolio';
  document.querySelector('#updated')!.textContent = `Updated ${new Date(state.updatedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
  window.scrollTo({ top: 0 });
}

/* ---------- forms ---------- */

function projectForm(): string {
  return `
    <div class="form-grid">
      <div class="field"><label>Project code</label><input class="input" name="code" required placeholder="PRJ-120" value="PRJ-${Math.floor(Math.random() * 900 + 120)}" /></div>
      <div class="field"><label>Project name</label><input class="input" name="name" required placeholder="Warehouse automation" /></div>
      <div class="field"><label>Client</label><input class="input" name="client" required placeholder="Delta Foods" /></div>
      <div class="field"><label>Sponsor</label><input class="input" name="sponsor" placeholder="Name, role" /></div>
      <div class="field"><label>Delivery manager</label><input class="input" name="manager" value="Mahmoud Hamdy" /></div>
      <div class="field"><label>Phase</label>
        <select class="select" name="phase">
          <option>Initiation</option><option>Design</option><option>Build</option><option>UAT</option><option>Transition</option><option>Closing</option>
        </select>
      </div>
      <div class="field"><label>Status</label>
        <select class="select" name="rag"><option value="green">On track</option><option value="amber">Watch</option><option value="red">Off track</option></select>
      </div>
      <div class="field"><label>Approved budget (EGP, thousands)</label><input class="input" name="budget" type="number" min="1" step="10" value="1200" required /></div>
      <div class="field"><label>Start</label><input class="input" name="start" type="date" value="${new Date().toISOString().slice(0, 10)}" required /></div>
      <div class="field"><label>Target end</label><input class="input" name="end" type="date" value="2027-06-30" required /></div>
    </div>`;
}

function riskForm(projectId?: string): string {
  const state = getState();
  return `
    <div class="form-grid">
      <div class="field span-2"><label>Project</label><select class="select" name="projectId">${raidFormOptions(state, projectId)}</select></div>
      <div class="field"><label>Type</label>
        <select class="select" name="type"><option value="risk">Risk</option><option value="assumption">Assumption</option><option value="issue">Issue</option><option value="dependency">Dependency</option></select>
      </div>
      <div class="field"><label>Owner</label><input class="input" name="owner" placeholder="Who owns the action" required /></div>
      <div class="field span-2"><label>Title</label><input class="input" name="title" required placeholder="Short, specific statement" /></div>
      <div class="field span-2"><label>Detail</label><textarea class="textarea" name="detail" placeholder="Impact, mitigation, what is being done"></textarea></div>
      <div class="field"><label>Probability (1-5)</label><input class="input" name="probability" type="number" min="1" max="5" value="3" /></div>
      <div class="field"><label>Impact (1-5)</label><input class="input" name="impact" type="number" min="1" max="5" value="3" /></div>
      <div class="field"><label>Status</label>
        <select class="select" name="status"><option value="open">Open</option><option value="mitigating">Mitigating</option></select>
      </div>
      <div class="field"><label>Action due</label><input class="input" name="due" type="date" value="${new Date(Date.now() + 14 * 86_400_000).toISOString().slice(0, 10)}" /></div>
    </div>`;
}

function milestoneForm(): string {
  return `
    <div class="form-grid">
      <div class="field span-2"><label>Milestone</label><input class="input" name="name" required placeholder="UAT exit" /></div>
      <div class="field"><label>Due</label><input class="input" name="due" type="date" value="${new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 10)}" required /></div>
      <div class="field"><label>Owner</label><input class="input" name="owner" placeholder="Who is accountable" /></div>
      <div class="field span-2"><label>Status</label>
        <select class="select" name="status"><option value="planned">Planned</option><option value="in_progress">In progress</option><option value="at_risk">At risk</option></select>
      </div>
    </div>`;
}

function spendForm(projectId: string): string {
  const state = getState();
  const project = state.projects.find((p) => p.id === projectId);
  return `
    <div class="form-grid">
      <div class="field"><label>Month</label>
        <select class="select" name="month">
          ${monthLabels.map((label, index) => `<option value="${index}" ${project && project.actual[index] > 0 ? 'selected' : ''}>${label} ${state.year}</option>`).join('')}
        </select>
      </div>
      <div class="field"><label>Actual spend (EGP, thousands)</label><input class="input" name="amount" type="number" min="0" step="5" value="${project ? Math.round(project.actual[new Date().getMonth()] || project.planned[new Date().getMonth()]) : 100}" /></div>
    </div>`;
}

/* ---------- events ---------- */

document.addEventListener('click', (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'add-project') {
    openModal({
      title: 'New project',
      body: projectForm(),
      submitLabel: 'Add project',
      onSubmit: (data) => {
        const code = String(data.get('code') || '').trim();
        const name = String(data.get('name') || '').trim();
        if (!code || !name) {
          toast('A project needs a code and a name.');
          return;
        }
        const project = addProject({
          code,
          name,
          client: String(data.get('client') || 'Internal'),
          sponsor: String(data.get('sponsor') || ''),
          manager: String(data.get('manager') || 'Mahmoud Hamdy'),
          phase: String(data.get('phase') || 'Initiation'),
          rag: (String(data.get('rag')) as 'green' | 'amber' | 'red') || 'green',
          start: String(data.get('start')),
          end: String(data.get('end')),
          budget: Number(data.get('budget') || 0),
        });
        location.hash = `#/project/${project.id}`;
        toast('Project added to the portfolio.');
      },
    });
    return;
  }

  if (action === 'add-risk') {
    const projectId = target.dataset.project;
    openModal({
      title: 'Log a RAID item',
      body: riskForm(projectId),
      submitLabel: 'Log item',
      onSubmit: (data) => {
        const title = String(data.get('title') || '').trim();
        if (!title) {
          toast('Give the item a title.');
          return;
        }
        addRaid({
          projectId: String(data.get('projectId')),
          type: (String(data.get('type')) as 'risk') || 'risk',
          title,
          detail: String(data.get('detail') || ''),
          owner: String(data.get('owner') || 'Unassigned'),
          probability: Math.min(5, Math.max(1, Number(data.get('probability') || 3))),
          impact: Math.min(5, Math.max(1, Number(data.get('impact') || 3))),
          status: (String(data.get('status')) as 'open') || 'open',
          raised: new Date().toISOString(),
          due: String(data.get('due') || new Date().toISOString().slice(0, 10)),
        });
        toast('RAID item logged.');
      },
    });
    return;
  }

  if (action === 'add-milestone') {
    const projectId = target.dataset.project!;
    openModal({
      title: 'Add milestone',
      body: milestoneForm(),
      submitLabel: 'Add milestone',
      onSubmit: (data) => {
        const name = String(data.get('name') || '').trim();
        if (!name) {
          toast('Give the milestone a name.');
          return;
        }
        addMilestone(projectId, {
          name,
          due: String(data.get('due')),
          owner: String(data.get('owner') || 'M. Hamdy'),
          status: (String(data.get('status')) as 'planned') || 'planned',
        });
        toast('Milestone added.');
      },
    });
    return;
  }

  if (action === 'log-spend') {
    const projectId = target.dataset.project!;
    openModal({
      title: 'Log actual spend',
      body: spendForm(projectId),
      submitLabel: 'Save',
      onSubmit: (data) => {
        logSpend(projectId, Number(data.get('month')), Number(data.get('amount')));
        toast('Spend updated and the burn chart recalculated.');
      },
    });
    return;
  }

  if (action === 'save-note') {
    const projectId = target.dataset.project!;
    const note = document.querySelector<HTMLTextAreaElement>('#project-note')?.value ?? '';
    setProjectNote(projectId, note);
    toast('Note saved. It now appears in the status report.');
    return;
  }

  if (action === 'raid-status') {
    setRaidStatus(target.dataset.id!, target.dataset.status as 'open' | 'closed');
    toast('RAID item updated.');
    return;
  }

  if (action === 'deliverable-status') {
    setDeliverableStatus(target.dataset.id!, target.dataset.status as 'submitted');
    toast('Deliverable updated.');
    return;
  }

  if (action === 'reset-demo') {
    if (window.confirm('Reset all changes and restore the seeded demonstration data?')) {
      resetDemo();
      toast('Demo data restored.');
    }
    return;
  }

  if (action === 'print') {
    window.print();
    return;
  }

  if (action === 'download-report') {
    const blob = new Blob([reportMarkdown(getState())], { type: 'text/markdown' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `portfolio-status-${new Date().toISOString().slice(0, 10)}.md`;
    link.click();
    URL.revokeObjectURL(link.href);
    toast('Report downloaded.');
  }
});

document.addEventListener('change', (event) => {
  const target = (event.target as HTMLElement).closest<HTMLSelectElement>('select[data-action]');
  if (!target) return;

  if (target.dataset.action === 'milestone-status') {
    setMilestoneStatus(target.dataset.project!, target.dataset.milestone!, target.value as 'done');
    toast('Milestone status updated.');
  }
  if (target.dataset.action === 'set-rag') {
    setProjectRag(target.dataset.project!, target.value as 'green');
    toast('Project status updated.');
  }
});

/* ---------- boot ---------- */

subscribe(render);
window.addEventListener('hashchange', render);
render();

// Keep the report's "week ending" line and relative dates honest if the tab stays open.
setInterval(render, 5 * 60 * 1000);

