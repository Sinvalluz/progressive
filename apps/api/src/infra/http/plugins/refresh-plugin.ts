import type { FastifyInstance } from 'fastify';
import { RefreshUser } from '@/application/use-case/auth/refresh-user.js';
import supabaseClient from '@/infra/supabase/supabase.js';
import SupabaseGateway from '@/infra/supabase/supabase-gateway.js';
import { RefreshRoute } from '../routes/refresh-route.js';

export async function refreshPlugin(app: FastifyInstance) {
	const authGateway = new SupabaseGateway(supabaseClient);
	const refreshUser = new RefreshUser(authGateway);

	new RefreshRoute(app, refreshUser).execute();
}
