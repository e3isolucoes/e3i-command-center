import { z } from "zod";

export const demandSchema = z.object({
  title: z.string().min(3),
  phase: z.enum(["Evidence", "Structure", "Intelligence", "Impact"]),
  owner: z.string().min(2),
  priority: z.enum(["low", "medium", "high"]),
});

export type DemandInput = z.infer<typeof demandSchema>;
