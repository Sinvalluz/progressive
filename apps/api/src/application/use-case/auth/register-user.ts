import { InvalidRegistrationToken } from '@/application/erros/invalid-registration-token.js';
import type { AuthGateway } from '@/application/gateway/auth-gateway.js';
import type { RegistrationTokenRepository } from '@/domain/registration-token/registration-token-repository.js';
import type { CreateUser } from '../create-user.js';
import type { UseCase } from '../use-case.js';

type RegisterUserInput = {
	email: string;
	name: string;
	password: string;
	registrationToken: string;
};

type RegisterUserOutput = {
	accessToken: string;
	expiresIn: number;
	refreshToken: string;
};

export class RegisterUser implements UseCase<RegisterUserInput, RegisterUserOutput> {
	constructor(
		private readonly createUser: CreateUser,
		private readonly authGateway: AuthGateway,
		private readonly registrationTokenRepository: RegistrationTokenRepository,
	) {}
	async execute(registerUserInput: RegisterUserInput): Promise<RegisterUserOutput> {
		const registrationToken = await this.registrationTokenRepository.find(registerUserInput.registrationToken);

		if (!registrationToken) {
			throw new InvalidRegistrationToken();
		}

		const { user, session } = await this.authGateway.createUserByEmailAndPassword(
			registerUserInput.email,
			registerUserInput.name,
			registerUserInput.password,
		);

		await this.createUser.execute({
			id: user.id,
			email: user.email,
			name: user.name,
		});

		return session;
	}
}
