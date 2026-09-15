import type { AuthGateway } from '@/application/gateway/auth-gateway.js';
import type { UserRepository } from '@/domain/user/user-repository.js';
import { InvalidCredentialsError } from '../../erros/invalid-credentials.js';
import type { UseCase } from '../use-case.js';

export type LoginUserInput = {
	email: string;
	password: string;
};

export type LoginUserOutput = {
	accessToken: string;
	expiresIn: number;
	refreshToken: string;
};

export class LoginUser implements UseCase<LoginUserInput, LoginUserOutput> {
	constructor(
		private readonly userRepository: UserRepository,
		private readonly authGateway: AuthGateway,
	) {}

	async execute(loginUserInput: LoginUserInput): Promise<LoginUserOutput> {
		const user = await this.userRepository.findByEmail(loginUserInput.email);

		if (!user) {
			throw new InvalidCredentialsError();
		}

		return await this.authGateway.signInWithPassword(loginUserInput.email, loginUserInput.password);
	}
}
