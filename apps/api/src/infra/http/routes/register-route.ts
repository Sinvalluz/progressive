import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import type { RegisterUser } from '@/application/use-case/auth/register-user.js';
import { paths } from '@/infra/config/path.js';
import { RegisterRequestSchema } from '../dto/register-request.js';
import { RegisterResponseSchema } from '../dto/register-response.js';

export class RegisterRoute {
	constructor(
		private readonly fastify: FastifyInstance,
		private readonly RegisterUser: RegisterUser,
	) {}

	execute() {
		this.fastify.withTypeProvider<ZodTypeProvider>().route({
			method: 'POST',
			url: paths.auth.register,
			schema: {
				body: RegisterRequestSchema,
				response: {
					201: RegisterResponseSchema,
				},
			},
			handler: async (request, reply) => {
				const body = request.body;

				const { accessToken, expiresIn, refreshToken } = await this.RegisterUser.execute({
					name: body.name,
					email: body.email,
					password: body.password,
					registrationToken: body.registrationToken,
				});

				return reply
					.setCookie('access_token', accessToken, {
						httpOnly: true,
						maxAge: expiresIn,
						path: '/',
						secure: true,
						signed: true,
						sameSite: 'lax',
					})
					.setCookie('refresh_token', refreshToken, {
						httpOnly: true,
						path: '/',
						secure: true,
						signed: true,
						sameSite: 'lax',
					})
					.code(201)
					.send({ message: 'Usuário criado com sucesso' });
			},
		});
	}
}
