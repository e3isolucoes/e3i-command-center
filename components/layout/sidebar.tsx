"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { methodPhases, navigationItems } from "./navigation";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden min-h-screen w-72 flex-col border-r bg-navy text-white lg:flex">
      <div className="border-b border-white/10 p-6">
        <div className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-200">E3I</div>
        <h1 className="mt-2 text-2xl font-bold">Command Center</h1>
        <p className="mt-2 text-sm text-slate-300">Governance for demands, decisions and delivery impact.</p>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navigationItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition", active ? "bg-primary text-white shadow-soft" : "hover:bg-white/10 hover:text-white")}>
              <Icon className="h-4 w-4" />
              {item.title}
            </Link>
          );
        })}
      </nav>
      <div className="m-4 rounded-xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">E3I Method</p>
        <div className="mt-3 grid gap-2">
          {methodPhases.map((phase, index) => <div key={phase} className="flex items-center gap-2 text-sm text-slate-200"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs">{index + 1}</span>{phase}</div>)}
        </div>
      </div>
    </aside>
  );
}
