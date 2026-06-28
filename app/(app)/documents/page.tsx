import { FileText } from "lucide-react";
import { EmptyState } from "@/components/states/empty-state";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">E3I Workspace</p>
        <h2 className="mt-2 text-3xl font-bold text-navy">Documents</h2>
        <p className="mt-2 text-slate-500">Initial architecture for controlled knowledge base.</p>
      </div>
      <EmptyState icon={FileText} title="No records yet" description="This module is ready to receive Supabase-backed data models, forms with React Hook Form and Zod validation, and specialist-friendly workflows." action="Plan module" />
    </div>
  );
}
