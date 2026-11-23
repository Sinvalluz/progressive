import type { FastifyInstance } from 'fastify';
import { LogoutUser } from '@/application/use-case/auth/logout-user.js';
import supabaseClient from '@/infra/supabase/supabase.js';
import SupabaseGateway from '@/infra/supabase/supabase-gateway.js';
import { LogoutRoute } from '../routes/logout-route.js';

export default async function logoutPlugin(app: FastifyInstance) {
	const authGateway = new SupabaseGateway(supabaseClient);
	const logoutUser = new LogoutUser(authGateway);
	new LogoutRoute(app, logoutUser).execute();
}
