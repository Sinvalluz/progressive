import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { UnauthorizedError } from '@/application/erros/unauthorized-error.js';
import type { LogoutUser } from '@/application/use-case/auth/logout-user.js';
import { paths } from '@/infra/config/path.js';

export class LogoutRoute {
	constructor(
		private readonly fastify: FastifyInstance,
		private readonly logoutUser: LogoutUser,
	) {}

	execute() {
		this.fastify.withTypeProvider<ZodTypeProvider>().route({
			method: 'GET',
			url: paths.auth.logout,
			handler: async (request, reply) => {
				const signedAccessToken = request.cookies.access_token;

				if (!signedAccessToken) {
					throw new UnauthorizedError('O Token de acesso não foi informado.');
				}
				const { valid, value: accessToken } = request.unsignCookie(signedAccessToken);

				if (!valid || !accessToken) {
					throw new UnauthorizedError('O Token de Acesso é inválido.');
				}

				await this.logoutUser.execute({ accessToken });
				return reply
					.clearCookie('access_token', {
						path: '/',
						secure: true,
						signed: true,
						sameSite: 'lax',
					})
					.clearCookie('refresh_token', {
						path: '/',
						secure: true,
						signed: true,
						sameSite: 'lax',
					})
					.code(200)
					.send({ message: 'Sessão encerrada com sucesso' });
			},
		});
	}
}
