import { z } from 'zod';
export const jobInputSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(120, 'Title must be under 120 characters'),
  company: z.string().trim().min(1, 'Company is required').max(120, 'Company must be under 120 characters'),
  location: z.string().trim().min(1, 'Location is required').max(120, 'Location must be under 120 characters'),
  salary: z.coerce
    .number({ invalid_type_error: 'Salary must be a number' })
    .positive('Salary must be a positive number')
    .max(10000000, 'That salary looks unrealistic'),
  description: z.string().trim().min(20, 'Description should be at least 20 characters').max(2000, 'Description must be under 2000 characters'),
});
export type JobInput = z.infer<typeof jobInputSchema>;
