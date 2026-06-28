export type DocumentType =
  | "user_story"
  | "acceptance_criteria"
  | "executive_summary"
  | "execution_plan"
  | "risk_matrix"
  | "requirements_document";

export type Demand = {
  id: string;
  title: string;
  description?: string | null;
  business_value?: string | null;
  priority?: string | null;
  requester?: string | null;
  status?: string | null;
  success_metrics?: string[] | null;
  risks?: string[] | null;
  requirements?: string[] | null;
  created_at?: string | null;
};

export type Project = {
  id: string;
  name: string;
  objective?: string | null;
  owner?: string | null;
  deadline?: string | null;
};

export type GeneratedDocument = {
  demand_id: string;
  project_id?: string | null;
  document_type: DocumentType;
  title: string;
  content_markdown: string;
  version: number;
};
