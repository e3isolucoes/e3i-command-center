import { supabase } from './supabase';
import type { Demand, Project } from './types';
import type { DemandFormValues } from './schema';
import { splitTags } from './schema';

export async function fetchProjects(): Promise<Project[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from('projects').select('id,name,description').order('name');
  if (error) throw error;
  return data ?? [];
}

export async function fetchDemands(filters: { search?: string; status?: string; type?: string; projectId?: string }): Promise<Demand[]> {
  if (!supabase) return [];
  let query = supabase.from('demands').select('*, projects(id,name,description)').order('updated_at', { ascending: false });
  if (filters.status) query = query.eq('status', filters.status);
  if (filters.type) query = query.eq('demand_type', filters.type);
  if (filters.projectId) query = query.eq('project_id', filters.projectId);
  if (filters.search) query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%,requester_name.ilike.%${filters.search}%`);
  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function fetchDemand(id: string): Promise<Demand | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('demands').select('*, projects(id,name,description)').eq('id', id).single();
  if (error) throw error;
  return data;
}

function toPayload(values: DemandFormValues) {
  return { ...values, tags: splitTags(values.tags), updated_at: new Date().toISOString() };
}

export async function createDemand(values: DemandFormValues): Promise<Demand> {
  if (!supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  const { data, error } = await supabase.from('demands').insert(toPayload(values)).select('*, projects(id,name,description)').single();
  if (error) throw error;
  return data;
}

export async function updateDemand(id: string, values: DemandFormValues): Promise<Demand> {
  if (!supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  const { data, error } = await supabase.from('demands').update(toPayload(values)).eq('id', id).select('*, projects(id,name,description)').single();
  if (error) throw error;
  return data;
}
