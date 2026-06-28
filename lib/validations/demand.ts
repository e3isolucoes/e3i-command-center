import { z } from "zod";

export const demandSchema = z.object({
  title: z.string().min(3, "Demand title must be clear and specific."),
  businessOwner: z.string().min(2, "A business owner is required."),
  evidenceSummary: z.string().min(10, "Summarize the evidence behind this demand."),
  expectedImpact: z.string().min(3, "Describe the expected business impact."),
});

export type DemandInput = z.infer<typeof demandSchema>;
