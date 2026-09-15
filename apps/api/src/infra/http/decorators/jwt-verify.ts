import type { FastifyReply, FastifyRequest } from 'fastify';
import { UserNotFound } from '@/application/erros/user-not-found.js';
import { prisma } from '@/infra/db/prisma.js';
import supabaseClient from '@/infra/supabase/supabase.js';

declare module 'fastify' {
	interface FastifyRequest {
		user: {
			id: string;
			email: string;
			role: 'USER' | 'ADMIN';
		};
	}
}

export async function jwtVerify(request: FastifyRequest, reply: FastifyReply) {
	const { data, error } = await supabaseClient.auth.getUser();

	if (error || !data.user) {
		return reply.code(401).send({ message: 'Token JWT não fornecido ou inválido' });
	}

	const user = await prisma.user.findUnique({
		where: {
			email: data.user.email,
		},
	});

	if (!user) {
		throw new UserNotFound();
	}

	request.user = {
		id: user.id,
		email: user.email,
		role: user.role,
	};
}
