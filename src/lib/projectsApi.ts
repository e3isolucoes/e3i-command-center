import { supabase, isSupabaseConfigured } from './supabase';import type { Project } from '@/types/project';import type { ProjectFormValues } from './projectSchema';
function client(){ if(!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'); return supabase; }
export async function listProjects(){ const {data,error}=await client().from('projects').select('*').order('created_at',{ascending:false}); if(error) throw error; return data as Project[]; }
export async function getProject(id:string){ const {data,error}=await client().from('projects').select('*').eq('id',id).single(); if(error) throw error; return data as Project; }
export async function createProject(values:ProjectFormValues){ const {data,error}=await client().from('projects').insert(values).select('*').single(); if(error) throw error; return data as Project; }
export async function updateProject(id:string,values:ProjectFormValues){ const {data,error}=await client().from('projects').update(values).eq('id',id).select('*').single(); if(error) throw error; return data as Project; }
