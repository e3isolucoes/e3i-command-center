import type { ExecutiveSignal, Workstream } from "@/types/command-center";

export const executiveSignals: ExecutiveSignal[] = [
  { label: "Active demands", value: "24", detail: "6 awaiting qualification" },
  { label: "Validation cycles", value: "8", detail: "3 with client evidence" },
  { label: "Documented decisions", value: "142", detail: "Traceable to evidence" },
  { label: "Impact forecast", value: "$1.8M", detail: "Qualified business value" },
];

export const workstreams: Workstream[] = [
  {
    title: "Evidence intake",
    description: "Capture client needs, source material and qualification notes before prioritization.",
    status: "capturing",
    metric: "11 inputs",
  },
  {
    title: "Project structure",
    description: "Convert qualified opportunities into scoped initiatives with owners and milestones.",
    status: "structuring",
    metric: "7 initiatives",
  },
  {
    title: "Validation board",
    description: "Track experiments, sign-offs and decision criteria for each business hypothesis.",
    status: "validating",
    metric: "8 cycles",
  },
  {
    title: "Impact documentation",
    description: "Maintain auditable narratives linking decisions, deliverables and measurable outcomes.",
    status: "approved",
    metric: "18 records",
  },
];
