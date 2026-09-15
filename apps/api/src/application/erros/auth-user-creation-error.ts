import AppError from './app-error.js';

export default class AuthUserCreationError extends AppError {
	constructor() {
		super(500, 'Erro ao tentar criar o usuário');
	}
}
