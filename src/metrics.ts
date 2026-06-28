import type { ChartDatum, DashboardData, Demand, Metric, Validation } from './types';

const normalize = (value?: string | null) => (value ?? 'Unspecified').toString().trim().toLowerCase();
const hasStatus = (value: string | undefined, terms: string[]) => terms.some((term) => normalize(value).includes(term));
const activeDemand = (d: Demand) => !hasStatus(d.status, ['delivered', 'done', 'closed', 'cancelled', 'canceled', 'rejected']);
const pendingValidation = (v: Validation) => hasStatus(v.status, ['pending', 'waiting', 'requested', 'open']) || !v.status;

export function groupBy<T extends object>(rows: T[], field: string): ChartDatum[] {
  const counts = rows.reduce<Record<string, number>>((acc, row) => {
    const raw = (row as Record<string, unknown>)[field];
    const key = typeof raw === 'string' && raw.trim() ? raw.trim() : 'Unspecified';
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

export function validationPhase(v: Validation) {
  return v.e3i_phase || v.phase || 'Unspecified';
}

export function buildMetrics(data: DashboardData): Metric[] {
  const activeDemands = data.demands.filter(activeDemand);
  const triage = data.demands.filter((d) => hasStatus(d.status, ['triage', 'intake', 'new']));
  const blocked = data.demands.filter((d) => d.blocked || hasStatus(d.status, ['blocked', 'impediment']));
  const delivered = data.demands.filter((d) => hasStatus(d.status, ['delivered', 'done', 'closed']));
  const projectsInProgress = data.projects.filter((p) => hasStatus(p.status, ['progress', 'active', 'execution', 'doing']));
  const pending = data.validations.filter(pendingValidation);
  const criticalRisks = data.risks.filter((r) => hasStatus(r.severity || r.level, ['critical', 'high']) && !hasStatus(r.status, ['closed', 'mitigated', 'resolved']));

  return [
    { label: 'Total active demands', value: activeDemands.length, insight: `${triage.length} need intake attention; ${blocked.length} are blocked.`, accent: 'blue' },
    { label: 'Demands in triage', value: triage.length, insight: triage.length ? 'Prioritize qualification to protect flow.' : 'No demand is waiting in triage.', accent: 'gold' },
    { label: 'Projects in progress', value: projectsInProgress.length, insight: `${Math.round((projectsInProgress.length / Math.max(data.projects.length, 1)) * 100)}% of projects are actively moving.`, accent: 'green' },
    { label: 'Blocked demands', value: blocked.length, insight: blocked.length ? 'Executive unblock decisions required.' : 'No persisted demand is currently blocked.', accent: 'red' },
    { label: 'Pending validations', value: pending.length, insight: pending.length ? 'Validation queue can delay phase transitions.' : 'Validation queue is clear.', accent: 'purple' },
    { label: 'Generated documents', value: data.documents.length, insight: 'Documents available from persisted records.', accent: 'blue' },
    { label: 'Critical risks', value: criticalRisks.length, insight: criticalRisks.length ? 'Escalate owners and mitigation dates.' : 'No open critical/high risk recorded.', accent: 'red' },
    { label: 'Delivered demands', value: delivered.length, insight: `${Math.round((delivered.length / Math.max(data.demands.length, 1)) * 100)}% of total demand has been delivered.`, accent: 'green' },
  ];
}

export function isEmpty(data: DashboardData) {
  return !data.demands.length && !data.projects.length && !data.validations.length && !data.documents.length && !data.risks.length;
}
