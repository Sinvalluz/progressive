import type { FastifyReply, FastifyRequest } from 'fastify';
import { UnauthorizedError } from '@/application/erros/unauthorized-error.js';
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

export async function jwtVerify(request: FastifyRequest, _reply: FastifyReply) {
	const signedAccessToken = request.cookies.access_token;

	if (!signedAccessToken) {
		throw new UnauthorizedError('O Token de acesso não foi informado.');
	}
	const { valid, value: accessToken } = request.unsignCookie(signedAccessToken);

	if (!valid || !accessToken) {
		throw new UnauthorizedError('O Token de Acesso é inválido.');
	}

	const { data, error } = await supabaseClient.auth.getUser(accessToken);

	if (error || !data.user) {
		throw new UnauthorizedError('O Token de Acesso é inválido.');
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
