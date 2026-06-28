import { LucideIcon } from "lucide-react";

export function OverviewCard({ title, value, helper, icon: Icon }: { title: string; value: string; helper: string; icon: LucideIcon }) {
  return <div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{title}</p><Icon className="h-5 w-5 text-primary" /></div><div className="mt-4 text-3xl font-bold text-navy">{value}</div><p className="mt-2 text-sm text-slate-500">{helper}</p></div>;
}
