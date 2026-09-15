import AppError from './app-error.js';

export default class InternalServerError extends AppError {
	constructor() {
		super(500, 'Erro interno do servidor');
	}
}
