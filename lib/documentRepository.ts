import { getSupabaseServerClient } from "./supabaseServer";
import { buildGeneratedDocument } from "./documentTemplates";
import type { Demand, DocumentType, Project } from "./types";

export async function generateAndSaveDocument(demandId: string, documentType: DocumentType) {
  const supabase = getSupabaseServerClient();
  const { data: demandRow, error: demandError } = await supabase.from("demands").select("*").eq("id", demandId).single();
  if (demandError) throw demandError;
  const demand = demandRow as Demand & { project_id?: string | null };

  let project: Project | null = null;
  const projectId = (demand as Demand & { project_id?: string | null }).project_id;
  if (projectId) {
    const { data, error } = await supabase.from("projects").select("*").eq("id", projectId).maybeSingle();
    if (error) throw error;
    project = data as Project | null;
  }

  const { data: latest, error: latestError } = await supabase
    .from("documents")
    .select("version")
    .eq("demand_id", demandId)
    .eq("document_type", documentType)
    .order("version", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (latestError) throw latestError;

  const document = buildGeneratedDocument(documentType, demand, project, (latest?.version ?? 0) + 1);
  const { data: saved, error: insertError } = await supabase.from("documents").insert(document).select("*").single();
  if (insertError) throw insertError;
  return saved;
}

export async function listDemandDocuments(demandId: string) {
  const { data, error } = await getSupabaseServerClient()
    .from("documents")
    .select("*")
    .eq("demand_id", demandId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function listDocuments() {
  const { data, error } = await getSupabaseServerClient()
    .from("documents")
    .select("*, demands(title)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
