export const demandStatuses = [
  'captured','triage','diagnosis','prioritized','planned','in_progress','validation','documented','delivered','monitored','archived',
] as const;

export const demandTypes = [
  'internal','client','commercial','product','automation','documentation','strategic',
] as const;

export const priorities = ['low','medium','high','critical'] as const;
export const efforts = ['small','medium','large','initiative'] as const;
export const origins = ['team','client','leadership','operations','market','support','other'] as const;

export type DemandStatus = (typeof demandStatuses)[number];
export type DemandType = (typeof demandTypes)[number];
export type Priority = (typeof priorities)[number];
export type Effort = (typeof efforts)[number];

export interface Project { id: string; name: string; description?: string | null; }

export interface Demand {
  id: string;
  title: string;
  description: string;
  origin: string;
  demand_type: DemandType;
  problem: string;
  expected_impact: string;
  priority: Priority;
  effort: Effort;
  status: DemandStatus;
  requester_name: string;
  tags: string[];
  project_id: string;
  created_at?: string;
  updated_at?: string;
  projects?: Project | null;
}
