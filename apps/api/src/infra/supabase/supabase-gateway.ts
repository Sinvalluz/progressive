import type { GoTrueAdminApi } from '@supabase/supabase-js';
import AuthUserCreationError from '@/application/erros/auth-user-creation-error.js';
import { EmailIsAlreadyInUse } from '@/application/erros/email-is-already-in-use.js';
import type { AuthGateway } from '@/application/gateway/auth-gateway.js';

export default class SupabaseGateway implements AuthGateway {
	constructor(private readonly goTrueAdminApi: GoTrueAdminApi) {}

	async createUserByEmailAndPassword(
		email: string,
		name: string,
		password: string,
	): Promise<{ id: string; name: string; email: string }> {
		const { data, error } = await this.goTrueAdminApi.createUser({
			email,
			password,
			user_metadata: { name },
		});

		if (error) {
			if (error.code === 'email_exists') {
				throw new EmailIsAlreadyInUse();
			}

			throw new AuthUserCreationError();
		}

		if (!data.user) throw new AuthUserCreationError();

		// biome-ignore lint/style/noNonNullAssertion: <It will always return the email>
		return { id: data.user.id, name: data.user.user_metadata.name, email: data.user.email! };
	}
}
