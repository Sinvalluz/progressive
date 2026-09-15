import type { FastifyInstance } from 'fastify';
import { CreateUser } from '@/application/use-case/create-user.js';
import { RegisterUser } from '@/application/use-case/register-user.js';
import { prisma } from '@/infra/db/prisma.js';
import { prismaRegistrationTokenRepository } from '@/infra/db/prisma-registration-token-repository.js';
import { PrismaUserRepository } from '@/infra/db/prisma-user-repository.js';
import { adminAuthClient } from '@/infra/supabase/supabase.js';
import SupabaseGateway from '@/infra/supabase/supabase-gateway.js';
import { RegisterRoute } from '../routes/register-route.js';

export async function RegisterPlugin(app: FastifyInstance) {
	const userRepository = new PrismaUserRepository(prisma);
	const registrationTokenRepository = new prismaRegistrationTokenRepository(prisma);
	const authGateway = new SupabaseGateway(adminAuthClient);
	const createUser = new CreateUser(userRepository);
	const registerUser = new RegisterUser(createUser, authGateway, registrationTokenRepository);

	new RegisterRoute(app, registerUser).execute();
}
