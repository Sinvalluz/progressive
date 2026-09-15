import AppError from './app-error.js';

export default class EmailRateLimitExceeded extends AppError {
	constructor() {
		super(429, 'Muitas solicitações. Por favor, tente novamente mais tarde.');
	}
}
