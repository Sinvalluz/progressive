import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env.js';

const supabaseClient = createClient(env.SUPABASE_URL, env.SECRET_KEY, {
	auth: {
		autoRefreshToken: false,
		persistSession: false,
	},
});

export default supabaseClient;
