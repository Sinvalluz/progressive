import type { AuthGateway } from '@/application/gateway/auth-gateway.js';
import type { UseCase } from '../use-case.js';

type LogoutUserInput = { accessToken: string };

type LogoutUserOutput = undefined;

export class LogoutUser implements UseCase<LogoutUserInput, LogoutUserOutput> {
	constructor(private readonly authGateway: AuthGateway) {}

	async execute(input: LogoutUserInput): Promise<LogoutUserOutput> {
		await this.authGateway.signOut(input.accessToken);
	}
}
