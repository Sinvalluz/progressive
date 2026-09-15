import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env.js';

const supabaseClient = createClient(env.SUPABASE_URL, env.PUBLISHABLE_KEY);

export default supabaseClient;
