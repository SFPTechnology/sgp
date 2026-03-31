import { z } from 'zod';

// Zod schemas for validation
export const CreateProjectSchema = z.object({
  name: z.string().min(1).max(255).describe('Project name'),
  description: z.string().max(1000).optional().describe('Project description'),
  objective: z.string().max(1000).optional().describe('Project objective'),
  metadata: z
    .object({
      what: z.string().optional(),
      why: z.string().optional(),
      when_start: z.string().datetime().optional(),
      when_end: z.string().datetime().optional(),
      where_location: z.string().optional(),
      who_stakeholders: z.array(z.string()).optional(),
      how_approach: z.string().optional(),
      how_much_budget: z.number().positive().optional(),
    })
    .optional(),
});

export const UpdateProjectMetadataSchema = z.object({
  what: z.string().optional(),
  why: z.string().optional(),
  when_start: z.string().datetime().optional(),
  when_end: z.string().datetime().optional(),
  where_location: z.string().max(255).optional(),
  who_stakeholders: z.array(z.string()).optional(),
  how_approach: z.string().optional(),
  how_much_budget: z.number().positive().optional(),
});

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;
export type UpdateProjectMetadataInput = z.infer<typeof UpdateProjectMetadataSchema>;
