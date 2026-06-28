import { loadDashboardData } from './data';
import { buildMetrics, groupBy, isEmpty, validationPhase } from './metrics';
import { isSupabaseConfigured } from './supabase';
import type { ChartDatum, DashboardData, Metric } from './types';
import './styles.css';

const root = document.querySelector<HTMLDivElement>('#root')!;
const emptyData: DashboardData = { demands: [], projects: [], validations: [], documents: [], risks: [] };
const escapeHtml = (value: string) => value.replace(/[&<>\"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;' })[char]!);

function metricCard(metric: Metric) {
  return `<article class="metric metric-${metric.accent}"><span>${escapeHtml(metric.label)}</span><strong>${metric.value.toLocaleString()}</strong><p>${escapeHtml(metric.insight)}</p></article>`;
}

function chartCard(title: string, subtitle: string, data: ChartDatum[], variant = 'bar') {
  const max = Math.max(...data.map((item) => item.value), 1);
  const rows = data.map((item, index) => `<div class="bar-row"><span>${escapeHtml(item.name)}</span><div class="bar-track"><i style="width:${Math.max((item.value / max) * 100, 6)}%;background:var(--chart-${(index % 6) + 1})"></i></div><strong>${item.value}</strong></div>`).join('');
  return `<section class="chart-card chart-${variant}"><div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(subtitle)}</p></div>${data.length ? `<div class="chart-bars" role="img" aria-label="${escapeHtml(title)}">${rows}</div>` : '<div class="chart-empty">No persisted records yet for this view.</div>'}</section>`;
}

function render(data = emptyData, loading = false) {
  const metrics = buildMetrics(data);
  const charts = {
    demandStatus: groupBy(data.demands, 'status'),
    demandType: groupBy(data.demands, 'type'),
    projectStatus: groupBy(data.projects, 'status'),
    validationPhase: groupBy(data.validations.map((v) => ({ phase: validationPhase(v) })), 'phase'),
  };
  const blocked = metrics.find((m) => m.label === 'Blocked demands')?.value;
  root.innerHTML = `<main class="dashboard"><header class="hero"><div><p class="eyebrow">E3I Executive Command Center</p><h1>Demand and project health at a glance</h1><p>Live Supabase data translated into decision-ready signals for intake, delivery, validation, documentation, and risk.</p></div><div class="hero-badge"><span>✓</span> ${isSupabaseConfigured ? 'Supabase connected' : 'Supabase env needed'}</div></header>${loading ? '<div class="loading"><span class="spin">◌</span> Loading persisted portfolio data…</div>' : `${!isSupabaseConfigured ? '<aside class="notice"><span>!</span> Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to read persisted dashboard data.</aside>' : ''}${isEmpty(data) ? '<section class="empty-state"><span class="icon">◇</span><h2>No executive data yet</h2><p>Connect Supabase and add demands, projects, validations, documents, and risks to populate the command center with live portfolio health.</p></section>' : ''}<section class="metrics">${metrics.map(metricCard).join('')}</section><section class="insight-strip"><span>▣</span><div><strong>Executive insight</strong><p>${blocked ? 'Resolve blocked demand decisions before adding more intake volume.' : 'Portfolio flow is healthy where persisted records show no blocked demand.'}</p></div></section><section class="charts">${chartCard('Demands by status', 'Portfolio flow from intake through delivery.', charts.demandStatus)}${chartCard('Demands by type', 'Demand mix shaping capacity planning.', charts.demandType, 'pie')}${chartCard('Projects by status', 'Delivery execution health across persisted projects.', charts.projectStatus, 'area')}${chartCard('Validations by E3I phase', 'Governance load across phase gates.', charts.validationPhase)}</section>`}</main>`;
}

render(emptyData, true);
loadDashboardData().then((data) => render(data)).catch(() => render(emptyData));
