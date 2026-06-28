import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createDemand, fetchDemand, fetchDemands, fetchProjects, updateDemand } from './api';
import { demandSchema, joinTags, type DemandFormValues } from './schema';
import { demandStatuses, demandTypes, efforts, origins, priorities, type Demand, type Project } from './types';
import { isSupabaseConfigured } from './supabase';
import './styles.css';

type View = { name: 'list' } | { name: 'new' } | { name: 'detail'; id: string } | { name: 'edit'; id: string };
const labels: Record<string, string> = { captured:'Captured', triage:'Triage', diagnosis:'Diagnosis', prioritized:'Prioritized', planned:'Planned', in_progress:'In progress', validation:'Validation', documented:'Documented', delivered:'Delivered', monitored:'Monitored', archived:'Archived', internal:'Internal', client:'Client-related', commercial:'Commercial', product:'Product-related', automation:'Automation-related', documentation:'Documentation-related', strategic:'Strategic', low:'Low', medium:'Medium', high:'High', critical:'Critical', small:'Small', large:'Large', initiative:'Initiative', team:'Team', leadership:'Leadership', operations:'Operations', market:'Market', support:'Support', other:'Other' };
const emptyForm: DemandFormValues = { title:'', description:'', origin:'team', demand_type:'internal', problem:'', expected_impact:'', priority:'medium', effort:'medium', status:'captured', requester_name:'', tags:'', project_id:'' };

