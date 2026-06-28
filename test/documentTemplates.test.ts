import assert from "node:assert/strict";
import { buildGeneratedDocument, generateDocumentMarkdown } from "../lib/documentTemplates.ts";
import type { Demand } from "../lib/types.ts";

const demand: Demand = {
  id: "demand-1",
  title: "Customer portal",
  description: "customers can view order status",
  business_value: "reduce support contacts",
  priority: "high",
  requester: "support manager",
  status: "approved",
  success_metrics: ["20% fewer order status tickets"],
  risks: ["ERP integration delay"],
  requirements: ["Expose order status by customer account"],
};

const markdown = generateDocumentMarkdown("risk_matrix", demand, { id: "p1", name: "Portal", owner: "PM" });
assert.match(markdown, /# Risk matrix: Customer portal/);
assert.match(markdown, /\| ERP integration delay \| Medium \| Medium \|/);

const document = buildGeneratedDocument("user_story", demand, null, 3);
assert.equal(document.version, 3);
assert.match(document.content_markdown, /As support manager/);
