import AppError from './app-error.js';

export class UserNotFound extends AppError {
	constructor() {
		super(404, 'USER_NOT_FOUND', 'O Usuário não foi encontrado');
	}
}
