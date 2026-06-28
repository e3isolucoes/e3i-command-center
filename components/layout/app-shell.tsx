import type React from "react";
import { Bell, Search } from "lucide-react";
import { Sidebar } from "./sidebar";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 rounded-full border bg-slate-50 px-4 py-2 text-sm text-slate-500 md:w-96">
              <Search className="h-4 w-4" />
              Search demands, projects, risks...
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm"><Bell className="h-4 w-4" />Updates</Button>
              <div className="h-9 w-9 rounded-full bg-primary text-center text-sm font-bold leading-9 text-white">E3</div>
            </div>
          </div>
        </header>
        <main className="px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
