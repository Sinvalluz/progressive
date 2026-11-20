import z from 'zod';

export const RefreshResponseSchema = z.object({ message: z.string() });
