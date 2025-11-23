import { z } from 'zod';

// Example schema - replace with your own
export const ExampleSchema = z.object({
  id: z.number(),
  name: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CreateExampleSchema = z.object({
  name: z.string().min(1),
});

export const UpdateExampleSchema = z.object({
  name: z.string().min(1).optional(),
});

export type Example = z.infer<typeof ExampleSchema>;
export type CreateExample = z.infer<typeof CreateExampleSchema>;
export type UpdateExample = z.infer<typeof UpdateExampleSchema>;

// API Response schemas
export const ApiErrorSchema = z.object({
  error: z.string(),
  message: z.string().optional(),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;

