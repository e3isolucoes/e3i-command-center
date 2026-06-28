import { ShieldAlert } from "lucide-react";
import { EmptyState } from "@/components/states/empty-state";

export default function RisksPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">E3I Workspace</p>
        <h2 className="mt-2 text-3xl font-bold text-navy">Risks</h2>
        <p className="mt-2 text-slate-500">Initial architecture for risk register.</p>
      </div>
      <EmptyState icon={ShieldAlert} title="No records yet" description="This module is ready to receive Supabase-backed data models, forms with React Hook Form and Zod validation, and specialist-friendly workflows." action="Plan module" />
    </div>
  );
}
