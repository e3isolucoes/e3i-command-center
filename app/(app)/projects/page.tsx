import { FolderKanban } from "lucide-react";
import { EmptyState } from "@/components/states/empty-state";

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">E3I Workspace</p>
        <h2 className="mt-2 text-3xl font-bold text-navy">Projects</h2>
        <p className="mt-2 text-slate-500">Initial architecture for project portfolio.</p>
      </div>
      <EmptyState icon={FolderKanban} title="No records yet" description="This module is ready to receive Supabase-backed data models, forms with React Hook Form and Zod validation, and specialist-friendly workflows." action="Plan module" />
    </div>
  );
}
