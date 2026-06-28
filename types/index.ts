export type UUID = string;
export type ISODateString = string;

export type ProjectStatus = 'planned' | 'active' | 'paused' | 'completed' | 'archived';
export type DemandStatus = 'draft' | 'submitted' | 'in_review' | 'approved' | 'rejected' | 'implemented';
export type ValidationStatus = 'pending' | 'passed' | 'failed' | 'waived';
export type DocumentStatus = 'draft' | 'published' | 'archived';
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type DecisionStatus = 'proposed' | 'accepted' | 'rejected' | 'superseded';
export type TaskStatus = 'todo' | 'in_progress' | 'blocked' | 'done' | 'cancelled';

export interface Project {
  id: UUID;
  name: string;
  description: string | null;
  status: ProjectStatus;
  ownerId: UUID | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Demand {
  id: UUID;
  projectId: UUID;
  title: string;
  description: string | null;
  status: DemandStatus;
  priority: number | null;
  requesterId: UUID | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Validation {
  id: UUID;
  demandId: UUID;
  summary: string;
  status: ValidationStatus;
  validatedBy: UUID | null;
  validatedAt: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Document {
  id: UUID;
  projectId: UUID | null;
  demandId: UUID | null;
  title: string;
  description: string | null;
  storagePath: string;
  mimeType: string | null;
  status: DocumentStatus;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Risk {
  id: UUID;
  projectId: UUID;
  title: string;
  description: string | null;
  level: RiskLevel;
  mitigationPlan: string | null;
  ownerId: UUID | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Decision {
  id: UUID;
  projectId: UUID;
  title: string;
  rationale: string | null;
  status: DecisionStatus;
  decidedBy: UUID | null;
  decidedAt: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Task {
  id: UUID;
  projectId: UUID;
  demandId: UUID | null;
  title: string;
  description: string | null;
  status: TaskStatus;
  assigneeId: UUID | null;
  dueDate: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}
