import AppError from './app-error.js';

export default class EmailRateLimitExceeded extends AppError {
	constructor() {
		super(429, 'EMAIL_RATE_LIMIT_EXCEEDED', 'Muitas solicitações. Por favor, tente novamente mais tarde.');
	}
}
