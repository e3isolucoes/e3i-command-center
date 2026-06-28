import type { Demand, DocumentType, GeneratedDocument, Project } from "./types";

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  user_story: "User story",
  acceptance_criteria: "Acceptance criteria",
  executive_summary: "Executive summary",
  execution_plan: "Execution plan",
  risk_matrix: "Risk matrix",
  requirements_document: "Requirements document",
};

const list = (items?: string[] | null, fallback = "Not informed") =>
  items?.length ? items.map((item) => `- ${item}`).join("\n") : `- ${fallback}`;
const value = (text?: string | null, fallback = "Not informed") => text?.trim() || fallback;

export function generateDocumentMarkdown(type: DocumentType, demand: Demand, project?: Project | null): string {
  const projectLine = project ? `**Project:** ${project.name}` : "**Project:** Not linked";
  const header = `# ${DOCUMENT_TYPE_LABELS[type]}: ${demand.title}\n\n${projectLine}\n**Demand:** ${demand.title}\n**Priority:** ${value(demand.priority)}\n**Status:** ${value(demand.status)}\n`;

  switch (type) {
    case "user_story":
      return `${header}\n## Story\nAs ${value(demand.requester, "a stakeholder")}, I want ${value(demand.description, "the requested capability")} so that ${value(demand.business_value, "the organization receives measurable value")}.\n\n## Success metrics\n${list(demand.success_metrics)}\n`;
    case "acceptance_criteria":
      return `${header}\n## Acceptance criteria\n- Given the demand is approved, when the solution is delivered, then it addresses: ${value(demand.description)}.\n- Given stakeholders review the outcome, when success is measured, then these metrics are satisfied:\n${list(demand.success_metrics)}\n- Given release readiness is assessed, when open risks are reviewed, then mitigation owners are assigned.\n`;
    case "executive_summary":
      return `${header}\n## Overview\n${value(demand.description)}\n\n## Business value\n${value(demand.business_value)}\n\n## Recommended focus\n- Confirm scope and ownership.\n- Align delivery plan to priority: ${value(demand.priority)}.\n- Track success with the registered metrics.\n`;
    case "execution_plan":
      return `${header}\n## Phases\n1. Discovery and scope validation.\n2. Solution design and dependency mapping.\n3. Implementation and review.\n4. Validation against acceptance criteria.\n5. Launch, monitoring, and handoff.\n\n## Key requirements\n${list(demand.requirements)}\n`;
    case "risk_matrix":
      return `${header}\n## Risk matrix\n| Risk | Probability | Impact | Mitigation |\n| --- | --- | --- | --- |\n${(demand.risks?.length ? demand.risks : ["No registered risks"]).map((risk) => `| ${risk} | Medium | Medium | Assign an owner and review weekly. |`).join("\n")}\n`;
    case "requirements_document":
      return `${header}\n## Purpose\n${value(demand.description)}\n\n## Functional requirements\n${list(demand.requirements)}\n\n## Non-functional considerations\n- Security, auditability, and data quality must be preserved.\n- Delivery must support the success metrics below.\n\n## Success metrics\n${list(demand.success_metrics)}\n`;
  }
}

export function buildGeneratedDocument(type: DocumentType, demand: Demand, project: Project | null, version: number): GeneratedDocument {
  return {
    demand_id: demand.id,
    project_id: project?.id ?? null,
    document_type: type,
    title: `${DOCUMENT_TYPE_LABELS[type]} - ${demand.title}`,
    content_markdown: generateDocumentMarkdown(type, demand, project),
    version,
  };
}
