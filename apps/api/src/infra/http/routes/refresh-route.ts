import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { UnauthorizedError } from '@/application/erros/unauthorized-error.js';
import type { RefreshUser } from '@/application/use-case/auth/refresh-user.js';
import { paths } from '@/infra/config/path.js';
import { RefreshResponseSchema } from '../dto/refresh-response.js';

export class RefreshRoute {
	constructor(
		private readonly fastify: FastifyInstance,
		private readonly refreshUser: RefreshUser,
	) {}

	execute() {
		this.fastify.withTypeProvider<ZodTypeProvider>().route({
			method: 'GET',
			url: paths.auth.refresh,
			schema: {
				response: {
					200: RefreshResponseSchema,
				},
			},
			handler: async (request, reply) => {
				const cookies = request.cookies.refresh_token;

				if (!cookies) {
					throw new UnauthorizedError('O Token de atualização não foi informado.');
				}

				const { valid, value: refreshToken } = request.unsignCookie(cookies);

				if (!valid || !refreshToken) {
					throw new UnauthorizedError('O Token de atualização é inválido.');
				}

				const session = await this.refreshUser.execute({ refreshToken });

				return reply
					.setCookie('access_token', session.accessToken, {
						httpOnly: true,
						maxAge: session.expiresIn,
						path: '/',
						secure: true,
						signed: true,
						sameSite: 'lax',
					})
					.setCookie('refresh_token', session.refreshToken, {
						httpOnly: true,
						path: '/',
						secure: true,
						signed: true,
						sameSite: 'lax',
					})
					.code(200)
					.send({ message: 'Usuário autenticado com sucesso' });
			},
		});
	}
}
