import z from 'zod';

export const RegisterResponseSchema = z.object({ message: z.string() });
