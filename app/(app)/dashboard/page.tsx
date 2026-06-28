import { AlertTriangle, CheckCircle2, FileText, GitBranch } from "lucide-react";
import { OverviewCard } from "@/components/dashboard/overview-card";
import { methodPhases } from "@/components/layout/navigation";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-navy p-8 text-white shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-200">E3I Command Center</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold">Manage evidence, structure initiatives, turn intelligence into decisions and track impact.</h2>
        <p className="mt-4 max-w-2xl text-slate-300">A professional shell prepared for Supabase-backed governance workflows without relying on browser-only persistence.</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <OverviewCard title="Active demands" value="—" helper="Connect Supabase to load live demand data." icon={GitBranch} />
        <OverviewCard title="Open validations" value="—" helper="Validation workflow placeholders are ready." icon={CheckCircle2} />
        <OverviewCard title="Tracked risks" value="—" helper="Risk register module shell created." icon={AlertTriangle} />
        <OverviewCard title="Documents" value="—" helper="Documentation workspace prepared." icon={FileText} />
      </section>
      <section className="rounded-xl border bg-white p-6">
        <h3 className="text-lg font-semibold text-navy">Method pipeline</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {methodPhases.map((phase) => <div key={phase} className="rounded-lg border bg-slate-50 p-4"><div className="text-sm font-semibold text-primary">{phase}</div><p className="mt-2 text-sm text-slate-500">Operational space for phase-specific evidence, artifacts and decisions.</p></div>)}
        </div>
      </section>
    </div>
  );
}
