import { supabase } from '../lib/supabase';
import type { Database } from '../lib/supabase';
import type { Demand } from '../types';

type DemandRow = Database['public']['Tables']['demands']['Row'];
type DemandInsert = Database['public']['Tables']['demands']['Insert'];
type DemandUpdate = Database['public']['Tables']['demands']['Update'];

const toDemand = (row: DemandRow): Demand => ({
  id: row.id,
  projectId: row.project_id,
  title: row.title,
  description: row.description,
  status: row.status,
  priority: row.priority,
  requesterId: row.requester_id,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export async function listDemands(projectId?: string): Promise<Demand[]> {
  let query = supabase.from('demands').select('*').order('created_at', { ascending: false });

  if (projectId) {
    query = query.eq('project_id', projectId);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return data.map(toDemand);
}

export async function getDemand(id: string): Promise<Demand | null> {
  const { data, error } = await supabase.from('demands').select('*').eq('id', id).maybeSingle();

  if (error) {
    throw error;
  }

  return data ? toDemand(data) : null;
}

export async function createDemand(demand: DemandInsert): Promise<Demand> {
  const { data, error } = await supabase.from('demands').insert(demand).select('*').single();

  if (error) {
    throw error;
  }

  return toDemand(data);
}

export async function updateDemand(id: string, demand: DemandUpdate): Promise<Demand> {
  const { data, error } = await supabase.from('demands').update(demand).eq('id', id).select('*').single();

  if (error) {
    throw error;
  }

  return toDemand(data);
}
