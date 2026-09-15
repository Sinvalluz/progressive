export interface AuthGateway {
	createUserByEmailAndPassword(
		email: string,
		name: string,
		password: string,
	): Promise<{ id: string; name: string; email: string }>;
}
