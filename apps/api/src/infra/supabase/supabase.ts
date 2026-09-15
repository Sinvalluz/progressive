import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env.js';

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
	auth: {
		autoRefreshToken: false,
		persistSession: false,
	},
});

export const adminAuthClient = supabase.auth.admin;
