export type Demand = { id: string; title?: string; status?: string; type?: string; phase?: string; blocked?: boolean; delivered_at?: string | null; created_at?: string; updated_at?: string };
export type Project = { id: string; name?: string; status?: string; demand_id?: string; created_at?: string; updated_at?: string };
export type Validation = { id: string; status?: string; phase?: string; e3i_phase?: string; created_at?: string; updated_at?: string };
export type DocumentRow = { id: string; created_at?: string; generated_at?: string | null; status?: string };
export type Risk = { id: string; severity?: string; level?: string; status?: string; created_at?: string };
export type DashboardData = { demands: Demand[]; projects: Project[]; validations: Validation[]; documents: DocumentRow[]; risks: Risk[] };
export type Metric = { label: string; value: number; insight: string; accent: 'blue' | 'gold' | 'green' | 'red' | 'purple' };
export type ChartDatum = { name: string; value: number };
