import type {
  DecisionStatus,
  DemandStatus,
  DocumentStatus,
  ProjectStatus,
  RiskLevel,
  TaskStatus,
  ValidationStatus,
} from '../../types';

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          status: ProjectStatus;
          owner_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          status?: ProjectStatus;
          owner_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          status?: ProjectStatus;
          owner_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      demands: {
        Row: {
          id: string;
          project_id: string;
          title: string;
          description: string | null;
          status: DemandStatus;
          priority: number | null;
          requester_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          title: string;
          description?: string | null;
          status?: DemandStatus;
          priority?: number | null;
          requester_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          title?: string;
          description?: string | null;
          status?: DemandStatus;
          priority?: number | null;
          requester_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      validations: {
        Row: { id: string; demand_id: string; summary: string; status: ValidationStatus; validated_by: string | null; validated_at: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; demand_id: string; summary: string; status?: ValidationStatus; validated_by?: string | null; validated_at?: string | null; created_at?: string; updated_at?: string };
        Update: { id?: string; demand_id?: string; summary?: string; status?: ValidationStatus; validated_by?: string | null; validated_at?: string | null; created_at?: string; updated_at?: string };
      };
      documents: {
        Row: { id: string; project_id: string | null; demand_id: string | null; title: string; description: string | null; storage_path: string; mime_type: string | null; status: DocumentStatus; created_at: string; updated_at: string };
        Insert: { id?: string; project_id?: string | null; demand_id?: string | null; title: string; description?: string | null; storage_path: string; mime_type?: string | null; status?: DocumentStatus; created_at?: string; updated_at?: string };
        Update: { id?: string; project_id?: string | null; demand_id?: string | null; title?: string; description?: string | null; storage_path?: string; mime_type?: string | null; status?: DocumentStatus; created_at?: string; updated_at?: string };
      };
      risks: {
        Row: { id: string; project_id: string; title: string; description: string | null; level: RiskLevel; mitigation_plan: string | null; owner_id: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; project_id: string; title: string; description?: string | null; level?: RiskLevel; mitigation_plan?: string | null; owner_id?: string | null; created_at?: string; updated_at?: string };
        Update: { id?: string; project_id?: string; title?: string; description?: string | null; level?: RiskLevel; mitigation_plan?: string | null; owner_id?: string | null; created_at?: string; updated_at?: string };
      };
      decisions: {
        Row: { id: string; project_id: string; title: string; rationale: string | null; status: DecisionStatus; decided_by: string | null; decided_at: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; project_id: string; title: string; rationale?: string | null; status?: DecisionStatus; decided_by?: string | null; decided_at?: string | null; created_at?: string; updated_at?: string };
        Update: { id?: string; project_id?: string; title?: string; rationale?: string | null; status?: DecisionStatus; decided_by?: string | null; decided_at?: string | null; created_at?: string; updated_at?: string };
      };
      tasks: {
        Row: { id: string; project_id: string; demand_id: string | null; title: string; description: string | null; status: TaskStatus; assignee_id: string | null; due_date: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; project_id: string; demand_id?: string | null; title: string; description?: string | null; status?: TaskStatus; assignee_id?: string | null; due_date?: string | null; created_at?: string; updated_at?: string };
        Update: { id?: string; project_id?: string; demand_id?: string | null; title?: string; description?: string | null; status?: TaskStatus; assignee_id?: string | null; due_date?: string | null; created_at?: string; updated_at?: string };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
