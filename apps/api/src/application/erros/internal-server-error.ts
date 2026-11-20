import AppError from './app-error.js';

export default class InternalServerError extends AppError {
	constructor() {
		super(500, 'INTERNAL_SERVER_ERROR', 'Erro interno do servidor');
	}
}
