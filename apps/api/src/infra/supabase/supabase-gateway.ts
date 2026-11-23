/** biome-ignore-all lint/style/noNonNullAssertion: <It will always return the email> */
import type { SupabaseClient } from '@supabase/supabase-js';
import { EmailIsAlreadyInUse } from '@/application/erros/email-is-already-in-use.js';
import InternalServerError from '@/application/erros/internal-server-error.js';
import { InvalidCredentialsError } from '@/application/erros/invalid-credentials.js';
import { UnauthorizedError } from '@/application/erros/unauthorized-error.js';
import { UserNotFound } from '@/application/erros/user-not-found.js';
import type { AuthGateway, CreateUserResponse, Session } from '@/application/gateway/auth-gateway.js';

export default class SupabaseGateway implements AuthGateway {
	constructor(private readonly supabaseClient: SupabaseClient) {}

	async createUserByEmailAndPassword(email: string, name: string, password: string): Promise<CreateUserResponse> {
		const { data, error } = await this.supabaseClient.auth.signUp({
			email: email,
			password: password,
			options: {
				data: {
					name: name,
				},
			},
		});

		if (error) {
			if (error.code === 'email_exists') {
				throw new EmailIsAlreadyInUse();
			}

			if (error.code === 'over_email_send_rate_limit') {
				throw new EmailIsAlreadyInUse();
			}

			console.log(error.code);

			throw new InternalServerError();
		}

		if (!data.user || !data.session) throw new InternalServerError();

		return {
			user: {
				id: data.user.id,
				email: data.user.email!,
				name: data.user.user_metadata.name,
			},
			session: {
				accessToken: data.session.access_token,
				expiresIn: data.session.expires_in,
				refreshToken: data.session.refresh_token,
			},
		};
	}

	async signInWithPassword(email: string, password: string): Promise<Session> {
		const { data, error } = await this.supabaseClient.auth.signInWithPassword({
			email,
			password,
		});

		if (error) {
			if (error.code === 'user_not_found') {
				throw new UserNotFound();
			}

			if (error.code === 'invalid_credentials') {
				throw new InvalidCredentialsError();
			}

			throw new InternalServerError();
		}

		if (!data.session) throw new InternalServerError();

		return {
			accessToken: data.session.access_token,
			expiresIn: data.session.expires_in,
			refreshToken: data.session.refresh_token,
		};
	}

	async refreshSession(refreshToken: string): Promise<Session> {
		const { data, error } = await this.supabaseClient.auth.refreshSession({ refresh_token: refreshToken });

		if (error || !data.session) {
			throw new UnauthorizedError('O token de atualização enviado é inválido.');
		}

		const session: Session = {
			accessToken: data.session.access_token,
			expiresIn: data.session.expires_in,
			refreshToken: data.session.refresh_token,
		};

		return session;
	}

	async signOut(accessToken: string): Promise<void> {
		const { error } = await this.supabaseClient.auth.admin.signOut(accessToken);

		if (error) {
			throw new InternalServerError();
		}
	}
}
