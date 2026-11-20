import type { FastifyInstance } from 'fastify';
import { RegisterUser } from '@/application/use-case/auth/register-user.js';
import { prisma } from '@/infra/db/prisma.js';
import { PrismaUserRepository } from '@/infra/db/prisma-user-repository.js';
import supabaseClient from '@/infra/supabase/supabase.js';
import SupabaseGateway from '@/infra/supabase/supabase-gateway.js';
import { RegisterRoute } from '../routes/register-route.js';

export async function RegisterPlugin(app: FastifyInstance) {
	const userRepository = new PrismaUserRepository(prisma);
	const authGateway = new SupabaseGateway(supabaseClient);
	const registerUser = new RegisterUser(authGateway, userRepository);

	new RegisterRoute(app, registerUser).execute();
}
