export type ProjectStatus = 'planned' | 'active' | 'on_hold' | 'completed' | 'cancelled';
export type ProjectPriority = 'low' | 'medium' | 'high' | 'critical';
export type Project = { id:string; name:string; description:string; objective:string; client_name:string; status:ProjectStatus; priority:ProjectPriority; start_date:string; due_date:string; owner_id:string; created_at:string; updated_at:string; };
