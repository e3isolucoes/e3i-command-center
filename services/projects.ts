import { supabase } from '../lib/supabase';
import type { Database } from '../lib/supabase';
import type { Project } from '../types';

type ProjectRow = Database['public']['Tables']['projects']['Row'];
type ProjectInsert = Database['public']['Tables']['projects']['Insert'];
type ProjectUpdate = Database['public']['Tables']['projects']['Update'];

const toProject = (row: ProjectRow): Project => ({
  id: row.id,
  name: row.name,
  description: row.description,
  status: row.status,
  ownerId: row.owner_id,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export async function listProjects(): Promise<Project[]> {
  const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data.map(toProject);
}

export async function getProject(id: string): Promise<Project | null> {
  const { data, error } = await supabase.from('projects').select('*').eq('id', id).maybeSingle();

  if (error) {
    throw error;
  }

  return data ? toProject(data) : null;
}

export async function createProject(project: ProjectInsert): Promise<Project> {
  const { data, error } = await supabase.from('projects').insert(project).select('*').single();

  if (error) {
    throw error;
  }

  return toProject(data);
}

export async function updateProject(id: string, project: ProjectUpdate): Promise<Project> {
  const { data, error } = await supabase.from('projects').update(project).eq('id', id).select('*').single();

  if (error) {
    throw error;
  }

  return toProject(data);
}
