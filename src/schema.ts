import { z } from 'zod';
import { demandStatuses, demandTypes, efforts, origins, priorities } from './types';

export const demandSchema = z.object({
  title: z.string().trim().min(3, 'Give the demand a clear title.'),
  description: z.string().trim().min(10, 'Describe what is being requested.'),
  origin: z.enum(origins),
  demand_type: z.enum(demandTypes),
  problem: z.string().trim().min(10, 'Explain the business problem.'),
  expected_impact: z.string().trim().min(10, 'Describe the expected business impact.'),
  priority: z.enum(priorities),
  effort: z.enum(efforts),
  status: z.enum(demandStatuses),
  requester_name: z.string().trim().min(2, 'Who requested this?'),
  tags: z.string().trim().min(1, 'Add at least one tag.'),
  project_id: z.string().trim().min(1, 'Link this demand to a project.'),
});

export type DemandFormValues = z.infer<typeof demandSchema>;

export function splitTags(tags: string): string[] {
  return tags.split(',').map((tag) => tag.trim()).filter(Boolean);
}

export function joinTags(tags?: string[] | null): string {
  return tags?.join(', ') ?? '';
}
