import type { AuthGateway } from '@/application/gateway/auth-gateway.js';
import type { UseCase } from '../use-case.js';

type RefreshUserInput = { refreshToken: string };

type RefreshUserOutput = { accessToken: string; expiresIn: number; refreshToken: string };

export class RefreshUser implements UseCase<RefreshUserInput, RefreshUserOutput> {
	constructor(private readonly authGateway: AuthGateway) {}

	async execute(input: RefreshUserInput): Promise<RefreshUserOutput> {
		const { accessToken, expiresIn, refreshToken } = await this.authGateway.refreshSession(input.refreshToken);

		return { accessToken, expiresIn, refreshToken };
	}
}
