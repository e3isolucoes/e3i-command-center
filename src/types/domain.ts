export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
export type ProjectStatus = 'Em descoberta' | 'Em execução' | 'Em validação' | 'Concluído' | 'Em risco';
export type Priority = 'Alta' | 'Média' | 'Baixa';
export type ValidationStatus = 'Pendente' | 'Aprovada' | 'Revisão necessária';
export interface Project { id:string; name:string; sponsor:string; area:string; status:ProjectStatus; progress:number; updatedAt:string; objective:string; risk:string; }
export interface Demand { id:string; title:string; requester:string; priority:Priority; status:string; dueDate:string; description:string; }
export interface Validation { id:string; item:string; owner:string; status:ValidationStatus; evidence:string; updatedAt:string; }
export interface DocumentItem { id:string; title:string; type:string; owner:string; updatedAt:string; status:string; }
export interface Relationship { id:string; from:string; to:string; kind:string; impact:string; }
