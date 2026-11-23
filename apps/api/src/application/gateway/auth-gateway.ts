export type CreateUserResponse = {
	user: {
		id: string;
		name: string;
		email: string;
	};
	session: {
		accessToken: string;
		expiresIn: number;
		refreshToken: string;
	};
};

export type Session = {
	accessToken: string;
	expiresIn: number;
	refreshToken: string;
};

export interface AuthGateway {
	createUserByEmailAndPassword(email: string, name: string, password: string): Promise<CreateUserResponse>;
	refreshSession(refreshToken: string): Promise<Session>;
	signInWithPassword(email: string, password: string): Promise<Session>;
	signOut(accessToken: string): Promise<void>;
}
