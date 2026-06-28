import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: string }) {
  return <div className="rounded-xl border border-dashed bg-white p-8 text-center"><Icon className="mx-auto h-10 w-10 text-primary" /><h3 className="mt-4 text-lg font-semibold text-navy">{title}</h3><p className="mx-auto mt-2 max-w-md text-sm text-slate-500">{description}</p>{action ? <Button className="mt-5">{action}</Button> : null}</div>;
}
