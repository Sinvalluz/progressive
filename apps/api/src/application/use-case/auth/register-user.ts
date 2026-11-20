import { EmailIsAlreadyInUse } from '@/application/erros/email-is-already-in-use.js';
import type { AuthGateway } from '@/application/gateway/auth-gateway.js';
import { User } from '@/domain/user/user.js';
import type { UserRepository } from '@/domain/user/user-repository.js';
import type { UseCase } from '../use-case.js';

type RegisterUserInput = {
	email: string;
	name: string;
	password: string;
};

type RegisterUserOutput = {
	accessToken: string;
	expiresIn: number;
	refreshToken: string;
};

export class RegisterUser implements UseCase<RegisterUserInput, RegisterUserOutput> {
	constructor(
		private readonly authGateway: AuthGateway,
		private readonly userRepository: UserRepository,
	) {}
	async execute(registerUserInput: RegisterUserInput): Promise<RegisterUserOutput> {
		const userExist = await this.userRepository.findByEmail(registerUserInput.email);

		if (userExist) {
			throw new EmailIsAlreadyInUse();
		}

		const { user, session } = await this.authGateway.createUserByEmailAndPassword(
			registerUserInput.email,
			registerUserInput.name,
			registerUserInput.password,
		);

		const userModel = new User(user.id, user.email, user.name, 'USER', null, new Date(), new Date());

		await this.userRepository.create(userModel);

		return session;
	}
}
