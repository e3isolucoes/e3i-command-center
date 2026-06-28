import { ArrowRight, ClipboardCheck, FileText, FolderKanban, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { executiveSignals, workstreams } from "@/features/demands/data";

const statusLabels = {
  capturing: "Evidence",
  structuring: "Structure",
  validating: "Intelligence",
  approved: "Impact",
};

const navItems = ["Demands", "Projects", "Validations", "Documents", "Impact"];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#1E3A8A]">E3I</p>
            <h1 className="text-2xl font-bold">Command Center</h1>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm font-medium text-[#334155]" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item} className="rounded-full px-3 py-2 hover:bg-slate-100" href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl bg-[#0F172A] p-8 text-white shadow-xl">
          <p className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white">
            Evidence · Structure · Intelligence · Impact
          </p>
          <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
            Transform business opportunities into validated, documented projects.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-200">
            A professional workspace for qualifying demands, structuring initiatives, managing validation cycles
            and preserving decision-ready documentation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg">Review demands <ArrowRight className="ml-2 h-4 w-4" /></Button>
            <Button size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10">
              Open documentation
            </Button>
          </div>
        </div>

        <Card className="self-stretch">
          <CardHeader>
            <CardTitle>Executive signals</CardTitle>
            <p className="text-sm text-[#334155]">Above-the-fold indicators for prioritization and action.</p>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {executiveSignals.map((signal) => (
              <div key={signal.label} className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm font-medium text-[#334155]">{signal.label}</p>
                <p className="mt-2 text-3xl font-bold text-[#1E3A8A]">{signal.value}</p>
                <p className="mt-1 text-sm text-slate-500">{signal.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section id="demands" className="mx-auto max-w-7xl px-6 pb-12">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">Operating model</p>
            <h2 className="mt-2 text-3xl font-bold">Traceable workstreams</h2>
          </div>
          <p className="max-w-xl text-sm text-[#334155]">
            Each workstream is designed to support decision-making, execution and documentation without generic AI dashboard patterns.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {workstreams.map((workstream, index) => {
            const icons = [Lightbulb, FolderKanban, ClipboardCheck, FileText];
            const Icon = icons[index];
            return (
              <Card key={workstream.title}>
                <CardHeader>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle>{workstream.title}</CardTitle>
                  <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#334155]">
                    {statusLabels[workstream.status]}
                  </span>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-[#334155]">{workstream.description}</p>
                  <p className="mt-5 text-sm font-semibold text-[#0F172A]">{workstream.metric}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}
