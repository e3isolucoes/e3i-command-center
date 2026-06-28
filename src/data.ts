import { selectAll } from './supabase';
import type { DashboardData, Demand, DocumentRow, Project, Risk, Validation } from './types';

export async function loadDashboardData(): Promise<DashboardData> {
  const [demands, projects, validations, documents, risks] = await Promise.all([
    selectAll<Demand>('demands'),
    selectAll<Project>('projects'),
    selectAll<Validation>('validations'),
    selectAll<DocumentRow>('documents'),
    selectAll<Risk>('risks'),
  ]);

  return { demands, projects, validations, documents, risks };
}