function App() {
  const [view, setView] = useState<View>({ name: 'list' });
  const [demands, setDemands] = useState<Demand[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [filters, setFilters] = useState({ search: '', status: '', type: '', projectId: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true); setError('');
    try {
      const [projectRows, demandRows] = await Promise.all([fetchProjects(), fetchDemands(filters)]);
      setProjects(projectRows); setDemands(demandRows);
    } catch (err) { setError(err instanceof Error ? err.message : 'Could not load demands.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, [filters.status, filters.type, filters.projectId]);
  const phaseSummary = useMemo(() => demandStatuses.map((status) => ({ status, count: demands.filter((d) => d.status === status).length })), [demands]);
  const selectedDemand = view.name === 'detail' || view.name === 'edit' ? demands.find((d) => d.id === view.id) : undefined;

  async function refreshSearch() { await load(); }
  async function saved(demand: Demand) { await load(); setView({ name: 'detail', id: demand.id }); }

  return <main className="shell">
    <header className="hero"><div><p className="eyebrow">E3I Command Center</p><h1>Demands</h1><p>Capture, diagnose, prioritize and deliver the business requests that move the organization forward.</p></div><button onClick={() => setView({ name: 'new' })}>New demand</button></header>
    {!isSupabaseConfigured && <section className="notice">Connect Supabase by setting <strong>VITE_SUPABASE_URL</strong> and <strong>VITE_SUPABASE_ANON_KEY</strong>. The module is ready to persist to the <code>demands</code> and <code>projects</code> tables.</section>}
    {error && <section className="error">{error}</section>}
    <section className="summary">{phaseSummary.map(({ status, count }) => <div key={status}><strong>{count}</strong><span>{labels[status]}</span></div>)}</section>
    {view.name === 'list' && <DemandList demands={demands} projects={projects} filters={filters} setFilters={setFilters} onSearch={refreshSearch} loading={loading} open={(id) => setView({ name: 'detail', id })} />}
    {view.name === 'new' && <DemandForm projects={projects} title="Create a new demand" onCancel={() => setView({ name: 'list' })} onSubmit={(values) => createDemand(values).then(saved)} />}
    {view.name === 'detail' && <DemandDetail demand={selectedDemand} id={view.id} onLoaded={(d) => setDemands((rows) => rows.some((r) => r.id === d.id) ? rows.map((r) => r.id === d.id ? d : r) : [d, ...rows])} onBack={() => setView({ name: 'list' })} onEdit={() => setView({ name: 'edit', id: view.id })} />}
    {view.name === 'edit' && selectedDemand && <DemandForm projects={projects} title="Edit demand" initial={selectedDemand} onCancel={() => setView({ name: 'detail', id: view.id })} onSubmit={(values) => updateDemand(view.id, values).then(saved)} />}
  </main>;
}

function DemandList({ demands, projects, filters, setFilters, onSearch, loading, open }: { demands: Demand[]; projects: Project[]; filters: { search: string; status: string; type: string; projectId: string }; setFilters: (f: { search: string; status: string; type: string; projectId: string }) => void; onSearch: () => void; loading: boolean; open: (id: string) => void }) {
  return <section className="card"><div className="filters"><input placeholder="Search title, description or requester" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && onSearch()} /><select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}><option value="">All statuses</option>{demandStatuses.map((s) => <option key={s} value={s}>{labels[s]}</option>)}</select><select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}><option value="">All types</option>{demandTypes.map((t) => <option key={t} value={t}>{labels[t]}</option>)}</select><select value={filters.projectId} onChange={(e) => setFilters({ ...filters, projectId: e.target.value })}><option value="">All projects</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select><button onClick={onSearch}>Search</button></div>{loading ? <p>Loading demands…</p> : <div className="grid">{demands.map((d) => <article className="demand" key={d.id} onClick={() => open(d.id)}><div><span className="pill">{labels[d.status]}</span><span className="pill muted">{labels[d.demand_type]}</span></div><h3>{d.title}</h3><p>{d.problem}</p><footer><span>{labels[d.priority]} priority</span><span>{d.projects?.name ?? 'Project linked'}</span></footer></article>)}</div>}{!loading && demands.length === 0 && <p>No demands match these filters.</p>}</section>;
}

function DemandForm({ title, projects, initial, onCancel, onSubmit }: { title: string; projects: Project[]; initial?: Demand; onCancel: () => void; onSubmit: (values: DemandFormValues) => Promise<unknown> }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<DemandFormValues>({ resolver: zodResolver(demandSchema), values: initial ? { ...initial, tags: joinTags(initial.tags) } : emptyForm });
  const field = (name: keyof DemandFormValues, label: string, node: ReactNode) => <label>{label}{node}<small>{errors[name]?.message}</small></label>;
  return <section className="card"><h2>{title}</h2><form className="form" onSubmit={handleSubmit(onSubmit)}>{field('title','Demand title',<input {...register('title')} placeholder="Example: Reduce manual onboarding handoffs" />)}{field('description','What is being requested?',<textarea {...register('description')} />)}<div className="two">{field('requester_name','Requester',<input {...register('requester_name')} />)}{field('project_id','Linked project',<select {...register('project_id')}><option value="">Choose a project</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>)}</div><div className="four">{field('origin','Origin',<select {...register('origin')}>{origins.map((v) => <option key={v} value={v}>{labels[v]}</option>)}</select>)}{field('demand_type','Demand type',<select {...register('demand_type')}>{demandTypes.map((v) => <option key={v} value={v}>{labels[v]}</option>)}</select>)}{field('priority','Priority',<select {...register('priority')}>{priorities.map((v) => <option key={v} value={v}>{labels[v]}</option>)}</select>)}{field('effort','Effort',<select {...register('effort')}>{efforts.map((v) => <option key={v} value={v}>{labels[v]}</option>)}</select>)}</div>{field('problem','Business problem',<textarea {...register('problem')} />)}{field('expected_impact','Expected impact',<textarea {...register('expected_impact')} />)}<div className="two">{field('status','E3I phase status',<select {...register('status')}>{demandStatuses.map((v) => <option key={v} value={v}>{labels[v]}</option>)}</select>)}{field('tags','Tags',<input {...register('tags')} placeholder="onboarding, revenue, client experience" />)}</div><div className="actions"><button type="button" className="secondary" onClick={onCancel}>Cancel</button><button disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save demand'}</button></div></form></section>;
}

function DemandDetail({ demand, id, onLoaded, onBack, onEdit }: { demand?: Demand; id: string; onLoaded: (d: Demand) => void; onBack: () => void; onEdit: () => void }) {
  useEffect(() => { if (!demand) void fetchDemand(id).then((d) => d && onLoaded(d)); }, [demand, id, onLoaded]);
  if (!demand) return <section className="card">Loading demand…</section>;
  return <section className="card detail"><button className="link" onClick={onBack}>← Back to demands</button><div className="detail-head"><div><span className="pill">{labels[demand.status]}</span><h2>{demand.title}</h2><p>{demand.description}</p></div><button onClick={onEdit}>Edit demand</button></div><dl><dt>Linked project</dt><dd>{demand.projects?.name ?? demand.project_id}</dd><dt>Requester</dt><dd>{demand.requester_name}</dd><dt>Type</dt><dd>{labels[demand.demand_type]}</dd><dt>Origin</dt><dd>{labels[demand.origin] ?? demand.origin}</dd><dt>Priority</dt><dd>{labels[demand.priority]}</dd><dt>Effort</dt><dd>{labels[demand.effort]}</dd><dt>Problem</dt><dd>{demand.problem}</dd><dt>Expected impact</dt><dd>{demand.expected_impact}</dd><dt>Tags</dt><dd>{demand.tags.map((t) => <span className="pill muted" key={t}>{t}</span>)}</dd></dl></section>;
}

export default App;
