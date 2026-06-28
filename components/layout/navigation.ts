import { BarChart3, CheckCircle2, FileText, FolderKanban, GitBranch, Home, Landmark, Settings, ShieldAlert } from "lucide-react";

export const navigationItems = [
  { title: "Dashboard", href: "/dashboard", icon: Home },
  { title: "Projects", href: "/projects", icon: FolderKanban },
  { title: "Demands", href: "/demands", icon: GitBranch },
  { title: "Validations", href: "/validations", icon: CheckCircle2 },
  { title: "Documents", href: "/documents", icon: FileText },
  { title: "Risks", href: "/risks", icon: ShieldAlert },
  { title: "Decisions", href: "/decisions", icon: Landmark },
  { title: "Settings", href: "/settings", icon: Settings },
];

export const methodPhases = ["Evidence", "Structure", "Intelligence", "Impact"] as const;
