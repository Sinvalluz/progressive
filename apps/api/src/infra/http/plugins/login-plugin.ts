import type { FastifyInstance } from 'fastify';
import { LoginUser } from '@/application/use-case/auth/login-user.js';
import { prisma } from '@/infra/db/prisma.js';
import { PrismaUserRepository } from '@/infra/db/prisma-user-repository.js';
import supabaseClient from '@/infra/supabase/supabase.js';
import SupabaseGateway from '@/infra/supabase/supabase-gateway.js';
import { LoginRoute } from '../routes/login-route.js';

export async function LoginPlugin(app: FastifyInstance) {
	const userRepository = new PrismaUserRepository(prisma);
	const authGateway = new SupabaseGateway(supabaseClient);
	const loginUser = new LoginUser(userRepository, authGateway);
	new LoginRoute(app, loginUser).execute();
}
