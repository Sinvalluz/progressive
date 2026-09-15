import { EmailIsAlreadyInUse } from '@/application/erros/email-is-already-in-use.js';
import { User } from '@/domain/user/user.js';
import type { UserRepository } from '@/domain/user/user-repository.js';
import type { UseCase } from './use-case.js';

export type CreateUserInput = {
	id: string;
	email: string;
	name: string;
};

export type CreateUserOutput = User;

export class CreateUser implements UseCase<CreateUserInput, CreateUserOutput> {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(createUserInput: CreateUserInput): Promise<CreateUserOutput> {
		const userExist = await this.userRepository.findByEmail(createUserInput.email);

		if (userExist) {
			throw new EmailIsAlreadyInUse();
		}

		return await this.userRepository.create(
			new User(
				createUserInput.id,
				createUserInput.email,
				createUserInput.name,
				'USER',
				null,
				new Date(),
				new Date(),
			),
		);
	}
}
