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

// Form5W2H validation schema - matches frontend exactly
const Form5W2HBaseSchema = z.object({
  // O quê - What (max 500 chars)
  what: z
    .string()
    .min(1, 'What is required')
    .max(500, 'What must not exceed 500 characters')
    .transform(val => val.trim()),

  // Por quê - Why (max 1000 chars)
  why: z
    .string()
    .min(1, 'Why is required')
    .max(1000, 'Why must not exceed 1000 characters')
    .transform(val => val.trim()),

  // Quando - When: Start date
  startDate: z
    .string()
    .pipe(z.coerce.date())
    .refine(date => date <= new Date(date.getFullYear(), 11, 31), {
      message: 'Start date must be valid',
    }),

  // Quando - When: End date
  endDate: z
    .string()
    .pipe(z.coerce.date()),

  // Onde - Where (max 200 chars)
  where: z
    .string()
    .min(1, 'Where is required')
    .max(200, 'Where must not exceed 200 characters')
    .transform(val => val.trim()),

  // Quem - Who (stakeholders - at least 1 required)
  who: z
    .array(z.string())
    .min(1, 'At least one stakeholder must be selected')
    .refine(arr => arr.every(s => s.length > 0), {
      message: 'All stakeholder selections must be valid',
    }),

  // Como - How (max 500 chars)
  how: z
    .string()
    .min(1, 'How is required')
    .max(500, 'How must not exceed 500 characters')
    .transform(val => val.trim()),

  // Quanto - How Much (USD amount)
  howMuch: z
    .number()
    .positive('Amount must be positive')
    .max(999_999_999.99, 'Amount exceeds maximum allowed'),
});

export const Form5W2HSchema = Form5W2HBaseSchema.refine(data => data.endDate >= data.startDate, {
  message: 'End date must be greater than or equal to start date',
  path: ['endDate'],
});

// Partial schema for updates
export const Form5W2HPartialSchema = Form5W2HBaseSchema.partial().refine(
  data => {
    if (data.startDate && data.endDate) {
      return data.endDate >= data.startDate;
    }
    return true;
  },
  {
    message: 'End date must be greater than or equal to start date',
    path: ['endDate'],
  }
);

// Create 5W2H project schema (includes project name)
export const CreateForm5W2HProjectSchema = Form5W2HBaseSchema.extend({
  name: z
    .string()
    .min(1, 'Project name is required')
    .max(255, 'Project name must not exceed 255 characters'),
}).refine(data => data.endDate >= data.startDate, {
  message: 'End date must be greater than or equal to start date',
  path: ['endDate'],
});

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;
export type UpdateProjectMetadataInput = z.infer<typeof UpdateProjectMetadataSchema>;
export type Form5W2HInput = z.infer<typeof Form5W2HSchema>;
export type CreateForm5W2HProjectInput = z.infer<typeof CreateForm5W2HProjectSchema>;
