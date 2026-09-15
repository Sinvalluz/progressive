import z from 'zod';
import 'dotenv/config';

export const EnvSchema = z.object({
	DATABASE_URL: z.string(),
	DIRECT_URL: z.string(),
	JWT_SECRET: z.string(),
	COOKIE_SECRET: z.string(),
	port: z.coerce.number(),
	SUPABASE_URL: z.string(),
	SUPABASE_SECRET_KEY: z.string(),
});

export const env = EnvSchema.parse(process.env);
